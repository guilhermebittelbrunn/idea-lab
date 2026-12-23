# Prompt de design: Cerimelia

> Gerado pelo kickoff. Cole o bloco abaixo no Claude Design (ou na ferramenta de design que for usar).
> Quando as telas voltarem, anexe cada uma no passo "Telas" do `pnpm kickoff`.

```text
Você vai desenhar as telas do MVP de "Cerimelia".

## Produto
- O que é: Cada fornecedor na hora certa
- Problema que resolve: Cerimonialista que toca vários casamentos ao mesmo tempo guarda checklist, fornecedores e parcelas em planilhas e manda o cronograma do dia em PDF no WhatsApp; o roteiro muda na véspera, os fornecedores ficam com versões diferentes e parcelas vencem sem ela ver.
- Para quem: Cerimonialista ou equipe de até 5 pessoas, com 10 a 30 casamentos por ano e 3 a 8 eventos abertos ao mesmo tempo (persona: Marina, 38, autônoma). Os fornecedores abrem o cronograma de graça, sem conta.
- Tom de voz: Exata, calma e de colega: diz a hora, o lugar e quem precisa saber, sem exclamação nem romantismo.

## Direção visual
- Estilo: minimalista, muito espaço em branco, poucas cores, tipografia em destaque
- Cor principal: #0d0d0d; cor de apoio: #00746d
- Raio dos cantos: 1rem
- Fonte: Epilogue (sans) e Geist Mono para números e código
- Referências: Tema Ink da hallmark (variação paper): quadro de avisos em preto, listas com fio fino e etiqueta de estado no fim da linha; verde-azulado só para o que está em dia.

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
1. **Página inicial** (`/`, Landing (apps/web)): Mostrar o que o fornecedor vê quando o horário muda e levar ao teste grátis num casamento.. Estados: padrão.
2. **Eventos** (`/eventos`, Painel do usuário (apps/app)): Dizer qual evento vem primeiro e o que falta nele; criar o próximo.. Dados: Nome, Tipo, Data, Local, Situação, Versão do cronograma, Publicado em. Estados: carregando, vazio, erro, limite do plano grátis, assinatura em pausa.
3. **Checklist do evento** (`/eventos/[id]`, Painel do usuário (apps/app)): Mostrar as tarefas por fase, com a atrasada primeiro.. Dados: Descrição, Prazo, Fase, Feita. Estados: carregando, vazio, fase concluída, erro.
4. **Fornecedores e parcelas** (`/eventos/[id]/fornecedores`, Painel do usuário (apps/app)): Contato, total, o que já foi pago e a próxima parcela de cada fornecedor do evento.. Dados: Nome, Categoria, WhatsApp, Valor total, Código do link, Versão aberta, Aberto em, Conversa aberta em. Estados: carregando, vazio, novo fornecedor, erro no campo, erro.
5. **Cronograma do dia** (`/eventos/[id]/cronograma`, Painel do usuário (apps/app)): Mudar horários e ver quem é afetado antes de publicar.. Dados: Hora, O que acontece, Onde, Hora na versão anterior. Estados: carregando, vazio, sem mudanças, erro ao publicar.
6. **Avisar fornecedores** (`/eventos/[id]/avisar`, Painel do usuário (apps/app)): Avisar cada afetado pelo WhatsApp e ver quem já abriu a versão nova.. Dados: Nome, Categoria, WhatsApp, Valor total, Código do link, Versão aberta, Aberto em, Conversa aberta em. Estados: carregando, todos abriram, sem telefone, erro.
7. **Parcelas a vencer** (`/parcelas`, Painel do usuário (apps/app)): Juntar as parcelas de todos os eventos por vencimento.. Dados: Número, Valor, Vencimento, Quem paga, Paga em. Estados: carregando, vazio, filtro sem resultado, marcada como paga, erro.
8. **Link do fornecedor** (`/c/[codigo]`, Landing (apps/web)): O fornecedor vê a que horas entra, o que mudou e o dia inteiro, sem conta e sem valores.. Dados: Hora, O que acontece, Onde, Hora na versão anterior. Estados: carregando, sem mudança, link trocado, evento encerrado, erro.

## Entregáveis
1. Os tokens dos dois temas, prontos para colar num arquivo CSS.
2. Um quadro por tela, em 1440 px e 390 px, tema claro e escuro, incluindo os estados listados.
3. Para cada tela, a lista dos componentes usados e qual elemento vence a tela.
```
