---
description: Triagem de uma ideia (gate A). Roda o conselho, os concorrentes e o painel rápido de compradores, pesquisa demanda, canal e área regulada, dá a nota do scorecard e, antes de reprovar, testa variantes, inclusive uma combinada. Com --refine, ou quando uma ideia que reprovou com nota de 21 a 24 volta à coluna, lapida a ideia antes (refine.md) e tria de novo. Grava o veredito continue, pivot ou kill em ideas/<slug>/triage.md e as variantes em variants.md.
argument-hint: "<slug> [--refine] [--board <card-id>]"
allowed-tools: Read, Write, Edit, Grep, Glob, Bash, Skill, Agent, WebSearch, WebFetch
---

# /triage

Entrada: **$ARGUMENTS**

Você decide se a ideia merece as próximas etapas. É a etapa mais barata de matar uma ideia, então mate sem
dó quando os números mandarem, mas só depois de procurar a versão da ideia que passaria. Política:
[`idea-policy.md`](../idea-policy.md), seções 1, 2.A, 3, 7, 8, 13 e 14.

<!-- board-mode:start -->
## Modo board (`--board <card-id>`)

Se `$ARGUMENTS` contiver `--board <card-id>`, esta execução foi disparada pelo agent-board e **não há
ninguém no teclado**. Siga [`.claude/rules/board-mode.md`](../rules/board-mode.md): onde ela conflitar com
os passos abaixo, ela vence. Nesta etapa, em resumo:

- O foco é o slug do card (`get_card`). A ideia está em `ideas/<slug>/idea.md`, na branch do card.
- Esta etapa só pergunta uma coisa: com veredito `kill`, o que fazer com a ideia (política, seção 3). Com nota de
  21 a 24 e sem `refine.md`, as opções incluem "Lapidar e triar de novo", e ela é a recomendada. Fora disso, o
  gate A é a aprovação da coluna. Use `post_update` depois do conselho e depois do painel, porque são as
  partes longas.
- **Resposta à decisão:** se o `get_card` trouxer a resposta a essa pergunta e o `triage.md` já tiver o `kill`
  desta rodada, não refaça a triagem. Aplique a decisão como manda a seção 3 da política, commite o
  `triage.md` alterado (quando mudar) e encerre. A exceção é "Lapidar e triar de novo" (ou uma resposta escrita
  que peça isso): rode o passo 8 e, em seguida, os passos 1 a 7 sobre a versão lapidada, na mesma rodada.
- **Lapidação no board:** `post_update` ao fim de cada rodada da lapidação, com a nota da rodada.
- Termine com commit de `ideas/<slug>/triage.md`, `ideas/<slug>/variants.md`, `ideas/<slug>/refine.md` e
  `ideas/<slug>/lesson.md` (quando houver) e `ideas/<slug>/founder/` (`docs(ideas): ...`), push,
  `attach_artifact` de cada um desses arquivos e `complete_stage`. O `summary` abre com o resultado em palavras e
  a nota, no formato da seção 14 da política ("### Triagem — Reprovada: nota 23 de 35 (mínimo 25)"). `continue` e `pivot` são
  `success`. `kill` é a pergunta de decisão e `needs_input`; num ciclo, `outcome: discarded`.
- Com `--cycle <ciclo-id>`, siga a §2.1 da regra.
<!-- board-mode:end -->

## Passo 0 — Situar-se

1. Slug = primeiro argumento. Leia `ideas/<slug>/idea.md`. Sem ele, pare: rode `/idea` antes.
2. Veja se já existe um `triage.md` e leia o veredito mais recente (política, seção 3):
   - **sem triagem anterior:** siga para o passo 1;
   - **`--refine` nos argumentos, ou triagem anterior abaixo do corte com nota de 21 a 24 e uma pessoa disparou
     esta etapa** (`run.trigger` `drag`, `rerun` ou `approve` no `get_card`): lapide antes, no passo 8, e depois
     siga para o passo 1 com a versão lapidada. Já existindo `refine.md`, lapide de novo só com fato novo (seção
     13 da política); sem fato novo, faça a triagem inteira de novo sobre o `idea.md` atual;
   - **`kill` e o board avançou sozinho** (`transition`): não faça nada e termine com o resumo "ideia descartada
     em <etapa>";
   - **outros casos disparados por uma pessoa:** faça a triagem inteira de novo sobre o `idea.md` atual, lendo o
     pedido e os comentários do card.
   Quando a ideia volta a andar e existe `ideas/<slug>/outcome.md` de um descarte anterior, apague-o (o git
   guarda) e inclua a remoção no commit. Depois de uma lapidação, faça o mesmo com os arquivos das etapas
   seguintes à Triagem (`market.md`, `pricing.md` e os outros da seção 3 da política): eles são da versão
   anterior.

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

1. Dê a nota de cada um dos sete critérios, com a evidência ao lado e, para cada nota abaixo de 4, o que faria
   ela subir (a evidência que falta ou a mudança na ideia). Nota sem evidência vale 1.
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
3. **Variante combinada:** junte as mudanças dos dois eixos que mais subiram a nota numa variante só, com pesquisa
   e nota próprias (seção 7 da política). Ela concorre com as outras quatro.
4. Rode o `founder-board` de novo só para a melhor, numa pasta própria: onde a skill disser `founder/X`, use
   `ideas/<slug>/founder/variant-<id>/X`, começando pelo `idea.md` reescrito para a variante.
5. Se a melhor passar no corte e no gate A, o veredito é `pivot`, com `variante: <id>` no frontmatter. Se nenhuma
   passar, o veredito é `kill`, e o motivo cita a original e a melhor variante.
6. Grave o `ideas/<slug>/variants.md` no formato da seção 7 da política, nos dois casos.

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

> **Etapa:** Triagem (`/triage`) · **Resultado:** <Aprovada, Aprovada com ajuste ou Reprovada> · <AAAA-MM-DD>
>
> <o resumo do frontmatter>
>
> **Próximo passo:** <o que a próxima etapa faz com isto, ou a pergunta em aberto>

## Resultado
**<Aprovada | Aprovada com ajuste | Reprovada>: nota <n> de 35 (mínimo 25).** Uma frase, em palavras, com o que
decidiu. No ajuste, a versão que segue e o que ela muda. Na reprovação, quantos pontos faltaram e em quais
critérios.

## Notas por critério
| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | | | |
| Disposição a pagar | | | |
| Aquisição barata | | | |
| Tamanho do MVP | | | |
| Encaixe no portfólio | | | |
| Potencial de receita | | | |
| Operação enxuta | | | |
| **Total** | **/35** | | |

Na aprovação com ajuste, esta tabela é a da versão escolhida; a da ideia original fica no `variants.md`.

## Checagem da Triagem
- [ ] Conselho: a maioria não disse "não investiria": <quantos investiriam, com ou sem condições, e a média>
- [ ] Concorrente cobrando ou demanda de busca: <qual, com fonte>
- [ ] MVP cabe no core em até 3 semanas: <o que entra e a conta da core-stack.md>
- [ ] Área regulada: <não se aplica, ou modelo, canal e promessa permitidos>

## Área regulada
"Não se aplica", ou as regras com fonte, o que não se pode prometer e o que o MVP precisa ter.

## Conselho
Quantos investiriam, quantos investiriam com condições e quantos não investiriam, e os riscos que mais de um
membro levantou. Escreva assim, em palavras, e não com os rótulos da skill (FUND, FUND IF, PASS).

## Concorrentes
Quem resolve hoje, quanto cobra, do que os clientes reclamam.

## Mercados
| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |

Onde o concorrente principal não atua e o que isso abre.

## Compradores simulados
Quantos dos 20 compradores simulados comprariam (é teto, não previsão) e as objeções mais repetidas.

## Riscos para as próximas etapas
O que o /market e o /monetize precisam confirmar primeiro.
```

Com `kill` ou `pivot`, grave também o `ideas/<slug>/lesson.md`, no formato da seção 9 da política, usando os
padrões do `ideas/LESSONS.md`. A lição é para quem vai ter a próxima ideia: diga o que fez esta falhar e o que
teria mudado o resultado, sem repetir o `triage.md`.

Passe os arquivos pela `humanizer` antes de salvar, se ela existir.

## Pronto quando

O `triage.md` abre com o resultado em palavras e a nota, e tem a evidência de cada critério e o que faria cada
nota baixa subir; o `variants.md` existe sempre que a ideia original não passou, com a variante combinada; o
`refine.md` existe quando houve lapidação; e o `lesson.md` existe em todo `kill` e `pivot`.

## Passo 8 — Lapidação

Siga a seção 13 da política. Em resumo:

1. Parta da última triagem: a tabela "Notas por critério", com o que faria cada nota baixa subir, e o
   `variants.md`.
2. Até três rodadas. Em cada uma, monte até três versões que combinem mudanças de eixos diferentes contra os dois
   critérios mais baixos, pesquise cada uma (URL e data) e dê a nota. Critério só sobe com evidência nova.
3. Pare quando uma versão passar no corte e na checagem da Triagem, ou quando a rodada subir menos de 1 ponto.
4. Reescreva o `idea.md` com a melhor versão, mantendo o `id`, o `title` e o `status` do frontmatter, e diga no
   topo do corpo, numa linha, de que versão ela veio.
5. Grave o `ideas/<slug>/refine.md` e siga para o passo 1: a triagem roda inteira sobre a versão nova, sem olhar
   as notas da lapidação, que servem só de registro.

```markdown
---
etapa: refine
data: AAAA-MM-DD
resumo: <de que nota para que nota a melhor versão foi na lapidação, e o que mudou>
---

# Lapidação: <nome de trabalho>

> **Etapa:** Triagem (`/triage`, lapidação) · <AAAA-MM-DD>
>
> <o resumo do frontmatter>
>
> **Próximo passo:** a triagem inteira roda de novo sobre a versão escolhida.

## Ponto de partida
A nota da última triagem e os critérios abaixo de 4, cada um com o que faria subir.

## Rodadas
| Rodada | Versão | O que muda | Nota estimada | O que subiu e a fonte |
| --- | --- | --- | --- | --- |

## Versão escolhida
O que ela muda em relação à ideia original (quem paga, onde vende, como cobra, o que soma) e por quê.
```
