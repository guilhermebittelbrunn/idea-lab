# Prompt de design: Versiona

> Gerado pelo kickoff. Cole o bloco abaixo no Claude Design (ou na ferramenta de design que for usar).
> Quando as telas voltarem, anexe cada uma no passo "Telas" do `pnpm kickoff`.

```text
Você vai desenhar as telas do MVP de "Versiona".

## Produto
- O que é: Cada procedimiento vigente, aprobado y leído.
- Problema que resolve: A PME certificada na ISO 9001 controla procedimentos numa pasta compartilhada e numa planilha, sem registro de quem aprovou cada versão nem de quem leu, e monta as provas à mão na semana da auditoria.
- Para quem: Pyme industrial ou de serviços com ISO 9001 e de 30 a 100 funcionários, na Espanha; a pessoa é o responsável pela qualidade (muitas vezes também administrativo), que acumula funções, usa planilha e Drive, e recebe indicação de um consultor externo de ISO.
- Tom de voz: Exata, sóbria e prática, como um registro: diz qual versão vale, quem aprovou e quem falta ler, sem prometer tranquilidade.

## Direção visual
- Estilo: minimalista, muito espaço em branco, poucas cores, tipografia em destaque
- Cor principal: #2055E1; cor de apoio: #F4B522
- Raio dos cantos: 0.625rem
- Fonte: Onest (sans) e Geist Mono para números e código
- Referências: Paleta da Marca (cobalto #2055E1, âmbar #F4B522, tinta #0A0D13) sobre papel cinza frio #F5F7FA com superfícies quase brancas. Onest em todo o texto da interface e Chivo Mono só nos códigos (PR-07) e nas versões (v4). Raio de 12 px nos painéis e 8 px nos controles, bordas de 1 px e sombra leve. A lista mestra é a tela principal: uma linha por documento com versão vigente, barra de leitura e próxima revisão. Ajustado nas Telas em 2026-12-17, a pedido, porque o tema Wayfind (monoespaçada em tudo, bordas de 2 px, sem raio) parecia página web antiga.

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
1. **Landing** (`/es`, Landing (apps/web)): Explicar em 10 segundos o que muda em relação à pasta e à planilha e levar ao teste de 30 dias com a lista mestra. Estados: padrão.
2. **Lista maestra** (`/documentos`, Painel do usuário (apps/app)): Ver de relance cada documento, a versão vigente, a aprovação, quem falta ler e a próxima revisão; é a tela principal do produto. Dados: code, title, process, ownerName, ownerEmail, reviewMonths, nextReviewAt, status. Estados: cheio, carregando, vazio (importar a lista mestra), erro.
3. **Ficha do documento** (`/documentos/[id]`, Painel do usuário (apps/app)): Ver a versão vigente, o histórico de versões, as aprovações e a ciência de leitura por pessoa, e lembrar quem falta. Dados: code, title, process, ownerName, ownerEmail, reviewMonths, nextReviewAt, status. Estados: vigente com leituras pendentes, carregando, versão em aprovação, erro.
4. **Nova versão** (`/documentos/[id]/nueva-version`, Painel do usuário (apps/app)): Subir o arquivo da versão nova, escrever o que mudou e escolher aprovadores e áreas leitoras. Dados: number, file, changeSummary, preparedBy, status, effectiveAt, document. Estados: preenchendo, enviando, erro de validação, arquivo grande demais.
5. **Aprovar versão** (`/aprobar/[token]`, Landing (apps/web)): O aprovador, sem conta, vê o arquivo e o que mudou e aprova ou recusa com comentário. Dados: version, approver, decision, comment, decidedAt. Estados: pendente, aprovada, link expirado, recusa sem comentário.
6. **Confirmar leitura** (`/leer/[token]`, Landing (apps/web)): O funcionário, sem conta, abre o procedimento e confirma que leu e entendeu esta versão. Dados: version, reader, sentAt, readAt, remindersSent. Estados: pendente, confirmada, versão substituída, erro ao abrir o arquivo.
7. **Informe para el auditor** (`/informe`, Painel do usuário (apps/app)): Montar o relatório de evidências de uma data de corte: documentos vigentes, aprovações e ciência de leitura, e baixar PDF e CSV. Estados: pronto, gerando PDF, com pendências, sem documentos vigentes.
8. **Panel de socio** (`/socios`, Painel do usuário (apps/app)): O consultor parceiro copia o link de indicação e acompanha as empresas indicadas, o estado de cada conta e a comissão do mês. Dados: companyName, mode, accountStatus, monthCommission, joinedAt. Estados: com indicações, carregando, sem indicações, erro.

## Entregáveis
1. Os tokens dos dois temas, prontos para colar num arquivo CSS.
2. Um quadro por tela, em 1440 px e 390 px, tema claro e escuro, incluindo os estados listados.
3. Para cada tela, a lista dos componentes usados e qual elemento vence a tela.
```
