# Prompt de design: Anfilista

> Gerado pelo kickoff. Cole o bloco abaixo no Claude Design (ou na ferramenta de design que for usar).
> Quando as telas voltarem, anexe cada uma no passo "Telas" do `pnpm kickoff`.

```text
Você vai desenhar as telas do MVP de "Anfilista".

## Produto
- O que é: A lista da portaria pronta antes do hóspede chegar.
- Problema que resolve: O anfitrião de temporada em prédio com portaria repete a cada reserva o Wi-Fi, o código da porta e as regras, e monta à mão a lista de nomes, documentos e placa que o porteiro exige; um nome errado barra o hóspede na entrada.
- Para quem: Nicho: anfitrião de 2 a 20 imóveis de temporada em apartamento com portaria, no Airbnb ou no Booking, sem PMS. Persona: dono de 2 ou 3 apartamentos em capital ou cidade de praia, que já foi chamado pela portaria por nome faltando na lista; ele paga e decide sozinho, e o porteiro ou o síndico aprova o formato da lista.
- Tom de voz: Prático, preciso e cordial: fala de nome, documento, placa e horário, com número sempre com unidade, e escreve ao porteiro como um anfitrião num dia bom.

## Direção visual
- Estilo: amigável, cantos arredondados, ilustrações leves, cores quentes
- Cor principal: #fc6b33; cor de apoio: #246e3a
- Raio dos cantos: 0.625rem
- Fonte: Red Hat Text (sans) e Geist Mono para números e código
- Referências: Tema Furrow da hallmark (furrow): papel manilha #f5f1ea, tinta #14110f, tangerina só como preenchimento com texto tinta, verde para o que está liberado. Títulos em Red Hat Display 600, figuras (documento, placa, data, código) em Red Hat Mono. Livro de visitantes da portaria, ficha de hóspede em papel, crachá de visitante.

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
1. **Home** (`/`, Landing (apps/web)): Levar o anfitrião de prédio com portaria ao teste de 30 dias, mostrando a lista pronta saindo do link do hóspede para o WhatsApp do porteiro.. Estados: padrão.
2. **Gerador grátis da lista** (`/lista-de-hospedes-para-portaria`, Landing (apps/web)): Página de busca: monta uma lista de hóspedes sem conta, para copiar no WhatsApp, e chama para o link que o hóspede preenche sozinho.. Dados: Nome completo, Tipo de documento, Número do documento, Menor de idade. Estados: vazio, preenchido, erro de validação, copiado.
3. **Reservas** (`/reservas`, Painel do usuário (apps/app)): Mostrar o que falta em cada reserva da semana: quem não preencheu, quem está pronta para a portaria, quem já foi enviada.. Dados: Responsável, Check-in, Check-out, Chegada prevista, Placa, Modelo e cor do carro, Token do link, Status, Enviada à portaria em. Estados: carregando, vazio, erro, excesso.
4. **Reserva e lista da portaria** (`/reservas/[id]`, Painel do usuário (apps/app)): Conferir a lista montada no modelo do prédio e mandar ao porteiro pelo WhatsApp; encerrar a estadia apaga os dados.. Dados: Responsável, Check-in, Check-out, Chegada prevista, Placa, Modelo e cor do carro, Token do link, Status, Enviada à portaria em. Estados: aguardando hóspede, preenchida, enviada, encerrada.
5. **Imóvel e guia da casa** (`/imoveis/[id]`, Painel do usuário (apps/app)): Escrever o guia da casa em seções fixas e definir o horário em que Wi-Fi e código aparecem.. Dados: Apelido, Apartamento, Capacidade, Rede e senha do Wi-Fi, Código da porta, Horário de liberação, Estacionamento, Regras do prédio, Check-out, Prazo para apagar dados. Estados: carregando, erro ao salvar, salvo.
6. **Prédio e modelo da lista** (`/predios/[id]`, Painel do usuário (apps/app)): Montar o formato que a portaria aceita: campos, ordem, saudação e WhatsApp do porteiro, com a mensagem de exemplo ao lado.. Dados: Nome, Endereço, WhatsApp da portaria, Campos da lista, Saudação. Estados: carregando, sem WhatsApp, salvo.
7. **Pré-check-in do hóspede** (`/r/[token]`, Landing (apps/web)): O hóspede preenche nome e documento de cada pessoa, placa e horário de chegada, sem criar conta.. Dados: Nome completo, Tipo de documento, Número do documento, Menor de idade. Estados: preenchendo, erro de validação, enviado, link expirado.
8. **Guia da casa** (`/g/[token]`, Landing (apps/web)): O hóspede lê o guia; Wi-Fi e código da porta aparecem só a partir do horário de liberação do dia do check-in.. Dados: Apelido, Apartamento, Capacidade, Rede e senha do Wi-Fi, Código da porta, Horário de liberação, Estacionamento, Regras do prédio, Check-out, Prazo para apagar dados. Estados: antes do dia, liberado, depois do check-out.

## Entregáveis
1. Os tokens dos dois temas, prontos para colar num arquivo CSS.
2. Um quadro por tela, em 1440 px e 390 px, tema claro e escuro, incluindo os estados listados.
3. Para cada tela, a lista dos componentes usados e qual elemento vence a tela.
```
