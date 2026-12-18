# Prompt de design: Prometemos

> Gerado pelo kickoff. Cole o bloco abaixo no Claude Design (ou na ferramenta de design que for usar).
> Quando as telas voltarem, anexe cada uma no passo "Telas" do `pnpm kickoff`.

```text
Você vai desenhar as telas do MVP de "Prometemos".

## Produto
- O que é: Combinem antes do sim.
- Problema que resolve: Quem vai se casar planeja a festa e quase não conversa sobre dinheiro, divisão da casa, família de cada um e filhos; essas conversas aparecem na primeira briga.
- Para quem: Nicho: a pessoa que puxa os assuntos num casal noivo, com casamento marcado nos próximos 2 a 12 meses, de 25 a 40 anos, no Brasil e em Portugal. Persona: noiva de 31 anos que organiza a festa, quer conversar sobre dinheiro e casa antes do casamento, tem o parceiro focado em fornecedores e decide a compra sozinha, com o parceiro entrando pelo convite.
- Tom de voz: Direta, calorosa sem melar e discreta: fala com os dois, nunca promete terapia nem casamento feliz, e chama dinheiro, casa e família pelo nome.

## Direção visual
- Estilo: minimalista, muito espaço em branco, poucas cores, tipografia em destaque
- Cor principal: #130e0a; cor de apoio: #144bb7
- Raio dos cantos: 0rem
- Fonte: Bodoni Moda (títulos) e Geist (texto) (sans) e Geist Mono para números e código
- Referências: Tema Specimen da hallmark (papel aveia #f9f3e8, tinta #130e0a, azul-tinta #144bb7, filetes de 1px, sem sombra); convites de casamento tipográficos e cadernos de votos; o & da Bodoni Moda como ícone.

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
1. **Home** (`/`, Landing (apps/web)): Mostrar um dia real do programa na primeira dobra e levar à semana grátis. Estados: padrão.
2. **Começar o programa** (`/comecar`, Painel do usuário (apps/app)): Criar o espaço do casal e convidar o parceiro. Dados: nomes, dataCasamento, inicioPrograma, acesso, semanaIntimidade. Estados: vazio, enviando, erro, convite enviado.
3. **Convite do parceiro** (`/convite/[token]`, Painel do usuário (apps/app)): O parceiro vê quem convidou, o que é o programa e entra sem pagar. Dados: nomes, dataCasamento, inicioPrograma, acesso, semanaIntimidade. Estados: convite válido, expirado, já aceito.
4. **Hoje** (`/hoje`, Painel do usuário (apps/app)): Responder a pergunta do dia sem ver a resposta do outro. Dados: casal, pergunta, autor, conteudo, respondidaEm. Estados: a responder, aguardando o parceiro, carregando, erro ao salvar, consentimento da semana 5.
5. **Revelação** (`/semana/[n]/dia/[d]`, Painel do usuário (apps/app)): Ler as duas respostas lado a lado. Dados: casal, pergunta, autor, conteudo, respondidaEm. Estados: revelada, carregando, só a sua.
6. **Conversa da semana** (`/semana/[n]/conversa`, Painel do usuário (apps/app)): Roteiro de 20 minutos com as respostas dos dois e registro dos combinados. Dados: casal, semana, texto, escritoPor, confirmadoPor, revisitarEm. Estados: roteiro e combinados, combinado aguardando confirmação, respostas faltando, erro ao salvar.
7. **Combinados** (`/combinados`, Painel do usuário (apps/app)): Ler tudo o que o casal combinou, semana por semana. Dados: casal, semana, texto, escritoPor, confirmadoPor, revisitarEm. Estados: com combinados, vazio, carregando.
8. **Liberar o programa** (`/liberar`, Painel do usuário (apps/app)): Pagar uma vez para abrir as semanas 2 a 6. Estados: semana 1 concluída, Pix pendente, erro no pagamento, liberado.

## Entregáveis
1. Os tokens dos dois temas, prontos para colar num arquivo CSS.
2. Um quadro por tela, em 1440 px e 390 px, tema claro e escuro, incluindo os estados listados.
3. Para cada tela, a lista dos componentes usados e qual elemento vence a tela.
```
