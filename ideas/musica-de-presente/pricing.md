---
etapa: monetize
veredito: continue
data: 2026-12-11
resumo: "Aprovada: cada música deixa US$ 15,60 nos EUA (US$ 19,99) e US$ 3,81 no Brasil (R$ 39,90) depois dos custos. Recomendação: compra avulsa com pacote de 3 depois. A receita por cliente no ano fica perto de US$ 23, ainda abaixo de US$ 30."
---

# Monetização: Música de Presente

> **Etapa:** Monetização (`/monetize`) · **Resultado:** Aprovada · 2026-12-11
>
> Aprovada: cada música deixa US$ 15,60 nos EUA (US$ 19,99) e US$ 3,81 no Brasil (R$ 39,90) depois dos custos.
> Recomendação: compra avulsa com pacote de 3 depois. A receita por cliente no ano fica perto de US$ 23, ainda
> abaixo de US$ 30.
>
> **Próximo passo:** em aberto, a escolha do modelo de cobrança no board. Com a resposta, o SEO calcula o custo
> máximo por cliente a partir da contribuição por venda de cada mercado.

Câmbio usado em todo o arquivo: R$ 5,68 por dólar, fechamento de 2026-12-07
([Brasil 61](https://brasil61.com/n/dolar-fecha-em-queda-de-0-43-e-e-cotado-a-r-5-68-bras2617580.amp)).

## Modelo de cobrança

**Recomendado: compra avulsa por música**, com a página do presente incluída, dois extras no checkout e um pacote de
3 músicas oferecido depois da primeira compra. Ainda falta a escolha no board.

Por que avulsa: quem compra presente compra para uma data. Nenhum dos 100 compradores simulados disse que compraria
mais de uma vez no primeiro mês, e várias respostas dizem "uma vez, para uma data específica, não todo mês". Os
concorrentes de IA que vendem para quem presenteia (CustomSong, GiftSong, musicmake.ai) cobram por música. O único
plano anual achado, o do FlowSong (US$ 299 por 100 músicas), serve a outro público.

## Modelos comparados

Receita por cliente no primeiro ano. A recompra (1,1 música por cliente no ano) é hipótese: não há fonte de
recompra nem no painel nem nos concorrentes.

| Modelo | Quem paga | Receita por cliente no 1º ano | Referência |
| --- | --- | --- | --- |
| **Avulso por música, com extras e pacote depois** (recomendado) | quem dá o presente, a cada data | EUA: US$ 19,99 x 1,1 + cerca de US$ 0,80 em extras ≈ **US$ 23** (R$ 131). Brasil: R$ 39,90 x 1,1 + R$ 2 ≈ R$ 46 (**US$ 8**) | CustomSong e FlowSong cobram US$ 24,99 por música; GiftSong, a partir de US$ 17,99; Innovario, R$ 89 |
| Escada de três preços do rascunho (letra US$ 4,99, música US$ 19,99, música com página US$ 29,99) | quem dá o presente | EUA: cerca de US$ 22, porque o degrau de US$ 29,99 passa do teto que o painel aceita (US$ 25,03) e o de US$ 4,99 vende a letra que um chatbot dá de graça. Brasil: parecido com o avulso, cerca de US$ 8 | Songfinch tem música humana a partir de US$ 179 e "Instant Song" mais barata; ninguém achado vende só a letra |
| Pacote de 3 músicas como oferta principal (US$ 44,99 ou R$ 89,90) | quem presenteia mãe, pai e mais alguém no ano | US$ 45 (R$ 256) para quem compra o pacote; Brasil R$ 89,90 (US$ 15,83). Exige decidir três presentes de uma vez, na primeira visita | Songfinch tem página de pacotes ([play.songfinch.com/os-bundles](https://play.songfinch.com/os-bundles), conteúdo não lido: a página falhou); FlowSong vende volume a outro público |
| Assinatura anual "Calendário de datas" (US$ 19,99 por ano, 3 músicas) | quem cadastra várias datas | **US$ 19,99** (R$ 114); Brasil R$ 39,90 por ano (US$ 7,02). Rende menos que uma música avulsa e entrega três: o custo de API triplica | nenhum concorrente achado vende isso a quem presenteia |

Nenhum modelo leva a receita por cliente acima de US$ 30 com fonte. **Potencial de receita continua 2 de 5**,
como na Triagem. O que subiria a nota é o pacote vender: com 15% dos clientes dos EUA comprando o pacote depois da
primeira música, a receita média chega a cerca de US$ 29 (0,85 x US$ 23 + 0,15 x US$ 65), quase no limite da nota 3. É
número a medir no lançamento, não evidência.

## Planos

| Plano | O que inclui | Para quem |
| --- | --- | --- |
| Prévia grátis | entrevista, letra editável e 30 segundos da música com o nome e uma lembrança; duas por e-mail | todo comprador, antes de pagar |
| Música (US$ 19,99 / R$ 39,90) | duas versões de cerca de 3 minutos, letra, página do presente com fotos e QR aberta sem conta, MP3, refazer uma vez ou devolver em 7 dias | quem presenteia numa data |
| Extras no checkout | versão instrumental (US$ 2,99 / R$ 6,90) e outro estilo musical (US$ 4,99 / R$ 9,90) | quem quer mais de uma versão |
| Pacote "Datas do ano" (US$ 44,99 / R$ 89,90) | 3 músicas, créditos válidos por 12 meses, oferecido logo depois da primeira compra | quem presenteia mãe, pai e outra pessoa no ano |

Saem do rascunho: a letra avulsa de US$ 4,99 (vira a prévia grátis), a música com página por US$ 29,99 (a página
entra no preço único), a música sem página para quem desiste e a entrega agendada como extra (fora do MVP pela conta
da Triagem). A versão em outro idioma fica para a expansão. O desenho da oferta está em
[`founder/offer.md`](founder/offer.md).

## Preço por mercado

Conversões fora do real marcadas com "cerca de" usam câmbio aproximado, sem fonte consultada; o `/decide` confere
quando o mercado entrar.

| Mercado | Moeda | Preço | Em US$ | Concorrente de referência | Pagamento | Papel |
| --- | --- | --- | --- | --- | --- | --- |
| Brasil | BRL | R$ 39,90 | US$ 7,02 | Innovario, R$ 89; geradores em dólar | cartão (3,99% + R$ 0,39); Pix 1,19% só por convite | Lançamento |
| EUA | USD | US$ 19,99 | US$ 19,99 | CustomSong e FlowSong US$ 24,99, GiftSong US$ 17,99, musicmake.ai US$ 9,99 | cartão (2,9% + US$ 0,30) | Lançamento |
| Portugal | EUR | € 14,90 | cerca de US$ 17 | nenhum com preço em euro achado | cartão, MB Way | Expansão 1 |
| México | MXN | MX$ 249 | cerca de US$ 13 | geradores em dólar com página em espanhol; Hotmart cerca de € 25 | cartão, OXXO | Expansão 2 |
| Espanha | EUR | € 14,90 | cerca de US$ 17 | os mesmos do México | cartão, Bizum | Expansão 2 |
| Reino Unido, Canadá, Austrália | GBP, CAD, AUD | £ 15,99, C$ 24,99, A$ 29,99 | cerca de US$ 19 a US$ 20 | os mesmos dos EUA | cartão | Expansão 3 |
| Colômbia, Argentina, Chile | locais | a definir quando o método local for conferido | | os mesmos do México | não conferido | Expansão 4 |

## Faixa de preço

A faixa aceitável sai das quatro perguntas de preço dos 100 compradores simulados, separados por país
([`founder/pricing-curve-br.md`](founder/pricing-curve-br.md), [`founder/pricing-curve-us.md`](founder/pricing-curve-us.md)):

| País | Faixa aceitável | Menor resistência | "Barato" e "caro" se igualam | Mediana "caro, mas compraria" |
| --- | --- | --- | --- | --- |
| Brasil | R$ 15,00 a R$ 59,90 | R$ 15,15 | R$ 29,94 | R$ 49,90 |
| EUA | US$ 5,09 a US$ 25,03 | US$ 10,03 | US$ 14,99 | US$ 24,99 |

- **Brasil, R$ 39,90:** no meio da faixa, abaixo da mediana de "caro" e menos da metade do preço da Innovario. No
  painel brasileiro, preço foi motivo de recusa em 5 das 37; a trava é confiança. A R$ 29,90 a contribuição cai de
  US$ 3,81 para US$ 2,05; a R$ 49,90, sobe para US$ 5,58. O lançamento testa R$ 39,90 contra R$ 49,90.
- **EUA, US$ 19,99:** abaixo do teto de US$ 25,03 e dos US$ 24,99 do CustomSong e do FlowSong, que já entregam
  página e QR. Nos EUA, preço pesa: 15 das 37 recusas. O lançamento testa US$ 19,99 contra US$ 14,99, que ainda deixa
  US$ 10,60 por venda.
- Os preços do painel vêm de compradores simulados: servem para escolher o que testar, não provam nada.

## Unit economics

Copiados de [`founder/cfo.md`](founder/cfo.md) (Brasil) e [`founder/cfo-us.md`](founder/cfo-us.md) (EUA). Os
custos fixos estão inteiros nos dois arquivos, porque nenhum app do portfólio está no ar.

| | Brasil (R$ 39,90) | EUA (US$ 19,99) |
| --- | ---: | ---: |
| Preço | US$ 7,02 | US$ 19,99 |
| Custo por venda | US$ 3,21 | US$ 4,39 |
| Contribuição por venda | US$ 3,81 (54%) | US$ 15,60 (78%) |
| Equilíbrio | cerca de 7 músicas por mês | cerca de 2 músicas por mês |
| Margem de lucro com 5 vendas por dia | 52% | 77% |
| Ano 1, lucro operacional (rampa estimada) | US$ 2.247 sobre US$ 4.760 | US$ 9.539 sobre US$ 12.654 |
| Caixa antes de se pagar | US$ 48 | US$ 48 |

A margem por venda é positiva nos dois mercados, com a infra paga. O custo que mais pesa é a prévia de quem não
compra: a conta supõe 3 prévias sem compra por venda, cada uma a US$ 0,45. Com 9 por venda, a contribuição no
Brasil cai para cerca de US$ 1,11. Gerar a prévia com 30 a 45 segundos e limitar a duas por e-mail protege a margem.
Imposto sobre a venda (no Brasil e o sales tax dos EUA) não está na conta; um contador confere antes de cobrar.

## Custos da infra

Consulta em 2026-12-11. Fontes também em [`founder/cfo-sources.md`](founder/cfo-sources.md).

| Item | Custo | Fonte |
| --- | --- | --- |
| Geração de música (ElevenLabs Music, API) | US$ 0,15 por minuto; duas versões de 3 min = US$ 0,90 por venda | [ElevenLabs](https://elevenlabs.io/pricing/api) |
| ElevenLabs Starter, exigido para uso comercial | US$ 6 por mês | [ElevenLabs](https://elevenlabs.io/pricing/api) |
| Vercel Pro, exigido para uso comercial | US$ 20 por mês | [Vercel](https://vercel.com/pricing) |
| Stripe, Brasil | cartão nacional 3,99% + R$ 0,39; Pix 1,19%, só por convite | [Stripe Brasil](https://stripe.com/br/pricing) |
| Stripe, EUA | cartão 2,9% + US$ 0,30; cartão internacional +1,5% | [Stripe](https://stripe.com/pricing) |
| Resend | grátis até 3.000 e-mails por mês; Pro US$ 20 | [Resend](https://resend.com/pricing) |
| Firebase Blaze (Storage de áudio e fotos) | cerca de US$ 1 por mês (estimativa) | [`core-stack.md`](../../.claude/core-stack.md) |
| Letra por modelo de linguagem | cerca de US$ 0,10 por venda (estimativa) | |
| Domínio | cerca de US$ 1 por mês (estimativa; não se registra no idea-lab) | |

## Expansão

| O que | Para quem | Evidência de que pagam |
| --- | --- | --- |
| Música de casamento (entrada dos noivos, presente aos pais), preço maior | casais e padrinhos | músicos cobram de R$ 750 a R$ 2.500 por canção de casamento ([Casamentos.com.br](https://www.casamentos.com.br/musica-de-casamento/cancao-de-presente--e360310), consulta em 2026-12-11) |
| Versão feita por pessoa, revisada por músico | quem quer o presente "de verdade" | musicmake.ai cobra US$ 99 pela música feita por pessoa; Songfinch, a partir de US$ 179 ([Songfinch](https://get.songfinch.com/custom-songs)) |
| Vídeo com fotos e a música | quem posta a reação nas redes | o plano Platinum do FlowSong inclui um slideshow por mês ([SimilarLabs](https://similarlabs.com/p/flowsong-ai-custom-song-generator), página de terceiros) |
| Entrega agendada para a data | quem compra com antecedência | 5 dos compradores simulados citam o link agendado como o que fecha o presente (`founder/panel/results.md`) |
| Amigo ou colega no aniversário e no casamento, nos EUA | segundo público | 6 de 12 compradores simulados desse grupo comprariam, a melhor taxa do painel (amostra pequena) |

## Perguntas em aberto

- **Modelo de cobrança** (no board): compra avulsa com pacote depois (recomendada), escada de três preços,
  pacote de 3 como oferta principal ou assinatura anual.
- O teste cego da letra e da pronúncia contra o CustomSong e o Suno grátis ainda não foi feito. Sem ele, a nota de
  Disposição a pagar fica em 3.
