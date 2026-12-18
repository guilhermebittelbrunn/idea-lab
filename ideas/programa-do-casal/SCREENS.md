# Telas: Prometemos

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

| Tela | Rota | Onde | Entidade |
|------|------|------|----------|
| Home | `/` | Landing (apps/web) | - |
| Começar o programa | `/comecar` | Painel do usuário (apps/app) | Casal |
| Convite do parceiro | `/convite/[token]` | Painel do usuário (apps/app) | Casal |
| Hoje | `/hoje` | Painel do usuário (apps/app) | Resposta |
| Revelação | `/semana/[n]/dia/[d]` | Painel do usuário (apps/app) | Resposta |
| Conversa da semana | `/semana/[n]/conversa` | Painel do usuário (apps/app) | Combinado |
| Combinados | `/combinados` | Painel do usuário (apps/app) | Combinado |
| Liberar o programa | `/liberar` | Painel do usuário (apps/app) | - |

### Home

- Rota: `/`
- Onde: Landing (apps/web)
- Objetivo: Mostrar um dia real do programa na primeira dobra e levar à semana grátis
- Estados a desenhar: padrão
- Observações: Preço R$ 199 uma vez, depois da semana 1 grátis. Aviso de que não é terapia no rodapé. Capture 1440x1600.

![Home](screens/index.html)

### Começar o programa

- Rota: `/comecar`
- Onde: Painel do usuário (apps/app)
- Objetivo: Criar o espaço do casal e convidar o parceiro
- Estados a desenhar: vazio, enviando, erro, convite enviado
- Observações: Público no celular: capture 390x1400.

![Começar o programa](screens/comecar.html)

### Convite do parceiro

- Rota: `/convite/[token]`
- Onde: Painel do usuário (apps/app)
- Objetivo: O parceiro vê quem convidou, o que é o programa e entra sem pagar
- Estados a desenhar: convite válido, expirado, já aceito
- Observações: Aviso de público: não é terapia; violência ou crise pede um profissional. Público no celular: capture 390x1400.

![Convite do parceiro](screens/convite-token.html)

### Hoje

- Rota: `/hoje`
- Onde: Painel do usuário (apps/app)
- Objetivo: Responder a pergunta do dia sem ver a resposta do outro
- Estados a desenhar: a responder, aguardando o parceiro, carregando, erro ao salvar, consentimento da semana 5
- Observações: Público no celular: capture 390x1400.

![Hoje](screens/hoje.html)

### Revelação

- Rota: `/semana/[n]/dia/[d]`
- Onde: Painel do usuário (apps/app)
- Objetivo: Ler as duas respostas lado a lado
- Estados a desenhar: revelada, carregando, só a sua
- Observações: Público no celular: capture 390x1400.

![Revelação](screens/semana-n-dia-d.html)

### Conversa da semana

- Rota: `/semana/[n]/conversa`
- Onde: Painel do usuário (apps/app)
- Objetivo: Roteiro de 20 minutos com as respostas dos dois e registro dos combinados
- Estados a desenhar: roteiro e combinados, combinado aguardando confirmação, respostas faltando, erro ao salvar
- Observações: Público no celular: capture 390x1400.

![Conversa da semana](screens/semana-n-conversa.html)

### Combinados

- Rota: `/combinados`
- Onde: Painel do usuário (apps/app)
- Objetivo: Ler tudo o que o casal combinou, semana por semana
- Estados a desenhar: com combinados, vazio, carregando
- Observações: Público no celular: capture 390x1400.

![Combinados](screens/combinados.html)

### Liberar o programa

- Rota: `/liberar`
- Onde: Painel do usuário (apps/app)
- Objetivo: Pagar uma vez para abrir as semanas 2 a 6
- Estados a desenhar: semana 1 concluída, Pix pendente, erro no pagamento, liberado
- Observações: Público no celular: capture 390x1400.

![Liberar o programa](screens/liberar.html)
