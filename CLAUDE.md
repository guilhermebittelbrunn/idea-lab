# idea-lab

Motor de prototipação: leva uma ideia até um dossiê aprovado (validação, preço, nicho, SEO, mercados, marca
e telas) antes de existir repositório. Não tem app, deploy nem Firebase: só comandos, skills, o
`board.yml` e os dossiês. É importado no agent-board como mais um board.

Responda em português. Arquivos em português normal; estilo comprimido (`caveman`) só na conversa.

## Regras sempre em contexto

- [`.claude/idea-policy.md`](.claude/idea-policy.md): scorecard, gates, veredito e ideia morta. O que
  está lá não vira pergunta.
- [`.claude/rules/board-mode.md`](.claude/rules/board-mode.md): vale quando o comando recebe
  `--board <card-id>` ou `--board local`.
- [`.claude/rules/git-commits.md`](.claude/rules/git-commits.md),
  [`.claude/rules/code-comments.md`](.claude/rules/code-comments.md) e
  [`.claude/rules/writing-skills.md`](.claude/rules/writing-skills.md), com os ajustes abaixo.

### Ajustes às regras que vêm do core

Essas três regras são copiadas do `next-boilerplate` pelo `scripts/sync-skills.mjs` e sobrescritas a cada
sync. O que muda aqui fica neste arquivo, não nelas:

- **Branch:** `idea/<slug>`, nomeada pelo board (`branchPattern`). Fora do board, use o mesmo padrão.
  Nenhum commit na `main`.
- **Escopos de commit:** `ideas` (dossiês), `claude` (comandos, skills, regras,
  política), `scripts` (sync, kickoff e cliente do MiroFish), `tools` (`tools/mirofish/`), `kanban`
  (`.kanban/`). Ex.: `docs(ideas): add triage for <slug>`.
- **Agentes do core:** o `estrategista-produto` vem no sync só porque o `specAuthoring.agent` do
  `board.yml` precisa de um nome. O board mostra esse nome na linha do tempo do card, mas o runner não
  carrega o agente, e nenhum comando daqui o aciona: o `/idea` roda no loop principal. As regras dele
  sobre `specs/` e "genérico no core" não valem neste repositório.

### Ajustes à regra do modo board

A [`board-mode.md`](.claude/rules/board-mode.md) vem do kit do agent-board e é trocada inteira a cada
`node kit/apply.mjs <idea-lab> --update`, por isso foi escrita para repositórios de software. O que muda aqui
fica neste arquivo:

- **Foco e validação local:** o argumento que sobra é o slug da ideia. Sem servidor `kanban`
  (`claude -p "/triage <slug> --board local"`), respostas em `ideas/<slug>/board/inbox.md` e perguntas e relatório
  em `ideas/<slug>/board/outbox.md`.
- **Política:** onde a regra fala em `.claude/cycle-policy.md`, aqui vale a
  [`idea-policy.md`](.claude/idea-policy.md), inclusive na escada de decisão dentro de um ciclo.
- **Branch:** `idea/<slug>`, nomeada pelo board. Onde a regra diz "Análise", aqui são o `/idea` e o `/triage`
  que criam a branch a partir da base quando ela ainda não existe.
- **`main` em toda etapa:** a regra traz a base para a branch do card só no `/develop`, no `/review` e no
  `/test`. Aqui toda etapa faz isso, logo depois do `git pull --ff-only`: `git fetch origin main` e
  `git merge --no-edit origin/main`, com o mesmo tratamento de conflito da regra. É o que leva uma política nova
  às ideias que já estão no board. O texto do comando é lido quando a sessão começa, então uma mudança no comando
  só vale a partir da rodada seguinte.
- **Conflito trivial:** não há índice compartilhado. Cada etapa só grava em `ideas/<slug>/`, então duas ideias
  nunca disputam um arquivo. Conflito em `ideas/PORTFOLIO.md` ou `ideas/LESSONS.md` vem de uma branch anterior a
  essa regra: fique com a versão da `main`, apague o `PORTFOLIO.md` e passe a linha da ideia para o
  `ideas/<slug>/outcome.md` (formato no passo 9 do `/graduate`).
- **Commits por etapa:** no lugar de "Análise, Develop, Review, Test", cada etapa commita os arquivos que grava
  em `ideas/<slug>/` (tabela "Fluxo"), em `docs(ideas): ...`; correção de etapa anterior vai em commit novo. A
  Graduação commita o `ideas/<slug>/outcome.md`; o fork é outro repositório, com a PR dele.
- **PR:** quem abre a PR é o board, na coluna Graduação (onde a regra diz "Aguardando PR"). No
  `/resolve-conflicts`, "o comando principal da etapa" é o `/graduate`, não o `/observe`.
- **Mercados:** toda etapa olha os mercados-alvo da ideia (pt, en e es por padrão), não só o Brasil, e a
  receita sai em dólar com reais ao lado (política, seção 10).
- **Respostas escritas:** uma resposta escrita no board que pede algo além das opções (outro idioma, mais nomes,
  outro público) é instrução: a etapa faz o que ela pede nesta rodada e, se ainda houver escolha, pergunta de
  novo (política, seção 5).
- **Arquivos das etapas:** todo `.md` de etapa abre com o bloco "Resumo" e traz `resumo` no frontmatter
  (política, seção 11). A etapa liga com `attach_artifact` o arquivo dela e os de apoio que a pessoa precisa ver
  para aprovar, com o `resumo` no `summary`.
- **Ideia reprovada:** o veredito `kill` vira a pergunta "Descartar, lapidar e triar de novo, seguir mesmo
  assim ou seguir com a versão alternativa" (`ask` e `needs_input`; lapidar só na Triagem, com nota de 21 a 24),
  e o card espera na coluna da etapa. Com a resposta, a etapa aplica a decisão sem refazer a análise (política,
  seção 3); lapidar é a exceção, que refaz a triagem sobre a versão nova (seção 13). "Descartar" encerra com `outcome: discarded`, com o motivo na
  primeira linha do `summary` (até 300 caracteres): o `.kanban/board.yml` manda o card para a Graduação antes de
  Descartados (`discard.via: graduate`), o `/graduate` grava o `outcome.md` e confere a lição, e a PR leva tudo para a
  `main`. Num ciclo, descarta direto e registra a decisão em "Para revisar". `pivot` continua `success`.
  Arrastar ou aprovar um card depois de um `kill` vale como "Seguir mesmo assim": a etapa seguinte troca o
  veredito e trabalha normalmente.

## Fluxo

Cada card é uma ideia, cada coluna é uma etapa, e cada etapa grava um arquivo em `ideas/<slug>/`.

| Coluna | Comando | Grava | Pergunta |
| --- | --- | --- | --- |
| Rascunhos | `/idea` | `idea.md` (sem slug, na aba Descobertas: propostas de ideias) | nome visível, público ambíguo |
| Triagem (gate A) | `/triage` | `triage.md`, `variants.md`, `founder/`; com lapidação, `refine.md` | o que fazer com uma ideia reprovada |
| Mercado | `/market` | `market.md`, `kickoff.json` (público) | mercados de lançamento, se houver empate |
| Monetização | `/monetize` | `pricing.md`, `founder/numbers.json`, `founder/cfo.md`, `kickoff.json` (cobrança) | modelo de cobrança |
| SEO | `/seo` | `seo.md` | nada |
| Marca | `/brand` | `brand.md`, `kickoff.json` (`brand`) | escolha do nome |
| Telas (gate B) | `/screens` | `kickoff.json` (domínio e telas), documentos gerados, `screens/` (HTML e print de cada tela), `screens-review.md` | nada; manda os prints ao card |
| Simulação | `/simulate` | `simulation.md`, `simulation/` (pergunta, relatório e ids do MiroFish) | nada; pula quando a política manda |
| Decisão (gate C) | `/decide` | `decision.md` | nada |
| Graduação | `/graduate` | fork novo com o backlog do MVP e da entrega, `outcome.md` | nome, dono e modo de uso (um domínio ou dois) |

Todo comando lê primeiro o veredito mais recente do dossiê (política, seção 3). Ideia morta não gasta
trabalho, com uma exceção: a que reprovou na Triagem com nota de 21 a 24 é lapidada antes de ir para o arquivo
(política, seção 13). No terminal, `/refine` lista essas ideias e `/refine <slug>` lapida uma.

O que uma pessoa lê no board (resumo da etapa, bloco "Resumo", perguntas) vem em palavras: "Aprovada",
"Aprovada com ajuste", "Reprovada" e a nota de 35 com o mínimo. Os termos do motor ficam no frontmatter
(política, seção 14).

## Onde fica cada coisa

| Caminho | O que é |
| --- | --- |
| `.kanban/board.yml` | Contrato com o agent-board (schema em `packages/kanban-contract/src/boardConfig.ts` de lá) |
| `.kanban/setup.sh` | Setup do ambiente de nuvem: só confere Node, Python e `gh` |
| `.claude/commands/` | Os nove comandos e o `/resolve-conflicts` do kit |
| `.claude/skills/` | Skills copiadas do core (`founder-*`, pesquisa, SEO, copy, `frontend-design`, `ui-ux-pro-max`, `brainstorming`, `caveman`) e as de design do agent-board (`hallmark`, `anti-ui-slop`, `design-taste-frontend`, `web-design-guidelines`) |
| `.claude/core-stack.md` | O que o core já entrega, o que se constrói e o que fica fora; base da nota de Tamanho do MVP |
| `core/` | Cópia de `ARCHITECTURE.md`, `DESIGN.md` e `PAYMENTS.md` do core, com o commit em `core/COMMIT`; não edite, rode o sync |
| `scripts/sync-skills.mjs` | Traz skills, o agente, as regras, o `scripts/kickoff/` e os docs de `core/` do core, e as skills de design do agent-board |
| `scripts/check-ideas.mjs` | Confere links, JSON, lições e resultados; roda à mão, porque o repositório não tem CI (o board mergeia sem check: `requireChecks: false`) |
| `scripts/new-product-repo.sh` | Cria o repositório do produto com `main` e `production` a partir do core; quem roda é a pessoa, na Graduação |
| `scripts/ideas-index.mjs` | Junta o portfólio e as lições a partir das pastas das ideias; não grava nada |
| `scripts/screens/capture.mjs` | Tira o print de cada tela HTML com o Chrome da máquina; o `/screens` usa |
| `scripts/kickoff/` | Cópia do gerador do `kickoff.json` do core; roda só com Node |
| `scripts/mirofish/simulate.mjs` | Cliente do MiroFish: manda o dossiê, roda a simulação e baixa o relatório |
| `tools/mirofish/` | MiroFish-Offline local: `setup.sh`, `docker-compose.yml` (MiroFish + Neo4j) e `.env.example`; o código do fork fica em `src/`, fora do git |
| `ideas/<slug>/` | Dossiê de uma ideia |
| `ideas/<slug>/outcome.md` | Resultado da ideia (a linha dela no portfólio); o `/graduate` grava |
| `ideas/<slug>/lesson.md` | Lição de uma ideia que reprovou ou virou `pivot`; a etapa do veredito grava |
| `ideas/LESSONS.md` | Tabela de padrões das lições; nenhuma etapa edita, muda só numa PR própria |

## Caminhos das skills `founder-*`

As skills leem e gravam em `founder/` na raiz. Aqui a pasta de cada ideia é `ideas/<slug>/founder/`: onde a
skill disser `founder/X`, use `ideas/<slug>/founder/X`. Rode os scripts sempre a partir da raiz do
repositório e com o caminho inteiro. Os sub-agentes do painel gravam as respostas onde o `--dir` mandar,
então esse caminho tem de partir da raiz. Os scripts só usam a biblioteca padrão do Python 3.

```bash
F=ideas/<slug>/founder
S=.claude/skills

# Painel rápido da triagem (20 compradores). O --dir vem antes do subcomando.
python3 $S/founder-consumer/panel.py --dir $F/panel-quick init --customer $F/customer.json --pitch $F/pitch.md --n 20
python3 $S/founder-consumer/panel.py --dir $F/panel-quick prompts
python3 $S/founder-consumer/panel.py --dir $F/panel-quick check
python3 $S/founder-consumer/panel.py --dir $F/panel-quick tally --out $F/panel-quick/results.md

# Painel completo do /market (100 compradores), em outra pasta para não misturar respostas
python3 $S/founder-consumer/panel.py --dir $F/panel init --customer $F/customer.json --pitch $F/pitch.md
# ...depois prompts, check e tally com --dir $F/panel

python3 $S/founder-pricing/van_westendorp.py $F/panel/answers --out $F/pricing-curve.md   # /monetize
python3 $S/founder-cfo/unit_economics.py $F/numbers.json --out $F/cfo.md                  # /monetize
python3 $S/founder-plan/compile.py --dir $F                                               # /decide
```

O painel rápido fica em `panel-quick/` porque o `init` de um painel novo na mesma pasta deixaria as
respostas antigas lá, e o `tally` misturaria as duas rodadas. O `compile.py` e o `van_westendorp.py` leem
o painel completo, em `panel/`.

Antes do commit de qualquer etapa, confira se apareceu uma pasta `founder/` na raiz do repositório. Se
apareceu, mova o conteúdo para `ideas/<slug>/founder/` e diga isso no relatório da etapa.

## Comandos úteis

```bash
node scripts/sync-skills.mjs [core] [--board agent-board]   # padrão: ~/.worktrees/<repo>-main
node scripts/check-ideas.mjs                          # links, JSON, lições e resultados; rode antes de uma PR
node scripts/ideas-index.mjs                          # portfólio e lições, juntados das pastas das ideias
node scripts/screens/capture.mjs ideas/<slug>/screens # print de cada tela HTML, com o Chrome da máquina
KICKOFF_PRODUCT_DIR=ideas/<slug> node scripts/kickoff/server.mjs --render   # regenera os .md do kickoff
KICKOFF_PRODUCT_DIR=ideas/<slug> node scripts/kickoff/server.mjs            # formulário em localhost:3010
node --test scripts/kickoff/__tests__/*.test.mjs     # testes do gerador
claude -p "/triage <slug> --board local"             # roda uma etapa sem o board
claude -p "/refine"                                   # lista as ideias que reprovaram com nota de 21 a 24
tools/mirofish/setup.sh                                       # baixa o fork e os modelos do Ollama
docker compose -f tools/mirofish/docker-compose.yml up -d --build   # sobe MiroFish (API 5001, interface 3020) e Neo4j
node scripts/mirofish/simulate.mjs --idea <slug> --rounds 10 # o que o /simulate roda
```

## Proibido aqui

- Criar repositório de produto sem veredito `graduate` e aprovação da Decisão. Quem cria é a pessoa, com o
  `scripts/new-product-repo.sh`, quando a Graduação pede.
- Firebase, Vercel, domínio registrado ou qualquer serviço pago.
- Editar as skills, o agente ou as regras copiadas do core: a mudança some no próximo sync. Mude no core,
  ou registre o ajuste neste arquivo.
