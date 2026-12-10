# Telas: Racha Casa

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

| Tela | Rota | Onde | Entidade |
|------|------|------|----------|
| Criar a casa | `/casa/nova` | Painel do usuário (apps/app) | Casa |
| Painel do mês | `/casa` | Painel do usuário (apps/app) | Casa |
| Contas do mês | `/casa/contas` | Painel do usuário (apps/app) | Conta |
| Lançar conta | `/casa/contas/nova` | Painel do usuário (apps/app) | Conta |
| Moradores | `/casa/moradores` | Painel do usuário (apps/app) | Morador |
| Fechamento do mês | `/casa/fechamento` | Painel do usuário (apps/app) | Fechamento |
| Parte do morador | `/m/[codigo]` | Landing (apps/web) | Transferência |
| Histórico | `/casa/historico` | Painel do usuário (apps/app) | Fechamento |

### Criar a casa

- Rota: `/casa/nova`
- Onde: Painel do usuário (apps/app)
- Objetivo: Criar a casa no primeiro acesso: nome, divisão padrão e os moradores com chave Pix, num passo só
- Estados a desenhar: vazio, preenchendo, erro de validação, salvando, sucesso
- Observações: Logo depois do onboarding do core. Explica os três modos de divisão com um exemplo em reais. O organizador entra já como primeiro morador.

![Criar a casa](screens/casa-nova.html)

### Painel do mês

- Rota: `/casa`
- Onde: Painel do usuário (apps/app)
- Objetivo: Mostrar o mês aberto: total da casa, a parte e o saldo de cada morador e o atalho para lançar conta e fechar o mês
- Estados a desenhar: vazio (sem contas no mês), carregando, com contas, mês fechado, erro
- Observações: Número grande no total e no saldo de cada um. Saldo positivo = tem a receber, negativo = deve. Seletor de casa só no plano Casa.

![Painel do mês](screens/casa.html)

### Contas do mês

- Rota: `/casa/contas`
- Onde: Painel do usuário (apps/app)
- Objetivo: Listar as contas fixas e variáveis do mês com valor, quem pagou e quem ficou de fora
- Estados a desenhar: vazio, carregando, com contas, fixa sem valor atualizado, erro
- Observações: Fixas e variáveis em grupos separados. A fixa copiada do mês anterior mostra "valor do mês passado" até ser ajustada.

![Contas do mês](screens/casa-contas.html)

### Lançar conta

- Rota: `/casa/contas/nova`
- Onde: Painel do usuário (apps/app)
- Objetivo: Lançar ou editar uma conta: descrição, valor, fixa ou variável, quem pagou, divisão e quem fica de fora
- Estados a desenhar: vazio, preenchendo, porcentagens não somam 100%, renda faltando, salvando, sucesso
- Observações: Prévia ao vivo da parte de cada morador enquanto preenche. Também abre como gaveta a partir do painel.

![Lançar conta](screens/casa-contas-nova.html)

### Moradores

- Rota: `/casa/moradores`
- Onde: Painel do usuário (apps/app)
- Objetivo: Cadastrar e editar moradores, chave Pix, renda e porcentagem, e copiar ou trocar o link de cada um
- Estados a desenhar: vazio, carregando, com moradores, morador sem chave Pix, erro
- Observações: A renda aparece só para o organizador. Aviso quando falta chave Pix em quem vai receber.

![Moradores](screens/casa-moradores.html)

### Fechamento do mês

- Rota: `/casa/fechamento`
- Onde: Painel do usuário (apps/app)
- Objetivo: Fechar o mês, ver as transferências mínimas e mandar o link e o lembrete de cada morador
- Estados a desenhar: pronto para fechar, fechado com transferências, tudo pago, plano grátis (marcar pago bloqueado), erro
- Observações: Cada transferência: de quem, para quem, valor, copiar link, lembrar por WhatsApp (wa.me) ou e-mail, marcar paga. Marcar paga e lembrete pedem o plano Casa, com chamada para assinar R$ 9,90 "R$ 2,48 por pessoa numa casa de quatro".

![Fechamento do mês](screens/casa-fechamento.html)

### Parte do morador

- Rota: `/m/[codigo]`
- Onde: Landing (apps/web)
- Objetivo: Página pública do morador, sem login: quanto deve no mês, para quem, a conta que gerou o valor e o Pix copia e cola
- Estados a desenhar: deve, tem a receber, nada a acertar, já pago, link inválido, mês ainda aberto
- Observações: Mobile primeiro: abre a partir do WhatsApp. Botão grande de copiar o Pix. Nada de dados de outros moradores além do nome de quem recebe. Rodapé leve com o produto: é canal de aquisição.

![Parte do morador](screens/m-codigo.html)

### Histórico

- Rota: `/casa/historico`
- Onde: Painel do usuário (apps/app)
- Objetivo: Ver os meses fechados com total e transferências e exportar em CSV
- Estados a desenhar: vazio, carregando, com meses, plano grátis (bloqueado), erro
- Observações: No plano grátis mostra o mês anterior desfocado e a chamada para o plano Casa.

![Histórico](screens/casa-historico.html)
