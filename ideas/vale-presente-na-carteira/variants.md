---
resumo: "Cinco versões alternativas testadas e nenhuma passa. A melhor, com página de venda para as datas comemorativas, chega a 23 de 35, empatada com a original, e o conselho dela não investiria."
---

# Variantes: Vale-Presente na Carteira

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-23
>
> Cinco versões alternativas testadas e nenhuma passa. A melhor, com página de venda para as datas comemorativas, chega a 23 de 35, empatada com a original, e o conselho dela não investiria.
>
> **Próximo passo:** ajustar a ideia e triar de novo, procurando quem pague por vale vendido ou por temporada e um concorrente que não tenha o que ela oferece.

| id | Eixo | O que muda | Nota (mínimo 25) | Passa? |
| --- | --- | --- | --- | --- |
| original | | a ideia como está no `idea.md` | 23 de 35 | não |
| hotel-spa | quem paga | hotéis e spas de hotel, a R$ 199 por mês | 21 de 35 | não |
| portugal | onde vende | lançar em Portugal, a € 19 por mês | 21 de 35 | não |
| por-pacote | como cobra | pacote de 50 vales por R$ 99, sem mensalidade | 22 de 35 | não |
| venda-online | o que soma | página de venda nas datas, com Pix direto ao negócio | 23 de 35 | não |
| venda-hotel | combinada: quem paga + o que soma | a página de venda para hotéis e spas | 22 de 35 | não |

Notas por critério na ordem Demanda, Disposição a pagar, Aquisição, MVP, Encaixe, Receita, Operação. Consultas em
2026-12-23.

## hotel-spa
3, 2, 2, 3, 4, 5, 2 = 21. A R$ 199 por mês, o ano dá R$ 2.388 (US$ 414), mas não achei hotel que aceite esse valor.
A [BeauCadeau](https://beaucadeau-brasil.com.br/) já cobra R$ 750 por mês ou 13% para vender experiências de hotéis e
restaurantes, e sistemas de spa como o [HotelTime](https://hoteltechreport.com/operations/spa-software) vendem voucher
junto com a reserva. O hotel quer integração com o sistema dele, que fica fora do core, e a venda passa por reunião.
Precisa ser verdade: um hotel paga por um vale fora do sistema de reservas.

## portugal
3, 2, 2, 3, 4, 4, 3 = 21. O sinal de demanda é fraco: relatos de vale perdido por prazo em buscas na DECO e no Portal
da Queixa, e um [artigo de consumo](https://foreveryoung.sapo.pt/o-vale-de-oferta-resolve-a-prenda-de-ultima-hora-mas-tem-prazo-e-regras/)
que aconselha quem oferece a avisar quem recebe. O [BonusQR](https://bonusqr.com/pt/p/sell-gift-cards-online) e o
[Passtastic](https://passtastic.io/en/product/gift-cards) atendem em português. Não há canal com fonte para chegar aos
negócios a partir do Brasil. Precisa ser verdade: um dono português paga € 19 por isso.

## por-pacote
4, 2, 3, 3, 4, 3, 3 = 22. Responde ao pedido mais repetido no painel (pagar só quando vende). Dois pacotes por ano dão
R$ 198 (US$ 34). O [Gift Up](https://www.giftup.com/pricing) já cobra por vale vendido (3,49%, sem mensalidade), e o
grátis dele continua cobrindo quem vende pouco, então Disposição a pagar não sobe. A compra avulsa já vem no core.

## venda-online
4, 3, 3, 3, 4, 4, 2 = 23. O negócio divulga um link, o comprador escolhe o vale, paga no Pix do próprio negócio e o
negócio confirma. Disposição a pagar sobe para 3 porque vender vale online é cobrado
([Gift Up](https://www.giftup.com/pricing) a 3,49%, [Passtastic](https://passtastic.io/en/pricing) a 0,99% mais a
Stripe, sobre a mensalidade de R$ 64,90). Operação cai para 2 pela confirmação manual. MVP soma 1,5 dia (15 dias, nota
3). O conselho rodou nesta versão: 2 não investiriam e 1 investiria com condições, média 3,7 de 10. Detalhe em
`founder/variant-venda-online/`. Precisa ser verdade: a página traz vendas que o WhatsApp não traria.

## venda-hotel
3, 3, 2, 3, 4, 5, 2 = 22. Junta os dois eixos que subiram algum critério (Disposição a pagar na `venda-online` e Receita
na `hotel-spa`). Herda a concorrência da BeauCadeau e dos sistemas de hotel e a confirmação manual do Pix, que num
hotel passa por um setor financeiro. Demanda cai para 3 porque o público é menor.

## Escolha
Nenhuma passou. A `venda-online` empata com a original em 23 e não passa na checagem da Triagem, porque a maioria do
conselho não investiria. As outras perdem ponto em canal ou em Disposição a pagar.
