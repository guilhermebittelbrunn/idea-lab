---
etapa: triage
veredito: continue
decisao: guilhermebittelbrunn arrastou o card depois do kill (Seguir mesmo assim), 2026-12-08
nota: 22
data: 2026-12-08
motivo: original com 22/35 e melhor variante (fotografo) com 20/35; o Fechou já entrega aceite, lembrete, Pix e recibo de graça até 30 orçamentos por mês, e o produto não faz nada a mais
---

# Triagem: Orçamento por Link

## Veredito
Continue por decisão de quem acompanha o board: o veredito da triagem era kill, e arrastar o card vale como "Seguir mesmo assim" (política, seção 3). A análise abaixo não mudou. A ideia original fica em 22 de 35, abaixo do corte de 25. O espaço que ela apontava como livre já está ocupado: o Fechou junta aceite registrado, lembrete após 3 dias sem resposta, Pix e recibo, grátis até 30 orçamentos por mês. A melhor variante testada, o nicho de fotógrafo, tem 20 de 35 (`variants.md`).

## Scorecard
| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 4 | Meu Ajudante tem cerca de 2,8 mil avaliações na App Store e vende orçamento e recibo em PDF ([competitors.md](founder/competitors.md), 2026-12-05). O art. 40 do CDC obriga orçamento prévio discriminado. Há 17,07 milhões de MEIs ativos, 8,72 milhões em serviço ([Fecomércio MG](https://fecomerciomg.org.br/wp-content/uploads/2026/07/Estudo-sobre-o-MEI-2026.pdf), 2026-12-05). Sem volume de busca público para nenhum termo; fonte da dor é blog de fornecedor (`founder/demand.md`). |
| Disposição a pagar | 2 | Cinco apps diretos cobram de R$ 29,99 a R$ 39,90 por mês, mediana R$ 39,00 (`founder/competitors.md`). Mas o teste do substituto grátis reprova: o Fechou dá aceite, lembrete, Pix e recibo de graça até 30 por mês ([B2B Stack](https://www.b2bstack.com.br/product/fechou), 2026-12-08), e o WhatsApp com PDF já serve. O produto da ideia, com 5 grátis, faz menos. As queixas públicas dos concorrentes são finas, menos de 3 avaliações por tema. |
| Aquisição barata | 3 | O link chega ao cliente final, pessoa física, que não é prestador: o loop é fraco. Canais nomeados: YouTube de ofício (o Meu Ajudante vende por vídeo e curso) e programas de fidelidade de fornecedor como o Juntos Somos Mais, com cerca de 60 mil profissionais ([Mercado & Consumo](https://mercadoeconsumo.com.br/30/11/2018/noticias/tigre-votorantim-e-gerdau-criam-empresa-de-programas-de-fidelidade/), 2026-12-08). A primeira página de "modelo de orçamento" é de Produttivo, InfinitePay, Contabilizei, Neon e Jotform. |
| Tamanho do MVP | 3 | Conta pela `core-stack.md`: prestador e catálogo (2 recursos, 3 dias), orçamento com itens (1,5) e status (2), página pública (1,5), lembrete agendado (2,5), PDF (1,5), BR Code do Pix (0,5), link `wa.me` (0,5), e-mail do lembrete (0,5) = 13,5 dias, nota 3. Logo e login já vêm do core. |
| Encaixe no portfólio | 4 | Stack do core, pt-br, Brasil, sem app do portfólio no mesmo mercado. |
| Potencial de receita | 3 | R$ 19,90 × 12 = R$ 238,80 no primeiro ano, sem expansão com evidência. |
| Operação enxuta | 3 | Com 100 pagantes, cerca de 3 horas por semana: suporte por e-mail, configuração de conta e disputa de lembrete. O Pix não confirma pagamento, então o prestador confere no banco e dá a baixa à mão, mas o app não participa. Sem moderação nem conteúdo. |
| **Total** | **22/35** | Abaixo de 25. Nenhum critério com 1. |

## Gate A
- [x] Conselho não votou "pass": 2 fund if, 1 pass; média 4,0 (Offers 4, Monopoly 3, Product 5). O conselho é o da rodada de 05/12, sobre a mesma ideia.
- [x] Concorrente cobrando ou demanda de busca: Fechou Pro R$ 39,90, Fazer Orçamento R$ 39, Meu Ajudante R$ 34,90, Orçafy R$ 39,90, com fonte em `founder/competitors.md`.
- [x] MVP cabe no core em até 3 semanas: 13,5 dias, pela conta acima.
- [x] Área regulada: não se aplica. O Pix copia e cola estático só exibe uma chave e um valor, sem custódia nem intermediação.

O gate passa, mas a nota 22 reprova pelo corte.

## Área regulada
**Nota da rodada de 2026-12-08, sobre o pedido do card:** a ideia como está continua fora da área regulada, mas a variante `garantia-repasse` (reter o pagamento até o cliente confirmar) entra nela. Guardar dinheiro de terceiros e repassar é serviço de pagamento, que exige autorização do Banco Central ([Resolução BCB 80/2021](https://www.legisweb.com.br/legislacao/?id=411674), consulta 2026-12-08), e só cabe por parceiro autorizado. Também cai em "Stripe Connect", item fora do core sem contorno (MVP nota 1). Nota 20/35 e detalhes em `variants.md`; não passa, e a conta não muda a nota da original.

Não se aplica. O produto emite orçamento e recibo e mostra um código Pix estático do prestador; não guarda dinheiro, não faz cobrança integrada a banco, não trata dado sensível nem de menor. O recibo não pode afirmar pagamento que o app não confirma.

## Conselho
Offers 4 (fund if), Monopoly 3 (pass), Product 5 (fund if). Riscos que mais de um membro levantou: sem diferencial próprio, já que aceite e assinatura existem em vários apps e lembrete mais recibo se copia em semanas; preço baixo como única diferença; nenhum canal conhecido para os primeiros 100 pagantes. Detalhes em `founder/board.md`.

## Concorrentes
- **Fechou:** aceite com assinatura e data, fila de orçamentos sem resposta após 3 dias com botão de WhatsApp, Pix com QR e recibo em PDF. Grátis até 30 por mês, Pro R$ 39,90. Quase tudo vem do site e de agregadores; não há nota pública.
- **Fazer Orçamento:** R$ 39 por mês, assinatura digital e recibo, 4,9 com 327 avaliações. **Meu Ajudante:** R$ 34,90, 4,9, cerca de 2,8 mil avaliações. **Orçafy:** R$ 39,90. **Orçamento Perfeito:** a partir de R$ 29,99.
- Queixas: finas. Erros no app e no Pro do Orçamento Perfeito; perda de dados após o teste (alegação do próprio Fechou, não verificada).
- Lacuna de função comprovada: nenhuma. O Pro de R$ 19,90 fica abaixo de todos, mas a franquia grátis da ideia é seis vezes menor que a do Fechou.

## Painel rápido
1 compra em 20 (5%), e é teto, não previsão (`founder/panel-quick/results.md`). Dezessete recusas por hábito: o WhatsApp com áudio, foto e Pix já resolve, ou já existe app grátis. Objeções repetidas: não ter tempo de cadastrar catálogo e dados; o cliente pessoa física pode não abrir link; mensalidade pesa em mês fraco; o Pix copia e cola não confirma pagamento. Três recusas dizem que cobrança só por orçamento aceito mudaria a resposta. Faixa de preço aceitável: R$ 9 a R$ 25, com R$ 40 como "caro demais"; o Pro de R$ 19,90 cabe, mas nenhum comprador o aceitou. Os quatro fotógrafos recusaram e disseram que orçamento de evento é pacote com data e sinal.

## Pedido do card (2026-12-08): retenção do repasse
Testei como variante `garantia-repasse`: 20 de 35, sem passar (MVP 1, Operação 2, parecer jurídico pendente). O veredito `continue` da rodada anterior não muda. Se a ideia seguir, a retenção é a melhor candidata a diferencial, mas só depois de: parecer sobre custódia, um parceiro que retenha e divida o valor, e prestador real dizendo que aceita receber depois. Uma versão sem custódia (sinal direto ao prestador, plataforma só registra a confirmação do cliente) não foi testada.

## Riscos para as próximas etapas
Ideia descartada. Para reabrir, seria preciso evidência nova: um prestador real que pague por algo que o Fechou não faz, a taxa de aceite de clientes pessoa física pelo link, um canal com custo de aquisição conhecido e volume de busca real (Planejador de Palavras-chave). Estas lacunas não foram fechadas: Reddit, grupos de Facebook e comentários de YouTube não foram lidos, e os preços dos concorrentes vêm de páginas deles ou de agregadores.
