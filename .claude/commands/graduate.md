---
description: Gradua uma ideia aprovada. Com veredito graduate, cria o repositório privado do produto a partir da main do next-boilerplate, copia o dossiê para docs/product/ e founder/, aplica o kit do agent-board, abre a PR do dossiê no fork e registra tudo em ideas/PORTFOLIO.md e ideas/LESSONS.md. Com kill, não cria repositório: atualiza o PORTFOLIO.md e junta a lição da ideia ao LESSONS.md. Pergunta o nome e o dono do repositório.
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
  `card.discard.reason`: grave com ele o `lesson.md` e a linha do `PORTFOLIO.md`.
- As perguntas são o nome e o dono do repositório: uma chamada `ask` (nome sugerido no `decision.md` como
  recomendado; dono entre conta pessoal e organizações do `gh`), `complete_stage(needs_input)` e pare. Só
  pergunte se o `get_card` ainda não trouxer as respostas.
- A PR desta etapa, a do idea-lab, quem abre é o board (`pullRequest` no `board.yml`). A PR do dossiê
  **no fork** é sua (passo 5): é outro repositório.
- Termine com commit de `ideas/PORTFOLIO.md` e `ideas/LESSONS.md` (`docs(ideas): ...`), push,
  `attach_artifact` dos dois e `complete_stage(success)`, com a URL do fork e a da PR no `summary` (no `kill`,
  sem fork).
- Se o `gh` não tiver permissão para criar repositório no dono escolhido, termine com `failed` e o motivo.
- Com `--cycle <ciclo-id>`, siga a §2.1 da regra. Nome e dono são de produto: sem resposta, termine com
  `needs_input`.
<!-- board-mode:end -->

## Passo 0 — Situar-se e conferir o portão

1. Slug = primeiro argumento. Leia `ideas/<slug>/decision.md`.
2. **Com `kill`** (em qualquer arquivo de etapa): não crie repositório. Atualize a linha da ideia no
   `ideas/PORTFOLIO.md` (etapa onde morreu, nota, veredito `kill`, sem repositório), junte a lição ao
   `ideas/LESSONS.md` (passo 7) e termine com o resumo "ideia descartada em <etapa>". A PR desta coluna leva o
   dossiê e a lição para a `main`.
3. **Com `graduate`:** siga só se o card passou pela aprovação da coluna Decisão (modo board: a etapa
   `decide` aparece aprovada no `get_card`; fora do board, pergunte se a Decisão foi aprovada). Sem a
   aprovação, pare com `failed`.
4. Confira o ambiente: `gh auth status` com escopo `repo`, e o kit do agent-board num checkout da `main`
   (padrão `~/.worktrees/agent-board-main/kit/apply.mjs`; na nuvem, clone `agent-board` raso numa pasta
   temporária).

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

## Passo 6 — Portfólio

Atualize a linha da ideia em `ideas/PORTFOLIO.md`: etapa `graduate`, nota final, veredito `graduate`,
repositório (URL) e PR (URL). Apague a pasta temporária.

## Passo 7 — Lições

Atualize o `ideas/LESSONS.md` (política, seção 9) nos dois vereditos:

- **`kill`:** leia o `ideas/<slug>/lesson.md`. Sem ele, escreva-o agora a partir do arquivo da etapa que matou a
  ideia. Ponha a entrada no topo de "Lições" (título `### <nome> (<slug>)`, a linha da lição, etapa, data,
  padrões e os quatro itens do `lesson.md`), substituindo a entrada antiga da mesma ideia, se houver.
- **`graduate`:** entrada curta em "O que passou": nome, nota final e os critérios com 4 ou 5 que fizeram a ideia
  passar. Se ela passou por `pivot`, diga de que versão para qual.
- Padrão novo citado num `lesson.md` entra na tabela "Padrões". Recalcule a coluna "Ideias" contando as entradas
  de "Lições" que citam cada padrão.

O `ideas/LESSONS.md` entra no commit da etapa junto com o `ideas/PORTFOLIO.md`. Num conflito de merge nesses dois
arquivos, mantenha as entradas dos dois lados: são índices.

## Passo 8 — Próximos passos (diga no fim)

1. Dar ao GitHub App do agent-board acesso ao repositório novo.
2. Importar o fork no agent-board.
3. Mergear a PR do dossiê e rodar `/kickoff --specs` no fork.
4. Anotar a data de lançamento no `PORTFOLIO.md` quando acontecer: a regra dos 90 dias conta dali.
