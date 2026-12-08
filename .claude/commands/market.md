---
description: Define o mercado de uma ideia que passou no gate A. Roda o painel completo de compradores e a pesquisa de mercado, e grava nicho, persona, objeções, países e idiomas de lançamento em ideas/<slug>/market.md e o público no kickoff.json. Pergunta só os países, quando houver empate.
argument-hint: "<slug> [--board <card-id>]"
allowed-tools: Read, Write, Edit, Grep, Glob, Bash, Skill, Agent, WebSearch, WebFetch, AskUserQuestion
---

# /market

Entrada: **$ARGUMENTS**

Você estreita a ideia até um nicho que dá para alcançar e diz onde ela nasce: país, idioma e persona.
Política: [`idea-policy.md`](../idea-policy.md).

<!-- board-mode:start -->
## Modo board (`--board <card-id>`)

Se `$ARGUMENTS` contiver `--board <card-id>`, esta execução foi disparada pelo agent-board e **não há
ninguém no teclado**. Siga [`.claude/rules/board-mode.md`](../rules/board-mode.md): onde ela conflitar com
os passos abaixo, ela vence. Nesta etapa, em resumo:

- O foco é o slug do card (`get_card`). Faça `git switch <branch>`, `git pull --ff-only` e traga a base,
  como a regra manda.
- A única pergunta possível é a escolha de países quando houver empate: uma chamada `ask` com as opções e a
  recomendada, `complete_stage(needs_input)` e pare. Grave o `market.md` antes, com a pergunta em
  "Perguntas em aberto".
- `post_update` depois do painel completo, que é a parte longa.
- Termine com commit de `ideas/<slug>/market.md`, `ideas/<slug>/kickoff.json` e `ideas/<slug>/founder/`
  (`docs(ideas): ...`), push, `attach_artifact` do `market.md` e `complete_stage`.
- Com `--cycle <ciclo-id>`, siga a §2.1 da regra.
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
rápido. Grava `founder/panel/` e `founder/pitch.md`.

## Passo 2 — Pesquisa de mercado

Com a `market-research` e a web:

- países candidatos: o Brasil e pelo menos um de fora (Portugal, um país de língua espanhola ou os EUA). Compare
  tamanho do nicho, concorrência, nível de preço e canal, cada um com fonte. O core tem pt-br, en e es, e a Stripe
  cobra na moeda local ([`core/docs/PAYMENTS.md`](../../core/docs/PAYMENTS.md), moeda por região);
- onde o público já se reúne (comunidades, buscas, marketplaces, diretórios, lojas de apps de plataformas);
- idioma: onde o problema é buscado e em que idioma.

## Passo 3 — Escolher

1. **Nicho:** o menor grupo que tem o problema forte e dá para alcançar sem anúncio pago.
2. **Persona:** uma pessoa só, com contexto, gatilho de compra e quem aprova a compra.
3. **Objeções:** as cinco mais repetidas no painel, cada uma com a resposta que o produto dá ou não dá.
4. **Países e idiomas de lançamento:** no máximo dois países no início. Se dois candidatos empatarem nos
   critérios (demanda, concorrência, idioma), é pergunta. Fora isso, decida.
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
---

# Mercado: <nome de trabalho>

## Nicho
## Persona
## Objeções
| Objeção | Quantos no painel | Resposta do produto |
## Países e idiomas de lançamento
| País | Idioma | Por que | Fonte |
## O que o painel completo mudou em relação à triagem
## Perguntas em aberto
```

**`ideas/<slug>/kickoff.json`:** crie se não existir, no formato do `createEmptyKickoff()` de
`scripts/kickoff/documents.mjs`, e preencha só o público:

- `product.problem`, `product.audience` (nicho e persona em uma frase cada), `product.competitors`
  (os principais, um por linha) e `product.defaultLocale` (`pt-br`, `en` ou `es`).

Os países e os outros idiomas ficam só no `market.md`: o `kickoff.json` ainda não tem campo para eles.

Valide o JSON com `node -e "JSON.parse(require('fs').readFileSync('ideas/<slug>/kickoff.json'))"`.
Passe o `market.md` pela `humanizer` antes de salvar, se ela existir.

## Pronto quando

Nicho, persona, objeções, países e idiomas de lançamento estão escritos, e o público está no
`kickoff.json`.
