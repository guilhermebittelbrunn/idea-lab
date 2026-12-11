# Telas: Cartas de Domingo

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

| Tela | Rota | Onde | Entidade |
|------|------|------|----------|
| Home | `/` | Landing (apps/web) | - |
| Novo livro | `/livros/novo` | Painel do usuário (apps/app) | Contador |
| Painel do livro | `/livros/[id]` | Painel do usuário (apps/app) | Livro |
| Pergunta da semana | `/livros/[id]/perguntas` | Painel do usuário (apps/app) | Pergunta |
| Pagamento depois da 3ª resposta | `/livros/[id]/pagamento` | Painel do usuário (apps/app) | Livro |
| Resposta do contador | `/r/[token]` | Landing (apps/web) | Carta |
| História | `/h/[token]` | Landing (apps/web) | Carta |

### Home

- Rota: `/`
- Onde: Landing (apps/web)
- Objetivo: Levar o filho que procura presente para o pai ao teste grátis, mostrando a carta de domingo e o livro que ela vira
- Estados a desenhar: padrão
- Observações: Copy do seo.md. Botão principal: Mandar a primeira pergunta. Preço com o teste de 3 respostas e o reembolso até a semana 12.

![Home](screens/index.html)

### Novo livro

- Rota: `/livros/novo`
- Onde: Painel do usuário (apps/app)
- Objetivo: Cadastrar o contador, o canal e a primeira pergunta para o livro nascer em teste, sem cartão
- Estados a desenhar: vazio, erro de validação, enviando, sucesso
- Observações: Celular. Um formulário só, em três blocos. O canal WhatsApp explica que a Carla toca no botão a cada domingo.

![Novo livro](screens/livros-novo.html)

### Painel do livro

- Rota: `/livros/[id]`
- Onde: Painel do usuário (apps/app)
- Objetivo: Mostrar o ano em cartas: a próxima pergunta, as histórias que chegaram, os leitores e o PDF
- Estados a desenhar: teste com respostas, aguardando pagamento, carregando, nenhuma resposta ainda, erro
- Observações: Computador. A assinatura é a régua dos domingos.

![Painel do livro](screens/livros-id.html)

### Pergunta da semana

- Rota: `/livros/[id]/perguntas`
- Onde: Painel do usuário (apps/app)
- Objetivo: Trocar a pergunta do próximo domingo por outra do banco ou escrever uma própria
- Estados a desenhar: lista, escrevendo a própria, fila fechada no domingo, carregando, erro
- Observações: Computador. Pergunta sensível aparece marcada em texto, sem ícone.

![Pergunta da semana](screens/livros-id-perguntas.html)

### Pagamento depois da 3ª resposta

- Rota: `/livros/[id]/pagamento`
- Onde: Painel do usuário (apps/app)
- Objetivo: Fechar a compra de R$ 219 mostrando as três histórias que já existem e o reembolso
- Estados a desenhar: aguardando pagamento, pagamento recusado, pago, redirecionando ao Checkout
- Observações: Celular, porque chega pelo e-mail Seu pai respondeu três vezes.

![Pagamento depois da 3ª resposta](screens/livros-id-pagamento.html)

### Resposta do contador

- Rota: `/r/[token]`
- Onde: Landing (apps/web)
- Objetivo: O pai lê a pergunta e responde ditando ou digitando, sem login
- Estados a desenhar: primeira resposta com aceite, enviando, enviada, link já respondido, link inválido, erro ao enviar
- Observações: Celular, corpo em 18px, botões de 48px. Nada de menu ou rodapé de marketing.

![Resposta do contador](screens/r-token.html)

### História

- Rota: `/h/[token]`
- Onde: Landing (apps/web)
- Objetivo: A família lê a história da semana; no rodapé, dê um livro destes
- Estados a desenhar: com foto, sem foto, leitor saiu, link inválido
- Observações: Celular. Mesmo conteúdo do e-mail da história.

![História](screens/h-token.html)
