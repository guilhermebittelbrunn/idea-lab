---
etapa: decide
veredito: graduate
variante: evento-carta
nota: 25
data: 2026-12-17
motivo: Passa no mínimo (25 de 35), sem critério com 1, margem de US$ 26,85 por carta com a Vercel Pro na conta e plano Not yet, não Incomplete.
resumo: Aprovada para virar produto: nota 25 de 35 (mínimo 25), sem folga. Cada carta de R$ 179 deixa US$ 26,85 (85%) e menos de uma venda por mês paga a infra, mas nenhum comprador real foi testado e o painel simulado deu 0 de 100.
---

# Decisão: ObraLupa (Obra na Planta)

> **Etapa:** Decisão (`/decide`) · **Resultado:** Aprovada para virar produto: nota 25 de 35 (mínimo 25) · 2026-12-17
>
> Aprovada para virar produto: nota 25 de 35 (mínimo 25), sem folga. Cada carta de R$ 179 deixa US$ 26,85 (85%) e menos de uma venda por mês paga a infra, mas nenhum comprador real foi testado e o painel simulado deu 0 de 100.
>
> **Próximo passo:** com a aprovação desta coluna, o `/graduate` cria o repositório `obralupa`. Antes de gastar além do MVP, vender a carta num prédio real que já passou da tolerância.

## Resultado

**Aprovada para virar produto: nota 25 de 35 (mínimo 25).** A versão "evento-carta" (acompanhamento grátis e
R$ 179 uma vez, quando a tolerância acaba) passa em todos os itens da checagem da Decisão, mas exatamente no corte:
um ponto a menos em qualquer critério a reprova.

## Notas por critério

A triagem deu 25 à versão "evento-carta". A Monetização subiu Receita para 3 (26) e as Telas desceram o Tamanho do
MVP para 3 (25).

| Critério | Triagem | Final | O que mudou |
| --- | --- | --- | --- |
| Demanda | 4 | 4 | Nada. Reclamações por atraso no Procon-SP subiram 44,6% no 1º semestre de 2025 ([Band](https://www.band.com.br/noticias/bora-brasil/ultimas/atrasos-novos-imoveis-em-sp-202509111021), 2026-12-09) e a indenização é obrigação legal (art. 43-A). O `seo.md` não achou volume de busca com fonte, por isso não chega a 5. |
| Disposição a pagar | 3 | 3 | Nada sobe nem desce. O que o produto faz e a calculadora grátis não: a tabela inteira de parcelas, o aviso no fim da tolerância, a conta da indenização mês a mês e a carta, com garantia de 30 dias (`pricing.md`). Contra: ninguém cobra por isso, o advogado no êxito é a alternativa para 52 de 100 no painel completo (`market.md`) e 0 de 100 compraram, num painel sem ninguém em atraso. |
| Aquisição barata | 4 | 4 | Nada. O link da página do empreendimento vai ao grupo do prédio (loop), e a primeira página de busca é de blogs de advogados e portais (`seo.md`). Não chega a 5 porque ninguém mostrou um grupo que aceite o link, e o CAC máximo de US$ 8,95 (R$ 51) exclui anúncio pago. |
| Tamanho do MVP | 4 | 3 | As Telas refizeram a conta: 13,5 dias, com três modelos de e-mail e a tarefa agendada (`screens-review.md`). Fica abaixo de três semanas e sem item fora do core. |
| Encaixe no portfólio | 4 | 4 | Nada. Stack, idioma pt-br e Stripe do core; cartão e Boleto pela Stripe, Pix só se a conta for liberada (`pricing.md`). Nenhum app do portfólio no ar. |
| Potencial de receita | 2 | 3 | O preço subiu de R$ 149 para R$ 179, escolhido no board em 2026-12-10. Pela PTAX de venda de 2026-12-17 (R$ 5,7256, [Banco Central](https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/odata/), consulta em 2026-12-17), dá US$ 31,26 por cliente no 1º ano, acima de US$ 30. Brasil é o único mercado com preço. Nenhum item da Expansão tem prova de pagamento. |
| Operação enxuta | 4 | 4 | Nada. O índice vem da série do Banco Central e os avisos saem da tarefa agendada (`kickoff.json`); o pagamento e o reembolso da garantia passam pela Stripe. Sobram 3 a 5 horas por semana de suporte por e-mail com 100 pagantes (estimativa da triagem). |
| **Total** | **25** | **25** | Nenhum critério com 1. |

## Checagem da Decisão

- [x] founder-plan: Not yet. A margem e o ano 1 passam; o que falha é a taxa de compra do painel (0 de 100, o mínimo do plano é 25%). Não é Incomplete, então a checagem passa (`founder/business-plan.md`).
- [x] Margem por venda: US$ 26,85 (R$ 152,87) por carta, 85%, com custo fixo de US$ 21 por mês que já inclui a Vercel Pro (`founder/cfo.md`).
- [x] Nota: 25 de 35, no mínimo.
- [ ] "Sim" de quem decide: aprovação da coluna Decisão.

## Números

Do `founder/cfo.md`, pela PTAX de 2026-12-04 (R$ 5,6934 por dólar). Pela PTAX de 2026-12-17 (R$ 5,7256), o preço vira
US$ 31,26 e a contribuição cerca de US$ 26,69, sem mudar nenhuma conclusão.

| Número | Em dólar | Em reais |
| --- | ---: | ---: |
| Preço da carta | US$ 31,44 | R$ 179 |
| Margem por venda (Stripe e reserva de 10% da garantia descontadas) | US$ 26,85 (85%) | R$ 152,87 |
| Custo fixo por mês (Vercel Pro e domínio) | US$ 21 | R$ 120 |
| Ponto de equilíbrio | menos de 1 carta por mês | |
| Ano 1: receita | US$ 2.830 | R$ 16.112 |
| Ano 1: lucro operacional | US$ 2.169 | R$ 12.349 |
| Gasto inicial (revisão jurídica da carta) | US$ 263 | R$ 1.500 |
| Caixa antes de se pagar | US$ 284 | R$ 1.617 |
| CAC máximo (`seo.md`) | US$ 8,95 | R$ 51 |

A rampa de 0 a 15 cartas por mês é estimativa. Nenhum desses números diz se as vendas existem.

## Mercados

| Ordem | Mercado | Receita por cliente | Por quê |
| --- | --- | --- | --- |
| Lançamento | Brasil (pt) | US$ 31,44 (R$ 179), uma vez | INCC, art. 43-A e Stripe com cartão e Boleto |
| Expansão, 1º | México (es) | sem preço | Mais de 480 queixas ao Profeco em Jalisco desde 2024; a conta viria da pena convencional do contrato (NOM-247), sem concorrente nem preço conferidos (`market.md`) |
| Expansão, 2º | Espanha (es) | sem preço | Sem fórmula fixa, e a OCU dá a carta de graça (`market.md`) |

Portugal e os mercados de língua inglesa ficaram fora: sem índice de reajuste das parcelas nem regra de indenização
mensal achados.

## Riscos

1. **Ninguém pagar.** O painel deu 0 de 100 e não há teste real. O que fazer: antes de terminar o MVP, oferecer a
   conta e a carta a R$ 179, com a garantia, num prédio já fora da tolerância, montando a primeira à mão se
   preciso. Quando: na primeira semana do fork. Se ninguém pagar em 90 dias depois do lançamento, vale a regra
   dos 90 dias.
2. **Conta errada ou lida como promessa.** A carta toca a área do advogado, a tolerância só vale se destacada no
   contrato, e no MCMV o saldo pode passar a ser corrigido pelo IPCA depois do atraso (não confirmado na fonte
   primária). O que fazer: revisão do texto da carta e das premissas por advogado de direito imobiliário,
   mensagem "não sei calcular este contrato" para contrato fora do padrão e aviso de estimativa em toda tela com
   valor. Quando: antes do lançamento.
3. **Nota no limite.** Receita 3 depende de R$ 179 e de o dólar ficar abaixo de R$ 5,96; descer para R$ 149 leva a
   nota a 24. O canal também não foi provado: nenhum administrador de grupo aceitou o link ainda. O que fazer:
   medir no primeiro prédio a taxa de cadastro por link e de compra por cadastro, e o reembolso real da garantia.
   Quando: nos primeiros 30 dias depois do lançamento.

## Se graduar

Repositório sugerido: `obralupa`.

O `/kickoff --specs` do fork recebe o `kickoff.json` (público, cobrança, marca, domínio e telas), os documentos
gerados (`PRODUCT.md`, `DOMAIN.md`, `SCREENS.md`, `DESIGN-PROMPT.md`), as sete telas em `screens/` e o dossiê em
`docs/product/` e `founder/`. As specs do MVP: contrato e parcelas, página pública do empreendimento, correção
pelo índice da série do Banco Central, regra da indenização com liberação da carta, tarefa agendada do índice e dos
avisos, PDF da carta, três modelos de e-mail e pagamento único pela Stripe com garantia.

Antes do `/graduate`: conferir USPTO, EUIPO, IMPI e os perfis do nome, que o `/brand` deixou para depois.

## Expansão

Na ordem de prioridade. Nenhum item tem prova de pagamento.

1. Conferência do resíduo de INCC na entrega das chaves: vale para todo comprador, atrasado ou não, e há queixas no
   Reclame Aqui.
2. México, com a pena convencional do contrato: só com concorrente, preço e a regra da NOM-247 com fonte primária.
3. Conta da taxa de evolução de obra da Caixa, para o MCMV financiado: só com revisão jurídica, porque reprovou como
   versão alternativa na área regulada.
4. Página do prédio paga pela comissão de compradores: a versão "associacao-predio" tirou 23 de 35.

## Regra dos 90 dias

Data-limite: 90 dias depois do lançamento sem venda, o app congela ou sai do ar. A data de lançamento ainda não
existe; o fork a grava no dia em que o app for ao ar.
