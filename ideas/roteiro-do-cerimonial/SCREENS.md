# Telas: Cerimelia

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

| Tela | Rota | Onde | Entidade |
|------|------|------|----------|
| Página inicial | `/` | Landing (apps/web) | - |
| Eventos | `/eventos` | Painel do usuário (apps/app) | Evento |
| Checklist do evento | `/eventos/[id]` | Painel do usuário (apps/app) | Tarefa |
| Fornecedores e parcelas | `/eventos/[id]/fornecedores` | Painel do usuário (apps/app) | Fornecedor |
| Cronograma do dia | `/eventos/[id]/cronograma` | Painel do usuário (apps/app) | Horário |
| Avisar fornecedores | `/eventos/[id]/avisar` | Painel do usuário (apps/app) | Fornecedor |
| Parcelas a vencer | `/parcelas` | Painel do usuário (apps/app) | Parcela |
| Link do fornecedor | `/c/[codigo]` | Landing (apps/web) | Horário |

### Página inicial

- Rota: `/`
- Onde: Landing (apps/web)
- Objetivo: Mostrar o que o fornecedor vê quando o horário muda e levar ao teste grátis num casamento.
- Estados a desenhar: padrão
- Observações: Título e subtítulo do seo.md. Vence o título. Preço em reais.

![Página inicial](screens/inicio.html)

### Eventos

- Rota: `/eventos`
- Onde: Painel do usuário (apps/app)
- Objetivo: Dizer qual evento vem primeiro e o que falta nele; criar o próximo.
- Estados a desenhar: carregando, vazio, erro, limite do plano grátis, assinatura em pausa
- Observações: O estado vazio já é o formulário do primeiro evento.

![Eventos](screens/eventos.html)

### Checklist do evento

- Rota: `/eventos/[id]`
- Onde: Painel do usuário (apps/app)
- Objetivo: Mostrar as tarefas por fase, com a atrasada primeiro.
- Estados a desenhar: carregando, vazio, fase concluída, erro
- Observações: Prazos contados a partir da data do evento.

![Checklist do evento](screens/checklist.html)

### Fornecedores e parcelas

- Rota: `/eventos/[id]/fornecedores`
- Onde: Painel do usuário (apps/app)
- Objetivo: Contato, total, o que já foi pago e a próxima parcela de cada fornecedor do evento.
- Estados a desenhar: carregando, vazio, novo fornecedor, erro no campo, erro
- Observações: Uma linha aberta mostra as parcelas.

![Fornecedores e parcelas](screens/fornecedores.html)

### Cronograma do dia

- Rota: `/eventos/[id]/cronograma`
- Onde: Painel do usuário (apps/app)
- Objetivo: Mudar horários e ver quem é afetado antes de publicar.
- Estados a desenhar: carregando, vazio, sem mudanças, erro ao publicar
- Observações: Nada vai para o link antes de publicar.

![Cronograma do dia](screens/cronograma.html)

### Avisar fornecedores

- Rota: `/eventos/[id]/avisar`
- Onde: Painel do usuário (apps/app)
- Objetivo: Avisar cada afetado pelo WhatsApp e ver quem já abriu a versão nova.
- Estados a desenhar: carregando, todos abriram, sem telefone, erro
- Observações: O envio é da cerimonialista; o produto só registra que a conversa foi aberta.

![Avisar fornecedores](screens/avisar.html)

### Parcelas a vencer

- Rota: `/parcelas`
- Onde: Painel do usuário (apps/app)
- Objetivo: Juntar as parcelas de todos os eventos por vencimento.
- Estados a desenhar: carregando, vazio, filtro sem resultado, marcada como paga, erro
- Observações: Recurso do Profissional que justifica a mensalidade.

![Parcelas a vencer](screens/parcelas.html)

### Link do fornecedor

- Rota: `/c/[codigo]`
- Onde: Landing (apps/web)
- Objetivo: O fornecedor vê a que horas entra, o que mudou e o dia inteiro, sem conta e sem valores.
- Estados a desenhar: carregando, sem mudança, link trocado, evento encerrado, erro
- Observações: Celular primeiro, fora dos buscadores.

![Link do fornecedor](screens/link.html)
