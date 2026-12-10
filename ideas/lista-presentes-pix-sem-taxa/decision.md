---
etapa: decide
veredito: kill
nota: 21
data: 2026-12-10
motivo: 21/35, abaixo do corte de 25; Potencial de receita 2 (US$ 17,37 uma vez) e Operação enxuta 2 (o casal confere cada Pix no extrato) não mudaram desde a triagem, e o MVP caiu de 4 para 3.
resumo: Kill com 21/35. A margem é boa (US$ 15,84 por casal, 91%) e o plano sai "Not yet" (19% do painel compra, barra de 25%), mas R$ 99 uma vez e a conferência manual de cada Pix seguram duas notas em 2.
---

# Decisão: Cotamor (lista de presentes de casamento com Pix direto)

> **Etapa:** Decisão (`/decide`) · **Veredito:** kill · 2026-12-10
>
> Kill com 21/35. A margem é boa (US$ 15,84 por casal, 91%) e o plano sai "Not yet" (19% do painel compra, barra de
> 25%), mas R$ 99 uma vez e a conferência manual de cada Pix seguram duas notas em 2.
>
> **Próximo passo:** pergunta no board: descartar (recomendado), seguir mesmo assim ou seguir com a variante
> `plano-completo`.

## Veredito

A ideia não vira repositório: fecha com 21 de 35, quatro pontos abaixo do corte, pelos mesmos dois critérios que a
reprovaram na triagem, e nenhuma etapa trouxe evidência que os movesse.

## Scorecard final

| Critério | Triagem | Final | O que mudou |
| --- | --- | --- | --- |
| Demanda | 4 | 4 | Nada. Cerca de 949 mil casamentos civis em 2024 (IBGE) e centenas de queixas no Reclame Aqui contra iCasei e Casar.com (`triage.md`). O `/seo` não achou volume de busca público, então não sobe para 5. |
| Disposição a pagar | 3 | 3 | Mantida. Cinco concorrentes cobram 3% a 3,89% por presente e os clientes reclamam (`founder/competitors.md`). O painel completo comprou 19% (contra 25% no rápido), e confiança virou o primeiro motivo de recusa: 35 de 81 (`market.md`). Os 19 compradores aceitam até R$ 129–150, o que sustenta o 3 e não dá base para o 4. |
| Aquisição barata | 3 | 3 | Mantida. O `/seo` confirmou que a cauda longa ("lista de presentes sem taxa", "Pix de casamento") não tem site brasileiro de Pix direto na primeira página, mas os termos centrais estão com Nubank, Casamentos.com.br e Serasa (`seo.md`). O rodapé "feito com Cotamor" é um loop que só converte quando o convidado casa, e não foi provado. |
| Tamanho do MVP | 4 | 3 | Caiu. Com o domínio fechado, a recontagem das Telas deu 12 dias contra 9,5 da triagem: o Casamento virou recurso próprio e a publicação liberada pela compra entrou na conta (`screens-review.md`). Continua dentro das 3 semanas e sem item fora do core. |
| Encaixe no portfólio | 4 | 4 | Nada. Stack do core, pt-br, cobrança pela Stripe com Pix e cartão no Brasil (`pricing.md`); sem app do portfólio no ar, 4 é o teto. |
| Potencial de receita | 2 | 2 | Mantida. Pagamento único de R$ 99 (US$ 17,37), escolhido no board, abaixo dos US$ 30 da nota 3. A Expansão traz um upgrade a R$ 149 (cerca de US$ 26), que somado ao plano daria US$ 43 só para quem compra os dois; sem taxa de conversão com fonte, não entra na nota (`pricing.md`). |
| Operação enxuta | 2 | 2 | Mantida. O fluxo do `kickoff.json` deixa a conferência com o casal: ele abre Recebidos ao lado do app do banco, compara valor, nome e identificador e marca cada Pix. As Telas reduziram o trabalho (fila de pendentes, resposta em um toque), mas o passo manual do cliente continua, e a política conta contra. |
| **Total** | **22** | **21** | |

## Gate C

- [x] founder-plan: Not yet (margem e ano 1 passam; a taxa de compra do painel, 19%, fica abaixo da barra de 25%)
- [x] Margem por venda: US$ 15,84 (R$ 90,25) por casal, com a Vercel Pro no custo fixo
- [ ] Nota: 21/35, abaixo do corte de 25
- [ ] "Sim" de quem decide: aprovação da coluna Decisão

O gate C falha na nota.

## Números

Do [`founder/cfo.md`](founder/cfo.md) e do [`founder/business-plan.md`](founder/business-plan.md), a R$ 5,70 por
dólar:

| Número | Valor |
| --- | --- |
| Margem por venda | US$ 15,84 (R$ 90,25), 91% do preço |
| Custo fixo | US$ 21,46 (R$ 122) por mês, quase todo a Vercel Pro |
| Ponto de equilíbrio | 1,4 casal por mês |
| Ano 1 | US$ 5.576 (R$ 31,8 mil) de receita e US$ 4.827 (R$ 27,5 mil) de lucro operacional; metade do volume dá US$ 2.285 (R$ 13 mil) |
| CAC máximo | US$ 15,84 (R$ 90) por casal, igual à margem, porque não há recompra (`seo.md`) |

O dinheiro por venda não é o problema. O lucro do ano 1 depende de uma rampa de 3 a 60 casais por mês que nenhum
teste confirmou.

## Mercados

| Mercado | Papel | Receita por cliente |
| --- | --- | --- |
| Brasil | lançamento | US$ 17,37 (R$ 99), uma vez |
| Portugal | fora | WithJoy já tem lista em dinheiro sem taxa; o core não tem pt-PT nem MB Way |
| Espanha | fora | Bizum exige IBAN espanhol e não há QR com valor verificado |
| Estados Unidos | fora | Zola, Honeyfund e Joy cobram pouco ou nada, então "sem taxa" não diferencia |

Sem ordem de expansão: o diferencial depende do BR Code estático do Pix (`market.md`, `research/paises.md`).

## Riscos

1. **Volume.** SEO de cauda longa e uma marca nova sem prova social. O que fazer: pré-venda a R$ 99 contra R$ 129 com
   cinco a dez casais do nicho de planilha, antes de escrever código.
2. **Conferência manual do Pix.** É o motivo de Operação 2 e uma das objeções que mais aparecem. O que fazer:
   procurar um jeito de dar baixa sem intermediar dinheiro (leitura do comprovante, Open Finance só de leitura) antes
   de uma rodada nova; hoje não há contorno dentro do core.
3. **Premissa regulatória.** Que gerar BR Code estático dispense autorização do BCB vem do Asaas e do rascunho, não da
   leitura completa do manual. O que fazer: confirmar antes de construir, se a ideia voltar.

## Se graduar

Só vale se alguém decidir seguir mesmo assim. Repositório sugerido: `cotamor`. O `/kickoff --specs` do fork receberia
o `kickoff.json` (quatro entidades: Casamento, Presente, Contribuição e Presença; quatro fluxos, começando pela
publicação paga), o `DOMAIN.md`, o `SCREENS.md` com as oito telas, o `brand.md` (tema Solstice) e o `pricing.md` com
o plano único de R$ 99.

## Expansão

Em ordem de prioridade, do `pricing.md`:

1. Upgrade para R$ 149 (cerca de US$ 26): convite digital, lista de agradecimento exportável, site por 12 meses, sem a
   marca no rodapé.
2. Pacote de sites para a assessora: sem evidência de que pague, mas é o eixo com maior receita por cliente.
3. Cartão impresso com o QR Code da lista: exige fornecedor de impressão, fora do core.
4. Chá de casa nova e chá de bebê: evidência fraca (variante `eventos`, 19 de 35).

## Regra dos 90 dias

Se graduar e lançar, o app congela ou sai do ar 90 dias depois do lançamento sem nenhuma venda.

## O que poderia salvar a ideia numa rodada nova

Faltam quatro pontos, e eles só vêm de dois critérios. O eixo **quem paga** (a assessora comprando um pacote de sites,
cerca de US$ 104 por assessora) levaria Potencial de receita a 4, se uma pré-venda com assessoras reais mostrar que
elas pagam e indicam. O eixo **o que soma** só ajuda se trouxer a baixa automática do Pix sem tocar no dinheiro, que
subiria Operação para 3. Sem evidência nova em um desses dois, a ideia volta com a mesma nota.
