# Prompt de design: SingMyLove

> Gerado pelo kickoff. Cole o bloco abaixo no Claude Design (ou na ferramenta de design que for usar).
> Quando as telas voltarem, anexe cada uma no passo "Telas" do `pnpm kickoff`.

```text
Você vai desenhar as telas do MVP de "SingMyLove".

## Produto
- O que é: Você conta a história. A gente canta.
- Problema que resolve: Dar um presente pessoal e emocionante a quem se ama custa caro (compositor humano: US$ 179 a US$ 300) ou dá trabalho (gerador de IA grátis exige prompt, letra e erra nomes), e quase ninguém entrega o resultado como um presente pronto para abrir.
- Para quem: Nicho: filho ou filha adulta de 28 a 45 anos que quer dar à mãe ou ao pai um presente que emocione. Persona: Camila, 34, analista de marketing em São Paulo, que procura um presente diferente uma semana antes da data e decide sozinha a compra.
- Tom de voz: Concreta, calorosa sem melar e franca sobre a IA e o prazo: fala do nome, da data e da lembrança, como alguém da família que sabe escrever.

## Direção visual
- Estilo: amigável, cantos arredondados, ilustrações leves, cores quentes
- Cor principal: #140e09; cor de apoio: #c86556
- Raio dos cantos: 1rem
- Fonte: Instrument Sans (sans) e Geist Mono para números e código
- Referências: Tema Spore da hallmark (spore): versão lab (fundo #f1eadc) no site e cellar (fundo #0f0a06, rosa #e89f92) na página do presente. Young Serif nos títulos, nomes e preços; Instrument Sans no texto. Rosa #a74639 para link e texto pequeno no fundo claro. Fotos de casa à noite, luz de abajur; sem nota musical, onda sonora ou neon.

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
1. **Página inicial** (`/`, Landing (apps/web)): Vender a primeira música: tocar a música de exemplo com a letra, dizer o preço, o prazo e a garantia, e levar à entrevista. Estados: padrão, exemplo tocando.
2. **Entrevista** (`/musicas/nova`, Painel do usuário (apps/app)): Coletar a história de quem recebe em cinco passos curtos, com o campo "como se fala" ao lado do nome. Dados: Nome de quem recebe, Como se fala, Relação, Ocasião, Data do presente, Apelidos, Lembranças, Coisas que só vocês entendem, Estilo, Idioma, Letra, Status, Recado, Endereço público, Refações usadas, Aberta em. Estados: preenchendo, erro de validação, salvando, rascunho salvo.
3. **Revisar a letra** (`/musicas/[id]/letra`, Painel do usuário (apps/app)): Mostrar a letra gerada com os nomes destacados para a pessoa editar antes da prévia. Dados: Nome de quem recebe, Como se fala, Relação, Ocasião, Data do presente, Apelidos, Lembranças, Coisas que só vocês entendem, Estilo, Idioma, Letra, Status, Recado, Endereço público, Refações usadas, Aberta em. Estados: gerando letra, letra pronta, editando, erro na geração, pedido recusado.
4. **Prévia e pagamento** (`/musicas/[id]/previa`, Painel do usuário (apps/app)): Tocar os 30 segundos, oferecer os extras e levar ao checkout da Stripe. Dados: Nome de quem recebe, Como se fala, Relação, Ocasião, Data do presente, Apelidos, Lembranças, Coisas que só vocês entendem, Estilo, Idioma, Letra, Status, Recado, Endereço público, Refações usadas, Aberta em. Estados: gerando prévia, prévia pronta, limite de prévias, pagamento pendente (Pix), erro.
5. **Música pronta** (`/musicas/[id]`, Painel do usuário (apps/app)): Escolher entre as duas versões, subir fotos, escrever o recado e copiar o link ou baixar o QR. Dados: Nome de quem recebe, Como se fala, Relação, Ocasião, Data do presente, Apelidos, Lembranças, Coisas que só vocês entendem, Estilo, Idioma, Letra, Status, Recado, Endereço público, Refações usadas, Aberta em. Estados: gerando versões, versões prontas, publicada, refação em andamento, falhou.
6. **Minhas músicas** (`/musicas`, Painel do usuário (apps/app)): Listar os pedidos com status, data do presente e se quem recebeu já abriu. Dados: Nome de quem recebe, Como se fala, Relação, Ocasião, Data do presente, Apelidos, Lembranças, Coisas que só vocês entendem, Estilo, Idioma, Letra, Status, Recado, Endereço público, Refações usadas, Aberta em. Estados: carregando, vazio, com músicas, erro.
7. **Página do presente** (`/p/[slug]`, Landing (apps/web)): Entregar o presente: nome, recado, fotos, a música com a letra e o convite para fazer uma para alguém. Dados: Nome de quem recebe, Como se fala, Relação, Ocasião, Data do presente, Apelidos, Lembranças, Coisas que só vocês entendem, Estilo, Idioma, Letra, Status, Recado, Endereço público, Refações usadas, Aberta em. Estados: fechada (antes de tocar), tocando, indisponível (devolvida), não encontrada.
8. **Pedidos (admin)** (`/admin/musicas`, Painel do admin (apps/app)): Acompanhar compras, gerações que falharam, refações e devoluções do dia. Dados: Música, Valor, Moeda, Extras, Meio de pagamento, Status, Id da sessão na Stripe, Devolvida em. Estados: carregando, vazio, com pedidos, erro.

## Entregáveis
1. Os tokens dos dois temas, prontos para colar num arquivo CSS.
2. Um quadro por tela, em 1440 px e 390 px, tema claro e escuro, incluindo os estados listados.
3. Para cada tela, a lista dos componentes usados e qual elemento vence a tela.
```
