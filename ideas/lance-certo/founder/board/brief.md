# Lance Certo (nome de trabalho)

- What it is: um serviço web para quem assessora compradores de imóvel de leilão e da venda direta da Caixa. Importa todo dia a lista pública da Caixa, manda alerta por e-mail por cliente do assessor e, para cada imóvel, calcula o lance máximo (ITBI, registro, comissão do leiloeiro, dívidas que o edital põe por conta do comprador, desocupação) e resume o edital em linguagem simples. O resultado sai como relatório em página pública por link (sem login) e em PDF, com o nome e o logo do assessor.
- Who it is for: corretor autônomo, consultor de leilão ou pequena assessoria que atende de 3 a 20 compradores pessoa física por ano e hoje faz a conta numa planilha e lê o edital à mão. O comprador final não paga: abre o link.
- What it sells, at what price: assinatura de R$ 99 por mês (US$ 17,34) com alertas por cliente, a conta, o checklist e os relatórios com a marca dele; relatório extra acima de 10 por mês a R$ 9. Um mês grátis para testar com um cliente real.
- Where and how: online. Aquisição por conteúdo e indicação entre assessores, assessores que vendem consultoria no Instagram, no YouTube e na Hotmart, e o rodapé do relatório que o cliente final abre. Entrega por e-mail e painel web.
- Budget and constraints: MVP de 13 dias sobre o next-boilerplate (Next.js, Firebase, Stripe, Resend), sem anúncio pago, sem WhatsApp por API, sem parecer jurídico. Brasil primeiro; Portugal, Espanha e EUA na expansão.
- Concorrência já levantada: para o comprador, Arrematou (grátis com alerta e calculadora com teto de lance; Pro R$ 47/mês lê edital com IA), Aqui Leilão (R$ 29,90/mês), Leilão Index (grátis com 3 alertas; R$ 39/mês), a busca grátis da Caixa. Para o investidor, Auctio, Auket, Leilancer e Leilão Ninja (R$ 79 a R$ 499/mês), com ROI e TIR e sem relatório com a marca do assessor. A planilha do próprio assessor é o substituto.

## Contexto adicional (fatos levantados, consultas em 2026-12-17 e 2026-12-18)

- A versão anterior da ideia (alerta, conta e checklist para o comprador final, R$ 39,90 por mês) reprovou: o Arrematou grátis já tem alerta por e-mail e calculadora com teto de lance e cobre a Caixa; o Aqui Leilão cobra R$ 29,90. Esta versão troca o cliente: quem paga é o assessor.
- Serviços para investidor cobram de R$ 79 a R$ 180 por mês (Auket, Auctio, Leilancer, Leilão Ninja), com ROI e TIR e sem relatório com a marca de quem assessora.
- Não há preço público de assessoria de leilão para pessoa física. Há oferta para investidor profissional e reclamação de curso e acompanhamento "insatisfatório e caro".
- O fundador não tem acesso a uma comunidade de assessores de leilão. Não há assessor comprometido ainda.
- A lista da Caixa é pública, mas os termos de uso do site não citam raspagem nem a permitem de forma expressa; vários concorrentes a importam.
- O resumo do edital não é parecer jurídico (OAB); o produto não diz se vale comprar.
