# Telas: ObraLupa

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

| Tela | Rota | Onde | Entidade |
|------|------|------|----------|
| Landing | `/` | Landing (apps/web) | - |
| Página do empreendimento | `/e/[slug]` | Landing (apps/web) | Empreendimento |
| Cadastro do contrato | `/app/contratos/novo` | Painel do usuário (apps/app) | Contrato |
| Painel do contrato | `/app/contratos/[id]` | Painel do usuário (apps/app) | Contrato |
| Parcelas | `/app/contratos/[id]/parcelas` | Painel do usuário (apps/app) | Parcela |
| Carta da indenização | `/app/contratos/[id]/carta` | Painel do usuário (apps/app) | Carta da indenização |
| Admin: índices e avisos | `/admin/indices` | Painel do admin (apps/app) | Índice mensal |

### Landing

- Rota: `/`
- Onde: Landing (apps/web)
- Objetivo: Explicar em uma tela o que o comprador ganha e levar ao cadastro do contrato; mostrar o preço da carta e quando ela é cobrada.
- Estados a desenhar: padrão
- Observações: Desktop 1440. Sem depoimento nem número de clientes. HTML: screens/index.html.

![Landing](screens/index.png)

### Página do empreendimento

- Rota: `/e/[slug]`
- Onde: Landing (apps/web)
- Objetivo: Página pública que circula no grupo do prédio: prazo, tolerância, dias de atraso e quantos contratos acompanham; leva ao cadastro.
- Estados a desenhar: no prazo, na tolerância, em atraso, não encontrado
- Observações: Celular 390. Nenhum dado pessoal. HTML: screens/e-slug.html.

![Página do empreendimento](screens/e-slug.png)

### Cadastro do contrato

- Rota: `/app/contratos/novo`
- Onde: Painel do usuário (apps/app)
- Objetivo: Cadastrar o contrato com o empreendimento já escolhido pelo link: valor, índice, datas e tolerância.
- Estados a desenhar: preenchendo, erro de validação, salvando
- Observações: Celular 390. HTML: screens/app-contratos-novo.html.

![Cadastro do contrato](screens/app-contratos-novo.png)

### Painel do contrato

- Rota: `/app/contratos/[id]`
- Onde: Painel do usuário (apps/app)
- Objetivo: A régua do prazo (entrega, tolerância, atraso) e a indenização acumulada; leva às parcelas e à carta.
- Estados a desenhar: em atraso, na tolerância, carregando, erro
- Observações: Celular 390. É a tela que o produto é. HTML: screens/app-contratos-id.html.

![Painel do contrato](screens/app-contratos-id.png)

### Parcelas

- Rota: `/app/contratos/[id]/parcelas`
- Onde: Painel do usuário (apps/app)
- Objetivo: Tabela das parcelas com o valor de tabela, o corrigido e o do boleto, e a diferença de cada uma.
- Estados a desenhar: com diferença, vazio, índice atrasado, carregando
- Observações: Celular 390. HTML: screens/app-contratos-id-parcelas.html.

![Parcelas](screens/app-contratos-id-parcelas.png)

### Carta da indenização

- Rota: `/app/contratos/[id]/carta`
- Onde: Painel do usuário (apps/app)
- Objetivo: Antes da compra: a conta resumida e o botão de R$ 179. Depois: a conta mês a mês e o PDF da carta.
- Estados a desenhar: liberada para compra, comprada, ainda na tolerância, pagamento recusado
- Observações: Celular 390. HTML: screens/app-contratos-id-carta.html.

![Carta da indenização](screens/app-contratos-id-carta.png)

### Admin: índices e avisos

- Rota: `/admin/indices`
- Onde: Painel do admin (apps/app)
- Objetivo: Acompanhar a busca mensal do INCC no Banco Central, buscar de novo quando falha, ver os avisos enviados e as cartas devolvidas.
- Estados a desenhar: tudo em dia, busca com erro, vazio
- Observações: Desktop 1440. HTML: screens/admin-indices.html.

![Admin: índices e avisos](screens/admin-indices.png)
