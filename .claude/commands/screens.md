---
description: Desenha o MVP de uma ideia (gate B). Preenche domínio e telas no kickoff.json, gera SCREENS.md e DESIGN-PROMPT.md com o gerador do kickoff, pede as telas exportadas do Claude Design e confere cada uma no gate de design do core. Fica em needs_input até as telas chegarem.
argument-hint: "<slug> [--board <card-id>]"
allowed-tools: Read, Write, Edit, Grep, Glob, Bash, Skill, AskUserQuestion
---

# /screens

Entrada: **$ARGUMENTS**

Você fecha o que o MVP faz (entidades, fluxos, telas) e leva o desenho até o Claude Design. Esta etapa
tem duas rodadas: a primeira escreve o pedido de design e espera; a segunda confere as telas que voltaram.
Política: [`idea-policy.md`](../idea-policy.md), seção 2.B.

<!-- board-mode:start -->
## Modo board (`--board <card-id>`)

Se `$ARGUMENTS` contiver `--board <card-id>`, esta execução foi disparada pelo agent-board e **não há
ninguém no teclado**. Siga [`.claude/rules/board-mode.md`](../rules/board-mode.md): onde ela conflitar com
os passos abaixo, ela vence. Nesta etapa, em resumo:

- O foco é o slug do card (`get_card`). Faça `git switch <branch>`, `git pull --ff-only` e traga a base.
- **Primeira rodada** (sem telas): grave o domínio, as telas e os documentos gerados, faça commit e push e
  chame `ask` pedindo as telas exportadas do Claude Design, anexadas ao card, com o caminho do
  `DESIGN-PROMPT.md` na pergunta. Termine com `complete_stage(needs_input)`.
- **Rodadas seguintes:** baixe os anexos novos com `get_attachment` para `ideas/<slug>/screens/` e confira.
  Faltou tela ou alguma reprovou no gate: nova `ask` dizendo quais, e `needs_input` de novo.
- Termine com commit de `ideas/<slug>/kickoff.json`, `SCREENS.md`, `DESIGN-PROMPT.md`, `PRODUCT.md`,
  `DOMAIN.md` e `screens/` e `screens-review.md` (`docs(ideas): ...`), push, `attach_artifact` do `screens-review.md` e
  `complete_stage(success)` só quando todas as telas estiverem anexadas e aprovadas no gate; no `kill`, a
  pergunta de decisão da seção 3 da política e `needs_input`.
- Com `--cycle <ciclo-id>`, siga a §2.1 da regra: sem `ask`; se não houver telas, termine com
  `needs_input` e diga no `summary` que a etapa espera o design.
<!-- board-mode:end -->

## Passo 0 — Situar-se

1. Slug = primeiro argumento. Leia o dossiê e o `ideas/<slug>/kickoff.json`. Sem `kickoff.json`, pare: as
   etapas anteriores não rodaram.
2. Leia o veredito mais recente (política, seção 3). Se for `kill` e uma pessoa disparou esta etapa
   (`run.trigger` `drag` ou `approve` no `get_card`, ou a etapa rodada à mão fora do board), é "Seguir mesmo
   assim": troque o veredito como manda a seção 3 da política, commite a troca e faça o trabalho desta etapa.
   Com `kill` e o board avançando sozinho (`transition`), não faça nada: termine com o resumo "ideia
   descartada em <etapa>". Com `pivot`, trabalhe sobre a variante escolhida no `variants.md` (política, seção
   3).
3. Veja se já existem telas em `ideas/<slug>/screens/`. Com telas, pule para o passo 4.

## Passo 1 — Domínio

Preencha no `kickoff.json`, no formato de `scripts/kickoff/documents.mjs`:

- `features`: os recursos do core que o MVP usa (`onboarding`, `payments`, `organizations`,
  `notifications`, `uploads`, `magicLink`, `emails`, `analytics`). Na dúvida, desligado.
- `roles`: os papéis (o padrão é Usuário e Admin).
- `entities`: `id`, `name`, `role` (papel no sistema), `access` (`owner`, `organization`, `admin` ou
  `public`), `fields` (`name`, `type` de `FIELD_TYPES`, `required`, `notes`) e `relations` (`target`,
  `kind`: `1-n`, `n-1`, `n-n` ou `1-1`).
- `flows`: `name` e `steps` (um passo por linha), começando pelo fluxo que gera a primeira venda.
- `rules`: as regras de negócio, uma por linha.

Ligue só o que o fluxo principal precisa, conferindo na [`core-stack.md`](../core-stack.md) o que o core já
traz pronto. Refaça a conta de tamanho da mesma tabela com as entidades, fluxos e regras que você acabou de
escrever: se passar de 3 semanas ou entrar um item "fora do core" no fluxo principal, volte ao critério
"tamanho do MVP". Se ele cair para 1, teste antes um MVP menor no eixo "o que soma" (política, seção 7): o
mesmo problema com menos telas, regras ou integrações. Grave o `variants.md`. Se uma variante passar, ela vira
pergunta, com a variante recomendada (política, seção 5); com a resposta, o veredito é `pivot`, com
`variante: <id>`. Sem variante que passe, `kill`, e o motivo cita a melhor delas. Com `kill` ou `pivot`,
grave também o `lesson.md` (política, seção 9).

## Passo 2 — Telas

Preencha `screens` com no máximo 8 telas: `name`, `route`, `panel` (`web`, `app` ou `admin`), `entityId`
quando houver, `purpose`, `states` (dos estados do formulário: vazio, carregando, erro, sucesso…) e
`notes`. Mais de 8: corte pelo fluxo principal e liste o resto como "fora do MVP" no `SCREENS.md`.

## Passo 3 — Gerar os documentos e pedir o design

1. Valide o JSON e rode o gerador:

   ```bash
   KICKOFF_PRODUCT_DIR=ideas/<slug> node scripts/kickoff/server.mjs --render
   ```

   Ele normaliza o `kickoff.json` e grava `PRODUCT.md`, `DOMAIN.md`, `SCREENS.md` e `DESIGN-PROMPT.md` em
   `ideas/<slug>/`. A mensagem do script diz `docs/product/`, mas os arquivos vão para a pasta do
   `KICKOFF_PRODUCT_DIR`.
2. Peça as telas: o `DESIGN-PROMPT.md` vai para o Claude Design, e cada tela volta exportada (PNG, JPG,
   WebP ou HTML) com o nome `<rota-em-kebab>.<ext>`. Fora do modo board, diga onde colocar os arquivos
   (`ideas/<slug>/screens/`) ou abra o formulário para arrastar as telas:
   `KICKOFF_PRODUCT_DIR=ideas/<slug> node scripts/kickoff/server.mjs`.
3. Pare aqui até as telas chegarem.

## Passo 4 — Conferir as telas

1. Cada tela do `kickoff.json` tem um arquivo em `ideas/<slug>/screens/`. Ligue o arquivo à tela no campo
   `design` e rode o `--render` de novo.
2. Abra cada tela e responda, em uma linha cada, o gate da seção 5 do
   [`core/docs/DESIGN.md`](../../core/docs/DESIGN.md): específico, evidência, estados, conteúdo, hierarquia e
   limites. Um "não" reprova a tela.
3. Escreva o resultado em `ideas/<slug>/screens-review.md`, tela por tela. Ele é o arquivo da etapa e
   carrega o veredito, porque o `SCREENS.md` é regenerado a cada `--render`. (Não use `screens.md`: no macOS
   ele colide com o `SCREENS.md`.)

```markdown
---
etapa: screens
veredito: continue | pivot | kill
variante: <id, só no pivot>
data: AAAA-MM-DD
motivo: <só no kill e no pivot>
---

# Gate B: <nome>

| Tela | Arquivo | Específico | Evidência | Estados | Conteúdo | Hierarquia | Limites | Resultado |
## Fora do MVP
```

## Pronto quando

Até 8 telas no `kickoff.json`, todas exportadas do Claude Design, anexadas em `ideas/<slug>/screens/` e
aprovadas no gate B.
