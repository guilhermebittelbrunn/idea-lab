---
description: Decisão final de uma ideia (gate C). Lê o dossiê inteiro, compila o plano com founder-plan, revisa a nota do scorecard e grava o veredito graduate ou kill, com nota, motivo e riscos, em ideas/<slug>/decision.md. Não pergunta nada; o "sim" é a aprovação da coluna no board.
argument-hint: "<slug> [--board <card-id>]"
allowed-tools: Read, Write, Edit, Grep, Glob, Bash, Skill
---

# /decide

Entrada: **$ARGUMENTS**

Você junta tudo e decide se a ideia vira repositório. É a última chance barata de dizer não: depois dela
vem código, deploy e conta de infra. Política: [`idea-policy.md`](../idea-policy.md), seções 1, 2.C e 3.

<!-- board-mode:start -->
## Modo board (`--board <card-id>`)

Se `$ARGUMENTS` contiver `--board <card-id>`, esta execução foi disparada pelo agent-board e **não há
ninguém no teclado**. Siga [`.claude/rules/board-mode.md`](../rules/board-mode.md): onde ela conflitar com
os passos abaixo, ela vence. Nesta etapa, em resumo:

- O foco é o slug do card (`get_card`). Faça `git switch <branch>`, `git pull --ff-only` e traga a base.
- Esta etapa **não pergunta**: o gate C é a aprovação da coluna, e o "sim" de quem decide é essa aprovação. A
  exceção é o `kill`, que vira a pergunta de decisão da seção 3 da política.
- Termine com commit de `ideas/<slug>/decision.md` e `ideas/<slug>/founder/` (`docs(ideas): ...`), push,
  `attach_artifact` do `decision.md` e `complete_stage`. O `summary` abre com o resultado em palavras e a
  nota, no formato da seção 14 da política ("### Decisão — Aprovada para virar produto: nota 27 de 35 (mínimo
  25)"), e os termos do motor ficam só no frontmatter. `graduate` é `success`; `kill` é a pergunta de decisão da seção 3 da política e `needs_input`.
- Com `--cycle <ciclo-id>`, siga a §2.1 da regra.
<!-- board-mode:end -->

## Passo 0 — Situar-se

1. Slug = primeiro argumento. Leia o dossiê inteiro em `ideas/<slug>/`, inclusive `founder/`,
   `kickoff.json`, `screens-review.md` e o `simulation.md`, quando houver.
2. Leia o veredito mais recente (política, seção 3). Se for `kill` e uma pessoa disparou esta etapa
   (`run.trigger` `drag` ou `approve` no `get_card`, ou a etapa rodada à mão fora do board), é "Seguir mesmo
   assim": troque o veredito como manda a seção 3 da política, commite a troca e faça o trabalho desta etapa.
   Com `kill` e o board avançando sozinho (`transition`), não faça nada: termine com o resumo "ideia
   descartada em <etapa>". Com `pivot`, trabalhe sobre a variante escolhida no `variants.md` (política, seção
   3).

**Caminhos das skills `founder-*`:** onde a skill disser `founder/X`, use `ideas/<slug>/founder/X`,
inclusive nos argumentos do `compile.py`.
Os comandos exatos dos scripts estão no `CLAUDE.md`, seção "Caminhos das skills `founder-*`".

## Passo 1 — Plano

Rode a `founder-plan`. Ela compila `founder/business-plan.md`, `founder/summary.md` e
`founder/one-pager.md`, e o veredito dela (Profitable, Not yet ou Incomplete) sai do `compile.py`, nunca à
mão. "Incomplete" reprova o gate C: diga qual número falta e qual etapa deveria tê-lo produzido.

## Passo 2 — Nota final

Refaça os sete critérios do scorecard com tudo o que as etapas levantaram. Para cada um, compare com a nota da
triagem e diga o que mudou e por quê. Potencial de receita usa o modelo escolhido e a seção "Expansão" do
`pricing.md`, em dólar, no melhor mercado de lançamento (política, seções 1 e 10); Operação enxuta usa o fluxo do
`kickoff.json`. Não teste variantes novas: se a ideia reprovar, diga
no motivo qual eixo da seção 7 da política poderia salvá-la numa rodada nova.

## Passo 3 — Gate C e veredito

Confira os itens do gate C que dependem de você:

- [ ] `founder-plan` não saiu "Incomplete";
- [ ] margem por venda positiva com a infra do portfólio (Vercel Pro incluída);
- [ ] nota acima do corte e nenhum critério com 1.

Tudo marcado: veredito `graduate`. Qualquer item falho: `kill`, com o motivo e o `lesson.md` (política, seção
9). O quarto item do gate, o "sim" de quem decide, é a aprovação desta coluna; você não o marca.

## Passo 4 — Escrever `ideas/<slug>/decision.md`

```markdown
---
etapa: decide
veredito: graduate | kill
variante: <id, quando a ideia passou por pivot>
nota: <0-35>
data: AAAA-MM-DD
motivo: <uma linha>
resumo: <uma ou duas frases, até 280 caracteres: o que a etapa concluiu e o número que importa>
---

# Decisão: <nome>

> **Etapa:** Decisão (`/decide`) · **Resultado:** <Aprovada para virar produto ou Reprovada>: nota <n> de 35 (mínimo 25) · <AAAA-MM-DD>
>
> <o resumo do frontmatter>
>
> **Próximo passo:** <o que a próxima etapa faz com isto, ou a pergunta em aberto>

## Resultado
**<Aprovada para virar produto | Reprovada>: nota <n> de 35 (mínimo 25).** Uma frase, em palavras,
com o que decidiu.

## Notas por critério
| Critério | Triagem | Final | O que mudou |

## Checagem da Decisão
- [ ] founder-plan: <Profitable / Not yet / Incomplete>
- [ ] Margem por venda: <valor, com a infra>
- [ ] Nota: <n>/35
- [ ] "Sim" de quem decide: aprovação da coluna Decisão

## Números
Margem por venda, ponto de equilíbrio, ano 1 e CAC máximo, em dólar e com reais ao lado, com o arquivo de onde
vieram.

## Mercados
Lançamento e ordem de expansão do `market.md`, com a receita por cliente em dólar de cada um.

## Riscos
Os três maiores, cada um com o que fazer e quando.

## Se graduar
Nome do repositório sugerido (kebab-case do nome escolhido) e os módulos do MVP, na ordem em que devem virar specs:
a Graduação escreve o backlog do fork a partir desta lista e do `kickoff.json`.

## Expansão
Os itens da seção "Expansão" do `pricing.md` que sobreviveram às etapas, em ordem de prioridade. São o começo do
backlog do fork, depois do MVP.

## Regra dos 90 dias
Data-limite: 90 dias depois do lançamento sem venda, o app congela ou sai do ar.
```

Passe o arquivo pela `humanizer` antes de salvar, se ela existir.

## Pronto quando

O `decision.md` tem o veredito `graduate` ou `kill`, a nota, o motivo e os riscos.
