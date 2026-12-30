---
description: Gradua uma ideia aprovada. Com veredito graduate, parte do repositório privado do produto, que a pessoa cria a partir do core com um comando, copia o dossiê para docs/product/ e founder/, aplica o kit do agent-board, prepara o fork, escreve as specs do MVP e da entrega, abre a PR de partida no fork e registra o resultado em ideas/<slug>/outcome.md. Com kill, não cria repositório: grava o outcome.md e confere o lesson.md da ideia. Nada fora de ideas/<slug>/. Pergunta o nome, o dono e o modo de uso (um domínio ou dois).
argument-hint: "<slug> [--board <card-id>]"
allowed-tools: Read, Write, Edit, Grep, Glob, Bash, AskUserQuestion
---

# /graduate

Entrada: **$ARGUMENTS**

Você leva uma ideia aprovada para fora do idea-lab: um repositório novo, privado, que nasce do core com o
dossiê dentro, o backlog escrito (o MVP inteiro e as cinco specs de entrega) e a publicação só pela branch
`production`. Mergeada a PR de partida, o board do produto já tem o que puxar. É a **única** etapa de que sai um
repositório; quem o cria é a pessoa, com o comando do passo 1. Política:
[`idea-policy.md`](../idea-policy.md), seção 4.

<!-- board-mode:start -->
## Modo board (`--board <card-id>`)

Se `$ARGUMENTS` contiver `--board <card-id>`, esta execução foi disparada pelo agent-board e **não há
ninguém no teclado**. Siga [`.claude/rules/board-mode.md`](../rules/board-mode.md): onde ela conflitar com
os passos abaixo, ela vence. Nesta etapa, em resumo:

- O foco é o slug do card (`get_card`). Faça `git switch <branch>`, `git pull --ff-only` e traga a base.
- **Descarte:** com `run.trigger: "discard"` no `get_card`, o board trouxe um card descartado (`card.discard`
  traz o motivo e a etapa). Siga o caminho do `kill` do passo 0 e termine com `success`, sem perguntas. Se
  nenhum arquivo de etapa tem `kill` (quem descartou foi a pessoa, pelo menu do card), o motivo é o
  `card.discard.reason`: grave com ele o `lesson.md` e o `outcome.md`.
- As perguntas são três, numa chamada `ask` só: nome do repositório (o do `decision.md` como recomendado), dono
  (conta pessoal ou organizações do `gh`) e modo de uso (o recomendado do passo 1, com o motivo). Depois,
  `complete_stage(needs_input)` e pare. O texto da pergunta do nome e o `summary` trazem o comando do passo 1, que a
  pessoa roda antes de responder. Só pergunte o que o `get_card` ainda não trouxer respondido.
- ⛔ O board recusa push para a `main` em **qualquer** repositório, inclusive o fork, e a `production` segue a mesma
  regra. Não tente contornar com script, `sh -c` ou API: o primeiro push é da pessoa.
- A PR desta etapa, a do idea-lab, quem abre é o board (`pullRequest` no `board.yml`). A PR de partida
  **no fork** é sua (passo 8): é outro repositório.
- Termine com commit do `ideas/<slug>/outcome.md` (e do `lesson.md`, se você o escreveu) em `docs(ideas): ...`,
  push, `attach_artifact` do `outcome.md` e `complete_stage(success)`, com a URL do fork e a da PR no `summary`
  (no `kill`, sem fork). Não grave nada fora de `ideas/<slug>/`: é o que impede as PRs de ideias diferentes de
  entrarem em conflito.
- Respostas dadas e o repositório ainda não existe, ou está vazio: `complete_stage(needs_input)` com o comando já
  preenchido com o dono e o nome escolhidos.
- Com `--cycle <ciclo-id>`, siga a §2.1 da regra. Nome, dono e modo de uso são de produto: sem resposta,
  termine com `needs_input`.
<!-- board-mode:end -->

## Passo 0 — Situar-se e conferir o portão

1. Slug = primeiro argumento. Leia `ideas/<slug>/decision.md`.
2. **Com `kill`** (em qualquer arquivo de etapa): não crie repositório. Grave o `ideas/<slug>/outcome.md` (passo
   9: etapa onde morreu, nota, veredito `kill`, motivo, sem repositório), confira o `lesson.md` (passo 10) e
   termine com o resumo "ideia descartada em <etapa>". A PR desta coluna leva o dossiê e a lição para a `main`.
3. **Com `graduate`:** siga só se o card passou pela aprovação da coluna Decisão (modo board: a etapa
   `decide` aparece aprovada no `get_card`; fora do board, pergunte se a Decisão foi aprovada). Sem a
   aprovação, pare com `failed`.
4. Confira o ambiente: `gh auth status` com escopo `repo`. Depois, numa pasta temporária fora do idea-lab, baixe
   o que a etapa usa, sempre da `main` publicada. Não use um checkout que já estava na máquina: ele costuma estar
   atrasado, e o fork nasceria com o kit antigo.

   ```bash
   gh repo clone guilhermebittelbrunn/next-boilerplate <tmp>/core -- --depth 1 --branch main
   gh repo clone guilhermebittelbrunn/agent-board <tmp>/agent-board -- --depth 1
   ```

5. O core precisa ter `scripts/delivery-specs/` e `git.deploymentEnabled` em `apps/*/vercel.json`. Se faltar um
   dos dois, a `main` do core ainda não tem o fluxo de partida: termine com `failed`, dizendo isso, antes de
   perguntar qualquer coisa.

## Passo 1 — Nome, dono e modo de uso

- **Nome:** o sugerido no `decision.md` (kebab-case do nome da marca).
- **Dono:** conta pessoal ou uma organização de `gh api user/orgs`.
- **Modo de uso:** `single` (landing e painel no mesmo domínio) ou `split` (painel em subdomínio próprio). As
  specs dizem em que área fica cada tela, então ele é decidido antes delas. A recomendação sai do core baixado no
  passo 0, com o `kickoff.json` da ideia:

  ```bash
  node --input-type=module -e '
    import { readFileSync } from "node:fs";
    const { normalizeKickoff, recommendAppLayout } = await import(process.argv[1]);
    const kickoff = normalizeKickoff(JSON.parse(readFileSync(process.argv[2], "utf8")));
    console.log(JSON.stringify(recommendAppLayout(kickoff), null, 2));
  ' <tmp>/core/scripts/kickoff/documents.mjs "$PWD/ideas/<slug>/kickoff.json"
  ```

Pergunte os três juntos, com a recomendação de cada um. Junto da pergunta vai o comando que cria o repositório, para
a pessoa rodar no terminal dela antes de responder, já com o dono e o nome recomendados:

```bash
gh api repos/guilhermebittelbrunn/idea-lab/contents/scripts/new-product-repo.sh -H "Accept: application/vnd.github.raw" | bash -s -- <dono>/<nome>
```

Diga que, se ela escolher outro nome ou dono, é só trocar o final da linha. O script cria o repositório privado, manda
a `main` do core e abre a `production` a partir dela. Com o repositório já pronto, ele não altera nada.

## Passo 2 — Clonar o repositório do produto

```bash
git ls-remote --heads https://github.com/<dono>/<nome>.git
```

- Sem repositório ou sem branch: a pessoa ainda não rodou o comando do passo 1. Pare e peça de novo.
- Com `main` e `production`: siga.
- Com `docs/product-dossier` ou outra branch além das duas: uma rodada anterior desta etapa já começou. Leia o que há
  nela e continue dali, sem sobrescrever nada.

```bash
gh repo clone <dono>/<nome> <tmp>/<nome>
cd <tmp>/<nome>
git remote add upstream https://github.com/guilhermebittelbrunn/next-boilerplate.git
git fetch upstream main
git switch -c docs/product-dossier
```

O `git fetch` não é opcional: é comparando com o core que o `fork-setup` do passo 5 sabe quais specs são herdadas.

A `production` é a branch que a Vercel publica; a `main` acumula o trabalho e não gera deploy. As duas nascem iguais,
e daí em diante a `production` só recebe PR vinda da `main`.

## Passo 3 — Copiar o dossiê

| No idea-lab (`ideas/<slug>/`) | No fork |
| --- | --- |
| `kickoff.json` | `docs/product/kickoff.json` |
| `screens/` | `docs/product/screens/` |
| `founder/` | `founder/` na raiz |
| `idea.md`, `variants.md`, `triage.md`, `market.md`, `pricing.md`, `seo.md`, `brand.md`, `simulation.md`, `decision.md` | `docs/product/research/` |
| `simulation/` (relatório do MiroFish, quando houver) | `docs/product/research/simulation/` |

Não copie os `.md` gerados pelo kickoff (`PRODUCT.md`, `DOMAIN.md`, `SCREENS.md`, `DESIGN-PROMPT.md`):
regenere no fork com `node scripts/kickoff/server.mjs --render` (o mesmo que `pnpm kickoff:render`, sem
precisar instalar dependências).

## Passo 4 — Kit do agent-board

```bash
node <tmp>/agent-board/kit/apply.mjs <tmp>/<nome> --update --yes
```

O core já traz o kit, então é o `--update` que o deixa na versão atual. No `.kanban/board.yml` do fork, troque o
`name` pelo nome do produto e apague o comentário que diz que ele é o do core, se houver.

## Passo 5 — Preparar o fork

1. Grave a resposta do modo de uso no `docs/product/kickoff.json` do fork:
   `"appLayout": { "value": "<single ou split>", "confirmed": true, "confirmedAt": "<date +%F>" }`.
2. Rode, na raiz do fork (só Node, sem instalar dependências):

   ```bash
   node scripts/kickoff/server.mjs --render
   node scripts/fork-setup/cli.mjs --clear-core-specs --yes
   ```

   O primeiro gera os documentos de `docs/product/` no formato atual do core; confira que o `PRODUCT.md` diz
   "validado em". O segundo troca o nome do pacote e o README e tira de `specs/features/` as specs herdadas do
   core. Os `.env` que ele cria são ignorados pelo git. Anote o que ele listar em "Falta fazer". Se ele disser "nenhuma removida", falta o
   `git fetch upstream main` do passo 2: baixe e rode de novo antes de seguir.

## Passo 6 — Specs do MVP

O board do produto só tem o que puxar se o repositório nascer com specs. Leia, **no fork**, e siga:

- `.claude/commands/kickoff.md`, Passo 4 e a subseção "Sem ninguém no teclado";
- `.claude/agents/estrategista-produto.md`, seção 2.1 (spec dirigida num fork com dossiê);
- `specs/reference/TEMPLATE.md`, o formato.

Aqui não há subagent: escreva você mesmo, uma spec por módulo, nos arquivos de `specs/features/` do fork.

- A aprovação da Decisão já é o "sim" para o MVP descrito no dossiê, então as specs nascem `approved`. Quem
  revisa a lista é a pessoa que mergeia a PR de partida.
- O escopo é o do `kickoff.json` e do `decision.md`. O que o dossiê pôs em "fora do MVP" não vira spec.
- A primeira spec é a identidade do produto (marca, textos da landing, ícones), e a entidade `entity` de exemplo sai
  na spec do primeiro módulo de domínio. Depois, os módulos na ordem das relações, com `depends_on`.
- Cada spec precisa se bastar: quem a desenvolver lê o fork, não o idea-lab. Cite a seção de
  `docs/product/SCREENS.md`, o arquivo de `docs/product/screens/` e o de `docs/product/research/` que a sustentam.

Com as do MVP gravadas, crie as da etapa de entrega e feche a fila:

```bash
node scripts/delivery-specs/cli.mjs --status=approved
```

São cinco (`launch-security`, `launch-infra`, `launch-quality`, `launch-docs`, `launch-legal`): a primeira depende
de todas as do MVP, e cada uma das outras, da anterior. Regrave o `specs/BACKLOG.md` do fork do zero, sem o texto
do core: a ordem recomendada do MVP e, no fim, uma seção "Entrega" com as cinco.

## Passo 7 — Conferir

Antes de abrir a PR:

- `grep -L '^status: approved' specs/features/*.md` sai vazio;
- todo id em `depends_on` existe em `specs/features/`, e não há ciclo;
- `specs/features/` não tem nenhuma spec do core, e o `specs/BACKLOG.md` lista exatamente os arquivos da pasta;
- os três `apps/*/vercel.json` só liberam a `production`;
- nenhum número de custo, margem ou receita de `founder/` foi parar em `specs/` (cite o arquivo).

## Passo 8 — PR de partida no fork

Commits no fork, em inglês e no padrão do `git-commits.md` do core, um por assunto: `docs(product): add idea
dossier`, `chore(claude): apply agent-board kit`, `chore: set up the fork`, `docs(specs): add MVP and delivery
backlog`. O core ignora `founder/` no git; aqui o repositório é privado e o dossiê entra versionado, com
`git add -f founder`. Procure segredo e e-mail de pessoa real no que vai entrar. Depois:

```bash
git push -u origin docs/product-dossier
gh pr create --base main --title "docs(product): import idea dossier and backlog" --body "<corpo>"
```

O corpo traz o resumo do `decision.md`, a tabela das specs na ordem (id, o quê, depende de), o modo de uso escolhido
e a lista "Falta fazer" do `fork-setup`. Diga nele que mergear a PR aprova o backlog.

## Passo 9 — Resultado

Grave o `ideas/<slug>/outcome.md`: é a linha da ideia no portfólio. Não existe índice compartilhado para editar;
o `node scripts/ideas-index.mjs` junta os `outcome.md` de todas as ideias. Se o arquivo já existe (o card voltou à
Graduação), sobrescreva.

```markdown
---
slug: <slug>
nome: <nome da ideia>
etapa: <a última que rodou: triage, market, monetize, seo, brand, screens, simulate, decide ou graduate>
nota: <a do scorecard mais recente, 0 a 35>
veredito: kill | graduate
motivo: "<no kill, por que morreu, em uma linha; no graduate, null>"
repositorio: <URL do fork, ou null>
pr: <URL da PR de partida no fork, ou null>
lancamento: null
data: AAAA-MM-DD
---

# <nome da ideia>

<kill: "Descartada em <etapa>. A lição está em `lesson.md`.", com o link para o arquivo.>

<graduate: a seção "## O que passou", com a nota final, os critérios com 4 ou 5 que fizeram a ideia passar e, se
ela passou por `pivot`, de que versão para qual.>
```

No `graduate`, apague a pasta temporária.

## Passo 10 — Lições

A lição fica na pasta da ideia (política, seção 9). Não edite o `ideas/LESSONS.md`: ele só define os padrões.

- **`kill`:** confira o `ideas/<slug>/lesson.md`. Sem ele, escreva-o agora a partir do arquivo da etapa que matou a
  ideia, ou do `card.discard.reason` quando quem descartou foi a pessoa.
- **`graduate`:** a seção "O que passou" do `outcome.md` faz esse papel.
- Padrão que não está na tabela do `ideas/LESSONS.md` fica só no `lesson.md`, com a descrição de uma linha. O
  `node scripts/ideas-index.mjs` lista esses padrões, e a tabela muda numa PR própria, fora do card.

## Passo 11 — Próximos passos (diga no fim)

1. Revisar e mergear a PR de partida: é o que aprova o backlog. Para mudar o MVP, edite as specs na própria PR.
2. Dar ao GitHub App do agent-board acesso ao repositório novo e importar o fork como board. As specs viram cards
   na ordem das dependências, com as de entrega no fim.
3. Quando for publicar: `pnpm vercel:provision`, que já aponta os projetos para a `production`, e uma PR da `main`
   para a `production` (`docs/FORKING.md` do fork, seção 6). A proteção das duas branches é ligada à mão no
   GitHub.
4. Anotar a data de lançamento no `lancamento` do `ideas/<slug>/outcome.md` quando acontecer: a regra dos 90
   dias conta dali.
