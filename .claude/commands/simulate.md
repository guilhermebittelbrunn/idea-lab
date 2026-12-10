---
description: Simula a reação do público a uma ideia com o MiroFish, rodando na máquina local, entre as Telas e a Decisão. Decide pela política se a simulação vale o tempo; quando vale, escreve a pergunta, roda o scripts/mirofish/simulate.mjs e resume o relatório em ideas/<slug>/simulation.md. Só pergunta quando uma variante salva a ideia de um kill.
argument-hint: "<slug> [--force] [--board <card-id>]"
allowed-tools: Read, Write, Edit, Grep, Glob, Bash, Skill, AskUserQuestion
---

# /simulate

Entrada: **$ARGUMENTS**

Você coloca a ideia diante de uma multidão simulada (posts e comentários em redes do tipo Twitter e
Reddit) e traz para o dossiê como ela reagiu: quem adota, o que acha do preço, que objeções repete e o que
faria um "não" virar "sim". É simulação: serve para achar objeções e linguagem, não mede demanda. Política:
[`idea-policy.md`](../idea-policy.md), seção 6.

<!-- board-mode:start -->
## Modo board (`--board <card-id>`)

Se `$ARGUMENTS` contiver `--board <card-id>`, esta execução foi disparada pelo agent-board e **não há
ninguém no teclado**. Siga [`.claude/rules/board-mode.md`](../rules/board-mode.md): onde ela conflitar com
os passos abaixo, ela vence. Nesta etapa, em resumo:

- O foco é o slug do card (`get_card`). Faça `git switch <branch>`, `git pull --ff-only` e traga a base.
- Esta etapa **não pergunta**. Decida pela política e registre em "Decisões tomadas sem você".
  As exceções são uma variante que passa antes de um `kill` e o próprio `kill`: os dois viram `ask`, como
  mandam as seções 3 e 5 da política.
- Ela roda só no runner local (`runners: [local]` no `.kanban/board.yml`), porque o MiroFish está na sua
  máquina.
- Se o script sair com código 2 (MiroFish fora do ar), pule a simulação: escreva o `simulation.md` com
  `simulada: não` e o motivo "MiroFish fora do ar nesta máquina", e termine com `success` (política, seção 6).
  Não suba o Docker por conta própria e não peça a ninguém que suba: a simulação é evidência extra.
- Termine com commit de `ideas/<slug>/simulation.md` e `ideas/<slug>/simulation/` (`docs(ideas): ...`),
  push, `attach_artifact` do `simulation.md` e `complete_stage(success)`; no `kill`, a
  pergunta de decisão da seção 3 da política e `needs_input`.
- Com `--cycle <ciclo-id>`, siga a §2.1 da regra.
- O `summary` do `complete_stage` e o `resumo` do arquivo abrem com o resultado em palavras e, quando a etapa
  dá nota, a nota de 35 com o mínimo (seção 14 da política). Os termos do motor (`continue`, `pivot`, `kill`,
  FUND, PASS) ficam só no frontmatter.
<!-- board-mode:end -->

## Passo 0 — Situar-se

1. Slug = primeiro argumento. Leia o dossiê até aqui: `idea.md`, `triage.md`, `market.md`, `pricing.md`,
   `seo.md`, `brand.md` e `screens-review.md`.
2. Leia o veredito mais recente (política, seção 3). Se for `kill` e uma pessoa disparou esta etapa
   (`run.trigger` `drag` ou `approve` no `get_card`, ou a etapa rodada à mão fora do board), é "Seguir mesmo
   assim": troque o veredito como manda a seção 3 da política, commite a troca e faça o trabalho desta etapa.
   Com `kill` e o board avançando sozinho (`transition`), não faça nada: termine com o resumo "ideia
   descartada em <etapa>". Com `pivot`, trabalhe sobre a variante escolhida no `variants.md` (política, seção
   3).

## Passo 1 — Simular ou pular

Siga a seção 6 da política. Simule quando houver `--force` ou quando qualquer uma destas valer:

- a nota da triagem ficou entre 18 e 20;
- o preço do `pricing.md` fica acima da mediana dos concorrentes do `founder/competitors.md`;
- a triagem não achou concorrente direto (a ideia abre uma categoria).

Fora desses casos, pule: escreva o `simulation.md` com `simulada: não` e o motivo em uma linha, e termine.

## Passo 2 — A pergunta

Escreva `ideas/<slug>/simulation/requirement.md` **em inglês**, porque o MiroFish só responde em inglês ou
chinês. Até 200 palavras, sem dado pessoal de ninguém:

- quem: a persona e o primeiro mercado de lançamento do `market.md`;
- o quê: o produto em um parágrafo, a promessa do `brand.md` e o preço do `pricing.md`;
- as perguntas: adotariam e pagariam esse preço? Quais objeções aparecem mais? Que segmento reage melhor?
  O que faria um "não" virar "sim"?

## Passo 3 — Rodar

```bash
node scripts/mirofish/simulate.mjs --idea <slug> --rounds 10 --timeout 220
```

O script manda o dossiê como semente, monta o grafo, prepara os agentes, roda a simulação e baixa o
relatório para `ideas/<slug>/simulation/report.md`. Os ids ficam no `run.json`.

| Código de saída | O que fazer |
| --- | --- |
| 0 | Siga para o passo 4 |
| 1 | Falha no meio. Rode de novo com `--resume`, uma vez; se falhar de novo, termine com `failed` e a mensagem do script |
| 2 | MiroFish fora do ar. Pule a simulação com esse motivo (veja o modo board acima); fora do board, diga também como subir: `docker compose -f tools/mirofish/docker-compose.yml up -d` |
| 3 | Entrada errada (slug ou `requirement.md`). Corrija e rode de novo |

Nunca passe de 20 rodadas (política, seção 6). Com o modelo local a rodada leva minutos: o `--timeout`
fica abaixo dos 240 minutos da etapa no board.

## Passo 4 — Escrever `ideas/<slug>/simulation.md`

Leia o `report.md` e escreva em português:

```markdown
---
etapa: simulate
veredito: continue | pivot | kill
variante: <id, só no pivot>
simulada: sim | não
data: AAAA-MM-DD
motivo: <no kill, ou por que foi pulada>
resumo: <uma ou duas frases, até 280 caracteres: o que a etapa concluiu e o número que importa>
---

# Simulação: <nome de trabalho>

> **Etapa:** Simulação (`/simulate`) · **Resultado:** <Aprovada, Aprovada com ajuste ou Reprovada> · <AAAA-MM-DD>
>
> <o resumo do frontmatter>
>
> **Próximo passo:** <o que a próxima etapa faz com isto, ou a pergunta em aberto>

> Reação de agentes simulados pelo MiroFish. Não mede demanda: use para objeções e linguagem.

## Pergunta
## Como o público reagiu
## Preço
## Objeções mais repetidas
## Segmentos
## O que virou um "não" em "sim"
## Impacto no scorecard
| Critério | Nota da triagem | O que a simulação sugere |
## Execução
Rodadas, ações e os ids do `run.json`.
## Decisões tomadas sem você
```

O veredito é `continue` quase sempre: quem revisa a nota é o `/decide`. `kill` só cabe quando a persona
principal recusa o preço planejado e nenhuma objeção dá para resolver dentro do MVP. Antes, teste variantes
nos eixos "como cobra" e "o que soma" (política, seção 7) e grave o `variants.md`. Se uma variante passar, ela
vira pergunta, com a variante recomendada (política, seção 5); com a resposta, o veredito é `pivot`, com
`variante: <id>`. Sem variante que passe, `kill`, e o motivo cita a melhor delas. Com `kill` ou `pivot`,
grave também o `lesson.md` (política, seção 9).

Passe o `simulation.md` pela `humanizer` antes de salvar, se ela existir.

## Pronto quando

O `simulation.md` existe, como simulação feita ou pulada com motivo, e, quando simulada, o `report.md` e o
`run.json` estão em `ideas/<slug>/simulation/`.
