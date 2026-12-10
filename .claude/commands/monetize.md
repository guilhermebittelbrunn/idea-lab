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
- O `summary` do `complete_stage` e o `resumo` do arquivo abrem com o resultado em palavras e, quando a etapa
  dá nota, a nota de 35 com o mínimo (seção 14 da política). Os termos do motor (`continue`, `pivot`, `kill`,
  FUND, PASS) ficam só no frontmatter.
<!-- board-mode:end -->

## Passo 0 — Situar-se

1. Slug = primeiro argumento. Leia `idea.md`, `triage.md` e `market.md` em `ideas/<slug>/`, e o
   `founder/` da ideia.
2. Leia o veredito mais recente (política, seção 3). Se for `kill` e uma pessoa disparou esta etapa
   (`run.trigger` `drag` ou `approve` no `get_card`, ou a etapa rodada à mão fora do board), é "Seguir mesmo
   assim": troque o veredito como manda a seção 3 da política, commite a troca e faça o trabalho desta etapa.
   Com `kill` e o board avançando sozinho (`transition`), não faça nada: termine com o resumo "ideia
   descartada em <etapa>". Com `pivot`, trabalhe sobre a variante escolhida no `variants.md` (política, seção
   3).

**Caminhos das skills `founder-*`:** onde a skill disser `founder/X`, use `ideas/<slug>/founder/X`,
inclusive nos argumentos dos scripts Python (ex.:
`python3 .claude/skills/founder-cfo/unit_economics.py ideas/<slug>/founder/numbers.json --out ideas/<slug>/founder/cfo.md`).
Os comandos exatos dos scripts estão no `CLAUDE.md`, seção "Caminhos das skills `founder-*`".

## Passo 1 — Custos da infra

Monte o custo variável e fixo por cliente com a stack do core ([`core-stack.md`](../core-stack.md), seção de
custos, e [`core/docs/PAYMENTS.md`](../../core/docs/PAYMENTS.md) para os métodos de cobrança): Vercel Pro
(US$ 20/mês, exigida para uso comercial), Firebase no plano Blaze, Stripe (taxa por transação em cada país
de lançamento), Resend e o que mais o MVP usar. Cada preço com URL e data, em dólar. O custo fixo da infra é
dividido pelo portfólio só quando houver mais de um app no ar (`ideas/*/outcome.md` com `lancamento`); até lá,
ele é todo desta ideia.

## Passo 2 — Preço e oferta

1. `founder-pricing`: faixa de preço a partir do painel (`founder/panel/answers`) e dos concorrentes.
   **Preço por mercado:** para cada mercado de lançamento e de expansão do `market.md`, o preço na moeda local e
   em dólar, a partir dos concorrentes de lá, do painel daquele mercado e do meio de pagamento que a Stripe
   oferece no país (política, seção 10). Um preço só, convertido, raramente serve aos dois lados.
2. **Três modelos de cobrança, pelo menos.** Além do que o rascunho supôs, compare dois outros entre avulso, por
   evento, assinatura, pacote de créditos, atacado para quem revende e licença por turma ou equipe. Para cada um:
   receita por cliente no primeiro ano em dólar (com reais ao lado) em cada mercado de lançamento, quem paga e o
   que o concorrente mais próximo faz. Esse número revisa o critério Potencial de receita.
3. `founder-offer`: planos e o que entra em cada um, a partir das objeções do painel e do modelo que ganhou.
4. **Expansão:** o que o cliente compraria depois do MVP (plano maior, recurso pago, compra que se repete,
   segundo público), cada item com a evidência de que alguém paga por ele. Não entra no MVP: vai para a seção
   "Expansão" do `pricing.md`.

## Passo 3 — CFO

`founder-cfo`: grava `founder/numbers.json` e roda o `unit_economics.py`, que grava `founder/cfo.md`.
Margem por venda, ponto de equilíbrio e ano 1 saem do script, nunca à mão. Os valores vão em dólar, com o
mercado de lançamento principal. Se o segundo mercado de lançamento tem outro preço, rode de novo com
`founder/numbers-<país>.json` e `--out ideas/<slug>/founder/cfo-<país>.md`.

Se a margem por venda não fica positiva em nenhum preço que o painel aceita, teste variantes no eixo "como
cobra" (política, seção 7), usando os modelos do passo 2, e grave o `variants.md`. Se uma variante passar, ela
vira pergunta, com a variante recomendada (política, seção 5); com a resposta, o veredito é `pivot`, com
`variante: <id>`. Sem variante que passe, `kill`, e o motivo cita a melhor delas. Com `kill` ou `pivot`,
grave também o `lesson.md` (política, seção 9).

## Passo 4 — Modelo de cobrança

Recomende o modelo pelos números (passo 3). Fora do modo board, pergunte com `AskUserQuestion`; no modo
board, siga o bloco acima. Com a resposta, feche os planos.

## Passo 5 — Escrever

**`ideas/<slug>/pricing.md`:**

```markdown
---
etapa: monetize
veredito: continue | pivot | kill
variante: <id, só no pivot>
data: AAAA-MM-DD
motivo: <só no kill e no pivot>
resumo: <uma ou duas frases, até 280 caracteres: o que a etapa concluiu e o número que importa>
---

# Monetização: <nome de trabalho>

> **Etapa:** Monetização (`/monetize`) · **Resultado:** <Aprovada, Aprovada com ajuste ou Reprovada> · <AAAA-MM-DD>
>
> <o resumo do frontmatter>
>
> **Próximo passo:** <o que a próxima etapa faz com isto, ou a pergunta em aberto>

## Modelo de cobrança
## Modelos comparados
| Modelo | Quem paga | Receita por cliente no 1º ano | Referência |
## Planos
| Plano | O que inclui | Para quem |
## Preço por mercado
| Mercado | Moeda | Preço | Em US$ | Concorrente de referência | Pagamento | Papel |
## Faixa de preço
De onde veio (painel, concorrentes) e o preço escolhido.
## Unit economics
Margem por venda, ponto de equilíbrio e ano 1, copiados do `founder/cfo.md`.
## Custos da infra
| Item | Custo | Fonte |
## Expansão
| O que | Para quem | Evidência de que pagam |
## Perguntas em aberto
```

**`ideas/<slug>/kickoff.json`:** preencha a cobrança. `product.pricing` (planos e preços em texto, por mercado de lançamento),
`product.mode` (`subscription` quando o cliente opera no painel; `simple` quando opera na landing) e
`features.payments` (`true` quando há cobrança no app). Não mexa nos outros campos.

Valide o JSON. Passe o `pricing.md` pela `humanizer` antes de salvar, se ela existir.

## Pronto quando

Modelo, planos, faixa de preço e unit economics estão escritos, e a cobrança está no `kickoff.json`.
