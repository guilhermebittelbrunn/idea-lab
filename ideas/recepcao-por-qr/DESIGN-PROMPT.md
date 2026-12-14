# Prompt de design: Visiporta

> Gerado pelo kickoff. Cole o bloco abaixo no Claude Design (ou na ferramenta de design que for usar).
> Quando as telas voltarem, anexe cada uma no passo "Telas" do `pnpm kickoff`.

```text
Você vai desenhar as telas do MVP de "Visiporta".

## Produto
- O que é: Registro de visitas que o seu DPO aceita.
- Problema que resolve: Escritórios e coworkings pequenos registram visitantes num caderno ou numa planilha: o anfitrião não sabe que a visita chegou, o termo fica sem assinatura, os nomes ficam à vista do visitante seguinte e, quando o DPO, o jurídico ou um simulado de evacuação pergunta, ninguém prova quem entrou nem quem ainda está no prédio.
- Para quem: Escritório ou coworking de 10 a 50 pessoas, na Espanha e no Brasil, que recebe clientes e prestadores todos os dias e já foi cobrado por DPO, jurídico ou auditoria sobre o registro de visitas. Persona: a office manager ou responsável administrativa que escolhe e paga a ferramenta no cartão da empresa, sem pedir aprovação de TI.
- Tom de voz: Clara, exata e calma: fala de datas, prazos e pessoas, com número e unidade, sem alarme nem promessa vaga.

## Direção visual
- Estilo: minimalista, muito espaço em branco, poucas cores, tipografia em destaque
- Cor principal: #fc6b33; cor de apoio: #246e3a
- Raio dos cantos: 0.625rem
- Fonte: Red Hat Text (sans) e Geist Mono para números e código
- Referências: Tema Furrow da hallmark: papel manila #f5f1ea, tinta #14110f, tangerina #fc6b33 só como fundo com texto em tinta, verde #246e3a para dentro agora e termo assinado. Red Hat Display 600 nos títulos, Red Hat Text no texto, Red Hat Mono nas horas e datas. Material: livro de visitas de portaria e caderno de campo; a planta do escritório no lugar do mapa.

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
1. **Landing (es)** (`/es`, Landing (apps/web)): Levar a office manager que foi cobrada pelo DPO a começar o teste de 30 dias sem cartão; mostra o registro como ele chega, o preço de € 29 por sede e o prazo de guarda. Estados: padrão, formulário de contato enviado, erro no envio.
2. **Entrada do visitante** (`/v/[codigo]`, Landing (apps/web)): O visitante, no próprio celular, diz quem é e quem veio ver. Dados: nome do visitante, e-mail do visitante, empresa, telefone, anfitrião, origem, status, data marcada, entrada, saída, versão do termo assinada, assinatura, token de saída, apagar em. Estados: vazio, erro de validação, visita marcada encontrada, sede sem assinatura ativa, carregando.
3. **Termo e assinatura** (`/v/[codigo]/firma`, Landing (apps/web)): O visitante lê o aviso de dados e o termo e assina com o dedo; ao confirmar, vê que o anfitrião foi avisado e o link de saída. Dados: nome do visitante, e-mail do visitante, empresa, telefone, anfitrião, origem, status, data marcada, entrada, saída, versão do termo assinada, assinatura, token de saída, apagar em. Estados: sem assinatura, assinado, enviando, confirmado, erro no envio.
4. **Saída do visitante** (`/v/salida/[token]`, Landing (apps/web)): O visitante registra a saída pelo link do e-mail, sem tablet nem recepção. Dados: nome do visitante, e-mail do visitante, empresa, telefone, anfitrião, origem, status, data marcada, entrada, saída, versão do termo assinada, assinatura, token de saída, apagar em. Estados: pronto para sair, saída registrada, link já usado, link inválido.
5. **Dentro agora** (`/app/dentro`, Painel do usuário (apps/app)): A recepção vê quem está no prédio agora, marca saídas e, num alarme, imprime ou baixa a lista de evacuação. Dados: nome do visitante, e-mail do visitante, empresa, telefone, anfitrião, origem, status, data marcada, entrada, saída, versão do termo assinada, assinatura, token de saída, apagar em. Estados: com visitas, vazio, carregando, erro.
6. **Registro de visitas** (`/app/visitas`, Painel do usuário (apps/app)): Histórico das visitas com termo assinado, filtro por dia e anfitrião, exportação para auditoria e quantas visitas se apagam na próxima semana. Dados: nome do visitante, e-mail do visitante, empresa, telefone, anfitrião, origem, status, data marcada, entrada, saída, versão do termo assinada, assinatura, token de saída, apagar em. Estados: com visitas, vazio, carregando, erro, filtro sem resultado.
7. **Nova visita** (`/app/visitas/nueva`, Painel do usuário (apps/app)): Pré-registrar uma visita marcada (o visitante recebe o link) ou registrar agora quem chegou sem celular. Dados: nome do visitante, e-mail do visitante, empresa, telefone, anfitrião, origem, status, data marcada, entrada, saída, versão do termo assinada, assinatura, token de saída, apagar em. Estados: vazio, erro de validação, enviando, link enviado.
8. **Sede** (`/app/sede`, Painel do usuário (apps/app)): Configurar a sede: cartaz com o QR, anfitriões, termo ativo por idioma, prazo de guarda e saída automática. Dados: nome, endereço, código do QR, idioma padrão, prazo de guarda (dias), saída automática, campos pedidos, encarregado de dados. Estados: configurada, sem anfitriões, salvando, erro ao salvar.

## Entregáveis
1. Os tokens dos dois temas, prontos para colar num arquivo CSS.
2. Um quadro por tela, em 1440 px e 390 px, tema claro e escuro, incluindo os estados listados.
3. Para cada tela, a lista dos componentes usados e qual elemento vence a tela.
```
