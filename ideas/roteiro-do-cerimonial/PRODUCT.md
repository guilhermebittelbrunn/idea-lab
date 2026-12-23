# Produto: Cerimelia

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Ideia

**Cerimelia**: Cada fornecedor na hora certa

| | |
|---|---|
| Problema | Cerimonialista que toca vários casamentos ao mesmo tempo guarda checklist, fornecedores e parcelas em planilhas e manda o cronograma do dia em PDF no WhatsApp; o roteiro muda na véspera, os fornecedores ficam com versões diferentes e parcelas vencem sem ela ver. |
| Para quem | Cerimonialista ou equipe de até 5 pessoas, com 10 a 30 casamentos por ano e 3 a 8 eventos abertos ao mesmo tempo (persona: Marina, 38, autônoma). Os fornecedores abrem o cronograma de graça, sem conta. |
| Proposta de valor | Cada fornecedor abre, sem conta, um link com o cronograma na versão atual e sem os valores do casal; a cerimonialista vê quem abriu e tem as parcelas de todos os eventos numa lista por vencimento. |
| Modo do produto | `subscription` (`NEXT_PUBLIC_PRODUCT_MODE`) |
| Cobrança | Brasil: Grátis (1 evento ativo, com link por fornecedor e aviso pelo WhatsApp) e Profissional a R$ 79 por mês (até 10 eventos ativos, lista de parcelas a vencer de todos os eventos, modelos de checklist e cronograma, pausa de até 3 meses pelo portal com a conta só leitura). México: os mesmos planos, Profissional a MXN 290 por mês, só cartão. |
| Métrica de sucesso | Fornecedores que abrem a versão atual do cronograma antes do dia do evento, no primeiro casamento real de cada conta. |
| Idioma padrão | `pt-br` (`NEXT_PUBLIC_DEFAULT_LOCALE`) |

### Fora do MVP

- Importação de planilha de fornecedores e parcelas (primeira da fila depois do lançamento)
- Portal do casal
- Lembretes agendados por e-mail ou WhatsApp
- Envio automático pelo WhatsApp
- Modelos próprios de checklist e cronograma, e cópia de um evento anterior
- Exportar o evento em planilha ou PDF
- Proposta, contrato e cobrança do casal
- Lista de convidados, confirmação de presença e mapa de mesas
- Mais de uma pessoa por conta (plano Equipe)
- QR code do link

### Concorrentes e referências

- planning.wedding (grátis; link do projeto inteiro)
- Assessoria VIP (app de iPhone e iPad; US$ 10,99 a 26,99 por mês)
- Aisle Planner (US$ 54,99 a 74,99 por mês; só inglês)
- Zennvue (US$ 39 por mês)
- DeskWedding (US$ 29 a 59 por mês)
- WedAssist (app de iPhone)

## Recursos do core usados

| Recurso | Ligado | Configuração |
|---------|--------|--------------|
| Onboarding (nome e idioma no primeiro acesso) | sim | ONBOARDING_ENABLED="false" desliga |
| Assinaturas com Stripe (planos, checkout, portal) | sim | STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, catálogo na Stripe |
| Organizações com membros e convites (B2B) | não | NEXT_PUBLIC_ORGANIZATION_MEMBERS_ENABLED="true" |
| Notificações no sino do painel | sim | índices de notification e TTL em expiresAt |
| Upload de arquivos (Cloud Storage) | não | bucket do Firebase Storage ativado |
| Login por link no e-mail | não | EMAIL_LINK_SIGN_IN_ENABLED="true" na api e "Link de e-mail" no console |
| E-mails transacionais (Resend) | sim | RESEND_TOKEN, RESEND_FROM |
| Google Analytics com consentimento | não | NEXT_PUBLIC_GA_MEASUREMENT_ID |

## Papéis

| Papel | O que faz |
|-------|-----------|
| Usuário | A cerimonialista: cria eventos, publica o cronograma e acompanha as parcelas. |
| Admin | Gerencia usuários e acompanha a operação. |
| Fornecedor (sem conta) | Abre o próprio link e lê o cronograma. Não edita nada e não vê valores. |

## Regras de negócio

- O link do fornecedor mostra o cronograma e o telefone da cerimonialista, nunca parcelas, valores nem contato de outro fornecedor.
- Cada fornecedor tem um link próprio, com código longo e sorteado, fora dos buscadores. A cerimonialista pode trocar o link, e o antigo deixa de abrir.
- Mudança de horário só aparece no link depois de publicada. Publicar cria uma versão nova e guarda o horário anterior de cada linha que mudou.
- Fornecedor afetado é o responsável por ao menos uma linha que mudou na versão publicada.
- O produto registra quando o link foi aberto na versão atual. Só conta a página carregada no navegador, para a prévia do WhatsApp não contar como abertura.
- O aviso sai do WhatsApp da cerimonialista (link wa.me). O produto registra que a conversa foi aberta, não que a mensagem foi enviada.
- Parcela tem três estados: a vencer, vencida (a data passou e ninguém marcou como paga) e paga. Quem marca é a cerimonialista; o produto não recebe nem repassa dinheiro.
- A lista de parcelas a vencer junta todos os eventos ativos, da vencida mais antiga até 30 dias à frente.
- Grátis: 1 evento ativo. Profissional: até 10. O evento sai da conta de ativos quando é arquivado.
- Depois da data do evento, o link avisa que ele terminou e deixa de mostrar o cronograma.
- Na assinatura em pausa, a conta fica só para leitura e os links dos fornecedores continuam abrindo.
- O checklist e o cronograma nascem de um modelo pronto (casamento ou 15 anos), com os prazos contados a partir da data do evento.
