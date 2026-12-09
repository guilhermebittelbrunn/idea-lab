---
description: Gradua uma ideia aprovada. Com veredito graduate, cria o repositório privado do produto a partir da main do next-boilerplate, copia o dossiê para docs/product/ e founder/, aplica o kit do agent-board, abre a PR do dossiê no fork e registra o resultado em ideas/<slug>/outcome.md. Com kill, não cria repositório: grava o outcome.md e confere o lesson.md da ideia. Nada fora de ideas/<slug>/. Pergunta o nome e o dono do repositório.
argument-hint: "<slug> [--board <card-id>]"
allowed-tools: Read, Write, Edit, Grep, Glob, Bash, AskUserQuestion
---

# /graduate

Entrada: **$ARGUMENTS**

Você leva uma ideia aprovada para fora do idea-lab: um repositório novo, privado, que nasce do core com o
dossiê dentro e o `/kickoff` pronto para rodar. É a **única** etapa que cria repositório. Política:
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
- As perguntas são o nome e o dono do repositório: uma chamada `ask` (nome sugerido no `decision.md` como
  recomendado; dono entre conta pessoal e organizações do `gh`), `complete_stage(needs_input)` e pare. Só
  pergunte se o `get_card` ainda não trouxer as respostas.
- A PR desta etapa, a do idea-lab, quem abre é o board (`pullRequest` no `board.yml`). A PR do dossiê
  **no fork** é sua (passo 5): é outro repositório.
- Termine com commit do `ideas/<slug>/outcome.md` (e do `lesson.md`, se você o escreveu) em `docs(ideas): ...`,
  push, `attach_artifact` do `outcome.md` e `complete_stage(success)`, com a URL do fork e a da PR no `summary`
  (no `kill`, sem fork). Não grave nada fora de `ideas/<slug>/`: é o que impede as PRs de ideias diferentes de
  entrarem em conflito.
- Se o `gh` não tiver permissão para criar repositório no dono escolhido, termine com `failed` e o motivo.
- Com `--cycle <ciclo-id>`, siga a §2.1 da regra. Nome e dono são de produto: sem resposta, termine com
  `needs_input`.
<!-- board-mode:end -->

## Passo 0 — Situar-se e conferir o portão

1. Slug = primeiro argumento. Leia `ideas/<slug>/decision.md`.
2. **Com `kill`** (em qualquer arquivo de etapa): não crie repositório. Grave o `ideas/<slug>/outcome.md` (passo
   6: etapa onde morreu, nota, veredito `kill`, motivo, sem repositório), confira o `lesson.md` (passo 7) e
   termine com o resumo "ideia descartada em <etapa>". A PR desta coluna leva o dossiê e a lição para a `main`.
3. **Com `graduate`:** siga só se o card passou pela aprovação da coluna Decisão (modo board: a etapa
   `decide` aparece aprovada no `get_card`; fora do board, pergunte se a Decisão foi aprovada). Sem a
   aprovação, pare com `failed`.
4. Confira o ambiente: `gh auth status` com escopo `repo`, e o kit do agent-board num checkout da `main`
   (padrão `~/.worktrees/agent-board-main/kit/apply.mjs`). Se esse caminho não existir, na nuvem ou numa máquina
   sem o checkout, clone o agent-board raso numa pasta temporária
   (`gh repo clone guilhermebittelbrunn/agent-board <tmp> -- --depth 1`) e use o `kit/apply.mjs` de lá.

## Passo 1 — Nome e dono

Nome: o sugerido no `decision.md` (kebab-case do nome da marca). Dono: conta pessoal ou uma organização de
`gh api user/orgs`. Pergunte os dois, com a recomendação, antes de criar qualquer coisa.

## Passo 2 — Criar o repositório

Siga a seção 1 do `docs/FORKING.md` do core, com o core como `upstream`. Numa pasta temporária fora do
idea-lab:

```bash
gh repo create <dono>/<nome> --private
git clone --branch main <url-do-next-boilerplate> <tmp>/<nome>
cd <tmp>/<nome>
git remote rename origin upstream
git remote add origin https://github.com/<dono>/<nome>.git
git push -u origin main
git switch -c docs/product-dossier
```

Se o repositório já existir, pare: não sobrescreva nada.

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

`node <agent-board>/kit/apply.mjs <tmp>/<nome>`. No `.kanban/board.yml` do fork, troque só o `name` se
o `apply.mjs` não tiver usado o nome do repositório.

## Passo 5 — PR do dossiê no fork

Commits no fork, em inglês e no padrão do `git-commits.md` do core (ex.: `docs(product): add idea dossier`,
`chore(claude): apply agent-board kit`). Depois:

```bash
git push -u origin docs/product-dossier
gh pr create --base main --title "docs(product): import idea dossier" --body "<resumo do decision.md>"
```

## Passo 6 — Resultado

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
pr: <URL da PR do dossiê no fork, ou null>
lancamento: null
data: AAAA-MM-DD
---

# <nome da ideia>

<kill: "Descartada em <etapa>. A lição está em `lesson.md`.", com o link para o arquivo.>

<graduate: a seção "## O que passou", com a nota final, os critérios com 4 ou 5 que fizeram a ideia passar e, se
ela passou por `pivot`, de que versão para qual.>
```

No `graduate`, apague a pasta temporária.

## Passo 7 — Lições

A lição fica na pasta da ideia (política, seção 9). Não edite o `ideas/LESSONS.md`: ele só define os padrões.

- **`kill`:** confira o `ideas/<slug>/lesson.md`. Sem ele, escreva-o agora a partir do arquivo da etapa que matou a
  ideia, ou do `card.discard.reason` quando quem descartou foi a pessoa.
- **`graduate`:** a seção "O que passou" do `outcome.md` faz esse papel.
- Padrão que não está na tabela do `ideas/LESSONS.md` fica só no `lesson.md`, com a descrição de uma linha. O
  `node scripts/ideas-index.mjs` lista esses padrões, e a tabela muda numa PR própria, fora do card.

## Passo 8 — Próximos passos (diga no fim)

1. Dar ao GitHub App do agent-board acesso ao repositório novo.
2. Importar o fork no agent-board.
3. Mergear a PR do dossiê e rodar `/kickoff --specs` no fork.
4. Anotar a data de lançamento no `lancamento` do `ideas/<slug>/outcome.md` quando acontecer: a regra dos 90
   dias conta dali.
