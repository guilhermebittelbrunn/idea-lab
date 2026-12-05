# Fiado em Dia (nome de trabalho)

- What it is: app web de caderneta de fiado para o comércio de bairro: lança compra e pagamento por cliente, mostra o saldo e cobra pelo WhatsApp com Pix copia e cola no valor do saldo.
- Who it is for: donos de pequeno comércio de bairro (mercadinho, padaria, açougue, lanchonete, salão, loja de roupa) que vendem "para pagar no fim do mês", no Brasil. O dono ou o caixa usa; o dono paga. O cliente final só abre um extrato por link, sem cadastro.
- What it sells, at what price: assinatura do dono. Grátis até 15 clientes com saldo aberto; plano da loja por volta de R$ 19,90 por mês, com clientes ilimitados, extrato por link e relatório mensal.
- Where and how: web (celular do dono), em português, Brasil. Cobrança abre o WhatsApp do próprio dono via link wa.me com mensagem pronta e Pix estático (BR Code) gerado da chave Pix do dono. Sem API paga do WhatsApp, sem conciliação do Pix: o dono baixa o pagamento à mão.
- Budget and constraints: MVP em até 3 semanas na stack core (CRUD, auth e cobrança). Sem maquininha, estoque, nota fiscal, juros, app nativo ou envio automático.

## Contexto do dossiê (sem opinião)

- Problema: a anotação do fiado ainda é a caderneta de papel; o cliente contesta o total, cobrar é constrangedor, o dinheiro fica parado.
- Um pôster da FEBRACE 2022 (amostra pequena e regional) aponta cerca de 57% dos microempreendedores pesquisados anotando o fiado em caderneta.
- Pix respondeu por 54,7% das transações de varejo no 2º semestre de 2025, segundo o Banco Central.
- Concorrente conhecido: Pindureta (app de fiado, Pix e score de clientes), plano de R$ 29,90 por mês ou R$ 249,90 por ano.
- Ferramentas de cobrança (InfinitePay, Asaas) mandam lembrete por WhatsApp, mas para cobrança formal.
- Quem monta: um fundador solo, com uma stack web pronta (Next.js).
