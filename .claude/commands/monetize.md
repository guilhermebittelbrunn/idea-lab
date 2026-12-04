---
description: Define como uma ideia ganha dinheiro. Roda preço, oferta e CFO das skills founder-*, e grava modelo, planos, faixa de preço e unit economics em ideas/<slug>/pricing.md, founder/numbers.json, founder/cfo.md e a cobrança no kickoff.json. Pergunta só o modelo de cobrança.
argument-hint: "<slug> [--board <card-id>]"
allowed-tools: Read, Write, Edit, Grep, Glob, Bash, Skill, Agent, WebSearch, WebFetch, AskUserQuestion
---

# /monetize

Entrada: **$ARGUMENTS**

Você transforma "alguém pagaria" em números: quanto, como e com que margem, já contando a infra do
portfólio. Política: [`idea-policy.md`](../idea-policy.md).

<!-- board-mode:start -->
## Modo board (`--board <card-id>`)

Se `$ARGUMENTS` contiver `--board <card-id>`, esta execução foi disparada pelo agent-board e **não há
ninguém no teclado**. Siga [`.claude/rules/board-mode.md`](../rules/board-mode.md): onde ela conflitar com
os passos abaixo, ela vence. Nesta etapa, em resumo:

- O foco é o slug do card (`get_card`). Faça `git switch <branch>`, `git pull --ff-only` e traga a base.
- A única pergunta é o modelo de cobrança (assinatura, pagamento único, uso…): uma chamada `ask` com até 4
  opções e a recomendada pelos números, `complete_stage(needs_input)` e pare. Rode os passos 1 a 3 antes de
  perguntar, para a recomendação sair dos números.
- Termine com commit de `ideas/<slug>/pricing.md`, `ideas/<slug>/kickoff.json` e `ideas/<slug>/founder/`
  (`docs(ideas): ...`), push, `attach_artifact` do `pricing.md` e `complete_stage`.
- Com `--cycle <ciclo-id>`, siga a §2.1 da regra.
<!-- board-mode:end -->

## Passo 0 — Situar-se

1. Slug = primeiro argumento. Leia `idea.md`, `triage.md` e `market.md` em `ideas/<slug>/`, e o
   `founder/` da ideia.
2. Leia o veredito mais recente (política, seção 3). Se for `kill`, não faça nada: termine com o resumo
   "ideia descartada em <etapa>".

**Caminhos das skills `founder-*`:** onde a skill disser `founder/X`, use `ideas/<slug>/founder/X`,
inclusive nos argumentos dos scripts Python (ex.:
`python3 .claude/skills/founder-cfo/unit_economics.py ideas/<slug>/founder/numbers.json --out ideas/<slug>/founder/cfo.md`).
Os comandos exatos dos scripts estão no `CLAUDE.md`, seção "Caminhos das skills `founder-*`".

## Passo 1 — Custos da infra

Monte o custo variável e fixo por cliente com a stack do core: Vercel Pro (US$ 20/mês, exigida para uso
comercial), Firebase no plano Blaze, Stripe (taxa por transação do país de lançamento), Resend e o que
mais o MVP usar. Cada preço com URL e data. O custo fixo da infra é dividido pelo portfólio só quando
houver mais de um app no ar (`ideas/PORTFOLIO.md`); até lá, ele é todo desta ideia.

## Passo 2 — Preço e oferta

1. `founder-pricing`: faixa de preço a partir do painel (`founder/panel/answers`) e dos concorrentes.
2. `founder-offer`: planos e o que entra em cada um, a partir das objeções do painel.

## Passo 3 — CFO

`founder-cfo`: grava `founder/numbers.json` e roda o `unit_economics.py`, que grava `founder/cfo.md`.
Margem por venda, ponto de equilíbrio e ano 1 saem do script, nunca à mão.

Se a margem por venda não fica positiva em nenhum preço que o painel aceita, o veredito é `kill`.

## Passo 4 — Modelo de cobrança

Recomende o modelo pelos números (passo 3). Fora do modo board, pergunte com `AskUserQuestion`; no modo
board, siga o bloco acima. Com a resposta, feche os planos.

## Passo 5 — Escrever

**`ideas/<slug>/pricing.md`:**

```markdown
---
etapa: monetize
veredito: continue | kill
data: AAAA-MM-DD
motivo: <só no kill>
---

# Monetização: <nome de trabalho>

## Modelo de cobrança
## Planos
| Plano | Preço | O que inclui | Para quem |
## Faixa de preço
De onde veio (painel, concorrentes) e o preço escolhido.
## Unit economics
Margem por venda, ponto de equilíbrio e ano 1, copiados do `founder/cfo.md`.
## Custos da infra
| Item | Custo | Fonte |
## Perguntas em aberto
```

**`ideas/<slug>/kickoff.json`:** preencha a cobrança. `product.pricing` (planos e preços em texto),
`product.mode` (`subscription` quando o cliente opera no painel; `simple` quando opera na landing) e
`features.payments` (`true` quando há cobrança no app). Não mexa nos outros campos.

Valide o JSON. Passe o `pricing.md` pela `humanizer` antes de salvar, se ela existir.

## Pronto quando

Modelo, planos, faixa de preço e unit economics estão escritos, e a cobrança está no `kickoff.json`.
