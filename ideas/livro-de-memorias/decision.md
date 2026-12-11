---
etapa: decide
veredito: kill
variante: teste-3-respostas
nota: 23
data: 2026-12-11
motivo: Nota 23/35, abaixo do corte de 25; o teste grátis e o reembolso levaram o MVP de 8,5 para 12,5 dias (Tamanho 4 para 3) e nenhuma etapa trouxe evidência de fora que subisse outro critério.
resumo: Reprovada: nota 23 de 35 (mínimo 25). O plano fecha (US$ 31,38 de margem por venda, 1,34 vendas por mês pagam a infra), mas o MVP cresceu para 12,5 dias e Receita, Aquisição e Disposição a pagar seguem em 3, sem dado real.
---

# Decisão: Cartas de Domingo (Livro de Memórias)

> **Etapa:** Decisão (`/decide`) · **Resultado:** Reprovada: nota 23 de 35 (mínimo 25) · 2026-12-11
>
> Reprovada: nota 23 de 35 (mínimo 25). O plano fecha (US$ 31,38 de margem por venda, 1,34 vendas por mês pagam a infra), mas o MVP cresceu para 12,5 dias e Receita, Aquisição e Disposição a pagar seguem em 3, sem dado real.
>
> **Próximo passo:** pergunta no board: descartar ou seguir mesmo assim para a Graduação. Não há outra versão alternativa: a vigente já é a melhor do `variants.md`. A recomendação é descartar e voltar com um piloto de famílias reais.

O trabalho é sobre a versão vigente, a variante `teste-3-respostas`, escolhida no board em 2026-12-10: três
perguntas grátis, cobrança única de R$ 219 depois da terceira resposta, reembolso proporcional até a semana 12,
lançamento só no Brasil.

## Resultado

**Reprovada: nota 23 de 35 (mínimo 25).** A conta fecha, mas a nota caiu um ponto desde a Triagem: o teste
grátis que respondeu à maior objeção do painel aumentou o MVP, e nenhuma etapa trouxe fonte de fora que subisse
Receita, Aquisição ou Disposição a pagar.

## Notas por critério

| Critério | Triagem | Final | O que mudou |
| --- | --- | --- | --- |
| Demanda | 4 | 4 | Nada. O `market.md` somou os 32,1 milhões de brasileiros com 60 anos ou mais (IBGE, Censo 2022), mas segue sem volume de busca com fonte. |
| Disposição a pagar | 3 | 3 | MyStories (US$ 99), Weera (R$ 399,90) e Storyworth cobram, e há queixa de cobrança da MyHeritage no Portal da Queixa (`founder/competitors.md`). O painel de 100 aceita R$ 219 (faixa de R$ 62 a R$ 321, `founder/pricing-curve.md`), mas o painel não define nota, e a diferença para o livro de papel de R$ 50 continua sem fonte de fora. |
| Aquisição barata | 3 | 3 | O `seo.md` achou a primeira página dos termos de problema ("como registrar a história dos avós", "alternativa ao Storyworth em português") sem o serviço, mas sem volume medido; o loop do leitor continua sem conversão. |
| Tamanho do MVP | 4 | 3 | De 8,5 para 12,5 dias (`screens-review.md`): cobrança na 3ª resposta com a carta 4 presa (1), reembolso proporcional (1), e-mail ao comprador com o link `wa.me` (1) e o resto da conta refeita. Cabe em 3 semanas, longe de 1. |
| Encaixe no portfólio | 4 | 4 | Stack do core, pt-br, cartão pela Stripe. O Pix da Stripe é por convite no Brasil (`pricing.md`); o cartão basta para lançar. |
| Potencial de receita | 3 | 3 | Modelo escolhido no board: R$ 219 uma vez = US$ 38,56 a R$ 5,68 por dólar. A "Expansão" do `pricing.md` não tem evidência de recompra: livro impresso sem frete nem gráfica brasileira com API, renovação e segundo contador como hipótese. |
| Operação enxuta | 3 | 3 | O fluxo do `kickoff.json` é automático (envio pela Vercel Cron, pagamento por webhook, reembolso por fórmula), mas com 100 clientes ainda sobram 3 a 5 horas por semana: pai que não responde, link `wa.me` que a compradora repassa à mão toda semana, cadastro errado e pedido de reembolso. |
| **Total** | **24** | **23** | |

## Checagem da Decisão

- [x] founder-plan: Profitable (`founder/business-plan.md`)
- [x] Margem por venda: US$ 31,38 (R$ 178, 81%), com a Vercel Pro, a Resend Pro e o Firebase na infra de US$ 42 por mês
- [ ] Nota: 23/35, abaixo do corte de 25
- [ ] "Sim" de quem decide: aprovação da coluna Decisão

## Números

Do `founder/cfo.md` e do `founder/numbers.json`, Brasil, a R$ 5,68 por dólar (Brasil 61, 2026-12-07):

| Número | US$ | R$ |
| --- | ---: | ---: |
| Preço | 38,56 | 219 |
| Margem por venda (Stripe 1,61, reserva de reembolso 3,26, imposto 2,31) | 31,38 | 178 |
| Infra por mês | 42 | 239 |
| Ponto de equilíbrio | 1,34 vendas por mês | |
| Ano 1: 88 vendas, receita | 3.413 | 19.386 |
| Ano 1: lucro operacional | 2.273 | 12.911 |
| CAC máximo (`seo.md`, um terço da margem) | 10,50 | 60 |

Com metade das vendas o lucro do ano 1 cai para US$ 885 e continua positivo. Os 21 de 50 do painel que aceitam o
teste são teto: o número que define a rampa é a taxa de pais que respondem três vezes, que nenhum painel mede.

## Mercados

Do `market.md` e do `pricing.md`:

| Ordem | Mercado | Preço | Receita por cliente | Motivo |
| --- | --- | --- | --- | --- |
| Lançamento | Brasil | R$ 219 | US$ 38,56 | 42% no painel, preço dentro da faixa aceitável, MyStories a R$ 562 |
| Expansão 1 | Espanha | € 37 | cerca de US$ 40,20 | 20% no painel; € 49 passava do ponto de indiferença (€ 35) |
| Expansão 2 | México | sem preço | sem número | sem painel nem concorrente local pesquisado |
| Expansão 3 | Portugal | € 35 | cerca de US$ 38 | pt-PT não é idioma do core |
| Fora | EUA, Reino Unido, Canadá, Austrália | | | mercado do Storyworth, sem diferencial |

## Riscos

1. **O pai para de responder.** 79 de 100 compradores simulados citam isso, e os três membros do conselho também.
   O que fazer: piloto de 8 a 12 semanas com 10 a 20 famílias reais, medindo resposta na semana 3 e na 12, antes de
   qualquer código.
2. **O MyStories já fala português.** O que sobra de diferencial (preço em reais, perguntas locais, link pelo
   WhatsApp) a MyHeritage copia em semanas. O que fazer: no piloto, perguntar a cada família se conhecia o
   MyStories e por que não comprou; sem resposta forte, a ideia não volta.
3. **PDF como presente.** 29 de 100 pedem impressão incluída para mudar de ideia, e 31 pedem resposta por áudio.
   O que fazer: cotar uma gráfica brasileira com frete antes de qualquer nova rodada, para saber se um ticket acima
   de US$ 80 com livro impresso fecha a conta sem derrubar a Operação.

## Se graduar

Só vale se quem decide escolher "Seguir mesmo assim". Repositório sugerido: `cartas-de-domingo`. O
`/kickoff --specs` do fork recebe o `kickoff.json` (domínio, sete telas e regras do teste e do reembolso), o
`PRODUCT.md`, o `DOMAIN.md`, o `SCREENS.md`, o `DESIGN-PROMPT.md`, o `brand.md` com o tema Solstice e o
`seo.md` com as páginas da landing.

## Expansão

Do `pricing.md`, em ordem de prioridade. Nenhum item tem evidência de compra de fora do painel:

1. Resposta por áudio com transcrição: 31 de 100 pedem; é o primeiro candidato a entrar depois do MVP.
2. Livro impresso como extra pago, cerca de R$ 249 sobre o anual: 22 de 50 brasileiros citam impressão; falta
   frete e gráfica com API.
3. Renovação por mais 52 perguntas: hipótese, sem dado de quantos renovam.
4. Segundo contador com desconto: nenhuma menção nos painéis.

## O que salvaria a ideia numa rodada nova

O eixo "o que soma", no sentido de um MVP menor: tirar o reembolso proporcional (o teste das três respostas já
cobre a objeção de confiança) e o e-mail com `wa.me` devolve o Tamanho a 4 e a nota a 24. O ponto que falta só vem
de fora: um piloto com famílias reais que mostre a taxa de resposta na semana 12 e um leitor virando comprador
subiria Aquisição ou Disposição a pagar para 4.

## Regra dos 90 dias

Se a ideia graduar e lançar, a data-limite é 90 dias depois do lançamento: sem venda até lá, o app congela ou sai
do ar.
