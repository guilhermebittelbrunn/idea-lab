---
description: Triagem de uma ideia (gate A). Roda o conselho, os concorrentes e o painel rápido de compradores, pesquisa demanda na web, dá a nota do scorecard e o veredito continue ou kill em ideas/<slug>/triage.md. Não pergunta nada; a aprovação do gate é no board.
argument-hint: "<slug> [--board <card-id>]"
allowed-tools: Read, Write, Edit, Grep, Glob, Bash, Skill, Agent, WebSearch, WebFetch
---

# /triage

Entrada: **$ARGUMENTS**

Você decide se a ideia merece as próximas etapas. É a etapa mais barata de matar uma ideia, então mate sem
dó quando os números mandarem. Política: [`idea-policy.md`](../idea-policy.md), seções 1, 2.A e 3.

<!-- board-mode:start -->
## Modo board (`--board <card-id>`)

Se `$ARGUMENTS` contiver `--board <card-id>`, esta execução foi disparada pelo agent-board e **não há
ninguém no teclado**. Siga [`.claude/rules/board-mode.md`](../rules/board-mode.md): onde ela conflitar com
os passos abaixo, ela vence. Nesta etapa, em resumo:

- O foco é o slug do card (`get_card`). A ideia está em `ideas/<slug>/idea.md`, na branch do card.
- Esta etapa **não pergunta**: o gate A é a aprovação da coluna. Use `post_update` depois do conselho e
  depois do painel, porque são as partes longas.
- Termine com commit de `ideas/<slug>/triage.md` e `ideas/<slug>/founder/` (`docs(ideas): ...`), push,
  `attach_artifact` do `triage.md` e `complete_stage(success)`, com o veredito e a nota na primeira linha
  do `summary`. `kill` também é `success`: a etapa cumpriu o papel dela.
- Com `--cycle <ciclo-id>`, siga a §2.1 da regra.
<!-- board-mode:end -->

## Passo 0 — Situar-se

1. Slug = primeiro argumento. Leia `ideas/<slug>/idea.md`. Sem ele, pare: rode `/idea` antes.
2. Leia o veredito mais recente (política, seção 3). Se for `kill`, não faça nada: termine com o resumo
   "ideia descartada em <etapa>".

**Caminhos das skills `founder-*`:** elas usam `founder/` na raiz. Aqui a pasta é `ideas/<slug>/founder/`.
Onde a skill disser `founder/X`, use `ideas/<slug>/founder/X`, inclusive nos argumentos dos scripts
Python delas.
Os comandos exatos dos scripts estão no `CLAUDE.md`, seção "Caminhos das skills `founder-*`".

## Passo 1 — Preparar o `founder/`

Escreva `ideas/<slug>/founder/idea.md` a partir do `idea.md` do dossiê, no formato que o passo 0 da
`founder-board` pede. Não invente nada que não esteja no dossiê.

## Passo 2 — Conselho, concorrentes e painel rápido

Na ordem:

1. `founder-board`: grava `founder/board.md` com o voto.
2. `founder-competitors`: grava `founder/competitors.csv` e `founder/competitors.md`. Anote quem cobra e
   quanto.
3. `founder-consumer --quick`: grava `founder/panel-quick/` e `founder/customer.json`, com o `--dir` do
   `CLAUDE.md`. O painel completo, em `founder/panel/`, só vem depois do gate A.

## Passo 3 — Demanda

Pesquise na web a demanda no idioma alvo: termos de busca, volume quando houver fonte pública, fóruns e
comunidades onde o problema aparece. Cada achado com URL e data da consulta.

## Passo 4 — Nota e veredito

1. Dê a nota de cada critério do scorecard, com a evidência ao lado. Nota sem evidência vale 1.
2. Confira os três itens do gate A.
3. Veredito `continue` só se a nota for 18 ou mais, nenhum critério tiver 1 e o gate A passar inteiro. Caso
   contrário, `kill`, com o motivo em uma linha.

## Passo 5 — Escrever `ideas/<slug>/triage.md`

```markdown
---
etapa: triage
veredito: continue | kill
nota: <0-25>
data: AAAA-MM-DD
motivo: <uma linha, obrigatório no kill>
---

# Triagem: <nome de trabalho>

## Veredito
Uma frase: continue ou kill, e por quê.

## Scorecard
| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | | |
| Disposição a pagar | | |
| Aquisição barata | | |
| Tamanho do MVP | | |
| Encaixe no portfólio | | |
| **Total** | **/25** | |

## Gate A
- [ ] Conselho não votou "pass": <voto e média>
- [ ] Concorrente cobrando ou demanda de busca: <qual, com fonte>
- [ ] MVP cabe no core em até 3 semanas: <o que entra e quanto tempo>

## Conselho
O voto e os riscos que mais de um membro levantou.

## Concorrentes
Quem resolve hoje, quanto cobra, do que os clientes reclamam.

## Painel rápido
Taxa de compra (é teto, não previsão) e as objeções mais repetidas.

## Riscos para as próximas etapas
O que o /market e o /monetize precisam confirmar primeiro.
```

Passe o arquivo pela `humanizer` antes de salvar, se ela existir.

## Pronto quando

O `triage.md` tem a nota, a evidência de cada critério e o veredito.
