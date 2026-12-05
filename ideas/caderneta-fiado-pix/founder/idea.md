# Fiado em Dia (nome de trabalho)

- What it is: app web de caderneta de fiado para o comércio de bairro: lança compra e pagamento por cliente, mostra o saldo e cobra pelo WhatsApp com Pix copia e cola no valor do saldo.
- Who it is for: donos de pequeno comércio de bairro (mercadinho, padaria, açougue, lanchonete, salão, loja de roupa) que vendem "para pagar no fim do mês", no Brasil. O dono ou o caixa usa; o dono paga. O cliente final só abre um extrato por link, sem cadastro.
- What it sells, at what price: assinatura do dono. Grátis até 15 clientes com saldo aberto; plano da loja por volta de R$ 19,90 por mês, com clientes ilimitados, extrato por link e relatório mensal.
- Where and how: web (celular do dono), em português, Brasil. Cobrança abre o WhatsApp do próprio dono via link wa.me com mensagem pronta e Pix estático (BR Code) gerado da chave Pix do dono. Sem API paga do WhatsApp, sem conciliação do Pix: o dono baixa o pagamento à mão.
- Budget and constraints: MVP em até 3 semanas na stack core (CRUD, auth e cobrança). Sem maquininha, estoque, nota fiscal, juros, app nativo ou envio automático.
