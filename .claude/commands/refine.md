---
description: Lapida uma ideia que reprovou perto do corte (nota de 21 a 24) e tria de novo. Ataca os dois critérios mais baixos com versões que combinam eixos, até três rodadas, grava ideas/<slug>/refine.md, reescreve o idea.md com a melhor versão e roda a triagem inteira sobre ela. Sem slug, lista as ideias que podem ser lapidadas.
argument-hint: "[<slug>]"
allowed-tools: Read, Write, Edit, Grep, Glob, Bash, Skill, Agent, WebSearch, WebFetch
---

# /refine

Entrada: **$ARGUMENTS**

Atalho do terminal para a lapidação da [`idea-policy.md`](../idea-policy.md), seção 13. No board, quem lapida é a
Triagem: pela resposta "Lapidar e triar de novo" ou quando a ideia volta para a coluna.

## Sem slug: listar candidatas

Leia o frontmatter de cada `ideas/*/triage.md` e o `variants.md` da mesma pasta. Liste as ideias com nota de 21 a
24 (a da original ou a da melhor versão alternativa, a maior) e sem `refine.md`, numa tabela:

| Ideia | Nota (mínimo 25) | Como está | Os dois critérios mais baixos |
| --- | --- | --- | --- |

"Como está" em palavras: reprovada e arquivada (tem `outcome.md`), reprovada esperando decisão, ou seguida mesmo
assim. Termine dizendo como lapidar cada uma: `/refine <slug>` aqui, ou, no board, "Reabrir" no card arquivado e
arrastar para a Triagem. Não grave nada.

## Com slug

Siga o [`/triage`](triage.md) com `<slug> --refine`: o passo 0 manda para a lapidação (passo 8) e depois para a
triagem inteira sobre a versão lapidada. Fora do board, trabalhe na branch `idea/<slug>` e não commite sem o "sim"
de quem pediu.

## Pronto quando

O `refine.md` tem a escada de notas com a fonte de cada subida, o `idea.md` traz a versão escolhida e o
`triage.md` novo abre com o resultado em palavras e a nota.
