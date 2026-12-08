# Racha Casa (nome de trabalho)

- What it is: app web em português para quem divide a casa: lança as contas fixas uma vez, o rateio se refaz todo mês e cada morador recebe o quanto deve com um Pix copia e cola pronto.
- Who it is for: dois públicos desde o início. Repúblicas e apartamentos divididos (estudantes e jovens adultos, 3 a 6 pessoas, rateio igual ou por quarto) e casais que moram juntos (2 pessoas, divisão proporcional à renda). Quem cria o grupo é quem faz as contas.
- What it sells, at what price: grátis para um grupo, com todos os recursos do mês corrente e lançamentos ilimitados. Plano da casa por volta de R$ 6,90 por mês, pago por um morador, com histórico completo, mais de um grupo, exportação e lembrete automático de cobrança.
- Where and how: online, no Brasil, em português. Grupo da casa com convite por link; contas fixas recorrentes e variáveis; rateio igual, por porcentagem ou proporcional à renda, com exceção por morador; fechamento do mês com o menor número de transferências; Pix copia e cola estático (BR Code) com a chave de quem recebe. Cada pessoa paga por fora, no app do banco. O produto não move dinheiro nem confirma o Pix. Primeiros clientes: quem cria o grupo e convida os outros moradores por link (o convite leva o produto a quem ainda não usa). Diferencial frente ao Splitwise: o Splitwise só registra e limita despesas novas por dia no plano grátis; aqui o Pix já sai pronto e não há limite.
- Budget and constraints: informado no dossiê: nada de serviço pago no idea-lab; stack do core (web responsivo, sem app nativo); MVP em até 3 semanas.

## Contexto do dossiê
- Concorrentes citados no rascunho: Splitwise (plano grátis limita a 3 ou 4 despesas novas por dia; Pro a US$ 4,99/mês na App Store americana; só registra, o pagamento é por fora), Tricount (grátis, sem limite de despesas). Fonte: Money Crashers, App Store, Trustpilot, IONOS, consultas de 2026-12-05.
- Risco já visível: o Tricount é grátis e sem limite.
- O produto será um fork do next-boilerplate (Next.js, Firebase auth, Stripe com Pix e Boleto), com MVP de até 3 semanas. Fora do MVP: confirmar Pix automaticamente, nota fiscal, várias moedas, app nativo.
- Dois públicos pagam de forma diferente: na república o plano sai do bolso de quem organiza; no casal o ganho do plano pago pesa menos.
