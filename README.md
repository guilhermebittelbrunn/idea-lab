<div align="center">

# 🧪 idea-lab

**Motor de prototipação: a ideia vira um dossiê aprovado antes de virar repositório.**<br/>
Cada ideia passa por triagem, mercado, preço, SEO, marca e telas. As que sobrevivem nascem como fork do
next-boilerplate, com o `/kickoff` já preenchido. As outras ficam no arquivo, com o motivo registrado.

<p align="center">
  <a href="https://code.claude.com/docs"><img src="https://img.shields.io/badge/Claude%20Code-agentes-D97757?logo=anthropic&amp;logoColor=white" alt="Claude Code" height="20"></a>
  <a href="https://github.com/guilhermebittelbrunn/agent-board"><img src="https://img.shields.io/badge/agent--board-orquestrador-111827" alt="agent-board" height="20"></a>
  <a href="https://github.com/guilhermebittelbrunn/next-boilerplate"><img src="https://img.shields.io/badge/next--boilerplate-kickoff.json-000000" alt="next-boilerplate" height="20"></a>
  <img src="https://img.shields.io/badge/Node-22-339933?logo=nodedotjs&amp;logoColor=white" alt="Node 22" height="20">
  <img src="https://img.shields.io/badge/Python-3%20stdlib-3776AB?logo=python&amp;logoColor=white" alt="Python 3, biblioteca padrão" height="20">
</p>

[🧭 Ecossistema](#-onde-ele-se-encaixa) ·
[🔄 Pipeline](#-o-pipeline) ·
[⚡ Começando](#-começando) ·
[🐟 Simulação](#-simulação-com-mirofish) ·
[⚖️ Política](#️-política) ·
[📚 Documentação](#-documentação)

</div>

---

> [!NOTE]
> Aqui não há app, deploy nem banco de dados. O repositório guarda os comandos que os agentes rodam, as
> skills que eles usam, a política que decide sem perguntar e os dossiês das ideias.

## 📑 Sumário

- [🧭 Onde ele se encaixa](#-onde-ele-se-encaixa)
- [🔄 O pipeline](#-o-pipeline)
- [⚖️ Política](#️-política)
- [🗂️ Estrutura](#️-estrutura)
- [⚡ Começando](#-começando)
- [🐟 Simulação com MiroFish](#-simulação-com-mirofish)
- [🎓 Do idea-lab para o next-boilerplate](#-do-idea-lab-para-o-next-boilerplate)
- [🔁 Sincronizar com o core](#-sincronizar-com-o-core)
- [🌿 Branches e commits](#-branches-e-commits)
- [🚫 O que este repositório não faz](#-o-que-este-repositório-não-faz)
- [📚 Documentação](#-documentação)

---

## 🧭 Onde ele se encaixa

O idea-lab fica entre o agent-board, que executa as etapas, e o next-boilerplate, que fornece as skills e
recebe as ideias aprovadas.

```mermaid
flowchart LR
  subgraph core["🧱 next-boilerplate"]
    main["main do core<br/>skills founder-*, SEO e design<br/>gerador do kickoff.json"]
    fork["Fork do produto<br/>docs/product/ e founder/"]
  end
  subgraph lab["🧪 idea-lab"]
    cmds["Comandos, skills<br/>e idea-policy"]
    dossier["ideas/slug/<br/>dossiê da ideia"]
  end
  subgraph board["📋 agent-board"]
    b1["Board do idea-lab"]
    b2["Board do produto"]
  end
  main -- sync-skills --> cmds
  b1 -- dispara as etapas --> cmds
  cmds -- grava --> dossier
  dossier -- /graduate --> fork
  fork -- importado como board novo --> b2
```

| Repositório | Papel | O que dá ao idea-lab |
| --- | --- | --- |
| 🧱 [next-boilerplate](https://github.com/guilhermebittelbrunn/next-boilerplate) | Core de todos os produtos | Skills, regras e o gerador do `kickoff.json`, pelo sync. É a base de todo fork graduado |
| 📋 [agent-board](https://github.com/guilhermebittelbrunn/agent-board) | Orquestrador | Colunas, cards, perguntas, aprovação dos gates e o runner que executa cada etapa |
| 🧪 idea-lab | Motor de prototipação | Comandos, política e os dossiês das ideias |

O idea-lab entra no agent-board como mais um board, com o mesmo Firebase, o mesmo runner e o mesmo GitHub
App dos outros. Não precisa de infraestrutura própria.

## 🔄 O pipeline

Cada card do board é uma ideia, e cada coluna é uma etapa. Toda etapa começa lendo o veredito das
anteriores: quando uma ideia morre, as seguintes não gastam trabalho com ela.

```mermaid
flowchart TD
  idea["✍️ Captura<br/>/idea"] --> triage["🔎 Triagem<br/>/triage"]
  triage --> gA{"Gate A"}
  gA -- passa --> market["🌍 Mercado<br/>/market"]
  market --> monetize["💰 Monetização<br/>/monetize"]
  monetize --> seo["📈 Aquisição e SEO<br/>/seo"]
  seo --> brand["🎨 Marca<br/>/brand"]
  brand --> screens["📱 Telas<br/>/screens"]
  screens --> gB{"Gate B"}
  gB -- passa --> simulate["🐟 Simulação<br/>/simulate · quando vale"]
  simulate --> decide["⚖️ Decisão<br/>/decide"]
  decide --> gC{"Gate C"}
  gC -- graduate --> graduate["🎓 Graduação<br/>/graduate"]
  graduate --> fork(["Fork do next-boilerplate"])
  gA -- não passa --> archive[("🗄️ Arquivo<br/>outcome.md")]
  gB -- não passa --> archive
  gC -- kill --> archive
```

| Coluna | Comando | Ferramentas | Grava em `ideas/<slug>/` | Pergunta |
| --- | --- | --- | --- | --- |
| ✍️ Rascunhos | `/idea` | `brainstorming` | `idea.md` | Nome visível, público ambíguo |
| 🔎 Triagem · gate A | `/triage` | `founder-board`, `founder-competitors`, `founder-consumer --quick`, busca na web | `triage.md`, `founder/` | — |
| 🌍 Mercado | `/market` | `founder-consumer`, `market-research` | `market.md` | Países, se houver empate |
| 💰 Monetização | `/monetize` | `founder-pricing`, `founder-offer`, `founder-cfo` | `pricing.md`, `founder/numbers.json`, `founder/cfo.md` | Modelo de cobrança |
| 📈 SEO | `/seo` | `founder-marketing`, `seo-audit`, `ai-seo`, `copywriting` | `seo.md` | — |
| 🎨 Marca | `/brand` | `founder-brand`, `frontend-design`, `ui-ux-pro-max` | `brand.md` | Escolha do nome |
| 📱 Telas · gate B | `/screens` | Gerador do kickoff, `frontend-design`, Chrome da máquina | `kickoff.json`, `SCREENS.md`, `DESIGN-PROMPT.md`, `screens/`, `screens-review.md` | — (desenha as telas e manda os prints ao card) |
| 🐟 Simulação | `/simulate` | MiroFish local, pelo `scripts/mirofish/simulate.mjs` | `simulation.md`, `simulation/` | — (pula quando a política manda) |
| ⚖️ Decisão · gate C | `/decide` | `founder-plan`, `idea-policy.md` | `decision.md` | — |
| 🎓 Graduação | `/graduate` | `gh`, kit do agent-board | Fork novo com backlog, `outcome.md` | Nome, dono e modo de uso |

Os três gates esperam aprovação no board. O resto roda sozinho e só pergunta o que é decisão de produto.

## ⚖️ Política

As regras que decidem sem perguntar ficam em [`.claude/idea-policy.md`](.claude/idea-policy.md). Em
resumo:

<table>
<tr><td valign="top" width="50%">

**📊 Scorecard**

Sete critérios de 1 a 5. A ideia passa com **25 de 35** ou mais, sem nenhum critério em 1. Nota sem
evidência (URL com data, número do painel ou arquivo do dossiê) vale 1. Sinais indiretos com fonte valem
até 3, e o Tamanho do MVP sai da conta da [`core-stack.md`](.claude/core-stack.md).

- Demanda
- Disposição a pagar
- Aquisição barata
- Tamanho do MVP
- Encaixe no portfólio
- Potencial de receita
- Operação enxuta

Antes de reprovar, a etapa testa variantes (outro comprador, mercado, cobrança ou produto em volta, e uma que
combina os dois melhores) e grava o `variants.md`. Uma variante que passa vira `pivot`. Uma ideia que reprova na
Triagem com nota de 21 a 24 pode ser lapidada: a etapa procura evidência e versões que subam os dois critérios
mais baixos, grava o `refine.md` e tria de novo. Todo `kill` e `pivot` grava um `lesson.md`, que o
`/idea` e a aba Descobertas leem, e a Graduação grava o `outcome.md`. Nenhuma etapa grava fora da pasta da ideia.

Toda ideia é avaliada para os mercados-alvo, não só para o Brasil: pt, en e es por padrão. Concorrência, preço,
SEO e marca saem por mercado, e a receita é contada em dólar, com reais ao lado.

</td><td valign="top" width="50%">

**🚦 Gates**

- **A · Triagem:** a maioria do conselho não vota "pass", alguém já cobra pelo problema ou há demanda de
  busca, o MVP cabe no core em até 3 semanas, e numa área regulada o modelo, o canal e a promessa são
  permitidos.
- **B · Telas:** até 8 telas, cada uma aprovada no gate de design do core.
- **C · Decisão:** o plano não sai "Incomplete", a margem por venda é positiva e a nota passa do corte.

</td></tr>
</table>

Cada arquivo de etapa começa com um frontmatter com o veredito (`continue`, `pivot`, `kill` ou `graduate`). Um
`kill` em qualquer etapa encerra a ideia. No board, o resultado aparece em palavras:

| Frontmatter | No board |
| --- | --- |
| `continue` | Aprovada |
| `pivot` | Aprovada com ajuste (segue uma versão alternativa) |
| `kill` | Reprovada |
| `graduate` | Aprovada para virar produto |
| FUND, FUND IF, PASS (conselho) | investiria, investiria com condições, não investiria |

## 🗂️ Estrutura

```
idea-lab/
├─ .kanban/board.yml          colunas, comandos e gates do board
├─ .claude/
│  ├─ commands/               /idea /triage /refine /market /monetize /seo /brand /screens /decide /graduate
│  ├─ idea-policy.md          scorecard, gates, veredito, variantes, área regulada
│  ├─ core-stack.md           o que o core entrega; base do Tamanho do MVP
│  ├─ rules/                  board-mode, commits, comentários, escrita
│  ├─ agents/                 copiado do core
│  └─ skills/                 do core, e as de design do agent-board
├─ scripts/
│  ├─ sync-skills.mjs         traz skills, regras, o gerador do kickoff e os docs do core (e as de design do board)
│  ├─ ideas-index.mjs         portfólio e lições, juntados das pastas das ideias
│  ├─ kickoff/                gerador do kickoff.json
│  └─ mirofish/simulate.mjs   cliente do MiroFish usado pelo /simulate
├─ core/docs/                 cópia de ARCHITECTURE, DESIGN e PAYMENTS do core (commit em core/COMMIT)
├─ tools/mirofish/            setup.sh, docker-compose.yml e .env.example do MiroFish-Offline
└─ ideas/
   ├─ LESSONS.md              tabela de padrões das lições; nenhuma etapa edita
   └─ <slug>/                 dossiê de uma ideia
```

<details>
<summary>📁 Dentro de um dossiê</summary>

```
ideas/<slug>/
├─ idea.md  variants.md  lesson.md  triage.md  market.md  pricing.md  seo.md  brand.md  simulation.md  decision.md  outcome.md
├─ kickoff.json  SCREENS.md  DESIGN-PROMPT.md  screens-review.md
├─ screens/      HTML e print de cada tela, desenhados pelo /screens
├─ simulation/   pergunta, relatório e ids da simulação do MiroFish
├─ founder/      saída das skills founder-* (painéis, números, plano)
├─ research/     notas de pesquisa, com fonte e data
└─ board/        inbox.md e outbox.md do modo local
```

</details>

## ⚡ Começando

### Pré-requisitos

| Ferramenta | Para quê |
| --- | --- |
| Claude Code | Roda os comandos |
| Node 22 | Gerador do `kickoff.json` |
| Python 3 | Scripts das skills `founder-*` (só biblioteca padrão) |
| `gh` com escopo `repo` | Só o `/graduate` |
| Docker e Ollama | Só o `/simulate`, que usa o MiroFish-Offline (veja os requisitos de memória) |
| Checkout da `main` do next-boilerplate | Sync das skills e base do fork |

```bash
git -C ~/next-boilerplate worktree add --detach ~/.worktrees/next-boilerplate-main origin/main
```

### 📋 Junto com o agent-board

1. Dê ao GitHub App do agent-board acesso a este repositório.
2. Importe o repositório pela tela de importação do agent-board. O `.kanban/board.yml` define as colunas.
3. Crie um card em Rascunhos com a ideia em texto livre e anexos, se tiver.
4. Aprove os gates A, B e C quando o card parar neles. A Graduação abre a PR de partida no repositório do produto, e o merge arquiva
   a ideia na `main`.

### 💻 Sozinho, no terminal

Numa sessão normal do Claude Code, os comandos funcionam de forma interativa:

```text
/idea app-de-agendamento um app para salões marcarem horário pelo WhatsApp
/triage app-de-agendamento
```

Para rodar sem ninguém no teclado, use o modo local da regra do board. As perguntas e os relatórios vão
para `ideas/<slug>/board/outbox.md`, e as respostas entram em `ideas/<slug>/board/inbox.md`:

```bash
claude -p "/idea <slug> --board local"
claude -p "/triage <slug> --board local"
# e assim por diante, até /decide
```

## 🐟 Simulação com MiroFish

A etapa Simulação coloca a ideia diante de uma multidão de agentes do
[MiroFish-Offline](https://github.com/nikmcfly/MiroFish-Offline), que reagem em redes simuladas parecidas
com Twitter e Reddit. Do relatório saem as objeções mais repetidas, a reação ao preço e os segmentos que
respondem melhor. Ela roda entre as Telas e a Decisão, só no runner local, e só quando a política diz que
vale o tempo: nota de triagem no limite, preço acima dos concorrentes ou categoria nova.

O MiroFish-Offline é o fork do [MiroFish](https://github.com/666ghj/MiroFish) que troca a Zep Cloud por
Neo4j e as APIs de LLM pelo Ollama. Tudo roda na sua máquina: sem chave paga, sem conta e sem o dossiê sair
dela.

> [!WARNING]
> É simulação: mostra objeções e linguagem, não mede demanda. Com modelo local, o resultado é mais fraco
> que o de um modelo da nuvem e cada simulação leva de uma a algumas horas.

```mermaid
sequenceDiagram
  participant S as /simulate
  participant C as simulate.mjs
  participant M as MiroFish-Offline (Docker)
  participant O as Ollama (macOS)
  S->>S: escreve simulation/requirement.md, em inglês
  S->>C: node scripts/mirofish/simulate.mjs --idea slug
  C->>M: dossiê como semente + pergunta
  M->>O: grafo no Neo4j, agentes e rodadas
  O-->>M: respostas do modelo local
  C->>M: pede o relatório
  M-->>C: relatório
  C-->>S: simulation/report.md e run.json
  S->>S: resume em simulation.md, em português
```

### Requisitos

| Memória do Mac | Modelo (`LLM_MODEL_NAME`) |
| --- | --- |
| 16 GB | `qwen2.5:7b` |
| 32 GB | `qwen2.5:14b` (padrão do `.env.example`) |
| 64 GB ou mais | `qwen2.5:32b` |

O Neo4j e o Docker usam mais uns 4 GB. Reserve uns 20 GB de disco para os modelos e a imagem.

### Subir

1. Instale o [Ollama](https://ollama.com/download) e o Docker. O Ollama roda direto no macOS, fora do
   Docker, para usar a GPU do Mac.
2. Aumente a janela de contexto do Ollama e reinicie o app dele. Sem isso, os agentes recebem prompts
   cortados:

   ```bash
   launchctl setenv OLLAMA_CONTEXT_LENGTH 16384
   ```

3. Prepare e suba. O `setup.sh` baixa o fork numa versão fixa para `tools/mirofish/src/` (fora do git), cria o
   `.env` e baixa os modelos no Ollama:

   ```bash
   tools/mirofish/setup.sh
   docker compose -f tools/mirofish/docker-compose.yml up -d --build
   curl http://localhost:5001/health   # {"status": "ok", ...}
   ```

| Porta | O que é |
| --- | --- |
| `5001` | API, usada pelo `simulate.mjs` |
| `3020` | Interface do MiroFish. A `3000` fica livre para o agent-board e os apps do next-boilerplate |
| `7474` | Navegador do Neo4j |

### Rodar

- **Pelo board:** a coluna Simulação roda sozinha, com até 4 horas de prazo. Se o MiroFish estiver fora do
  ar, a etapa falha com a instrução de como subir; depois é só clicar em Rodar de novo.
- **No terminal:** `/simulate <slug>` decide se vale; `/simulate <slug> --force` simula mesmo assim.
- **Só o script:** `node scripts/mirofish/simulate.mjs --idea <slug> --rounds 10` (precisa do
  `ideas/<slug>/simulation/requirement.md`). Se parar no meio, `--resume` continua do último passo.

O MiroFish e o MiroFish-Offline são AGPL-3.0. O código do fork é baixado para uma pasta ignorada pelo git e
não entra neste repositório.

## 🎓 Do idea-lab para o next-boilerplate

Com veredito `graduate` e a Decisão aprovada, a Graduação pergunta nome, dono e modo de uso e mostra um comando
(`scripts/new-product-repo.sh`). Você roda o comando, que cria o repositório a partir da `main` do next-boilerplate já
com a `production`, e responde. Esse passo é seu porque o board não deixa nenhum agent dar push em branch protegida.
Depois, o `/graduate` copia o dossiê para onde as ferramentas do core já procuram:

| No idea-lab (`ideas/<slug>/`) | No fork | Quem usa |
| --- | --- | --- |
| `kickoff.json` | `docs/product/kickoff.json` | `pnpm kickoff` e `/kickoff` |
| `screens/` | `docs/product/screens/` | `/kickoff`, que anota cada tela na spec dela |
| `founder/` | `founder/` | As skills `founder-*` do fork |
| `idea.md`, `triage.md`, `market.md`, `pricing.md`, `seo.md`, `brand.md`, `simulation.md`, `decision.md` | `docs/product/research/` | `/kickoff` e as specs da landing, do SEO, dos preços e da marca |

O repositório nasce pronto para desenvolver, numa PR de partida:

- **Backlog:** uma spec por módulo do MVP, já aprovadas, e as cinco da etapa de entrega (segurança, infra,
  qualidade, documentação e políticas legais), que só entram na fila quando o MVP termina.
- **Publicação:** a branch `production` já existe, e a Vercel só faz deploy a partir dela. PR e merge na `main` não
  gastam deploy.
- **Testes:** cada etapa roda só o que a branch mudou (`pnpm test:changed`), e a suíte completa fica com o CI.
- **Board:** o kit atual do agent-board, com o prazo de etapa ajustado.

Mergear a PR aprova o backlog. Depois disso, o produto entra no agent-board como um board novo, com as specs na
ordem das dependências.

A cópia do dossiê que fica aqui é o registro do momento da decisão; a do fork muda junto com o produto.

## 🔁 Sincronizar com o core

As skills, o agente, três regras e o gerador do kickoff vêm do next-boilerplate. Para trazer a versão mais
recente:

```bash
git -C ~/.worktrees/next-boilerplate-main fetch origin
git -C ~/.worktrees/next-boilerplate-main checkout --detach origin/main
git -C ~/.worktrees/agent-board-main fetch origin
git -C ~/.worktrees/agent-board-main checkout --detach origin/main
node scripts/sync-skills.mjs
```

O script sobrescreve o que veio do core, mostra o que mudou e não apaga nada que só existe aqui. Ajustes a
essas cópias ficam no [`CLAUDE.md`](CLAUDE.md), porque o próximo sync desfaria qualquer edição feita
nelas.

## 🌿 Branches e commits

| | Padrão |
| --- | --- |
| Branch de ideia | `idea/<slug>`, nomeada pelo board |
| Manutenção do repositório | Branch própria e PR. Nada direto na `main` |
| Commit | Em inglês, `type(scope): ...`, com os escopos `ideas`, `claude`, `scripts` e `kanban` |

## 🚫 O que este repositório não faz

- Não cria repositório fora do `/graduate`, e no `/graduate` só com veredito `graduate` aprovado na
  Decisão.
- Não usa Firebase, Vercel, domínio registrado nem serviço pago.
- Não escreve código de produto: isso começa no fork, a partir das specs que a Graduação deixa prontas.

## 📚 Documentação

| Arquivo | O que tem |
| --- | --- |
| [`CLAUDE.md`](CLAUDE.md) | Mapa para os agentes, ajustes às regras do core e os comandos dos scripts `founder-*` |
| [`.claude/idea-policy.md`](.claude/idea-policy.md) | Scorecard, gates, veredito e o que os comandos decidem sozinhos |
| [`.claude/commands/`](.claude/commands/) | Os nove comandos do pipeline |
| [`.kanban/board.yml`](.kanban/board.yml) | Contrato com o agent-board |
| [`tools/mirofish/`](tools/mirofish/) | MiroFish-Offline local: `setup.sh`, `docker-compose.yml` e o modelo do `.env` |
| [`ideas/LESSONS.md`](ideas/LESSONS.md) | Tabela de padrões das lições; `node scripts/ideas-index.mjs` junta portfólio e lições |
