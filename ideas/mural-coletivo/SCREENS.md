# Telas: Ovacio

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

| Tela | Rota | Onde | Entidade |
|------|------|------|----------|
| Landing | `/` | Landing (apps/web) | - |
| Novo mural | `/cards/new` | Painel do usuário (apps/app) | Mural |
| Meus murais | `/cards` | Painel do usuário (apps/app) | Mural |
| Mural do organizador | `/cards/:id` | Painel do usuário (apps/app) | Mural |
| Desbloquear mural | `/cards/:id/upgrade` | Painel do usuário (apps/app) | Mural |
| Escrever recado | `/c/:slug` | Landing (apps/web) | Recado |
| Revelação | `/r/:token` | Landing (apps/web) | Mural |
| Equipe | `/team` | Painel do usuário (apps/app) | Pessoa da equipe |

### Landing

- Rota: `/`
- Onde: Landing (apps/web)
- Objetivo: Mostrar o mural sendo assinado e entregue e levar o organizador a começar um cartão
- Estados a desenhar: padrão
- Observações: Preços no fim, com os quatro planos; Equipe com lista de espera

![Landing](screens/index.html)

### Novo mural

- Rota: `/cards/new`
- Onde: Painel do usuário (apps/app)
- Objetivo: Criar o mural em um minuto: quem recebe, ocasião, data e hora
- Estados a desenhar: vazio, erro de validação, enviando
- Observações: Ocasião em grupo de opções; luto muda o texto de exemplo

![Novo mural](screens/cards-new.html)

### Meus murais

- Rota: `/cards`
- Onde: Painel do usuário (apps/app)
- Objetivo: Ver os murais em coleta e os entregues, com contagem de recados e hora da entrega
- Estados a desenhar: carregando, vazio, erro, com murais

![Meus murais](screens/cards.html)

### Mural do organizador

- Rota: `/cards/:id`
- Onde: Painel do usuário (apps/app)
- Objetivo: Copiar o link, acompanhar quem escreveu, esconder recados e mudar a entrega
- Estados a desenhar: coletando, sem recados, limite do grátis, entregue, erro
- Observações: Assinatura: a mesa com os recados como fichas

![Mural do organizador](screens/cards-id.html)

### Desbloquear mural

- Rota: `/cards/:id/upgrade`
- Onde: Painel do usuário (apps/app)
- Objetivo: Escolher entre mural completo, pacote de 5 e Equipe quando o grátis bate o limite
- Estados a desenhar: padrão, com crédito do pacote, pagamento falhou
- Observações: Stripe Checkout do core

![Desbloquear mural](screens/cards-id-upgrade.html)

### Escrever recado

- Rota: `/c/:slug`
- Onde: Landing (apps/web)
- Objetivo: O colega escreve o recado sem conta, no celular
- Estados a desenhar: formulário, enviado, erro de envio, mural entregue, limite do grátis
- Observações: Não mostra o e-mail de quem recebe

![Escrever recado](screens/c-slug.html)

### Revelação

- Rota: `/r/:token`
- Onde: Landing (apps/web)
- Objetivo: Quem recebe abre o envelope e lê todos os recados de uma vez
- Estados a desenhar: envelope fechado, aberto, link inválido
- Observações: Baixar PDF e Start a card for someone no fim

![Revelação](screens/r-token.html)

### Equipe

- Rota: `/team`
- Onde: Painel do usuário (apps/app)
- Objetivo: Subir a planilha e ver as próximas datas que viram mural sozinhas
- Estados a desenhar: vazio, prévia da importação, erro na planilha, com pessoas
- Observações: Linha de tratamento de dados visível

![Equipe](screens/team.html)
