---
resumo: "Cinco versões alternativas da ideia ajustada e nenhuma passa. A melhor, com Pix confirmado sozinho, chega a 24 de 35, empatada com a ajustada: ganha em Operação e perde em Tamanho do MVP."
---

# Variantes: Vale-Presente na Carteira

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-23
>
> Cinco versões alternativas da ideia ajustada e nenhuma passa. A melhor, com Pix confirmado sozinho, chega a 24 de 35, empatada com a ajustada: ganha em Operação e perde em Tamanho do MVP.
>
> **Próximo passo:** descartar, ou voltar com um negócio disposto a pagar antes do código.

Aqui, "original" é a versão que saiu do ajuste (`pagina-de-venda`), a que está no `idea.md`.

| id | Eixo | O que muda | Nota (mínimo 25) | Passa? |
| --- | --- | --- | --- | --- |
| original | | a ideia como está no `idea.md` | 24 de 35 | não |
| hotel-spa | quem paga | hotéis e spas de hotel, a R$ 199 por mês | 22 de 35 | não |
| portugal | onde vende | lançar em Portugal, com MB Way, a € 19 por mês | 22 de 35 | não |
| por-pacote | como cobra | pacote de 50 vales por R$ 99, sem mensalidade | 23 de 35 | não |
| pix-automatico | o que soma | o Pix é confirmado sozinho por um provedor de pagamento | 24 de 35 | não |
| pix-hotel | combinada: o que soma + quem paga | Pix confirmado sozinho, para hotéis e spas | 22 de 35 | não |

Notas por critério na ordem Demanda, Disposição a pagar, Aquisição, MVP, Encaixe, Receita, Operação. Consultas em
2026-12-23.

## hotel-spa
3, 2, 2, 4, 4, 5, 2 = 22. R$ 2.388 por ano (US$ 414), sem hotel que tenha mostrado aceitar. A
[BeauCadeau](https://beaucadeau-brasil.com.br/) já vende experiências de hotéis e restaurantes. Precisa ser verdade: um
hotel paga por um vale fora do sistema de reservas.

## portugal
3, 3, 2, 4, 4, 4, 2 = 22. O [BonusQR](https://bonusqr.com/pt/p/sell-gift-cards-online) atende em português e não há
canal com fonte para chegar aos negócios a partir do Brasil. Precisa ser verdade: um dono português paga € 19 por isso.

## por-pacote
4, 3, 3, 4, 4, 3, 2 = 23. Responde ao pedido do painel de pagar só quando vende. Dois pacotes por ano dão R$ 198
(US$ 34), e o [Gift Up](https://www.giftup.com/pricing) e o [Desio](https://desio.app/) já cobram por venda. A compra
avulsa vem no core. Precisa ser verdade: o dono compra um segundo pacote.

## pix-automatico
4, 3, 3, 2, 4, 4, 4 = 24. O negócio liga a conta dele num provedor com webhook de cobrança, como o
[Asaas](https://docs.asaas.com/docs/webhook-para-cobrancas), e o vale sai sozinho. Operação sobe para 4. O MVP vai a 11,5
dias e, por depender de integração de terceiro, cai para 2. A [GIFITI](https://gifiti.com.br/vendedor) já anuncia
gateway parceiro. O conselho rodou nesta versão: 2 investiriam com condições e 1 não investiria, média 4,7 de 10
(`founder/variant-pix-automatico/`). Precisa ser verdade: o dono abre e liga a conta no provedor.

## pix-hotel
3, 2, 2, 2, 4, 5, 4 = 22. Junta o eixo que mais subiu um critério (Operação) com o que subiu Receita. Herda a
integração e a falta de canal com hotéis.

## Escolha
Nenhuma passou. A `pix-automatico` empata em 24. Ela troca um critério baixo por outro.

## Rodada anterior
A primeira triagem testou, sobre a ideia com passe na carteira, `hotel-spa` (21), `portugal` (21), `por-pacote` (22),
`venda-online` (23) e `venda-hotel` (22), todas abaixo do corte. O detalhe está no git.
