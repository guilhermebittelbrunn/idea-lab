# idea-lab

Aqui uma ideia de app vira um dossiê aprovado, ou é descartada, antes de existir qualquer repositório.
Cada ideia passa por validação, mercado, preço, SEO, marca e telas. Só as que sobrevivem viram um fork do
[`next-boilerplate`](https://github.com/guilhermebittelbrunn/next-boilerplate), com o `/kickoff` já
preenchido.

Este repositório não tem app, deploy nem Firebase. Tem os comandos que os agentes rodam, as skills que
eles usam, a política que decide sem perguntar e os dossiês. O agent-board orquestra tudo: o idea-lab é
mais um board dele, com o mesmo Firebase, o mesmo runner e o mesmo GitHub App.

## Por que existe

A meta é viver da receita recorrente de um portfólio de apps simples, feitos por uma pessoa com agentes:

| Meta | Valor |
| --- | --- |
| Renda líquida mensal | R$ 20 mil |
| Prazo | 5 anos (dezembro de 2031) |
| Atenção do Guilherme | até 10 horas por semana, para o portfólio inteiro |

Com 10 horas por semana, nenhum app pode pedir atenção constante, e escolher mal sai caro: cada ideia ruim
que vira código come semanas. O idea-lab existe para que a escolha fique barata e quase toda nas mãos dos
agentes, e para que as ideias fracas morram antes de custar código.

Uma conta de referência, só para dar escala: se cada app graduado render R$ 2 mil líquidos por mês, a meta
pede uns 10 apps no ar. A taxa de graduação e a regra dos 90 dias dizem quantas ideias isso exige.

### Fase atual

Fase 1, o motor. O gate da fase é fechar 10 ideias em 30 dias, com pelo menos 2 graduadas e no máximo 2
horas de atenção por ideia. O placar fica em [`ideas/PORTFOLIO.md`](ideas/PORTFOLIO.md).

## Como funciona

Cada card do board é uma ideia, e cada coluna é uma etapa. Cada etapa grava um arquivo em `ideas/<slug>/`
e começa lendo o veredito das anteriores. Quando uma etapa mata a ideia, as seguintes não gastam trabalho
nela.

```
Rascunhos → Triagem (gate A) → Mercado → Monetização → SEO → Marca → Telas (gate B) → Decisão (gate C) → Graduação
  /idea       /triage           /market   /monetize    /seo   /brand   /screens         /decide            /graduate
```

Os três gates pedem aprovação no board. Todo o resto roda sozinho e só pergunta o que é de produto: o
nome, o modelo de cobrança, os países quando há empate, as telas do Claude Design e o dono do repositório
novo.

As regras de corte (scorecard de 25 pontos com corte em 18, os gates e a regra dos 90 dias) estão em
[`.claude/idea-policy.md`](.claude/idea-policy.md). O mapa completo de comandos e arquivos está no
[`CLAUDE.md`](CLAUDE.md).

## Como rodar

### Pré-requisitos

- Node 22 (gerador do `kickoff.json`) e Python 3 (scripts das skills `founder-*`, só biblioteca padrão).
- `gh` logado com escopo `repo`, só para o `/graduate`.
- Um checkout da `main` do core para o sync:

  ```bash
  git -C ~/next-boilerplate worktree add --detach ~/.worktrees/next-boilerplate-main origin/main
  ```

### Pelo board

1. Dê ao GitHub App do agent-board acesso a este repositório.
2. Crie o board pela tela de importação do agent-board.
3. Crie um card em Rascunhos com a ideia em texto livre e anexos, se tiver.

### Sem o board

Cada etapa roda no terminal com o modo local da regra do board. Perguntas e relatórios vão para
`ideas/<slug>/board/outbox.md`, e as respostas entram em `ideas/<slug>/board/inbox.md`:

```bash
claude -p "/idea <slug> --board local"
claude -p "/triage <slug> --board local"
# e assim por diante, até /decide
```

Sem `--board`, os comandos funcionam de forma interativa, numa sessão normal do Claude Code.

### Manter em dia com o core

As skills, o agente `estrategista-produto`, três regras e o gerador do kickoff vêm do core. Para trazer a
versão mais recente:

```bash
git -C ~/.worktrees/next-boilerplate-main fetch origin
git -C ~/.worktrees/next-boilerplate-main checkout --detach origin/main
node scripts/sync-skills.mjs
```

O script copia por cima o que veio do core, imprime o que mudou e não apaga nada que só existe aqui.
Ajustes a essas cópias ficam no `CLAUDE.md`, porque o próximo sync sobrescreveria qualquer edição feita
nelas.

## O que este repositório não faz

- Não cria repositório, a não ser no `/graduate`, e só com veredito `graduate` aprovado na Decisão.
- Não usa Firebase, Vercel, domínio registrado nem qualquer serviço pago.
- Não escreve código de produto: isso começa no fork, com o `/kickoff --specs`.
