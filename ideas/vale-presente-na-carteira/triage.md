---
etapa: triage
veredito: kill
nota: 23
data: 2026-12-23
motivo: Nota 23 de 35 e maioria do conselho não investiria; o Passtastic já vende o mesmo vale por menos, ninguém dos 20 compradores simulados compraria e nenhuma versão alternativa passou de 23.
resumo: "Reprovada: nota 23 de 35 (mínimo 25). O Passtastic já vende vale com saldo nas duas carteiras por R$ 64,90, abaixo dos R$ 79 propostos, e nenhum dos 20 compradores simulados compraria."
---

# Triagem: Vale-Presente na Carteira

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-23
>
> Reprovada: nota 23 de 35 (mínimo 25). O Passtastic já vende vale com saldo nas duas carteiras por R$ 64,90, abaixo dos R$ 79 propostos, e nenhum dos 20 compradores simulados compraria.
>
> **Próximo passo:** pergunta no card: ajustar a ideia e triar de novo (recomendado, nota 23), descartar, seguir mesmo assim ou seguir com a versão com página de venda.

## Resultado
**Reprovada: nota 23 de 35 (mínimo 25).** Faltam 2 pontos, e a checagem da Triagem também falha: a maioria do conselho
não investiria. Disposição a pagar ficou em 2, porque o grátis cobre quem vende pouco e o que a ideia faz a mais (o aviso
de vencimento) não tem sinal de que o negócio pague. Aquisição barata, Tamanho do MVP e Operação enxuta ficaram em 3.
As cinco versões alternativas ficaram entre 21 e 23.

## Notas por critério
| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 4 | A categoria vende: o Gift Up tem 2.645 avaliações no [Trustpilot](https://www.trustpilot.com/review/www.giftup.com), e há vários concorrentes com preço. Em português o sinal é mais fraco: modelos de vale no [Canva](https://www.canva.com/pt_br/vales-presente/) e na [Visme](https://www.visme.co/pt-br/vale-presente/), e poucas reclamações achadas. Sem volume de busca. | Volume de busca em português com fonte. |
| Disposição a pagar | 2 | Há quem cobre (GIFITI, Passtastic, Gift Up). No teste do substituto grátis, o Gift Up dá saldo e carteira em até 5 vales manuais por mês, a Forja até 20 clientes, e caderno com arte resolve para quem vende pouco. Sobram o painel em português, que o Passtastic pago também atende, e o aviso de vencimento, que contraria quem fica com o dinheiro não usado. | Um negócio que pré-pague, ou prova de quanto ele perde hoje com vale usado duas vezes ou contestado. |
| Aquisição barata | 3 | Canal nomeado: abordagem direta a quem anuncia vale no Instagram e no Google Maps. O rodapé na página do vale chega a consumidores, quase nunca a donos. A busca por "modelo de vale-presente" é ocupada por Canva e Visme. Sem acesso a negócios. | Acesso comprovado a donos, ou um parceiro (associação, sistema de caixa) que distribua. |
| Tamanho do MVP | 3 | Modelos (1,5) + saldo, baixa e validade (2) + página pública (1,5) + leitura no balcão (1) + avisos agendados (2,5) + dois e-mails (1) + painel (1) + passes da Apple e do Google (3) = 13,5 dias ([`core-stack.md`](../../.claude/core-stack.md)). Os 3 dias dos passes são estimativa; atualizar o passe da Apple pede serviço próprio e pode passar disso. | Cortar os passes e ficar com a página por link (10,5 dias ainda é nota 3; seria preciso cortar também os avisos). |
| Encaixe no portfólio | 4 | Stack e idiomas do core, cobrança pela Stripe, sem app do portfólio no ar. | É o máximo hoje. |
| Potencial de receita | 4 | R$ 79 por 12 meses = R$ 948 (US$ 164, a R$ 5,77, fechamento de 2026-12-16 na [Brasil 61](https://brasil61.com/n/preco-do-dolar-fecha-em-r-5-77-e-euro-encerra-a-r-6-15-bras2617642.amp)). Brasil é o mercado com canal. Portugal e Espanha dariam € 228 (US$ 243), sem canal com fonte. Assinar só nas datas derruba a conta. | Preço maior aceito por quem vende vale o ano todo. |
| Operação enxuta | 3 | O negócio confirma o pagamento à mão antes de emitir e a equipe lê o código no balcão. Com 100 clientes, estimo poucas horas por semana de suporte sobre passe e leitura, com pico nas datas. | Emissão ligada ao pagamento. |
| **Total** | **23/35** | | |

## Checagem da Triagem
- [ ] Conselho: a maioria não disse "não investiria": **falhou**. 2 não investiriam, 1 investiria com condições, média 4 de 10.
- [x] Concorrente cobrando ou demanda de busca: Passtastic a R$ 64,90 por mês ([preços](https://passtastic.io/en/pricing), 2026-12-23) e GIFITI a partir de R$ 69,90 ([site](https://gifiti.com.br/vendedor), 2026-12-23).
- [x] MVP cabe no core em até 3 semanas: 13,5 dias.
- [x] Área regulada: não se aplica.

## Área regulada
Não se aplica: o produto não recebe nem guarda dinheiro e não trata dado sensível nem de menor. Três pontos de regra
comum, para o caso de a ideia seguir:

- **Brasil:** não achei prazo mínimo de validade para vale-presente. O Procon-SP orienta informar as condições por
  escrito e tratar o saldo que sobra ([Alfa de Negócios](https://www.alfadenegocios.com.br/2026/12/vale-presente-digital-no-natal-como.html),
  2026-12-23, fonte secundária). O produto não pode prometer que o vale vencido é sempre do lojista.
- **Portugal:** não achei regra com fonte.
- **Apple:** o contrato do programa de desenvolvedores proíbe assinar passe de terceiro
  ([Apple](https://developer.apple.com/support/terms/apple-developer-program-license-agreement/), 2026-12-23). O passe
  precisaria sair com a marca do produto, citando o negócio.

## Conselho
2 não investiriam e 1 investiria com condições. Os três disseram que nada ali é difícil de copiar e que R$ 79 não se
paga fora das datas. Dois apontaram a falta de acesso a negócios, e dois o aviso de vencimento, que pode contrariar quem
paga e não tem canal de envio garantido. Memos em `founder/board/`.

## Concorrentes
O achado que o rascunho não tinha é o [Passtastic](https://passtastic.io/en/product/gift-cards): vale com saldo e uso
parcial na Apple Wallet e na Google Wallet, português entre os idiomas, R$ 64,90 por mês ou R$ 584 por ano. A página não
cita aviso de vencimento. GIFITI cobra de R$ 69,90 a R$ 299,90, o Gift Up 3,49% por venda, e Booksy e Salão na Hora
incluem vale na agenda. A [Forja](https://tuforja.com/gift-cards/) é grátis até 20 clientes, em espanhol. O Desio
continua sem conferência (o site respondeu com bloqueio por excesso de pedidos). Reclamação contra os softwares quase
não apareceu. Tabela em `founder/competitors.md`.

## Mercados
| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | português | Passtastic, GIFITI, BonusQR, Booksy, Salão na Hora, BeauCadeau | R$ 64,90 (US$ 11,25) | modelos prontos em Canva e Visme; recusa de cartão no Reclame Aqui | [Passtastic](https://passtastic.io/en/pricing), [Reclame Aqui](https://www.reclameaqui.com.br/galeto-di-paolo/cartoes-presente-nao-aceitos-em-unidade-gerando-constrangimento-e-solicitacao-de-reembolso_TbFXOHUR6P_giZAt/) |
| Portugal | português | BonusQR, Passtastic (site em português) | € 19 + 5% (US$ 20,25), BonusQR | vale perdido por prazo | [BonusQR](https://bonusqr.com/pt/p/sell-gift-cards-online), [Sapo](https://foreveryoung.sapo.pt/o-vale-de-oferta-resolve-a-prenda-de-ultima-hora-mas-tem-prazo-e-regras/) |
| Espanha | espanhol | Txiptxip, GiftCardLayers, Square, SumUp | € 59 (US$ 62,89), Txiptxip | concorrentes com preço | [Txiptxip](https://giftcard.txiptxip.com/) |
| México, Colômbia, Argentina, Chile | espanhol | Forja, Passito | US$ 29 (Forja); COP 99.000 (Passito, Colômbia) | concorrentes com preço | [Forja](https://tuforja.com/gift-cards/), [Passito](https://passito.app/pt/) |
| EUA, Reino Unido, Canadá, Austrália | inglês | Gift Up, Square | 3,49% por venda | Gift Up com 2.645 avaliações | [Gift Up](https://www.giftup.com/pricing) |

Não achei mercado-alvo sem um concorrente atendendo.

## Compradores simulados
Nenhum dos 20 compraria (é teto, não previsão). Preço foi o motivo de 14 e hábito o de 6. O que mais se repetiu: vendo
vale só em datas e não pago mensalidade parada; meu sistema de agenda ou caixa já tem vale; minha equipe não vai ler
código; o aviso me tira o dinheiro do vale esquecido. Vários pediram cobrança só no mês de venda, perto de R$ 30.

## Riscos para as próximas etapas
- Achar um negócio que diga, com dinheiro, que paga para o presenteado ser lembrado.
- Descobrir quantos vales um negócio do alvo vende por mês fora das datas.
- Testar cobrança por vale vendido ou por temporada em vez de mensalidade.
- Conferir o Desio e a página de ajuda do Passtastic sobre aviso de vencimento.
