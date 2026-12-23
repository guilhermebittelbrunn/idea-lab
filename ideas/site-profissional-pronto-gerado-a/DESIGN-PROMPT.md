# Prompt de design: Retratelia

> Gerado pelo kickoff. Cole o bloco abaixo no Claude Design (ou na ferramenta de design que for usar).
> Quando as telas voltarem, anexe cada uma no passo "Telas" do `pnpm kickoff`.

```text
Você vai desenhar as telas do MVP de "Retratelia".

## Produto
- O que é: Só entra a foto que a cliente autorizou.
- Problema que resolve: Maquiadora publica o rosto da cliente para conseguir trabalho, sem registro de que a foto foi autorizada nem jeito de tirar do portfólio se a cliente voltar atrás.
- Para quem: Maquiadoras autônomas de noivas e festas no Brasil que vendem pelo Instagram e fecham pelo WhatsApp.
- Tom de voz: Direta e de colega: diz o que acontece com a foto, sem juridiquês e sem usar medo de processo como argumento.

## Direção visual
- Estilo: minimalista, muito espaço em branco, poucas cores, tipografia em destaque
- Cor principal: #970d63; cor de apoio: #e5eaef
- Raio dos cantos: 0rem
- Fonte: Hanken Grotesk (sans) e Geist Mono para números e código
- Referências: Tema Almanac da hallmark; provas de contato de fotografia; ficha de arquivo.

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
1. **Página inicial** (`/`, Landing (apps/web)): Levar a maquiadora a criar o portfólio grátis, mostrando a ficha de um trabalho com o que a cliente autorizou. Estados: padrão.
2. **Autorização da cliente** (`/a/:codigo`, Landing (apps/web)): A cliente escolhe, foto a foto, o que pode aparecer e onde, ou não autoriza nenhuma. Dados: Código do link, Situação, Enviada em, Respondida em, Nome de quem respondeu, Tem 18 anos ou mais, Escolhas, Versão do termo. Estados: escolhendo, carregando, enviada, mudando a resposta, menor de idade, erro ao enviar, link não encontrado.
3. **Portfólio público** (`/p/:endereco`, Landing (apps/web)): Mostrar só as fotos autorizadas para o portfólio e levar a visitante ao WhatsApp. Dados: Nome profissional, Endereço público, Foto, Cidade, WhatsApp, Instagram, Apresentação, Serviços. Estados: com fotos, carregando, sem fotos autorizadas, erro, não encontrado.
4. **Trabalhos** (`/trabalhos`, Painel do usuário (apps/app)): Ver o que cada cliente respondeu e o que pede ação. Dados: Cliente, Ocasião, Data, Situação. Estados: com trabalhos, carregando, vazio, erro, limite do grátis.
5. **Novo trabalho** (`/trabalhos/novo`, Painel do usuário (apps/app)): Cadastrar as fotos de um atendimento e abrir o WhatsApp com o link pronto. Dados: Cliente, Ocasião, Data, Situação. Estados: preenchendo, enviando fotos, erro de validação, foto recusada, pronto para enviar.
6. **Trabalho** (`/trabalhos/:id`, Painel do usuário (apps/app)): Ver onde cada foto pode aparecer e o que apagar quando a cliente muda de ideia. Dados: Arquivo, Ordem, Portfólio, Instagram, TikTok, Apagada das redes em. Estados: respondido, aguardando resposta, mudou de ideia, nenhuma autorizada, carregando, erro.
7. **Termo da autorização** (`/trabalhos/:id/termo`, Painel do usuário (apps/app)): Mostrar o registro do que a cliente aceitou e baixar o PDF. Dados: Código do link, Situação, Enviada em, Respondida em, Nome de quem respondeu, Tem 18 anos ou mais, Escolhas, Versão do termo. Estados: respondido, com resposta substituída, gerando PDF, PDF só no plano pago, erro.
8. **Meu portfólio** (`/portfolio`, Painel do usuário (apps/app)): Editar o que aparece na página pública e copiar o link para a bio. Dados: Nome profissional, Endereço público, Foto, Cidade, WhatsApp, Instagram, Apresentação, Serviços. Estados: preenchido, salvando, salvo, endereço já usado, carregando, erro.

## Entregáveis
1. Os tokens dos dois temas, prontos para colar num arquivo CSS.
2. Um quadro por tela, em 1440 px e 390 px, tema claro e escuro, incluindo os estados listados.
3. Para cada tela, a lista dos componentes usados e qual elemento vence a tela.
```
