# Prompt de design: Cartas de Domingo

> Gerado pelo kickoff. Cole o bloco abaixo no Claude Design (ou na ferramenta de design que for usar).
> Quando as telas voltarem, anexe cada uma no passo "Telas" do `pnpm kickoff`.

```text
Você vai desenhar as telas do MVP de "Cartas de Domingo".

## Produto
- O que é: Uma pergunta por semana. Um livro no fim do ano.
- Problema que resolve: Filhos e netos querem guardar as histórias de pais e avós, mas a conversa não acontece ou se perde em áudios de WhatsApp; quando a pessoa morre, as histórias vão junto.
- Para quem: Nicho: filhos e filhas de 35 a 55 anos, de renda média-alta, com pai ou mãe de 70 anos ou mais que usa WhatsApp e mora em outra cidade, comprando presente de data. Persona: Carla, 43, analista em São Paulo, pai viúvo de 76 anos em Londrina, que manda áudio e nunca digitou; ela decide a compra e consulta os irmãos.
- Tom de voz: Paciente, concreta e sóbria: uma pergunta de cada vez, com a casa, o ano e a cidade, afeto sem açúcar.

## Direção visual
- Estilo: amigável, cantos arredondados, ilustrações leves, cores quentes
- Cor principal: #3a1e0e; cor de apoio: #c9212e
- Raio dos cantos: 0rem
- Fonte: Yeseva One + Archivo (sans) e Geist Mono para números e código
- Referências: Tema Solstice da hallmark (papel creme #f6e9d5, tinta marrom, fio dourado #de9c31, botões em pílula). Almanaque de família, livro de receitas da avó, cartas guardadas numa caixa; fotos quentes em luz de fim de tarde.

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
1. **Home** (`/`, Landing (apps/web)): Levar o filho que procura presente para o pai ao teste grátis, mostrando a carta de domingo e o livro que ela vira. Estados: padrão.
2. **Novo livro** (`/livros/novo`, Painel do usuário (apps/app)): Cadastrar o contador, o canal e a primeira pergunta para o livro nascer em teste, sem cartão. Dados: nome, comoChamar, parentesco, canal, email, celular, consentimentoEm. Estados: vazio, erro de validação, enviando, sucesso.
3. **Painel do livro** (`/livros/[id]`, Painel do usuário (apps/app)): Mostrar o ano em cartas: a próxima pergunta, as histórias que chegaram, os leitores e o PDF. Dados: titulo, diaDoEnvio, horaDoEnvio, status, respostasNoTeste, semanaAtual, pagoEm, valorPago, stripeCheckoutId. Estados: teste com respostas, aguardando pagamento, carregando, nenhuma resposta ainda, erro.
4. **Pergunta da semana** (`/livros/[id]/perguntas`, Painel do usuário (apps/app)): Trocar a pergunta do próximo domingo por outra do banco ou escrever uma própria. Dados: texto, tema, mercado, sensivel, ordem. Estados: lista, escrevendo a própria, fila fechada no domingo, carregando, erro.
5. **Pagamento depois da 3ª resposta** (`/livros/[id]/pagamento`, Painel do usuário (apps/app)): Fechar a compra de R$ 219 mostrando as três histórias que já existem e o reembolso. Dados: titulo, diaDoEnvio, horaDoEnvio, status, respostasNoTeste, semanaAtual, pagoEm, valorPago, stripeCheckoutId. Estados: aguardando pagamento, pagamento recusado, pago, redirecionando ao Checkout.
6. **Resposta do contador** (`/r/[token]`, Landing (apps/web)): O pai lê a pergunta e responde ditando ou digitando, sem login. Dados: semana, textoDaPergunta, status, agendadaPara, token, lembreteEm, resposta, foto, respondidaEm. Estados: primeira resposta com aceite, enviando, enviada, link já respondido, link inválido, erro ao enviar.
7. **História** (`/h/[token]`, Landing (apps/web)): A família lê a história da semana; no rodapé, dê um livro destes. Dados: semana, textoDaPergunta, status, agendadaPara, token, lembreteEm, resposta, foto, respondidaEm. Estados: com foto, sem foto, leitor saiu, link inválido.

## Entregáveis
1. Os tokens dos dois temas, prontos para colar num arquivo CSS.
2. Um quadro por tela, em 1440 px e 390 px, tema claro e escuro, incluindo os estados listados.
3. Para cada tela, a lista dos componentes usados e qual elemento vence a tela.
```
