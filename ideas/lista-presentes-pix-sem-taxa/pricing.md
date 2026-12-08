---
etapa: monetize
veredito: continue
data: 2026-12-08
---

# Monetização: lista de presentes de casamento com Pix direto, sem taxa

## Modelo de cobrança

**Aguardando a escolha no board.** A recomendação dos números é pagamento único em dois planos: Essencial a
R$ 99 e Completo a R$ 149, pago pelo casal no Stripe Checkout (Pix ou cartão), depois de montar e ver o site
pronto e antes de publicar.

Por que esse e não outro:

- A margem é positiva em qualquer modelo da tabela abaixo (91% por venda a R$ 99), então a escolha se decide
  por receita e pelo que o painel aceita, não por custo.
- Os 19 compradores do painel marcam "começa a ficar caro" entre R$ 129 e R$ 150 e "caro demais" entre
  R$ 220 e R$ 300. Um degrau a R$ 149 cabe no nicho que compra sem passar do teto dele.
- O pagamento único foi o motivo de compra mais citado (11 dos 19 compradores falam em "R$ 99 uma vez" ou
  "sem taxa por presente"). Assinatura para um evento que acontece uma vez bate de frente com isso e com a
  objeção de confiança, a maior do painel (35 recusas).
- "Publica grátis e paga no primeiro presente" responde à objeção de pagar antes de saber se os convidados
  usam, mas faz a cobrança depender de o casal marcar um presente, e a triagem já deu nota 2 em Operação a
  essa variante.

## Modelos comparados

Receita por cliente no primeiro ano, sem a expansão.

| Modelo | Quem paga | Receita por cliente no 1º ano | Referência |
| --- | --- | --- | --- |
| Pagamento único, um plano (o do rascunho) | o casal | R$ 99 | iCasei Classic e Black, planos pagos uma vez e parcelados em 6x (cerca de R$ 80 e R$ 150, por [cupom](https://thiagorodrigo.com.br/cupom-desconto-icasei/), 2026-12-08, não confirmado no site oficial) |
| **Pagamento único em dois planos, R$ 99 e R$ 149 (recomendado)** | o casal | R$ 99 a R$ 149; cerca de R$ 114 se 30% escolherem o Completo (estimativa) | o mesmo degrau do iCasei: Black com convite digital por cerca de R$ 150 |
| Publica grátis, paga R$ 99 ao confirmar o primeiro presente | o casal | R$ 99 de quem confirma; menos casais pagam | variante `pague-ao-receber` da triagem; Festeggiare e iCasei Basic não cobram na entrada, cobram por presente ([competitors.md](founder/competitors.md)) |
| Assinatura de R$ 24,90 por mês, até 3 meses depois do casamento | o casal | cerca de R$ 274 (11 meses: compra 8 meses antes do casamento, como a persona, e mais 3 depois) | nenhum concorrente brasileiro de lista cobra mensalidade; nos EUA, Zola e Joy não cobram do casal ([market.md](market.md)) |
| Pacote para a assessora, 10 sites a R$ 59 | a cerimonialista | R$ 590 por assessora | variante `assessor` da triagem: sem evidência de que assessora pague por software de lista |

A nota de Potencial de receita da triagem (2) não sobe: mesmo com o Completo, a receita média estimada fica em
cerca de R$ 114, abaixo dos R$ 150 da nota 3. Só a assinatura passaria de R$ 150, e o painel não dá base para
ela.

## Planos

Planos do modelo recomendado. Se o board escolher outro modelo, esta tabela muda na próxima rodada.

| Plano | Preço | O que inclui | Para quem |
| --- | --- | --- | --- |
| Essencial | R$ 99, uma vez | Site do casal (nome, data, local, história e fotos), lista com cotas, QR Code e Pix copia e cola com o valor, recados dos convidados, painel de presentes com pendentes e baixa em um toque, RSVP. No ar até 90 dias depois do casamento. | O casal de lista pequena a média que quer fugir da taxa e fazer a conta |
| Completo | R$ 149, uma vez | Tudo do Essencial, mais convite digital por link, lista de agradecimento exportável (nome, presente e recado), site no ar por 12 meses depois do casamento e sem a marca do produto no rodapé. | O casal de casamento médio a grande, que é o que mais compra no painel (25% na renda alta) |

Os dois deixam o casal montar e ver o site inteiro antes de pagar; o pagamento libera a publicação. O
Completo acrescenta cerca de 3 dias de construção: convite digital como página pública (1,5), exportação da
lista (1) e o resto em configuração. Quem decide se entra no MVP é o `/screens`.

**Oferta** (a partir das objeções do painel, sem rodar um painel novo):

- **Confiança**, a maior objeção: CNPJ e contato no rodapé, um site de exemplo publicado e a frase "o
  dinheiro cai direto na sua chave Pix; nós nunca tocamos nele".
- **Pagar antes de saber se os convidados usam:** montar e ver de graça, pagar só para publicar.
- **Conferir cada Pix:** o convidado toca em "já fiz o Pix", o presente entra como pendente e o casal
  confirma com um toque quando vê o valor no extrato.
- **Já existe o grátis:** uma calculadora na landing com a economia em reais contra 3% a 3,89% por presente,
  pedida pelo conselho.
- **Garantia:** 7 dias de arrependimento depois do pagamento, que o Código de Defesa do Consumidor já exige em
  compra online, sem garantia maior que dependa de o casal marcar presentes.
- **Oferta de abertura:** os 50 primeiros casais levam o Completo pelo preço do Essencial em troca de um
  depoimento com o site publicado, até 2027-03-31. Isso produz a prova social que 35 recusas pediram, sem
  "de/por" de preço que nunca existiu.

## Faixa de preço

O Van Westendorp sobre 99 respostas completas do painel de 100 compradores ([pricing-curve.md](founder/pricing-curve.md))
dá a faixa aceitável de R$ 19 a R$ 121, com o ponto de menor resistência em R$ 30 e a indiferença em R$ 50. A
mediana do "caro demais" é R$ 150. O painel inteiro puxa o preço para baixo porque inclui quem não compra nada
("Quer o grátis" e "Desconfia de site novo" compram 0%).

Os 19 compradores contam outra história: todos põem o "começa a ficar caro" entre R$ 129 e R$ 150. A R$ 99, 64
dos 100 ainda não acham caro demais; a R$ 149, 53.

Contra os concorrentes, R$ 99 empata com o plano Basic do iCasei (3,69% por presente) a partir de cerca de
R$ 2.700 em presentes, e R$ 149, a partir de cerca de R$ 4.000. Num casamento com R$ 10 mil em presentes, a taxa
dos outros fica entre R$ 300 e R$ 389.

Escolha: R$ 99 no Essencial, dentro da faixa do painel inteiro, e R$ 149 no Completo, no limite do que os
compradores aceitam e no preço do iCasei Black. Os dois preços a testar com casais reais são R$ 99 e R$ 129 no
Essencial, numa pré-venda com duas páginas.

## Unit economics

Do [`founder/cfo.md`](founder/cfo.md), com o plano Essencial a R$ 99 como base conservadora e os custos de
[`founder/cfo-sources.md`](founder/cfo-sources.md):

- **Margem por venda:** R$ 90,25 por casal (91%), depois de Stripe (R$ 2,76, metade Pix e metade cartão),
  imposto estimado (R$ 5,94) e armazenamento (R$ 0,05).
- **Ponto de equilíbrio:** custo fixo de R$ 122 por mês; o script arredonda para 1 casal por dia, e em casais
  por mês são 1,4.
- **Ano 1:** R$ 31.779 de receita e R$ 27.502 de lucro operacional, numa rampa de 3 casais no mês 1 a 60 no mês
  12. Depois dos R$ 340 de investimento inicial, R$ 27.162, recuperados no mês 2.
- **Cenários:** com metade do volume, R$ 13.017 no ano. A R$ 114 de preço médio (com o Completo), R$ 32.317. A
  R$ 149, R$ 43.552.

A margem não é o risco. O risco é o volume: a rampa é estimativa, e o canal (SEO de cauda longa e confiança em
marca nova) ainda não foi provado.

## Custos da infra

O portfólio não tem nenhum app no ar ([PORTFOLIO.md](../PORTFOLIO.md)), então o custo fixo é todo desta ideia.

| Item | Custo | Fonte |
| --- | --- | --- |
| Vercel Pro | US$ 20 por mês, R$ 114 a R$ 5,70 | [vercel.com/pricing](https://vercel.com/pricing), 2026-12-08; câmbio de [IstoÉ Dinheiro](https://istoedinheiro.com.br/dolar-hoje-04-dezembro-2026-payroll), 2026-12-04 |
| Stripe, cartão nacional | 3,99% + R$ 0,39 por venda | [stripe.com/br/pricing](https://stripe.com/br/pricing), 2026-12-08 |
| Stripe, Pix | 1,19% por Pix pago | [stripe.com/br/pricing](https://stripe.com/br/pricing), 2026-12-08 |
| Firebase Blaze | perto de zero; R$ 5 por mês estimado para as fotos | [`core-stack.md`](../../.claude/core-stack.md) |
| Resend | grátis até 3.000 e-mails por mês (100 por dia); Pro a US$ 20 por 50.000 | [resend.com/pricing](https://resend.com/pricing), [blog do Resend](https://resend.com/blog/new-free-tier), 2026-12-08 |
| Domínio .com.br | cerca de R$ 40 por ano (estimativa) | conferir em registro.br; o idea-lab não registra domínio |
| Imposto | 6% da receita (estimativa, Simples Nacional anexo III) | conferir com contador |

O Pix dos convidados para o casal não passa pelo produto e não tem custo para ninguém: a tarifa da Stripe
incide só sobre o que o casal paga ao produto.

## Expansão

Fica fora do MVP.

| O que | Para quem | Evidência de que pagam |
| --- | --- | --- |
| Upgrade do Essencial para o Completo depois de publicar | o casal que já pagou R$ 99 | os 19 compradores aceitam até R$ 149 antes de achar caro; iCasei vende o Black com convite digital por cerca de R$ 150 ([cupom](https://thiagorodrigo.com.br/cupom-desconto-icasei/), 2026-12-08) |
| Cartão impresso com o QR Code da lista para as mesas | o casal | o iCasei cobra cartões impressos, descontados do presente ([Reclame Aqui](https://www.reclameaqui.com.br/i-casei/icasei-cobranca-indevida-por-cartoes-impressos-e-solicitacao-de-liberacao-de-saldo_0uyfFdco1DVUyw3_/)); exige fornecedor de impressão, fora do core |
| Pacote de sites para a assessora | a cerimonialista | nenhuma evidência ainda; 3 compradores do painel pedem indicação da assessora |
| Chá de casa nova e chá de bebê | o mesmo casal, depois do casamento | fraca: Magalu e Araujo têm lista grátis, Festeggiare cobra 3% (variante `eventos`, 19/35) |

## Perguntas em aberto

- Qual modelo de cobrança: pergunta feita no board nesta rodada.
- Casais pagam R$ 99 numa pré-venda real? E R$ 129? O painel é simulado.
- Quantos casais escolheriam o Completo? Os 30% do preço médio são estimativa.
- Imposto e enquadramento: alíquota, emissão de nota e se a venda sai por um CNPJ que já existe. Pergunta para
  um contador.
- A mistura Pix e cartão no checkout. Só Pix tira cerca de R$ 1,58 de custo por venda.
