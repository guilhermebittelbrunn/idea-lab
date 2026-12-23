---
etapa: triage
veredito: kill
nota: 24
data: 2026-12-23
motivo: Depois do ajuste a ideia chegou a 24 de 35; GIFITI já vende o mesmo link de venda por R$ 69,90, nenhum dos 20 compradores simulados compraria e nenhuma versão alternativa passou de 24.
resumo: "Reprovada: nota 24 de 35 (mínimo 25), depois do ajuste. A versão com link de venda e Pix repete o que a GIFITI já vende por R$ 69,90, e nenhum dos 20 compradores simulados compraria por R$ 79."
---

# Triagem: Vale-Presente na Carteira

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-23
>
> Reprovada: nota 24 de 35 (mínimo 25), depois do ajuste. A versão com link de venda e Pix repete o que a GIFITI já vende por R$ 69,90, e nenhum dos 20 compradores simulados compraria por R$ 79.
>
> **Próximo passo:** pergunta no card: descartar (recomendado), seguir mesmo assim ou seguir com a versão com Pix confirmado sozinho.

## Resultado
**Reprovada: nota 24 de 35 (mínimo 25).** Falta 1 ponto. Operação enxuta ficou em 2, porque o negócio confere cada Pix
antes de o vale sair, e Disposição a pagar e Aquisição barata ficaram em 3. O ajuste saiu de 23 para 24 cortando o passe
na carteira e o aviso de vencimento, o que também tirou o que a ideia tinha de próprio. A triagem anterior, da versão
com carteira, está no git, e a escada de notas no [`refine.md`](refine.md).

## Notas por critério
| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 4 | A categoria vende: o Gift Up tem 2.645 avaliações no [Trustpilot](https://www.trustpilot.com/review/www.giftup.com) e o [Gifty](https://www.nuvemshop.com.br/loja-aplicativos-nuvem/flowy-gifty), 43 na Nuvemshop. Há modelos prontos no [Canva](https://www.canva.com/pt_br/vales-presente/). Sem volume de busca (2026-12-23). | Volume de busca em português com fonte. |
| Disposição a pagar | 3 | Cobram pela venda de vale online: [GIFITI](https://gifiti.com.br/vendedor) e [Gifty](https://gifty.lat/pt-br/precos) (2026-12-23). Sobre o grátis (arte, Pix e caderno), o produto soma a venda fora do horário de atendimento, o saldo e o código de uso único. Não achei cliente reclamando desses softwares. No painel, 17 de 20 recusaram pelo preço. | Um negócio que pré-pague, ou reclamação repetida contra quem já cobra. |
| Aquisição barata | 3 | Canal nomeado: abordagem direta a quem anuncia vale no Instagram e no Google Maps. A página de venda leva o nome do produto a consumidores, pouco a donos. Sem acesso a negócios. | Acesso comprovado a donos ou um parceiro que distribua. |
| Tamanho do MVP | 4 | Modelos (1,5) + saldo, baixa e validade (2) + página de venda (1,5) + página do vale (1,5) + leitura no balcão (1) + dois e-mails (1) + painel (1) = 9,5 dias pela [`core-stack.md`](../../.claude/core-stack.md). | Caber em 5 dias, o que tiraria a página de venda. |
| Encaixe no portfólio | 4 | Stack e idiomas do core, assinatura pela Stripe, sem app do portfólio no ar. | É o máximo hoje. |
| Potencial de receita | 4 | R$ 79 por 12 meses = R$ 948 (US$ 164, a R$ 5,77, fechamento de 2026-12-16 na [Brasil 61](https://brasil61.com/n/preco-do-dolar-fecha-em-r-5-77-e-euro-encerra-a-r-6-15-bras2617642.amp)). Brasil é o mercado com canal. Cancelar entre datas derruba a conta. | Negócio pagando 12 meses a R$ 99 ou mais. |
| Operação enxuta | 2 | O negócio confere o Pix no banco e confirma cada venda à mão, e o caixa lê o código no balcão. Na véspera das datas o comprador espera. | Pix confirmado sozinho, que custa 2 dias e uma integração de terceiro. |
| **Total** | **24/35** | | |

## Checagem da Triagem
- [x] Conselho: a maioria não disse "não investiria": 2 investiriam com condições e 1 não investiria, média 4,7 de 10.
- [x] Concorrente cobrando ou demanda de busca: GIFITI, de R$ 69,90 a R$ 299,90 por mês ([site](https://gifiti.com.br/vendedor), 2026-12-23).
- [x] MVP cabe no core em até 3 semanas: 9,5 dias.
- [x] Área regulada: não se aplica.

A checagem passa. O que reprova é a nota.

## Área regulada
Não se aplica: o Pix vai direto para o negócio, e o produto não guarda dinheiro nem trata dado sensível ou de menor.
Para o caso de a ideia seguir:

- **Brasil:** não achei prazo mínimo de validade para vale-presente. Informar as condições por escrito e tratar o saldo
  que sobra ([Alfa de Negócios](https://www.alfadenegocios.com.br/2026/12/vale-presente-digital-no-natal-como.html),
  2026-12-23, fonte secundária).
- **Portugal:** não achei regra com fonte.

## Conselho
2 investiriam com condições e 1 não investiria. Os três disseram que R$ 79 não se sustenta numa venda concentrada em
datas e que não há acesso a nenhum negócio. Dois apontaram a confirmação manual do Pix, e dois a falta de diferencial
exclusivo. Memos em `founder/board/`.

## Concorrentes
A [GIFITI](https://gifiti.com.br/vendedor) já vende o link em que o cliente compra sozinho, com o dinheiro na conta do
lojista e resgate parcial, a partir de R$ 69,90. O [Desio](https://desio.app/) faz vale com Pix para restaurantes sem
mensalidade, com 5% ou 10% por venda (as páginas divergem, e o site recusou a leitura direta). O
[Passtastic](https://passtastic.io/en/pricing) cobra R$ 64,90, mas só vende online em países europeus. Para quem tem loja
virtual, o [Gifty](https://gifty.lat/pt-br/precos) cobra R$ 89 mais 3% ou R$ 149. Tabela em `founder/competitors.md`.

## Mercados
| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | português | GIFITI, Desio, Gifty, Passtastic (balcão), Booksy, Salão na Hora | R$ 69,90 (US$ 12,11) | modelos prontos no Canva; apps com avaliações | [GIFITI](https://gifiti.com.br/vendedor), [Gifty](https://gifty.lat/pt-br/precos) |
| Portugal | português | BonusQR, Passtastic | € 19 + 5% (US$ 20,25) | vale perdido por prazo | [BonusQR](https://bonusqr.com/pt/p/sell-gift-cards-online), [Sapo](https://foreveryoung.sapo.pt/o-vale-de-oferta-resolve-a-prenda-de-ultima-hora-mas-tem-prazo-e-regras/) |
| Espanha | espanhol | Txiptxip, GiftCardLayers, Passtastic, Square, SumUp | € 59 (US$ 62,89) | concorrentes com preço | [Txiptxip](https://giftcard.txiptxip.com/) |
| México, Colômbia, Argentina, Chile | espanhol | Forja, Passito | US$ 29 | concorrentes com preço | [Forja](https://tuforja.com/gift-cards/), [Passito](https://passito.app/pt/) |
| EUA, Reino Unido, Canadá, Austrália | inglês | Gift Up, Square | 3,49% por venda | Gift Up com 2.645 avaliações | [Gift Up](https://www.giftup.com/pricing) |

Não achei mercado-alvo sem um concorrente atendendo.

## Compradores simulados
Nenhum dos 20 compraria (é teto, não previsão). Preço foi o motivo de 17, hábito o de 2 e falta de necessidade o de 1. O
pedido mais repetido foi não ter mensalidade e pagar uma taxa só quando vender. Metade dos compradores achou caro a
partir de R$ 45 ou menos e não compraria acima de R$ 70 ou menos (medianas).

## Riscos para as próximas etapas
- Achar um negócio que pague antes de o produto existir.
- Medir quantos vales ele vende por mês fora das datas.
- Testar cobrança por venda ou por temporada.
- Decidir a confirmação automática do Pix antes de desenhar as telas.
