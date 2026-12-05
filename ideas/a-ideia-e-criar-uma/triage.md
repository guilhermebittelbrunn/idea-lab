---
etapa: triage
veredito: kill
nota: 14
data: 2026-12-05
motivo: o conselho ficou com média 4,7 (abaixo de 5, conta como pass), a nota é 14 de 25 e só 1 de 20 compradores simulados compraria, porque o ChatGPT já faz o trabalho de graça.
---

# Triagem: Leitor de Cláusulas

## Veredito
Kill. O gate A falha no conselho (média 4,7, com um voto pass) e a nota 14 está abaixo do corte de 18. O motivo central é que o substituto grátis já está na mão do comprador e nada no dossiê mostra que o relatório seja melhor que ele.

## Scorecard
| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 3 | Há conteúdo recorrente sobre o tema em português: tutorial da [Exame](https://exame.com/tecnologia/examelab/como-usar-o-chatgpt-para-analisar-contratos/), guias de prompt para revisar contrato de aluguel e um projeto brasileiro de análise de aluguel no [TabNews](https://www.tabnews.com.br/alisson/construi-uma-plataforma-que-analisa-contratos-de-aluguel-com-ia-e-consenso-de-4-analises-paralelas) (consultas de 2026-12-05). Não achei volume de busca público: a consulta ao Google Trends não devolveu números. Demanda provável, não medida. |
| Disposição a pagar | 2 | Concorrentes cobram, mas por assinatura e para advogados: [LegJur](https://www.legjur.com/planos) a R$ 39,90/mês e [Jurídico AI](https://juridico.ai/planos-valores/) a partir de R$ 55,90/mês (2026-12-05). O comprador simulado não paga: 1 de 20 compraria (`founder/panel-quick/results.md`), e 10 dos 19 que passam citam o hábito de colar o contrato no ChatGPT. O painel é teto, não previsão. |
| Aquisição barata | 2 | SEO por "revisar contrato de aluguel" é plausível, mas 6 dos 19 que passam citam desconfiança de mandar o contrato a um site desconhecido, e o pedido mais repetido é Reclame Aqui e reputação visível, que uma marca nova não tem. Compra única por pessoa (contrato grande é raro) não financia o CAC. Sem evidência de canal barato. |
| Tamanho do MVP | 4 | Upload, extração de texto, uma chamada ao modelo, relatório e cobrança por faixa cabem no core. OCR de foto e PDF em PDF é a parte que passa de uma semana. Estimativa: 2 a 3 semanas. |
| Encaixe no portfólio | 3 | Reaproveita a stack Next.js e o core de auth e cobrança. Mercado brasileiro em português é o do pedido. Modelo de linguagem, OCR e responsabilidade por conselho jurídico são novos para o portfólio. |
| **Total** | **14/25** | Nenhum critério com nota 1, mas abaixo do corte de 18. |

## Gate A
- [ ] Conselho não votou "pass": **falha**. Votos: Offers 5 (fund if), Monopoly 3 (pass), Product 6 (fund if). Média 4,67, abaixo de 5.
- [x] Concorrente cobrando ou demanda de busca: **passa**. [LegJur](https://www.legjur.com/planos) cobra R$ 39,90/mês com plano individual e página de revisão de contrato (2026-12-05).
- [x] MVP cabe no core em até 3 semanas: **passa**. Entra: upload e texto colado, extração, análise, relatório, PDF, cobrança por faixa. Fica de fora: o que o rascunho já cortou. Estimativa de 2 a 3 semanas, com o OCR de foto como risco.

## Conselho
Voto: 2 fund if, 1 pass, média 4,67. Os três memos apontam o mesmo risco central: o ChatGPT faz o mesmo de graça, e o dossiê não prova que o relatório é melhor. Dois levantaram a falta de canal e de CAC para uma compra única, e dois levantaram a precisão (uma cláusula perdida quebra a promessa, e o aviso de que não substitui advogado enfraquece o que se vende). O Monopoly vota pass porque o produto é um invólucro de modelo sem fosso, e a cópia leva as mesmas três semanas. Offers e Product aceitariam financiar se um teste lado a lado em contratos reais de aluguel mostrasse vantagem sobre o chatbot. Detalhes em `founder/board.md`.

## Concorrentes
O rascunho dizia que as ferramentas brasileiras servem só a advogados e empresas. O LegJur tem plano individual de R$ 39,90/mês e página de revisão de contrato, então o consumidor já tem uma opção barata. Não achei um produto consolidado só para inquilino, apenas projetos individuais. Substitutos: ChatGPT grátis colando o texto e advogado, com consulta de mínimo R$ 475,05 na tabela OAB-SP de 2023. Não levantei avaliações de clientes, então não há lista de reclamações com contagem. Tabela completa em `founder/competitors.md`.

## Painel rápido
1 compra, 19 passam (5%), com 20 compradores simulados. É teto, não previsão. Motivos: hábito (10, já colam no ChatGPT ou perguntam a conhecido), confiança (6), necessidade (2), preço (1). Objeções mais repetidas: "o ChatGPT faz de graça", "e se a IA errar e eu assinar mesmo assim", "não mando meu contrato com meus dados para um site desconhecido". O que viraria um não: exemplo real em que o site pega o que o ChatGPT perde, garantia de reembolso, revisão por advogado, reputação no Reclame Aqui e garantia de apagar o arquivo. A faixa de preço que os compradores deram (pechincha entre R$ 7 e R$ 15, "caro" entre R$ 15 e R$ 40) está em volta dos R$ 14,90 a R$ 29,90 propostos, mas não adianta preço certo com 5% de compra.

## Riscos para as próximas etapas
A ideia morreu aqui, então não há próximas etapas. Se alguém quiser reabrir, o recorte que o conselho viu como mais forte é um leitor de aluguel residencial para o inquilino, ancorado na Lei do Inquilinato e no CDC, com base de cláusulas validada por advogado. Antes de reabrir: teste lado a lado em contratos reais contra o ChatGPT, com critério definido antes; um canal com CAC estimado; e uma garantia verificável.
