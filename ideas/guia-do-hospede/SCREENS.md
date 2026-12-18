# Telas: Anfilista

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

| Tela | Rota | Onde | Entidade |
|------|------|------|----------|
| Home | `/` | Landing (apps/web) | - |
| Gerador grátis da lista | `/lista-de-hospedes-para-portaria` | Landing (apps/web) | Hóspede |
| Reservas | `/reservas` | Painel do usuário (apps/app) | Reserva |
| Reserva e lista da portaria | `/reservas/[id]` | Painel do usuário (apps/app) | Reserva |
| Imóvel e guia da casa | `/imoveis/[id]` | Painel do usuário (apps/app) | Imóvel |
| Prédio e modelo da lista | `/predios/[id]` | Painel do usuário (apps/app) | Prédio |
| Pré-check-in do hóspede | `/r/[token]` | Landing (apps/web) | Hóspede |
| Guia da casa | `/g/[token]` | Landing (apps/web) | Imóvel |

### Home

- Rota: `/`
- Onde: Landing (apps/web)
- Objetivo: Levar o anfitrião de prédio com portaria ao teste de 30 dias, mostrando a lista pronta saindo do link do hóspede para o WhatsApp do porteiro.
- Estados a desenhar: padrão
- Observações: Copy do seo.md com o nome Anfilista. Sem número, depoimento ou logo inventado.

![Home](screens/home.png)

### Gerador grátis da lista

- Rota: `/lista-de-hospedes-para-portaria`
- Onde: Landing (apps/web)
- Objetivo: Página de busca: monta uma lista de hóspedes sem conta, para copiar no WhatsApp, e chama para o link que o hóspede preenche sozinho.
- Estados a desenhar: vazio, preenchido, erro de validação, copiado
- Observações: Termo principal: modelo de lista de hóspedes para condomínio.

![Gerador grátis da lista](screens/lista-de-hospedes-para-portaria.png)

### Reservas

- Rota: `/reservas`
- Onde: Painel do usuário (apps/app)
- Objetivo: Mostrar o que falta em cada reserva da semana: quem não preencheu, quem está pronta para a portaria, quem já foi enviada.
- Estados a desenhar: carregando, vazio, erro, excesso
- Observações: Tela inicial do painel. Filtro por imóvel e status na URL.

![Reservas](screens/reservas.png)

### Reserva e lista da portaria

- Rota: `/reservas/[id]`
- Onde: Painel do usuário (apps/app)
- Objetivo: Conferir a lista montada no modelo do prédio e mandar ao porteiro pelo WhatsApp; encerrar a estadia apaga os dados.
- Estados a desenhar: aguardando hóspede, preenchida, enviada, encerrada
- Observações: Usada no celular, entre uma tarefa e outra.

![Reserva e lista da portaria](screens/reservas-id.png)

### Imóvel e guia da casa

- Rota: `/imoveis/[id]`
- Onde: Painel do usuário (apps/app)
- Objetivo: Escrever o guia da casa em seções fixas e definir o horário em que Wi-Fi e código aparecem.
- Estados a desenhar: carregando, erro ao salvar, salvo
- Observações: Prévia de como o hóspede vê, ao lado.

![Imóvel e guia da casa](screens/imoveis-id.png)

### Prédio e modelo da lista

- Rota: `/predios/[id]`
- Onde: Painel do usuário (apps/app)
- Objetivo: Montar o formato que a portaria aceita: campos, ordem, saudação e WhatsApp do porteiro, com a mensagem de exemplo ao lado.
- Estados a desenhar: carregando, sem WhatsApp, salvo
- Observações: Assinatura do produto: o modelo por prédio.

![Prédio e modelo da lista](screens/predios-id.png)

### Pré-check-in do hóspede

- Rota: `/r/[token]`
- Onde: Landing (apps/web)
- Objetivo: O hóspede preenche nome e documento de cada pessoa, placa e horário de chegada, sem criar conta.
- Estados a desenhar: preenchendo, erro de validação, enviado, link expirado
- Observações: Rótulos em pt-br, en e es; o print mostra pt-br.

![Pré-check-in do hóspede](screens/r-token.png)

### Guia da casa

- Rota: `/g/[token]`
- Onde: Landing (apps/web)
- Objetivo: O hóspede lê o guia; Wi-Fi e código da porta aparecem só a partir do horário de liberação do dia do check-in.
- Estados a desenhar: antes do dia, liberado, depois do check-out
- Observações: Plano Grátis leva o rodapé feito com Anfilista.

![Guia da casa](screens/g-token.png)
