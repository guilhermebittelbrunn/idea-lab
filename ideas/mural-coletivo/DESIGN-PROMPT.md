# Prompt de design: Ovacio

> Gerado pelo kickoff. Cole o bloco abaixo no Claude Design (ou na ferramenta de design que for usar).
> Quando as telas voltarem, anexe cada uma no passo "Telas" do `pnpm kickoff`.

```text
Você vai desenhar as telas do MVP de "Ovacio".

## Produto
- O que é: Everyone's note, delivered at once.
- Problema que resolve: Juntar recados de despedida e aniversário de um time híbrido hoje é cobrar cada colega por Slack ou e-mail e montar tudo à mão num Google Slides ou num cartão de papel; quando ninguém organiza, a pessoa fica sem nada.
- Para quem: Nicho: empresas híbridas de 50 a 200 funcionários nos EUA e no Canadá sem ferramenta de reconhecimento paga. Persona: a pessoa de People Ops ou o líder que organiza o cartão, com a gerente de operações aprovando gasto novo.
- Tom de voz: Warm, direct and short, like a colleague who organizes well without fuss; it talks about people and occasions, and lowers the tone for farewells and grief.

## Direção visual
- Estilo: amigável, cantos arredondados, ilustrações leves, cores quentes
- Cor principal: #bb3d31; cor de apoio: #ef8b7b
- Raio dos cantos: 0.625rem
- Fonte: Hanken Grotesk (sans) e Geist Mono para números e código
- Referências: Hallmark theme Coral (stationery on a felt desk, coral pressed into the paper for the delivered state); Paperless Post for the envelope reveal; avoid Kudoboard-style confetti and GIF walls.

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
1. **Landing** (`/`, Landing (apps/web)): Mostrar o mural sendo assinado e entregue e levar o organizador a começar um cartão. Estados: padrão.
2. **Novo mural** (`/cards/new`, Painel do usuário (apps/app)): Criar o mural em um minuto: quem recebe, ocasião, data e hora. Dados: recipientName, recipientEmail, occasion, deliverAt, timezone, status, tier, publicSlug, revealToken, source. Estados: vazio, erro de validação, enviando.
3. **Meus murais** (`/cards`, Painel do usuário (apps/app)): Ver os murais em coleta e os entregues, com contagem de recados e hora da entrega. Dados: recipientName, recipientEmail, occasion, deliverAt, timezone, status, tier, publicSlug, revealToken, source. Estados: carregando, vazio, erro, com murais.
4. **Mural do organizador** (`/cards/:id`, Painel do usuário (apps/app)): Copiar o link, acompanhar quem escreveu, esconder recados e mudar a entrega. Dados: recipientName, recipientEmail, occasion, deliverAt, timezone, status, tier, publicSlug, revealToken, source. Estados: coletando, sem recados, limite do grátis, entregue, erro.
5. **Desbloquear mural** (`/cards/:id/upgrade`, Painel do usuário (apps/app)): Escolher entre mural completo, pacote de 5 e Equipe quando o grátis bate o limite. Dados: recipientName, recipientEmail, occasion, deliverAt, timezone, status, tier, publicSlug, revealToken, source. Estados: padrão, com crédito do pacote, pagamento falhou.
6. **Escrever recado** (`/c/:slug`, Landing (apps/web)): O colega escreve o recado sem conta, no celular. Dados: authorName, authorEmail, message, photo, hidden. Estados: formulário, enviado, erro de envio, mural entregue, limite do grátis.
7. **Revelação** (`/r/:token`, Landing (apps/web)): Quem recebe abre o envelope e lê todos os recados de uma vez. Dados: recipientName, recipientEmail, occasion, deliverAt, timezone, status, tier, publicSlug, revealToken, source. Estados: envelope fechado, aberto, link inválido.
8. **Equipe** (`/team`, Painel do usuário (apps/app)): Subir a planilha e ver as próximas datas que viram mural sozinhas. Dados: name, email, birthday, startDate, active. Estados: vazio, prévia da importação, erro na planilha, com pessoas.

## Entregáveis
1. Os tokens dos dois temas, prontos para colar num arquivo CSS.
2. Um quadro por tela, em 1440 px e 390 px, tema claro e escuro, incluindo os estados listados.
3. Para cada tela, a lista dos componentes usados e qual elemento vence a tela.
```
