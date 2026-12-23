# Vale-Presente na Carteira (nome de trabalho)

- What it is: um link que vende vale-presente do negócio, com Pix direto na conta dele, e controla o saldo até o uso.
- Who it is for: dono de restaurante, spa, salão, estúdio ou loja com 1 a 5 unidades que já vende vale-presente em imagem no WhatsApp, papel, caderno ou planilha. Brasil primeiro, depois Portugal (MB Way); espanhol como expansão.
- What it sells, at what price: assinatura de R$ 79 por mês, sem comissão por venda (hipótese).
- Where and how:
  - Online, web. O negócio cadastra os vales e a chave Pix, divulga o link no Instagram e no WhatsApp; o comprador escolhe, escreve a mensagem e paga no Pix do negócio; o pagamento é confirmado sozinho pela conta do negócio num provedor de pagamento (Asaas ou Mercado Pago, com webhook) e o presenteado recebe o link do vale na hora; no balcão o caixa lê o código com a câmera e baixa o saldo; painel com vales vendidos, usados e a vencer.
  - Primeiros clientes: abordagem direta a quem anuncia vale no Instagram e no Google Maps, antes de Dia das Mães, Namorados e Natal; gerador grátis de vale com link para quem busca "modelo de vale-presente"; o nome do produto na página de venda que o negócio divulga (chega a consumidores, pouco a donos).
  - Diferencial proposto: sem comissão, Pix na conta do negócio, sem precisar de loja virtual. Nenhum é exclusivo.
- Concorrentes já conhecidos: GIFITI (R$ 69,90 a R$ 299,90/mês, link de venda e uso parcial), Desio (restaurantes, sem mensalidade, 5% a 10% por venda, Pix), Passtastic (R$ 64,90/mês), Gifty (R$ 89 + 3% ou R$ 149/mês, para loja virtual), Gift Up (3,49% por venda).
- Budget and constraints: um dev só, sobre um boilerplate pronto (login, Stripe para a assinatura, landing, i18n); MVP de cerca de 11,5 dias; sem repasse de dinheiro, com confirmação automática do Pix (integração de terceiro, fora do que o boilerplate traz), sem passe na carteira; nenhum acesso informado a negócios.
