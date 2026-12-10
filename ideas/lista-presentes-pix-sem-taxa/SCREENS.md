# Telas: Cotamor

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

| Tela | Rota | Onde | Entidade |
|------|------|------|----------|
| Início | `/` | Landing (apps/web) | - |
| Site do casal | `/[endereco]` | Landing (apps/web) | Casamento |
| Presente e Pix | `/[endereco]/presente/[id]` | Landing (apps/web) | Contribuição |
| Confirmar presença | `/[endereco]/presenca` | Landing (apps/web) | Presença |
| Meu site | `/app/site` | Painel do usuário (apps/app) | Casamento |
| Presentes | `/app/presentes` | Painel do usuário (apps/app) | Presente |
| Recebidos | `/app/recebidos` | Painel do usuário (apps/app) | Contribuição |
| Presenças | `/app/presencas` | Painel do usuário (apps/app) | Presença |

### Início

- Rota: `/`
- Onde: Landing (apps/web)
- Objetivo: Vender os R$ 99 com a conta da taxa: quanto fica com cada site em R$ 10 mil de presentes, e o que o produto não faz (conferência manual)
- Estados a desenhar: padrão
- Observações: Hero com a tela real do convidado; tabela de taxas com fonte; faixa de preço; três perguntas.

![Início](screens/inicio.png)

### Site do casal

- Rota: `/[endereco]`
- Onde: Landing (apps/web)
- Objetivo: O convidado vê nomes, data, local, história e a lista de presentes com as cotas livres de cada um
- Estados a desenhar: carregando, vazio, encerrado, erro, sucesso
- Observações: Celular. Rodapé "feito com Cotamor" é o canal de indicação.

![Site do casal](screens/site-do-casal.png)

### Presente e Pix

- Rota: `/[endereco]/presente/[id]`
- Onde: Landing (apps/web)
- Objetivo: O convidado escolhe as cotas, deixa nome e recado e recebe o QR Code e o copia e cola com o valor; avisa que pagou
- Estados a desenhar: vazio, carregando, erro, sucesso
- Observações: Celular. Estado de presente completo quando outra pessoa pega as últimas cotas.

![Presente e Pix](screens/presente-pix.png)

### Confirmar presença

- Rota: `/[endereco]/presenca`
- Onde: Landing (apps/web)
- Objetivo: O convidado diz se vai, com acompanhantes e restrição alimentar
- Estados a desenhar: vazio, carregando, erro, sucesso
- Observações: Celular. Estado de prazo encerrado.

![Confirmar presença](screens/presenca.png)

### Meu site

- Rota: `/app/site`
- Onde: Painel do usuário (apps/app)
- Objetivo: O casal preenche os dados do casamento e a chave Pix e publica pagando R$ 99
- Estados a desenhar: carregando, erro, sucesso
- Observações: Aviso de CPF como chave; teste com Pix de R$ 1,00; pagamento em processamento; no ar.

![Meu site](screens/app-site.png)

### Presentes

- Rota: `/app/presentes`
- Onde: Painel do usuário (apps/app)
- Objetivo: O casal monta e edita a lista e vê quanto já recebeu e quanto espera conferência
- Estados a desenhar: vazio, carregando, erro, sucesso
- Observações: Exclusão de presente com cotas dadas tira do site sem apagar.

![Presentes](screens/app-presentes.png)

### Recebidos

- Rota: `/app/recebidos`
- Onde: Painel do usuário (apps/app)
- Objetivo: O casal confere cada Pix avisado contra o extrato e marca recebido ou não chegou; depois marca quem já agradeceu
- Estados a desenhar: vazio, carregando, erro, sucesso
- Observações: Desenhada para o celular, ao lado do app do banco. Não chegou libera as cotas, com desfazer.

![Recebidos](screens/app-recebidos.png)

### Presenças

- Rota: `/app/presencas`
- Onde: Painel do usuário (apps/app)
- Objetivo: O casal vê quantas pessoas vêm para o buffet e as respostas com restrição e recado
- Estados a desenhar: vazio, carregando, erro

![Presenças](screens/app-presencas.png)
