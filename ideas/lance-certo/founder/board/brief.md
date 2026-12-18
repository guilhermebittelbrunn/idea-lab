# Brief do conselho: Lance Certo

Leia este arquivo inteiro: ele é tudo o que você sabe da ideia. Responda em português.

# Lance Certo (nome de trabalho)

- What it is: um serviço web que importa todo dia a lista pública de imóveis da Caixa (e, se houver fonte aberta, de leiloeiros), manda alerta por e-mail quando entra um imóvel que bate com o filtro do comprador e, para cada imóvel, calcula o lance máximo (ITBI, registro, comissão do leiloeiro, dívidas que o edital põe por conta do comprador, custo de desocupação) e resume o edital em linguagem simples.
- Who it is for: pessoa física que quer comprar o primeiro ou o segundo imóvel de leilão ou da venda direta da Caixa, para morar ou investir, sem ser investidor profissional. Brasil primeiro; Portugal, Espanha e EUA como mercados de expansão.
- What it sells, at what price: calculadora e uma busca salva grátis; alertas ilimitados, conta completa e checklist do edital por R$ 39,90 por mês (US$ 6,99) ou R$ 299 por ano (US$ 52,36). Quem procura imóvel fica pagante de 6 a 12 meses.
- Where and how: online. Aquisição por páginas por cidade geradas da lista pública ("imóveis da Caixa em Curitiba") e pela calculadora grátis que leva ao alerta pago; comunidades de leilão no Instagram e no YouTube com afiliado. Entrega por e-mail e painel web.
- Budget and constraints: MVP de até 3 semanas sobre o next-boilerplate (Next.js, Firebase, Stripe, Resend), sem anúncio pago, sem WhatsApp por API, sem parecer jurídico (o checklist não substitui advogado).
- Concorrência já levantada no rascunho: Arrematou (grátis com alerta e calculadora com teto de lance, cobre a Caixa; Pro R$ 47/mês lê edital com IA), Aqui Leilão (R$ 29,90/mês), Leilão Index (grátis com 3 alertas; R$ 39/mês), Auctio, Auket, Leilancer, Leilão Ninja (R$ 79 a R$ 499/mês), a busca grátis da Caixa. Diferencial proposto: texto escrito para quem nunca comprou (o que acontece com quem compra, imóvel por imóvel).

## Fatos levantados (consulta em 2026-12-17)
- A Caixa solta rodadas de 220 imóveis com até 70% de desconto e de mais de 900 imóveis; descontos de 50% a 70% sobre a avaliação são notícia.
- Custos extras além do lance: comissão do leiloeiro 5% (até 10%), ITBI 2% a 3%, registro, condomínio e IPTU atrasados, desocupação; reserva comum de 10% a 15% do lance.
- O Arrematou entrega de graça alerta por e-mail, calculadora com teto de lance e cobertura da Caixa; o plano pago lê edital e matrícula com IA. O Aqui Leilão cobra R$ 29,90/mês com alerta por e-mail e WhatsApp e calculadora.
- Na Espanha existem pelo menos sete serviços pagos (de 5 a 45 € por mês) e o BOE manda alerta grátis; em Portugal o rascunho não achou agregador pago com alerta.
- Não há loop de produto, nem acesso do fundador a uma comunidade de compradores de leilão.
- A ideia toca área regulada (resumo de edital não é parecer jurídico; indicar advogado pago pode ser captação de clientela).
- Contexto do portfólio: apps pequenos, operados com poucas horas por semana, cobrados pela Stripe, com stack do next-boilerplate.
