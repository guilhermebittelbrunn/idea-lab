---
description: Define o mercado de uma ideia que passou no gate A. Roda o painel completo de compradores e a pesquisa de mercado, e grava nicho, persona, objeções, mercados de lançamento e de expansão em ideas/<slug>/market.md e o público no kickoff.json. Pergunta só os países, quando houver empate.
argument-hint: "<slug> [--board <card-id>]"
allowed-tools: Read, Write, Edit, Grep, Glob, Bash, Skill, Agent, WebSearch, WebFetch, AskUserQuestion
---

# /market

Entrada: **$ARGUMENTS**

Você estreita a ideia até um nicho que dá para alcançar e diz por onde ela começa e para onde cresce:
mercados, idiomas e persona. Nenhum mercado-alvo sai sem motivo escrito (política, seção 10).
Política: [`idea-policy.md`](../idea-policy.md).

<!-- board-mode:start -->
## Modo board (`--board <card-id>`)

Se `$ARGUMENTS` contiver `--board <card-id>`, esta execução foi disparada pelo agent-board e **não há
ninguém no teclado**. Siga [`.claude/rules/board-mode.md`](../rules/board-mode.md): onde ela conflitar com
os passos abaixo, ela vence. Nesta etapa, em resumo:

- O foco é o slug do card (`get_card`). Faça `git switch <branch>`, `git pull --ff-only` e traga a base,
  como a regra manda.
- A única pergunta possível é a escolha dos mercados de lançamento quando houver empate: uma chamada `ask`
  com as opções e a recomendada, `complete_stage(needs_input)` e pare. Grave o `market.md` antes, com a pergunta em
  "Perguntas em aberto".
- `post_update` depois do painel completo, que é a parte longa.
- Termine com commit de `ideas/<slug>/market.md`, `ideas/<slug>/kickoff.json` e `ideas/<slug>/founder/`
  (`docs(ideas): ...`), push, `attach_artifact` do `market.md` e `complete_stage`.
- Com `--cycle <ciclo-id>`, siga a §2.1 da regra.
- O `summary` do `complete_stage` e o `resumo` do arquivo abrem com o resultado em palavras e, quando a etapa
  dá nota, a nota de 35 com o mínimo (seção 14 da política). Os termos do motor (`continue`, `pivot`, `kill`,
  FUND, PASS) ficam só no frontmatter.
<!-- board-mode:end -->

## Passo 0 — Situar-se

1. Slug = primeiro argumento. Leia `idea.md` e `triage.md` em `ideas/<slug>/`.
2. Leia o veredito mais recente (política, seção 3). Se for `kill` e uma pessoa disparou esta etapa
   (`run.trigger` `drag` ou `approve` no `get_card`, ou a etapa rodada à mão fora do board), é "Seguir mesmo
   assim": troque o veredito como manda a seção 3 da política, commite a troca e faça o trabalho desta etapa.
   Com `kill` e o board avançando sozinho (`transition`), não faça nada: termine com o resumo "ideia
   descartada em <etapa>". Com `pivot`, trabalhe sobre a variante escolhida no `variants.md` (política, seção
   3).

**Caminhos das skills `founder-*`:** onde a skill disser `founder/X`, use `ideas/<slug>/founder/X`,
inclusive nos argumentos dos scripts Python.
Os comandos exatos dos scripts estão no `CLAUDE.md`, seção "Caminhos das skills `founder-*`".

**`market-research`:** a skill foi escrita para o core e grava em `specs/reference/research/`. Aqui use o
método dela (fontes, prevalência, data da consulta) e grave as notas em `ideas/<slug>/research/`.

## Passo 1 — Painel completo

Rode `founder-consumer` sem `--quick`, aproveitando o `customer.json` da triagem e as objeções do painel
rápido. Grava `founder/panel/` e `founder/pitch.md`. Divida os compradores entre os dois mercados-alvo mais
promissores da seção "Mercados" do `triage.md` (metade de cada, com o preço na moeda de cada um), para o preço e
as objeções saírem por mercado.

## Passo 2 — Pesquisa de mercado

Com a `market-research` e a web:

- todos os mercados-alvo do `idea.md` (política, seção 10). Para cada um: tamanho do nicho, concorrentes que
  atuam ali e os que não atuam, preço de referência em moeda local e em dólar, meio de pagamento que o público
  usa e se a Stripe cobra nele, canal e o equivalente local do diferencial. Cada número com fonte. O core tem
  pt-br, en e es, e a Stripe cobra na moeda local ([`core/docs/PAYMENTS.md`](../../core/docs/PAYMENTS.md), moeda
  por região);
- onde o público já se reúne (comunidades, buscas, marketplaces, diretórios, lojas de apps de plataformas);
- idioma: onde o problema é buscado e em que idioma.

## Passo 3 — Escolher

1. **Nicho:** o menor grupo que tem o problema forte e dá para alcançar sem anúncio pago.
2. **Persona:** uma pessoa só, com contexto, gatilho de compra e quem aprova a compra.
3. **Objeções:** as cinco mais repetidas no painel, cada uma com a resposta que o produto dá ou não dá.
4. **Lançamento e expansão:** até dois países no lançamento, escolhidos por demanda, concorrência, preço em
   dólar e canal, sem preferência pelo Brasil. Os outros mercados-alvo entram em ordem de expansão, cada um com o
   motivo; os que saem, com o motivo. Se dois candidatos empatarem no lançamento, é pergunta. Fora isso, decida.
5. Se o mercado derrubar um critério do scorecard (ex.: a demanda some quando você olha o nicho de perto),
   teste variantes nos eixos "quem paga" e "onde vende" (política, seção 7) e grave o `variants.md`.
   Se uma variante passar, ela vira pergunta, com a variante recomendada (política, seção 5); com a resposta, o
   veredito é `pivot`, com `variante: <id>`. Sem variante que passe, `kill`, e o motivo cita a melhor delas.
   Com `kill` ou `pivot`, grave também o `lesson.md` (política, seção 9).

## Passo 4 — Escrever

**`ideas/<slug>/market.md`:**

```markdown
---
etapa: market
veredito: continue | pivot | kill
variante: <id, só no pivot>
data: AAAA-MM-DD
motivo: <só no kill e no pivot>
resumo: <uma ou duas frases, até 280 caracteres: o que a etapa concluiu e o número que importa>
---

# Mercado: <nome de trabalho>

> **Etapa:** Mercado (`/market`) · **Resultado:** <Aprovada, Aprovada com ajuste ou Reprovada> · <AAAA-MM-DD>
>
> <o resumo do frontmatter>
>
> **Próximo passo:** <o que a próxima etapa faz com isto, ou a pergunta em aberto>

## Nicho
## Persona
## Objeções
| Objeção | Quantos no painel | Resposta do produto |
## Mercados
| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Pagamento | Papel | Por que | Fonte |

Papel: lançamento, expansão (com a ordem) ou fora (com o motivo).
## O que o painel completo mudou em relação à triagem
## Perguntas em aberto
```

**`ideas/<slug>/kickoff.json`:** crie se não existir, no formato do `createEmptyKickoff()` de
`scripts/kickoff/documents.mjs`, e preencha só o público:

- `product.problem`, `product.audience` (nicho e persona em uma frase cada), `product.competitors`
  (os principais, um por linha) e `product.defaultLocale` (`pt-br`, `en` ou `es`), o idioma do primeiro
  mercado de lançamento.

Os países e os outros idiomas ficam só no `market.md`: o `kickoff.json` ainda não tem campo para eles.

Valide o JSON com `node -e "JSON.parse(require('fs').readFileSync('ideas/<slug>/kickoff.json'))"`.
Passe o `market.md` pela `humanizer` antes de salvar, se ela existir.

## Pronto quando

Nicho, persona, objeções, mercados de lançamento e de expansão estão escritos, e o público está no
`kickoff.json`.
