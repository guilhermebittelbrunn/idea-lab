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
  gB -- passa --> decide["⚖️ Decisão<br/>/decide"]
  decide --> gC{"Gate C"}
  gC -- graduate --> graduate["🎓 Graduação<br/>/graduate"]
  graduate --> fork(["Fork do next-boilerplate"])
  gA -- não passa --> archive[("🗄️ Arquivo<br/>PORTFOLIO.md")]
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
| 📱 Telas · gate B | `/screens` | Gerador do kickoff, Claude Design | `kickoff.json`, `SCREENS.md`, `DESIGN-PROMPT.md`, `screens/`, `screens-review.md` | As telas, até chegarem |
| ⚖️ Decisão · gate C | `/decide` | `founder-plan`, `idea-policy.md` | `decision.md` | — |
| 🎓 Graduação | `/graduate` | `gh`, kit do agent-board | Fork novo, `PORTFOLIO.md` | Nome e dono do repositório |

Os três gates esperam aprovação no board. O resto roda sozinho e só pergunta o que é decisão de produto.

## ⚖️ Política

As regras que decidem sem perguntar ficam em [`.claude/idea-policy.md`](.claude/idea-policy.md). Em
resumo:

<table>
<tr><td valign="top" width="50%">

**📊 Scorecard**

Cinco critérios de 1 a 5. A ideia passa com **18 de 25** ou mais, sem nenhum critério em 1. Nota sem
evidência (URL com data, número do painel ou arquivo do dossiê) vale 1.

- Demanda
- Disposição a pagar
- Aquisição barata
- Tamanho do MVP
- Encaixe no portfólio

</td><td valign="top" width="50%">

**🚦 Gates**

- **A · Triagem:** o conselho não vota "pass", alguém já cobra pelo problema ou há demanda de busca, e o MVP
  cabe no core em até 3 semanas.
- **B · Telas:** até 8 telas, cada uma aprovada no gate de design do core.
- **C · Decisão:** o plano não sai "Incomplete", a margem por venda é positiva e a nota passa do corte.

</td></tr>
</table>

Cada arquivo de etapa começa com um frontmatter com o veredito (`continue`, `kill` ou `graduate`). Um
`kill` em qualquer etapa encerra a ideia.

## 🗂️ Estrutura

```
idea-lab/
├─ .kanban/board.yml          colunas, comandos e gates do board
├─ .claude/
│  ├─ commands/               /idea /triage /market /monetize /seo /brand /screens /decide /graduate
│  ├─ idea-policy.md          scorecard, gates, veredito
│  ├─ rules/                  board-mode, commits, comentários, escrita
│  ├─ agents/                 copiado do core
│  └─ skills/                 copiadas do core
├─ scripts/
│  ├─ sync-skills.mjs         traz skills, regras e o gerador do kickoff do core
│  └─ kickoff/                gerador do kickoff.json
└─ ideas/
   ├─ PORTFOLIO.md            índice de todas as ideias
   └─ <slug>/                 dossiê de uma ideia
```

<details>
<summary>📁 Dentro de um dossiê</summary>

```
ideas/<slug>/
├─ idea.md  triage.md  market.md  pricing.md  seo.md  brand.md  decision.md
├─ kickoff.json  SCREENS.md  DESIGN-PROMPT.md  screens-review.md
├─ screens/      telas exportadas do Claude Design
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
| Checkout da `main` do next-boilerplate | Sync das skills e base do fork |

```bash
git -C ~/next-boilerplate worktree add --detach ~/.worktrees/next-boilerplate-main origin/main
```

### 📋 Junto com o agent-board

1. Dê ao GitHub App do agent-board acesso a este repositório.
2. Importe o repositório pela tela de importação do agent-board. O `.kanban/board.yml` define as colunas.
3. Crie um card em Rascunhos com a ideia em texto livre e anexos, se tiver.
4. Aprove os gates A, B e C quando o card parar neles. A Graduação abre a PR do dossiê, e o merge arquiva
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

## 🎓 Do idea-lab para o next-boilerplate

Com veredito `graduate` e a Decisão aprovada, o `/graduate` cria o repositório do produto a partir da
`main` do next-boilerplate, com o core como `upstream`, e copia o dossiê para onde as ferramentas do core
já procuram:

| No idea-lab (`ideas/<slug>/`) | No fork | Quem usa |
| --- | --- | --- |
| `kickoff.json` | `docs/product/kickoff.json` | `pnpm kickoff` e `/kickoff` |
| `screens/` | `docs/product/screens/` | `/kickoff`, que anota cada tela na spec dela |
| `founder/` | `founder/` | As skills `founder-*` do fork |
| `idea.md`, `triage.md`, `market.md`, `pricing.md`, `seo.md`, `brand.md`, `decision.md` | `docs/product/research/` | `/kickoff` e as specs da landing, do SEO, dos preços e da marca |

No fork, o `/kickoff --specs` gera o backlog do MVP, e o produto entra no agent-board como um board novo.
A cópia do dossiê que fica aqui é o registro do momento da decisão; a do fork muda junto com o produto.

## 🔁 Sincronizar com o core

As skills, o agente, três regras e o gerador do kickoff vêm do next-boilerplate. Para trazer a versão mais
recente:

```bash
git -C ~/.worktrees/next-boilerplate-main fetch origin
git -C ~/.worktrees/next-boilerplate-main checkout --detach origin/main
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
- Não escreve código de produto: isso começa no fork, com o `/kickoff --specs`.

## 📚 Documentação

| Arquivo | O que tem |
| --- | --- |
| [`CLAUDE.md`](CLAUDE.md) | Mapa para os agentes, ajustes às regras do core e os comandos dos scripts `founder-*` |
| [`.claude/idea-policy.md`](.claude/idea-policy.md) | Scorecard, gates, veredito e o que os comandos decidem sozinhos |
| [`.claude/commands/`](.claude/commands/) | Os nove comandos do pipeline |
| [`.kanban/board.yml`](.kanban/board.yml) | Contrato com o agent-board |
| [`ideas/PORTFOLIO.md`](ideas/PORTFOLIO.md) | Índice de todas as ideias |
