# Prompt de design: Racha Casa

> Gerado pelo kickoff. Cole o bloco abaixo no Claude Design (ou na ferramenta de design que for usar).
> Quando as telas voltarem, anexe cada uma no passo "Telas" do `pnpm kickoff`.

```text
Você vai desenhar as telas do MVP de "Racha Casa".

## Produto
- O que é: Cada um com a sua parte. E o Pix pronto.
- Problema que resolve: Quem divide a casa refaz o rateio todo mês numa planilha ou no bloco de notas, manda no grupo do WhatsApp e cobra quem esqueceu; a conta de luz muda e o Splitwise grátis limita as despesas por dia.
- Para quem: Quem organiza as contas de uma casa dividida no Brasil: o jovem de 18 a 35 anos que monta a planilha todo mês numa república ou apartamento com 3 a 6 pessoas. Persona: Bruna, 24, divide apartamento com 3 pessoas, é quem faz a conta e cobra no grupo.
- Tom de voz: Direta, leve e justa, como um colega de casa organizado: valor e prazo primeiro, a conta sempre à mostra, sem sermão e sem prometer que o Pix foi confirmado.

## Direção visual
- Estilo: amigável, cantos arredondados, ilustrações leves, cores quentes
- Cor principal: #B71C07; cor de apoio: #F4C929
- Raio dos cantos: 0.625rem
- Fonte: Jost (sans) e Geist Mono para números e código
- Referências: Vermelhão #B71C07 e amarelo #F4C929 da marca sobre branco quente (fundo #F6F3EE, superfícies #FFFDFA), cartões com raio de 16 px e controles de 10 px, fios finos #E6E0D6 e sombra leve; Jost 600 em caixa normal para títulos e valores, Karla no texto, ultramar #1949C5 no foco. Clareza de valores do Nubank e do Mercado Pago. Longe do verde e do azul do nicho e do verde-água do Pix. O tema Werkstatt (fundo massa, fios pretos grossos, caixa alta e canto zero) saiu nas Telas, a pedido no card.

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
1. **Criar a casa** (`/casa/nova`, Painel do usuário (apps/app)): Criar a casa no primeiro acesso: nome, divisão padrão e os moradores com chave Pix, num passo só. Dados: nome, divisaoPadrao, mesAberto, plano. Estados: vazio, preenchendo, erro de validação, salvando, sucesso.
2. **Painel do mês** (`/casa`, Painel do usuário (apps/app)): Mostrar o mês aberto: total da casa, a parte e o saldo de cada morador e o atalho para lançar conta e fechar o mês. Dados: nome, divisaoPadrao, mesAberto, plano. Estados: vazio (sem contas no mês), carregando, com contas, mês fechado, erro.
3. **Contas do mês** (`/casa/contas`, Painel do usuário (apps/app)): Listar as contas fixas e variáveis do mês com valor, quem pagou e quem ficou de fora. Dados: descricao, valor, tipo, competencia, pagoPor, divisao, excluidos, ativa. Estados: vazio, carregando, com contas, fixa sem valor atualizado, erro.
4. **Lançar conta** (`/casa/contas/nova`, Painel do usuário (apps/app)): Lançar ou editar uma conta: descrição, valor, fixa ou variável, quem pagou, divisão e quem fica de fora. Dados: descricao, valor, tipo, competencia, pagoPor, divisao, excluidos, ativa. Estados: vazio, preenchendo, porcentagens não somam 100%, renda faltando, salvando, sucesso.
5. **Moradores** (`/casa/moradores`, Painel do usuário (apps/app)): Cadastrar e editar moradores, chave Pix, renda e porcentagem, e copiar ou trocar o link de cada um. Dados: nome, chavePix, renda, porcentagem, telefone, email, codigoLink, ativo. Estados: vazio, carregando, com moradores, morador sem chave Pix, erro.
6. **Fechamento do mês** (`/casa/fechamento`, Painel do usuário (apps/app)): Fechar o mês, ver as transferências mínimas e mandar o link e o lembrete de cada morador. Dados: competencia, total, fechadoEm. Estados: pronto para fechar, fechado com transferências, tudo pago, plano grátis (marcar pago bloqueado), erro.
7. **Parte do morador** (`/m/[codigo]`, Landing (apps/web)): Página pública do morador, sem login: quanto deve no mês, para quem, a conta que gerou o valor e o Pix copia e cola. Dados: de, para, valor, pixCopiaECola, paga, pagaEm. Estados: deve, tem a receber, nada a acertar, já pago, link inválido, mês ainda aberto.
8. **Histórico** (`/casa/historico`, Painel do usuário (apps/app)): Ver os meses fechados com total e transferências e exportar em CSV. Dados: competencia, total, fechadoEm. Estados: vazio, carregando, com meses, plano grátis (bloqueado), erro.

## Entregáveis
1. Os tokens dos dois temas, prontos para colar num arquivo CSS.
2. Um quadro por tela, em 1440 px e 390 px, tema claro e escuro, incluindo os estados listados.
3. Para cada tela, a lista dos componentes usados e qual elemento vence a tela.
```
