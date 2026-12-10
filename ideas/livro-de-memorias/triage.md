---
etapa: triage
veredito: pivot
variante: teste-3-respostas
nota: 24
data: 2026-12-10
decisao: guilhermebittelbrunn escolheu seguir com a variante teste-3-respostas em 2026-12-10
motivo: A original tira 24/35, um ponto abaixo do corte, e a melhor variante (teste-3-respostas) também tira 24; compra única de US$ 38, loop sem conversão medida e o MyStories já cobre pt-BR.
resumo: Nota 24/35, um ponto abaixo do corte de 25, com o gate A inteiro verde. As quatro variantes não passam (melhor, 24). O MyStories já funciona em pt-BR; no painel, 2 de 20 compram, e 11 dos 18 que passam temem pagar adiantado.
---

# Triagem: Livro de Memórias

> **Etapa:** Triagem (`/triage`) · **Veredito:** pivot (variante `teste-3-respostas`, por decisão no board) · 2026-12-10
>
> Nota 24/35, um ponto abaixo do corte de 25, com o gate A inteiro verde. As quatro variantes não passam (melhor, 24). O MyStories já funciona em pt-BR; no painel, 2 de 20 compram, e 11 dos 18 que passam temem pagar adiantado.
>
> **Próximo passo:** o board aprovou seguir com a variante `teste-3-respostas`. O `/market` e o `/monetize` testam primeiro a taxa de resposta do contador e o teste grátis.

## Veredito

Reprovada por um ponto (veredito original `kill`, trocado para `pivot` pela decisão do board em 2026-12-10, que escolheu seguir com a variante): 24 de 35 contra o corte de 25, sem critério em 1 e com o gate A inteiro verde. Nenhuma das quatro variantes passa; a melhor, `teste-3-respostas`, também fica em 24. É uma reprovação apertada, e por isso vai ao board como pergunta, não como descarte automático.

## Scorecard

| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 4 | Storyworth com dezenas de milhares de avaliações no Trustpilot ([2026-12-10](https://uk.trustpilot.com/review/storyworth.com?page=5)); série de livros de perguntas com mais de 2 milhões de cópias e edições no Brasil ([Cia. das Letras, 2026-12-10](https://www.companhiadasletras.com.br/livro/9786584954809/vo-quero-ouvir-sobre-sua-vida)). Em português só há sinal indireto, sem volume de busca. |
| Disposição a pagar | 3 | MyStories (US$ 99), Weera (R$ 399,90) e Storyworth cobram pelo serviço; os livros pagos de R$ 49,90 a R$ 89,90 são o substituto. Teste do substituto grátis: o áudio no WhatsApp (5 dos 20 do painel) não organiza nem insiste, e o Storyworth prova que há quem pague pela cadência. Não achei avaliação de fora do painel dizendo que o livro de perguntas ficou em branco, então a diferença para o livro pago só tem o painel como fonte. |
| Aquisição barata | 3 | Canais nomeados: datas de presente, grupos de família e genealogia. O loop (história enviada a 3 a 10 parentes com "dê um livro destes") é desenho, sem conversão medida. A primeira página de "livro de memórias avó presente" é de editoras e sites de listas grandes, não de resultados fracos ([busca, 2026-12-10](https://www.martinsfontespaulista.com.br/vo--quero-ouvir-sobre-sua-vida---vol--1-1161618/p)). |
| Tamanho do MVP | 4 | Banco de perguntas e perfil (1,5) + página de resposta por link (1,5) + envio semanal agendado (2,5) + e-mail da história (0,5) + convite de leitores (1) + PDF (1,5) = 8,5 dias, nota 4. O envio ao contador é por e-mail; WhatsApp por API é fora do core, e o contorno é um link `wa.me` (0,5 dia) que o comprador manda à mão. |
| Encaixe no portfólio | 4 | Stack do core, pt-br e es no core, Pix e cartão pela Stripe. Nenhum app do portfólio no ar atende o mercado. |
| Potencial de receita | 3 | R$ 219 é US$ 38,6 a R$ 5,68 por dólar ([Brasil 61, 2026-12-07](https://brasil61.com/n/dolar-fecha-em-queda-de-0-43-e-e-cotado-a-r-5-68-bras2617580.amp)); R$ 199 a R$ 249 dão US$ 35 a 44. Compra única; a renovação é hipótese sem dado. Portugal e Espanha a € 49 (cerca de US$ 53, sem cotação do euro com fonte) ficam na mesma faixa. |
| Operação enxuta | 3 | Com 100 clientes, estimo 3 a 5 horas por semana: contador que cala e o comprador pede ajuda, link que cai no spam, número ou e-mail errado, pedido de reembolso. Cada passo manual: reenviar o link, corrigir o cadastro, responder reembolso. O banco de perguntas é escrito uma vez por mercado. |
| **Total** | **24/35** | |

## Gate A

- [x] Conselho não votou "pass": 3 FUND IF, média 5,0 (notas 5, 4 e 6).
- [x] Concorrente cobrando ou demanda de busca: MyStories cobra US$ 99 por ano e Weera R$ 399,90 ([App Store, 2026-12-10](https://apps.apple.com/br/app/id1637494188)).
- [x] MVP cabe no core em até 3 semanas: 8,5 dias, nota 4 (conta na tabela).
- [x] Área regulada: permitida com consentimento do contador (seção abaixo).

## Área regulada

O produto guarda a história de vida de uma pessoa idosa e a mostra a terceiros, e as respostas podem revelar convicção religiosa, opinião política ou saúde. A busca de 2026-12-10 confirma:

- A LGPD trata como dado sensível o que revela origem racial ou étnica, convicção religiosa ou filosófica, opinião política, saúde e vida sexual (art. 5º, II) ([Serpro](https://serpro.gov.br/lgpd/menu/protecao-de-dados/dados-sensiveis-lgpd)). História de vida e idade, por si, não estão na lista; uma resposta sobre a ditadura ou a fé do contador entra.
- Para esses dados, o consentimento precisa ser específico e destacado, para finalidade determinada, e pode ser retirado a qualquer momento ([Planalto, Lei 13.709](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm)).
- Espanha, Portugal e México: não pesquisei nesta etapa. O GDPR pede o mesmo tipo de consentimento para esses dados; fica para o `/market`, com fonte.

**Não pode prometer:** guardar as histórias "para sempre", nem que o livro vale como registro legal ou histórico.
**Cobrança e canal:** compra única pela Stripe e e-mail aos leitores convidados são permitidos. O e-mail da história precisa de descadastro, porque leva o "dê um livro destes".
**O que o MVP precisa ter:** consentimento do contador na primeira página, com a lista de quem vai ler; opção de apagar uma resposta ou tudo; exportação do PDF a qualquer momento; o comprador não vê respostas que o contador marcou como privadas. A pergunta sobre a ditadura é opcional e traz aviso.

## Conselho

3 FUND IF (Offers 5, Monopoly 4, Product 6). Os três apontam o mesmo risco central: o contador parar de responder, sem dado de taxa de resposta e sem garantia para quem paga o ano adiantado. Dois apontam o PDF como entrega fraca para um presente, e o Monopoly a falta de fosso. O resumo e as condições estão em `founder/board.md`.

## Concorrentes

O MyStories, da MyHeritage, faz quase o mesmo que o rascunho: pergunta semanal por e-mail ou painel, resposta por link sem senha com texto, foto ou áudio, PDF grátis e livro de capa dura, com ajuda e perguntas em pt-BR e es ([MyHeritage, 2026-12-10](https://www.myheritage.com/help/pt-BR/articles/12852572-quais-idiomas-o-mystories-suporta)). Cobra US$ 99 (cerca de R$ 562). O Weera cobra R$ 399,90 por ano e os livros de perguntas custam de R$ 49,90 a R$ 89,90. Reclamações achadas: cobrança e renovação automática da MyHeritage, e o ritmo semanal como pressão no Storyworth. Detalhe em `founder/competitors.md`. O "nenhum concorrente em português" do pedido não se sustenta.

## Mercados

| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | pt-BR | MyStories (pt-BR), Weera, livros de perguntas | US$ 99 = R$ 562; R$ 399,90 = US$ 70; R$ 49,90 a R$ 89,90 | série de livros de perguntas best-seller; sem volume de busca | [MyHeritage](https://www.myheritage.com/help/pt-BR/articles/12852242-quanto-custa-o-mystories-e-o-que-esta-incluso-na-assinatura), [Cia. das Letras](https://www.companhiadasletras.com.br/livro/9786584954809/vo-quero-ouvir-sobre-sua-vida) |
| Portugal | pt-PT | Livros de perguntas (Penguin, Arena); MyStories só tem pt-BR na ajuda | € 17,75 (livro para mães) | livros de perguntas nas lojas | [Continente](https://www.continente.pt/produto/avos-contem-me-como-foi-varios-autores-8637880.html) |
| Espanha, México | es | MyStories (es), Storyworth (es, cobra em dólar), Memorygram | US$ 59 a 199 (Storyworth) | sem dado próprio | [Storyworth](https://welcome.storyworth.com/es/1) |
| EUA, Reino Unido, Canadá, Austrália | en | Storyworth, MyStories, Remento, My Life in a Book | US$ 59 a 199 | dezenas de milhares de avaliações | [Trustpilot](https://uk.trustpilot.com/review/storyworth.com?page=5) |

O MyStories não lista pt-PT, o que deixa Portugal sem um concorrente que fale o idioma; mas pt-PT não é idioma do core. O MB Way sai pela Stripe em compra única em euros ([Stripe, 2026-12-10](https://docs.stripe.com/payments/mb-way/accept-a-payment?payment-ui=checkout)). Pix e MB Way resolvem a cobrança local; o diferencial "perguntas escritas para a vida do país" é do banco de perguntas, que cada concorrente pode copiar.

## Painel rápido

2 de 20 compram (10%), que é teto, não previsão. Quem compra tem o pai frágil e sente pressa (2 dos 4 do perfil "preocupado com o tempo dos pais"). Os 18 que passam dão confiança (11): temem pagar o ano adiantado e o contador desistir na terceira semana. Depois vêm o hábito (3), que mandam áudio ou ganharam livro que ficou em branco; o preço (2), com o livro de R$ 50 como âncora; e o idoso não saber digitar (1). O que mudaria a resposta: teste grátis ou reembolso proporcional, áudio direto no WhatsApp, pagamento mensal e um livro de exemplo.

## Riscos para as próximas etapas

1. **Taxa de resposta do contador.** Nenhum número sustenta o ano pago; só um piloto mede.
2. **Cobrança adiantada.** Teste de 3 respostas ou reembolso proporcional, que o `/monetize` calibra.
3. **MyStories em pt-BR.** O diferencial que sobra é preço em reais, Pix e perguntas locais, copiáveis em semanas.
4. **Canal do contador.** E-mail é o canal que o idoso brasileiro menos usa; o contorno por `wa.me` joga o trabalho no comprador.
5. **Consentimento LGPD** na primeira página e o que fazer com dado sensível.
6. **O PDF como presente.** Pelo menos quatro compradores do painel pedem impressão; sem custo de impressão em reais não dá para fechar a conta.
