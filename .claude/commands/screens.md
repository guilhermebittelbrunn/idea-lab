---
description: Desenha o MVP de uma ideia (gate B). Preenche domínio e telas no kickoff.json, gera os documentos do kickoff, desenha cada tela em HTML com a marca da ideia e as skills de design (hallmark, anti-ui-slop, design-taste-frontend), tira um print de cada uma, manda os prints ao card e confere cada tela no gate de design do core. Não pede nada a quem acompanha.
argument-hint: "<slug> [--board <card-id>]"
allowed-tools: Read, Write, Edit, Grep, Glob, Bash, Skill, AskUserQuestion
---

# /screens

Entrada: **$ARGUMENTS**

Você fecha o que o MVP faz (entidades, fluxos, telas) e desenha as telas você mesmo, numa rodada só: quem
aprova a coluna vê os prints no card, sem abrir o repositório e sem colar prompt em lugar nenhum. Política:
[`idea-policy.md`](../idea-policy.md), seções 2.B e 11.

<!-- board-mode:start -->
## Modo board (`--board <card-id>`)

Se `$ARGUMENTS` contiver `--board <card-id>`, esta execução foi disparada pelo agent-board e **não há
ninguém no teclado**. Siga [`.claude/rules/board-mode.md`](../rules/board-mode.md): onde ela conflitar com
os passos abaixo, ela vence. Nesta etapa, em resumo:

- O foco é o slug do card (`get_card`). Faça `git switch <branch>`, `git pull --ff-only` e traga a base.
- Esta etapa **não pergunta** sobre as telas: ela mesma as desenha (passo 4). As exceções são uma variante que
  passa antes de um `kill` e o próprio `kill`, que viram `ask` como mandam as seções 3 e 5 da política.
- `post_update` depois do domínio e depois dos prints, porque são as partes longas.
- **Prints no card:** cada PNG vai ao card com `agent-board-upload ideas/<slug>/screens/<rota>.png "<nome da
  tela>"`, até 12 por rodada (a regra do modo board, seção 4). Sem o comando (`--board local`), pule o envio e
  diga isso na Verificação.
- **Pedido de ajuste:** quando a etapa roda de novo com comentário no card ou resposta escrita pedindo mudança
  numa tela, refaça só as telas citadas, gere os prints de novo e mande ao card.
- Sem navegador na máquina (o `capture.mjs` sai com código 2), termine com `failed` e o motivo "sem Chrome nesta
  máquina para tirar os prints das telas: instale o Google Chrome e rode de novo". Não peça as telas a ninguém.
- **Design:** use as skills de design do passo 4 (`hallmark`, `anti-ui-slop`, `design-taste-frontend`,
  `frontend-design`, `ui-ux-pro-max` e `web-design-guidelines`); elas são o que tira a cara padrão de IA das
  telas.
- Termine com commit de `ideas/<slug>/kickoff.json`, `SCREENS.md`, `DESIGN-PROMPT.md`, `PRODUCT.md`,
  `DOMAIN.md`, `screens/` e `screens-review.md` (`docs(ideas): ...`), push, `attach_artifact` do
  `screens-review.md` e `complete_stage(success)`; no `kill`, a pergunta de decisão da seção 3 da política e
  `needs_input`.
- Com `--cycle <ciclo-id>`, siga a §2.1 da regra.
- O `summary` do `complete_stage` e o `resumo` do arquivo abrem com o resultado em palavras e, quando a etapa
  dá nota, a nota de 35 com o mínimo (seção 14 da política). Os termos do motor (`continue`, `pivot`, `kill`,
  FUND, PASS) ficam só no frontmatter.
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
3. Veja se já existem telas em `ideas/<slug>/screens/`. Com telas e sem pedido de ajuste, pule para o passo 5.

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
`notes`. Mais de 8: corte pelo fluxo principal e liste o resto como "fora do MVP" no `SCREENS.md`. Os textos das
telas ficam no idioma do primeiro mercado de lançamento (`product.defaultLocale`), e os valores na moeda dele.

## Passo 3 — Gerar os documentos

1. Valide o JSON e rode o gerador:

   ```bash
   KICKOFF_PRODUCT_DIR=ideas/<slug> node scripts/kickoff/server.mjs --render
   ```

   Ele normaliza o `kickoff.json` e grava `PRODUCT.md`, `DOMAIN.md`, `SCREENS.md` e `DESIGN-PROMPT.md` em
   `ideas/<slug>/`. A mensagem do script diz `docs/product/`, mas os arquivos vão para a pasta do
   `KICKOFF_PRODUCT_DIR`.
   O `DESIGN-PROMPT.md` é o pedido de design completo. Ele vai para o fork e serve de roteiro para o passo 4;
   ninguém precisa colá-lo em outro lugar.

## Passo 4 — Desenhar as telas

As skills de design são as mesmas que o `desenvolvedor` e o `revisor-codigo` do agent-board usam. Elas existem
para a tela sair com cara de produto feito para este nicho, e não com a cara padrão de IA: use todas, na ordem.

1. **Direção:** rode a `hallmark` sobre a marca da ideia. O tema é o que a Marca escolheu (`brand.md`, seção
   "Aparência", e o bloco `brand` do `kickoff.json`): ele dá a paleta, as fontes, o raio e as superfícies, e
   nenhuma skill troca. Telas do painel (`app` e `admin`) seguem o escopo **App screens** da hallmark
   (`references/flow.md`, seção App screens); a landing (`web`) segue o fluxo de página dela, com a
   `design-taste-frontend` para a copy com voz própria. Sem ninguém no teclado, a hallmark não pergunta (passo 1
   dela). O `scaffold` da hallmark grava `tokens.css` e `base.css` na pasta das telas:

   ```bash
   node .claude/skills/hallmark/scripts/theme.mjs scaffold --brand --scope app --dir ideas/<slug>/screens
   ```

   Depois, preencha todo `--color-*` e `--font-*` do `tokens.css` com a paleta e as fontes da marca. O log e o
   preflight da hallmark ficam em `ideas/<slug>/screens/.hallmark/`, que o git ignora. Nada na raiz do
   repositório: um arquivo ali seria disputado por todas as ideias.
2. **Contrato:** com a `anti-ui-slop`, escreva o contrato de design de cada tela e os estados obrigatórios antes do
   HTML. A `frontend-design` e a `ui-ux-pro-max` entram para layout, hierarquia e densidade, dentro do tema.
3. **HTML:** para cada tela do `kickoff.json`, escreva `ideas/<slug>/screens/<rota-em-kebab>.html` a partir do
   `DESIGN-PROMPT.md`, do contrato e do [`core/docs/DESIGN.md`](../../core/docs/DESIGN.md):
   - sem JavaScript; `tokens.css` e `base.css` por `<link>` e o resto do CSS no próprio arquivo, começando pelo
     carimbo da hallmark; fonte do Google Fonts por `<link>`;
   - o chão da hallmark vale inteiro: cor e fonte só por token, foco visível, nenhuma etiqueta em caixa alta
     espaçada, nenhum card dentro de card, nenhum número, depoimento ou logo inventado;
   - conteúdo real do nicho (nomes, valores, datas no idioma e na moeda do lançamento), nunca lorem ipsum;
   - o estado principal da tela em cima e, abaixo, os outros estados dela (carregando, vazio, erro) em blocos
     menores, cada um com o nome do estado;
   - a largura do público: `<meta name="capture" content="390x1400">` para tela que o público usa no celular,
     `1440x1600` para painel e landing no computador. Ajuste a altura ao conteúdo.
4. **Lint:** `node .claude/skills/hallmark/scripts/sloplint.mjs ideas/<slug>/screens/<rota>.html --scope app`
   para as telas do painel e sem `--scope` para a landing. Corrija todo `FAIL`; um `REFLEX` se corrige ou se
   justifica numa linha no `screens-review.md`.
5. Tire os prints de todas as telas:

   ```bash
   node scripts/screens/capture.mjs ideas/<slug>/screens
   ```

   O script grava `<rota>.png` ao lado de cada HTML com o Chrome, o Chromium, o Edge ou o Brave da máquina.
   Código 2 é máquina sem navegador (veja o modo board); print acima de 3 MiB pede uma altura menor.
6. **Olhe os prints:** abra cada PNG com o Read (você vê a imagem) e confira se ficou como o HTML pretendia:
   texto cortado, fonte que não carregou, bloco fora do lugar ou tela com cara de modelo genérico é motivo para
   corrigir o HTML e tirar o print de novo.
7. **Checagem final:** a checagem final da `anti-ui-slop` e a `web-design-guidelines` (acessibilidade, foco,
   estados, contraste) sobre o HTML. O que não passa volta para o passo 3.
8. Ligue cada tela ao seu HTML no campo `design` do `kickoff.json` e rode o `--render` de novo.

## Passo 5 — Conferir as telas

1. Abra cada tela e responda, em uma linha cada, o gate da seção 5 do
   [`core/docs/DESIGN.md`](../../core/docs/DESIGN.md): específico, evidência, estados, conteúdo, hierarquia e
   limites. Um "não" reprova a tela.
2. Escreva o resultado em `ideas/<slug>/screens-review.md`, tela por tela. Ele é o arquivo da etapa e
   carrega o veredito, porque o `SCREENS.md` é regenerado a cada `--render`. (Não use `screens.md`: no macOS
   ele colide com o `SCREENS.md`.)

```markdown
---
etapa: screens
veredito: continue | pivot | kill
variante: <id, só no pivot>
data: AAAA-MM-DD
motivo: <só no kill e no pivot>
resumo: <uma ou duas frases, até 280 caracteres: o que a etapa concluiu e o número que importa>
---

# Gate B: <nome>

> **Etapa:** Telas (`/screens`) · **Resultado:** <Aprovada, Aprovada com ajuste ou Reprovada> · <AAAA-MM-DD>
>
> <o resumo do frontmatter>
>
> **Próximo passo:** <o que a próxima etapa faz com isto, ou a pergunta em aberto>

| Tela | Arquivo | Print | Específico | Evidência | Estados | Conteúdo | Hierarquia | Limites | Resultado |

Arquivo e Print são links relativos (`screens/<rota>.html`, `screens/<rota>.png`). Abaixo da tabela, a seção
"Design" diz, em uma linha por skill, o que cada uma decidiu: o tema, o contrato de estados, os `REFLEX`
justificados e o que a checagem final mudou. Tela que reprova no gate é
refeita na mesma rodada; só o que não tem conserto nesta etapa vira variante ou `kill`.
## Fora do MVP
```

## Pronto quando

Até 8 telas no `kickoff.json`, cada uma com HTML e print em `ideas/<slug>/screens/`, os prints no card e todas
aprovadas no gate B.
