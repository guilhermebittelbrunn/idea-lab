# Brief do conselho: Fiado em Dia

Leia o ideia abaixo e avalie só com a sua lente. Fatos já levantados (consulta em 2026-12-05):

- Concorrentes que cobram: Pindureta (PRO R$ 29,90/mês ou R$ 249,90/ano, nota 4,4 com 198 avaliações na App Store) e Fiado Fácil (planos de R$ 16,90 a R$ 64,90/mês, grátis até 10 clientes, nota 4,9 com 241 avaliações). Há também o app "Fiado" (lançado em jan/2026).
- Substitutos grátis: caderneta de papel, planilha, anotação no WhatsApp.
- Demanda: pôster FEBRACE 2022 (amostra pequena): 57% dos microempreendedores pesquisados anotavam o fiado em caderneta. Pix foi 54,7% das transações de varejo no 2º semestre de 2025 (Banco Central, via Band).
- O portfólio de apps do autor está vazio; a stack é um boilerplate Next.js com login, Stripe e landing prontos.
- Ainda não houve teste com lojistas reais. Não há plano de aquisição comprovado.

## A ideia

# Fiado em Dia (nome de trabalho)

- What it is: app web de caderneta de fiado para o comércio de bairro: lança compra e pagamento por cliente, mostra o saldo, dá ao cliente um extrato por link e cobra pelo WhatsApp com Pix copia e cola no valor do saldo.
- Who it is for: donos de pequeno comércio de bairro (mercadinho, padaria, açougue, lanchonete, salão, loja de roupa) que vendem "para pagar no fim do mês", no Brasil. O dono ou o caixa usa; o dono paga. O cliente final só abre o extrato por link, sem cadastro.
- What it sells, at what price: assinatura do dono. Grátis até 15 clientes com saldo aberto; plano da loja por volta de R$ 19,90 por mês, com clientes ilimitados, extrato por link e relatório mensal.
- Where and how: web (celular do dono), em português, Brasil. Primeiros clientes: dono que já vende fiado, alcançado por indicação do extrato por link que o cliente final recebe. Cobrança abre o WhatsApp do próprio dono via link wa.me com mensagem pronta e Pix estático (BR Code) gerado da chave Pix do dono. Sem API paga do WhatsApp, sem conciliação do Pix: o dono baixa o pagamento à mão.
- Budget and constraints: MVP em até 3 semanas na stack core. Sem maquininha, estoque, nota fiscal, juros, app nativo ou envio automático. Diferencial proposto: extrato por link sem cadastro, plano grátis de 15 clientes, preço R$ 19,90 contra R$ 29,90 do Pindureta.
