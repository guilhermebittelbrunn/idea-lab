# Prompt de design: Inkfirma

> Gerado pelo kickoff. Cole o bloco abaixo no Claude Design (ou na ferramenta de design que for usar).
> Quando as telas voltarem, anexe cada uma no passo "Telas" do `pnpm kickoff`.

```text
Você vai desenhar as telas do MVP de "Inkfirma".

## Produto
- O que é: A ficha do cliente, assinada no celular e achada em segundos.
- Problema que resolve: O estúdio de tatuagem, piercing ou micropigmentação precisa guardar o termo de consentimento e a anamnese de cada cliente, que a vigilância sanitária cobra na ficha; o papel se perde, vem sem a assinatura do responsável do menor e não prova qual texto a pessoa leu.
- Para quem: Dono de estúdio de tatuagem, piercing ou micropigmentação com 2 a 6 profissionais, num município em que a vigilância já pede o termo anexado à ficha, que decide e paga sozinho; o tatuador solo é público secundário. O cliente assina no celular sem pagar.
- Tom de voz: Exata, calma e do balcão: fala de data, hora, versão e nome, sem assustar com multa e sem prometer que a vigilância aceita a ficha digital.

## Direção visual
- Estilo: minimalista, muito espaço em branco, poucas cores, tipografia em destaque
- Cor principal: #007948; cor de apoio: #a9e8c6
- Raio dos cantos: 0.625rem
- Fonte: Schibsted Grotesk (sans) e Geist Mono para números e código
- Referências: Tema Dose da hallmark (papel quente, etiqueta de farmácia em DM Mono, carimbo verde de assinado); texto em Instrument Sans; página de assinatura do cliente com o selo da marca no rodapé.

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
1. **Landing** (`/`, Landing (apps/web)): Explicar a ficha assinada no celular para o dono de estúdio e levar ao teste de 30 dias. Estados: padrão.
2. **Ficha do cliente (assinatura)** (`/f/[estudio]`, Landing (apps/web)): O cliente preenche dados, anamnese e assina no celular, sem conta. Dados: status, respostas da anamnese, alerta de saúde, assinatura (traço), assinada em, IP e aparelho, profissional, procedimento e região do corpo, tinta, marca e lote, PDF. Estados: preenchendo, alerta de saúde, menor de idade, enviando, assinada, link inválido, estúdio pausado.
3. **Assinatura do responsável** (`/f/[estudio]/responsavel/[token]`, Landing (apps/web)): O responsável do menor lê a ficha e assina pelo link. Dados: nome completo, documento, parentesco, assinatura (traço), assinada em, link de assinatura. Estados: lendo, assinada, link expirado.
4. **Hoje** (`/hoje`, Painel do usuário (apps/app)): O balcão do dia: fichas que chegaram, alertas de saúde e menores aguardando responsável. Dados: status, respostas da anamnese, alerta de saúde, assinatura (traço), assinada em, IP e aparelho, profissional, procedimento e região do corpo, tinta, marca e lote, PDF. Estados: com fichas, vazio, carregando, erro.
5. **Arquivo de clientes** (`/clientes`, Painel do usuário (apps/app)): Achar um cliente por nome ou telefone e abrir as fichas dele. Dados: nome completo, data de nascimento, telefone, e-mail, documento. Estados: lista, busca sem resultado, vazio, carregando.
6. **Ficha assinada** (`/clientes/[id]/fichas/[fichaId]`, Painel do usuário (apps/app)): Ver a ficha com o carimbo, a versão aceita, a anamnese e preencher tinta e lote. Dados: status, respostas da anamnese, alerta de saúde, assinatura (traço), assinada em, IP e aparelho, profissional, procedimento e região do corpo, tinta, marca e lote, PDF. Estados: assinada, aguardando responsável, salvando tinta e lote, erro ao gerar PDF.
7. **Editor da ficha** (`/ficha`, Painel do usuário (apps/app)): Editar consentimento e anamnese e publicar uma versão nova. Dados: número da versão, texto do consentimento, perguntas de anamnese, pede tinta e lote, publicada em, hash do texto. Estados: rascunho, diferença para a versão atual, publicada, erro de validação.
8. **QR e exportação** (`/balcao`, Painel do usuário (apps/app)): Imprimir o QR do balcão e exportar as fichas de um período para a fiscalização. Dados: período, filtro, formato, gerada em, quantidade de fichas. Estados: pronto, gerando exportação, exportação pronta, período sem fichas.

## Entregáveis
1. Os tokens dos dois temas, prontos para colar num arquivo CSS.
2. Um quadro por tela, em 1440 px e 390 px, tema claro e escuro, incluindo os estados listados.
3. Para cada tela, a lista dos componentes usados e qual elemento vence a tela.
```
