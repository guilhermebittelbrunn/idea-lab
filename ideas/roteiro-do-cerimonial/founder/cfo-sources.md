# Fontes dos números do CFO

Consulta em 2026-12-20. Câmbio: US$ 1 = R$ 5,77 em 2026-12-16
([Brasil 61](https://brasil61.com/n/preco-do-dolar-fecha-em-r-5-77-e-euro-encerra-a-r-6-15-bras2617642)) e
US$ 1 = MXN 19,8735, FIX do Banxico de 2026-12-14
([Banxico](https://www.banxico.org.mx/apps/dao-web/4/52/Fix48.html?fecha=14-12-2026)).

| Número | Valor | Fonte ou raciocínio |
| --- | --- | --- |
| Stripe, cartão nacional no Brasil | 3,99% + R$ 0,39 | [Stripe Brasil, preços](https://stripe.com/br/payments/pricing); a página não abriu inteira, e o valor saiu do guia da [Studio Ninja](https://help.studioninja.co/en/articles/10269673-stripe-fees-in-different-countries) |
| Stripe, Pix | 1,19%; Pix Automático em assinatura só por convite | [Studio Ninja](https://help.studioninja.co/en/articles/10269673-stripe-fees-in-different-countries); [Stripe, Pix recorrente](https://docs.stripe.com/payments/pix/accept-a-recurring-payment) |
| Stripe, cartão internacional numa conta brasileira | +2% sobre a taxa nacional | [Studio Ninja](https://help.studioninja.co/en/articles/10269673-stripe-fees-in-different-countries) |
| Conversão de peso para real | 2% | estimativa; conferir na conta da Stripe |
| OXXO | só pagamento único, não assinatura | [Stripe, OXXO](https://docs.stripe.com/payments/oxxo?locale=es-419) |
| Stripe Billing | 0,7% do valor cobrado em assinatura, sem mensalidade | [Stripe Billing, preços](https://stripe.com/billing/pricing); a página consultada é a dos EUA, conferir a do Brasil na conta |
| Pausa pelo portal da Stripe | o cliente pausa por um prazo pré-definido e a assinatura volta sozinha | [Stripe, pausar no portal](https://docs.stripe.com/customer-management/pause-subscriptions), [changelog de 2026-10-28](https://docs.stripe.com/changelog/endive/2026-10-28/customer-portal-subscription-pausing) |
| Vercel Pro | US$ 20 por mês | [Vercel, plano Pro](https://vercel.com/docs/plans/pro-plan) |
| Resend grátis | 3.000 e-mails por mês e 100 por dia | [Resend, plano grátis](https://resend.com/blog/new-free-tier) |
| E-mails por cliente | cerca de 10 por mês (conta, acesso, avisos do sistema) | estimativa; lembretes agendados estão fora do MVP, então 100 clientes ficam em cerca de 1.000 e-mails, dentro do grátis |
| Firebase por cliente | US$ 0,02 por mês | estimativa: sem upload, o painel e os links de 10 a 20 fornecedores por evento ficam perto da cota grátis do Firestore |
| Simples Nacional | 6% da receita | estimativa da faixa inicial; conferir com contador, inclusive a receita vinda do México |
| Reembolso | 2% da receita | estimativa; o CDC (art. 49) dá 7 dias de arrependimento na contratação online, e só o primeiro mês está exposto |
| Domínio | US$ 15 por ano | estimativa de um `.com` |
| Ritmo de clientes, Brasil | de 0 a 18 clientes pagando por mês | estimativa: abordagem um a um pelo diretório do Casamentos.com.br (7.958 cerimonialistas, `market.md`). O painel deu 4% de compra, que é teto e não previsão, e os meses pausados já saem da conta |
| Ritmo de clientes, México | de 0 a 9 clientes pagando por mês | estimativa: começa no 3º mês, depois do Brasil, pelo Bodas.com.mx (5.424 planners, `market.md`) |
