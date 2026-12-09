---
description: Triagem de uma ideia (gate A). Roda o conselho, os concorrentes e o painel rápido de compradores, pesquisa demanda, canal e área regulada, dá a nota do scorecard e, antes de reprovar, testa variantes. Grava o veredito continue, pivot ou kill em ideas/<slug>/triage.md e as variantes em variants.md. Não pergunta nada; a aprovação do gate é no board.
argument-hint: "<slug> [--board <card-id>]"
allowed-tools: Read, Write, Edit, Grep, Glob, Bash, Skill, Agent, WebSearch, WebFetch
---

# /triage

Entrada: **$ARGUMENTS**

Você decide se a ideia merece as próximas etapas. É a etapa mais barata de matar uma ideia, então mate sem
dó quando os números mandarem, mas só depois de procurar a versão da ideia que passaria. Política:
[`idea-policy.md`](../idea-policy.md), seções 1, 2.A, 3, 7 e 8.

<!-- board-mode:start -->
## Modo board (`--board <card-id>`)

Se `$ARGUMENTS` contiver `--board <card-id>`, esta execução foi disparada pelo agent-board e **não há
ninguém no teclado**. Siga [`.claude/rules/board-mode.md`](../rules/board-mode.md): onde ela conflitar com
os passos abaixo, ela vence. Nesta etapa, em resumo:

- O foco é o slug do card (`get_card`). A ideia está em `ideas/<slug>/idea.md`, na branch do card.
- Esta etapa só pergunta uma coisa: com veredito `kill`, se a ideia é descartada (política, seção 3). Fora
  disso, o gate A é a aprovação da coluna. Use `post_update` depois do conselho e depois do painel, porque são as
  partes longas.
- **Resposta à decisão:** se o `get_card` trouxer a resposta a essa pergunta e o `triage.md` já tiver o `kill`
  desta rodada, não refaça a triagem. Aplique a decisão como manda a seção 3 da política, commite o
  `triage.md` alterado (quando mudar) e encerre.
- Termine com commit de `ideas/<slug>/triage.md`, `ideas/<slug>/variants.md` e `ideas/<slug>/lesson.md` (quando
  houver) e `ideas/<slug>/founder/` (`docs(ideas): ...`), push, `attach_artifact` de cada um desses arquivos e
  `complete_stage`, com o veredito e a nota na primeira linha do `summary`. `continue` e `pivot` são
  `success`. `kill` é a pergunta de decisão e `needs_input`; num ciclo, `outcome: discarded`.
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
`founder-board` pede. Não invente nada que não esteja no dossiê. O "Where and how" sai das seções
"Primeiros clientes" e "Diferencial" do `idea.md`, quando existirem: o conselho precisa ver o canal e a cunha
que a ideia propõe, em vez de supor que não há nenhum.

## Passo 2 — Conselho, concorrentes e painel rápido

Na ordem:

1. `founder-board`: grava `founder/board.md` com o voto.
2. `founder-competitors`: grava `founder/competitors.csv` e `founder/competitors.md`. Anote quem cobra,
   quanto, e em que mercados atua: país, idioma e meio de pagamento (política, seção 10).
3. `founder-consumer --quick`: grava `founder/panel-quick/` e `founder/customer.json`, com o `--dir` do
   `CLAUDE.md`. O painel completo, em `founder/panel/`, só vem depois do gate A.

## Passo 3 — Demanda e canal

Volume de busca com número raramente tem fonte pública gratuita, então junte os sinais que a política aceita
(seção 1), cada um com URL e data da consulta:

- **Demanda:** quantas avaliações têm os concorrentes nas lojas de apps e no Google; reclamações no Reclame
  Aqui, no Trustpilot ou no equivalente de cada país; tutoriais e vídeos sobre o problema e quantas
  visualizações têm; perguntas em fóruns e grupos; sugestões de busca e "pesquisas relacionadas" para os termos
  do problema; obrigação legal ou contratual que força alguém a resolver.
- **Mercados:** repita a busca de demanda e de concorrentes em cada mercado-alvo do `idea.md` (política, seção
  10), com um termo principal por idioma. Marque onde o concorrente principal não atua, o preço de referência em
  moeda local e em dólar, e o equivalente local do diferencial (o Pix, por exemplo) quando ele depende de um
  país.
- **Canal:** se o produto tem loop (o que o cliente faz chega a quem não usa: link enviado, página pública,
  convite); comunidades, diretórios e marketplaces onde o público está e se dá para entrar neles; para dois ou
  três termos de cauda longa, quem ocupa a primeira página (fórum, blog pequeno ou site grande).

Registre o que procurou e não achou: "sem volume público para X" é evidência de que a fonte não existe, não de
que a demanda é zero.

## Passo 4 — Área regulada

Se a ideia toca uma área da seção 8 da política (direito, saúde, finanças, investimentos, apostas, dados
sensíveis, menores), pesquise as regras que se aplicam e preencha a seção "Área regulada" do `triage.md`: regra
com fonte e data, o que o produto não pode prometer, se o modelo de cobrança e o canal são permitidos e o que o
MVP precisa ter por causa disso. Fora dessas áreas, escreva "Não se aplica" e siga.

## Passo 5 — Nota

1. Dê a nota de cada um dos sete critérios, com a evidência ao lado. Nota sem evidência vale 1.
   - **Tamanho do MVP:** a conta da [`core-stack.md`](../core-stack.md), escrita na evidência; o que o core já traz
     pronto conta zero.
   - **Potencial de receita:** preço vezes frequência no primeiro ano, mais a expansão com evidência, em dólar e
     com reais ao lado, no melhor mercado-alvo que tenha demanda e canal com fonte. Diga qual mercado é e cite os
     outros.
   - **Operação enxuta:** as horas por semana com 100 clientes pagantes, apontando cada passo manual do fluxo.
   - **Disposição a pagar:** se existe substituto grátis, aplique o teste da seção 1 da política.
2. Confira os quatro itens do gate A.
3. Se a nota for 25 ou mais, nenhum critério tiver 1 e o gate A passar inteiro, o veredito é `continue`: pule o
   passo 6.

## Passo 6 — Variantes

Com a ideia reprovada como está, procure a versão que passaria (seção 7 da política):

1. Monte até quatro variantes, uma por eixo: quem paga, onde vende, como cobra e o que soma. Use primeiro o que o
   dossiê já levantou: um concorrente "indireto" que cobra mais, um nicho que o painel destacou, uma condição do
   conselho. Cada variante com pesquisa própria, URL e data.
2. Dê a nota dos sete critérios a cada uma, pela mesma régua.
3. Rode o `founder-board` de novo só para a melhor, numa pasta própria: onde a skill disser `founder/X`, use
   `ideas/<slug>/founder/variant-<id>/X`, começando pelo `idea.md` reescrito para a variante.
4. Se a melhor passar no corte e no gate A, o veredito é `pivot`, com `variante: <id>` no frontmatter. Se nenhuma
   passar, o veredito é `kill`, e o motivo cita a original e a melhor variante.
5. Grave o `ideas/<slug>/variants.md` no formato da seção 7 da política, nos dois casos.

## Passo 7 — Escrever `ideas/<slug>/triage.md`

```markdown
---
etapa: triage
veredito: continue | pivot | kill
variante: <id, só no pivot>
nota: <0-35>
data: AAAA-MM-DD
motivo: <uma linha, obrigatório no kill e no pivot>
resumo: <uma ou duas frases, até 280 caracteres: o que a etapa concluiu e o número que importa>
---

# Triagem: <nome de trabalho>

> **Etapa:** Triagem (`/triage`) · **Veredito:** <continue, pivot ou kill> · <AAAA-MM-DD>
>
> <o resumo do frontmatter>
>
> **Próximo passo:** <o que a próxima etapa faz com isto, ou a pergunta em aberto>

## Veredito
Uma frase: continue, pivot ou kill, e por quê. No pivot, a variante escolhida em uma linha.

## Scorecard
| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | | |
| Disposição a pagar | | |
| Aquisição barata | | |
| Tamanho do MVP | | |
| Encaixe no portfólio | | |
| Potencial de receita | | |
| Operação enxuta | | |
| **Total** | **/35** | |

No pivot, esta tabela é a da variante escolhida; a da ideia original fica no `variants.md`.

## Gate A
- [ ] Conselho não votou "pass" (maioria de PASS): <voto e média>
- [ ] Concorrente cobrando ou demanda de busca: <qual, com fonte>
- [ ] MVP cabe no core em até 3 semanas: <o que entra e a conta da core-stack.md>
- [ ] Área regulada: <não se aplica, ou modelo, canal e promessa permitidos>

## Área regulada
"Não se aplica", ou as regras com fonte, o que não se pode prometer e o que o MVP precisa ter.

## Conselho
O voto e os riscos que mais de um membro levantou.

## Concorrentes
Quem resolve hoje, quanto cobra, do que os clientes reclamam.

## Mercados
| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |

Onde o concorrente principal não atua e o que isso abre.

## Painel rápido
Taxa de compra (é teto, não previsão) e as objeções mais repetidas.

## Riscos para as próximas etapas
O que o /market e o /monetize precisam confirmar primeiro.
```

Com `kill` ou `pivot`, grave também o `ideas/<slug>/lesson.md`, no formato da seção 9 da política, usando os
padrões do `ideas/LESSONS.md`. A lição é para quem vai ter a próxima ideia: diga o que fez esta falhar e o que
teria mudado o resultado, sem repetir o `triage.md`.

Passe os arquivos pela `humanizer` antes de salvar, se ela existir.

## Pronto quando

O `triage.md` tem a nota, a evidência de cada critério e o veredito; o `variants.md` existe sempre que a ideia
original não passou; e o `lesson.md` existe em todo `kill` e `pivot`.
