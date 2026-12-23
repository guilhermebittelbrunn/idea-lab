# Prompt de design: Constaviso

> Gerado pelo kickoff. Cole o bloco abaixo no Claude Design (ou na ferramenta de design que for usar).
> Quando as telas voltarem, anexe cada uma no passo "Telas" do `pnpm kickoff`.

```text
Você vai desenhar as telas do MVP de "Constaviso".

## Produto
- O que é: Quem vence hoje, quem já foi avisado.
- Problema que resolve: O corretor de seguros autônomo guarda os vencimentos numa planilha ou agenda e depende de lembrar de avisar o segurado a tempo da renovação; se o aviso não sai, perde a renovação e fica sem registro de que assistiu o segurado.
- Para quem: Corretor de seguros pessoa física, autônomo, com 100 a 500 apólices ativas, sem sistema de gestão ou com um que só lista vencimentos. Persona: corretor de 45 a 55 anos, carteira de auto, residencial e vida, que responde segurados pelo WhatsApp o dia todo e paga a assinatura quando vê prova de que o aviso renova apólices.
- Tom de voz: Como um colega de corretora que mantém a carteira em ordem: concreto, calmo e honesto, diz quem, quando e o que falta, sem prometer que o registro vale como prova.

## Direção visual
- Estilo: minimalista, muito espaço em branco, poucas cores, tipografia em destaque
- Cor principal: #a15c00; cor de apoio: #116bb5
- Raio dos cantos: 0.625rem
- Fonte: Host Grotesk (sans) e Geist Mono para números e código
- Referências: Tema Console da hallmark, versão clara (paper): painéis de borda fina, âmbar para o que o corretor faz, azul para o que o sistema registrou, Atkinson Hyperlegible Mono em datas e horas. Extrato bancário em papel.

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
1. **Página inicial** (`/`, Landing (apps/web)): Explicar o aviso e o registro e levar o corretor ao teste de 30 dias. Estados: padrão.
2. **Importar planilha** (`/apolices/importar`, Painel do usuário (apps/app)): Trazer a carteira da planilha, conferir as colunas e ver as linhas com problema antes de gravar. Dados: Segurado, WhatsApp, E-mail, Aniversário, Ramo, Seguradora, Número da apólice, Vencimento, Arquivada em, E-mail descadastrado em. Estados: padrão, vazio, carregando, erro, sucesso.
3. **Hoje** (`/hoje`, Painel do usuário (apps/app)): Mostrar com quem falta falar hoje e abrir o WhatsApp com a mensagem pronta. Dados: Prazo, Vencimento avisado, Acontecimento, Data e hora, Autor, Motivo da devolução, Código do link. Estados: padrão, carregando, vazio, erro, sucesso.
4. **Apólices** (`/apolices`, Painel do usuário (apps/app)): Achar uma apólice e ver o que vence primeiro. Dados: Segurado, WhatsApp, E-mail, Aniversário, Ramo, Seguradora, Número da apólice, Vencimento, Arquivada em, E-mail descadastrado em. Estados: padrão, carregando, vazio, erro, sem resultado.
5. **Apólice** (`/apolices/[id]`, Painel do usuário (apps/app)): Ver tudo o que foi avisado sobre uma apólice e registrar a renovação. Dados: Segurado, WhatsApp, E-mail, Aniversário, Ramo, Seguradora, Número da apólice, Vencimento, Arquivada em, E-mail descadastrado em. Estados: padrão, carregando, vazio, erro, sucesso.
6. **Registro** (`/registro`, Painel do usuário (apps/app)): Consultar e exportar cada aviso, com data e hora. Dados: Prazo, Vencimento avisado, Acontecimento, Data e hora, Autor, Motivo da devolução, Código do link. Estados: padrão, carregando, vazio, erro.
7. **Seu aviso** (`/seu-aviso`, Painel do usuário (apps/app)): Definir como o corretor aparece e conferir o e-mail que o segurado recebe. Dados: Nome que aparece, Logo, WhatsApp, E-mail para resposta, Mensagem do WhatsApp. Estados: padrão, carregando, erro, sucesso.
8. **Página do aviso** (`/aviso/[codigo]`, Landing (apps/web)): Dizer ao segurado qual seguro vence e quando, e levar à conversa com o corretor. Dados: Segurado, WhatsApp, E-mail, Aniversário, Ramo, Seguradora, Número da apólice, Vencimento, Arquivada em, E-mail descadastrado em. Estados: padrão, carregando, erro, descadastrado.

## Entregáveis
1. Os tokens dos dois temas, prontos para colar num arquivo CSS.
2. Um quadro por tela, em 1440 px e 390 px, tema claro e escuro, incluindo os estados listados.
3. Para cada tela, a lista dos componentes usados e qual elemento vence a tela.
```
