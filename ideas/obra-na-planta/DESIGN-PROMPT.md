# Prompt de design: ObraLupa

> Gerado pelo kickoff. Cole o bloco abaixo no Claude Design (ou na ferramenta de design que for usar).
> Quando as telas voltarem, anexe cada uma no passo "Telas" do `pnpm kickoff`.

```text
Você vai desenhar as telas do MVP de "ObraLupa".

## Produto
- O que é: A conta da sua obra, conferida.
- Problema que resolve: Quem comprou imóvel na planta paga parcelas corrigidas pelo INCC durante 2 a 3 anos sem conseguir conferir o boleto, e quando a entrega passa da tolerância de 180 dias não sabe quanto a construtora deve (1% ao mês do valor pago, Lei 13.786/2018) nem como cobrar.
- Para quem: Comprador pessoa física de médio padrão (e pequeno investidor) que paga parcelas direto à construtora, a menos de um ano da entrega ou já dentro da tolerância; Rafael, 34, analista, apartamento de R$ 420 mil comprado em 2023, atento ao grupo de WhatsApp do prédio.
- Tom de voz: Exata e calma, do lado do comprador: mostra o número, a data e o artigo da lei, sem prometer processo nem resultado.

## Direção visual
- Estilo: minimalista, muito espaço em branco, poucas cores, tipografia em destaque
- Cor principal: #111114; cor de apoio: #f65311
- Raio dos cantos: 0.625rem
- Fonte: Archivo (sans) e Geist Mono para números e código
- Referências: Ajuste de 2026-12-17, a pedido no card (o tema Formwork parecia site antigo): fundo claro #f6f5f2 e superfícies #fffefb, tinta #111114 no texto e no botão principal, laranja #f65311 só no atraso, no valor que cresce e na compra da carta (texto escuro sobre o laranja; laranja em texto vira #b8400b). Archivo em tudo, títulos em caixa normal com espaçamento justo e números tabulares. Cantos de 10 px nos controles e 16 px nos cartões, sombra leve, sem sombra dura nem caixa alta. Ícone: lupa laranja num quadrado de tinta. Referência das telas: ideas/obra-na-planta/screens/.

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
1. **Landing** (`/`, Landing (apps/web)): Explicar em uma tela o que o comprador ganha e levar ao cadastro do contrato; mostrar o preço da carta e quando ela é cobrada.. Estados: padrão.
2. **Página do empreendimento** (`/e/[slug]`, Landing (apps/web)): Página pública que circula no grupo do prédio: prazo, tolerância, dias de atraso e quantos contratos acompanham; leva ao cadastro.. Dados: Nome, Construtora, Cidade e UF, Entrega prometida, Endereço da página, Entrega realizada. Estados: no prazo, na tolerância, em atraso, não encontrado.
3. **Cadastro do contrato** (`/app/contratos/novo`, Painel do usuário (apps/app)): Cadastrar o contrato com o empreendimento já escolhido pelo link: valor, índice, datas e tolerância.. Dados: Empreendimento, Unidade, Valor do contrato, Data de assinatura, Índice, Mês-base do índice, Entrega prometida, Tolerância em dias, Chaves recebidas em, Situação. Estados: preenchendo, erro de validação, salvando.
4. **Painel do contrato** (`/app/contratos/[id]`, Painel do usuário (apps/app)): A régua do prazo (entrega, tolerância, atraso) e a indenização acumulada; leva às parcelas e à carta.. Dados: Empreendimento, Unidade, Valor do contrato, Data de assinatura, Índice, Mês-base do índice, Entrega prometida, Tolerância em dias, Chaves recebidas em, Situação. Estados: em atraso, na tolerância, carregando, erro.
5. **Parcelas** (`/app/contratos/[id]/parcelas`, Painel do usuário (apps/app)): Tabela das parcelas com o valor de tabela, o corrigido e o do boleto, e a diferença de cada uma.. Dados: Tipo, Número, Vencimento, Valor de tabela, Valor corrigido, Valor do boleto, Paga, Provisória. Estados: com diferença, vazio, índice atrasado, carregando.
6. **Carta da indenização** (`/app/contratos/[id]/carta`, Painel do usuário (apps/app)): Antes da compra: a conta resumida e o botão de R$ 179. Depois: a conta mês a mês e o PDF da carta.. Dados: Contrato, Comprada em, Valor pago, Situação, Valor pago corrigido, Dias de atraso, Indenização acumulada, Último PDF gerado em. Estados: liberada para compra, comprada, ainda na tolerância, pagamento recusado.
7. **Admin: índices e avisos** (`/admin/indices`, Painel do admin (apps/app)): Acompanhar a busca mensal do INCC no Banco Central, buscar de novo quando falha, ver os avisos enviados e as cartas devolvidas.. Dados: Série, Mês, Variação, Buscado em, Situação da busca. Estados: tudo em dia, busca com erro, vazio.

## Entregáveis
1. Os tokens dos dois temas, prontos para colar num arquivo CSS.
2. Um quadro por tela, em 1440 px e 390 px, tema claro e escuro, incluindo os estados listados.
3. Para cada tela, a lista dos componentes usados e qual elemento vence a tela.
```
