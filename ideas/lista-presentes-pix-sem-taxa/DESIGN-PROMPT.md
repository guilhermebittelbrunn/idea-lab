# Prompt de design: Cotamor

> Gerado pelo kickoff. Cole o bloco abaixo no Claude Design (ou na ferramenta de design que for usar).
> Quando as telas voltarem, anexe cada uma no passo "Telas" do `pnpm kickoff`.

```text
Você vai desenhar as telas do MVP de "Cotamor".

## Produto
- O que é: O presente cai inteiro na conta de vocês.
- Problema que resolve: Quem vai casar quer receber presentes em dinheiro, mas os sites de lista ficam com 3% a 3,89% de cada presente e liberam o saldo dias depois, enquanto a chave Pix no convite não tem lista nem controle de quem deu o quê.
- Para quem: Casais brasileiros que casam nos próximos 12 meses e preferem dinheiro; a persona é a noiva ou o noivo que faz planilha de gastos, compara taxa antes de contratar e decide a compra em conjunto com o parceiro.
- Tom de voz: Direta e calorosa, como uma amiga organizada que já casou: mostra a conta, explica o Pix sem jargão e não promete o que o produto não faz.

## Direção visual
- Estilo: amigável, cantos arredondados, ilustrações leves, cores quentes
- Cor principal: #3a1e0e; cor de apoio: #c9212e
- Raio dos cantos: 0rem
- Fonte: Archivo (sans) e Geist Mono para números e código
- Referências: Tema Solstice da hallmark (luz long-light): papel creme #f6e9d5, tinta marrom, títulos em Yeseva One, filetes dourados #de9c31 só como linha, um sinal vermelhão por tela, cartões retos com sombra dura e botões em pílula. Convites impressos em papel creme com serifa.

## Restrições técnicas (obrigatórias)
- A implementação usa shadcn/ui sobre Tailwind v4, com tokens em variáveis CSS. Use só estes
  componentes: accordion, alert, alert-dialog, avatar, badge, breadcrumb, button, button-group, calendar, card, chart, checkbox, combobox, command, date-input, dialog, drawer, dropdown-menu, empty, field, form, hover-card, input, input-group, input-otp, kbd, label, navigation-menu, pagination, popover, progress, radio-group, scroll-area, select, separator, sheet, sidebar, skeleton, slider, sonner (toast), spinner, switch, table, tabs, textarea, toggle, tooltip. Se precisar de algo fora da lista, dê um nome e descreva.
- Entregue os tokens em oklch, para tema claro e escuro, com estes nomes: --background,
  --foreground, --card, --card-foreground, --popover, --popover-foreground, --primary,
  --primary-foreground, --secondary, --secondary-foreground, --muted, --muted-foreground,
  --accent, --accent-foreground, --destructive, --success, --warning, --border, --input, --ring,
  --radius, --sidebar, --sidebar-foreground, --sidebar-primary, --sidebar-primary-foreground,
  --sidebar-accent, --sidebar-accent-foreground, --sidebar-border, --sidebar-ring e --chart-1 a --chart-5.
- Painel (app e admin): barra lateral recolhível à esquerda; cabeçalho com breadcrumb, seletor de
  painel, idioma (pt-br, en, es), alternância de tema e menu do avatar. O conteúdo começa com o
  breadcrumb e o título da página.
- Formulários: centralizados na área de conteúdo, largura máxima de 56rem, rótulo acima do campo,
  asterisco nos obrigatórios, erro abaixo do campo, barra de ações fixa no rodapé com "Voltar" e
  "Salvar". O cartão do formulário tem a altura do conteúdo.
- Listas: tabela com busca, botão de atualizar, paginação e menu de ações por linha; estado vazio
  com ilustração leve e um botão de criar.
- Celular primeiro: cada tela em 390 px e em 1440 px. Alvos de toque com pelo menos 24 px.
- Acessibilidade WCAG 2.2 AA: contraste de 4,5:1 no texto, foco visível, nada que dependa só de cor.
- Os textos existem em três idiomas; deixe folga de 30% na largura para inglês e espanhol.

## Contrato de design do repositório (docs/DESIGN.md, obrigatório)
- Um acento só: a cor principal é o --primary; neutros de croma baixo na mesma matiz. Sem violeta,
  sem gradiente em texto, sem brilho neon, sem preto puro.
- Profundidade por sombra fina e anel translúcido de 1 px, não por borda grossa nem caixa dentro de
  caixa (no máximo dois níveis). No escuro, a superfície elevada é mais clara que o fundo.
- Painel: grade previsível, alinhado à esquerda, densidade média; números em fonte tabular. Landing:
  hero dividido (texto à esquerda, a interface real do produto à direita), uma ideia por bloco, nada
  de três cartões iguais lado a lado.
- Toda tela com dados mostra os estados carregando (esqueleto), vazio (o que fazer em seguida), erro
  (com tentar de novo) e excesso (nome longo, número grande).
- Movimento: só para feedback e troca de estado, entrada com ease-out abaixo de 300 ms; nada aparece
  com o scroll; botão encolhe levemente ao ser pressionado.
- Nada inventado com cara de real: depoimento, logo de cliente, "John Doe", "Acme", número redondo falso.
- Um elemento vence em cada tela (título, número principal ou ação primária); diga qual é.

## Telas
1. **Início** (`/`, Landing (apps/web)): Vender os R$ 99 com a conta da taxa: quanto fica com cada site em R$ 10 mil de presentes, e o que o produto não faz (conferência manual). Estados: padrão.
2. **Site do casal** (`/[endereco]`, Landing (apps/web)): O convidado vê nomes, data, local, história e a lista de presentes com as cotas livres de cada um. Dados: Nomes do casal, Endereço do site, Data do casamento, Local, História, Foto de capa, Tipo da chave Pix, Chave Pix, Nome de quem recebe, Cidade de quem recebe, Situação, Pago em. Estados: carregando, vazio, encerrado, erro, sucesso.
3. **Presente e Pix** (`/[endereco]/presente/[id]`, Landing (apps/web)): O convidado escolhe as cotas, deixa nome e recado e recebe o QR Code e o copia e cola com o valor; avisa que pagou. Dados: Presente, Nome do convidado, Recado, Cotas, Valor, Identificador do Pix, Situação, Agradecido. Estados: vazio, carregando, erro, sucesso.
4. **Confirmar presença** (`/[endereco]/presenca`, Landing (apps/web)): O convidado diz se vai, com acompanhantes e restrição alimentar. Dados: Nome, Vai?, Acompanhantes, Restrição alimentar, Recado. Estados: vazio, carregando, erro, sucesso.
5. **Meu site** (`/app/site`, Painel do usuário (apps/app)): O casal preenche os dados do casamento e a chave Pix e publica pagando R$ 99. Dados: Nomes do casal, Endereço do site, Data do casamento, Local, História, Foto de capa, Tipo da chave Pix, Chave Pix, Nome de quem recebe, Cidade de quem recebe, Situação, Pago em. Estados: carregando, erro, sucesso.
6. **Presentes** (`/app/presentes`, Painel do usuário (apps/app)): O casal monta e edita a lista e vê quanto já recebeu e quanto espera conferência. Dados: Nome, Foto, Descrição, Valor da cota, Número de cotas, Ordem. Estados: vazio, carregando, erro, sucesso.
7. **Recebidos** (`/app/recebidos`, Painel do usuário (apps/app)): O casal confere cada Pix avisado contra o extrato e marca recebido ou não chegou; depois marca quem já agradeceu. Dados: Presente, Nome do convidado, Recado, Cotas, Valor, Identificador do Pix, Situação, Agradecido. Estados: vazio, carregando, erro, sucesso.
8. **Presenças** (`/app/presencas`, Painel do usuário (apps/app)): O casal vê quantas pessoas vêm para o buffet e as respostas com restrição e recado. Dados: Nome, Vai?, Acompanhantes, Restrição alimentar, Recado. Estados: vazio, carregando, erro.

## Entregáveis
1. Os tokens dos dois temas, prontos para colar num arquivo CSS.
2. Um quadro por tela, em 1440 px e 390 px, tema claro e escuro, incluindo os estados listados.
3. Para cada tela, a lista dos componentes usados e qual elemento vence a tela.
```
