---
etapa: triage
veredito: continue
decisao: guilhermebittelbrunn arrastou o card depois do kill (seguir mesmo assim), 2026-12-08
nota: 20
data: 2026-12-08
motivo: compra única de R$ 15 a R$ 50 não paga a aquisição (Potencial de receita 1), o ChatGPT grátis faz a leitura básica, e nenhuma das três variantes passou de 22/35.
---

# Triagem: Leitor de Cláusulas

## Veredito
Kill. A ideia fecha 20 de 35, com Potencial de receita em 1, e a melhor variante (`freela-pj`) chega a 22. A pergunta que sobrou é se alguém paga por documento mais do que o ChatGPT cobra para fazer o mesmo de graça, e nada do que achei responde que sim.

## Scorecard
| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 3 | Sinais indiretos: a Exame ensina a colar contrato no ChatGPT ([Exame, 31/05/2026](https://exame.com/tecnologia/examelab/como-usar-o-chatgpt-para-analisar-contratos/)); 18,9 milhões de domicílios alugados em 2025, 23,8% do total (IBGE, via [Agência Brasil](https://agenciabrasil.ebc.com.br/geral/noticia/2025-08/parcela-de-familias-quem-pagam-aluguel-sobe-25-em-8-anos-mostra-ibge)). Sem volume de busca, avaliações de concorrente direto nem views de vídeo achados (`founder/demand.md`, consulta em 08/12/2026). |
| Disposição a pagar | 2 | ClauseRadar (R$ 79 a R$ 790/mês) e LegJur (R$ 39,90/mês) cobram por revisão de contrato, mas de empresas e advogados; ninguém cobra por documento de pessoa física (`founder/competitors.md`). Teste do substituto grátis: o chatbot geral faz a leitura básica e o dossiê só tem hipótese do que o produto faz a mais (base legal fixa, relatório pronto, PDF). Teto 2. Painel: 1 compra em 20; faixa "pechincha" de R$ 5 a R$ 15, abaixo da tabela. |
| Aquisição barata | 2 | Sem loop: uso pontual, o relatório não chega a quem não usa. Na cauda de locação, a primeira página é QuintoAndar e portais jurídicos; academia é de jornais, Idec e Reclame Aqui. A cauda de PJ é mais frouxa, mas não é o foco da ideia. Não achei comunidade de locatários alcançável (`founder/demand.md`). |
| Tamanho do MVP | 4 | Conta da `core-stack.md`: chamada a modelo de IA (1,5) + gerar PDF (1,5) + extração de texto de PDF e DOCX (1,5) + relatório como recurso de domínio (1,5) + regra das faixas e da cota grátis (1,5) + e-mail do relatório (0,5) = 8 dias, nota 4. Cobrança, conta e upload já vêm no core. Foto e PDF escaneado exigem OCR, que é fora do core; contorna-se aceitando PDF com texto, DOCX e texto colado. |
| Encaixe no portfólio | 4 | Stack do core em pt-br e no Brasil, sem app do portfólio no mercado (teto vigente da política). |
| Potencial de receita | 1 | Preço vezes frequência: contrato grande é comprado poucas vezes por ano e a faixa é R$ 14,90 a R$ 49,90, ou seja, cerca de R$ 25 a R$ 35 por cliente no primeiro ano. Pacote de cinco análises seria a expansão, mas o painel acha "caro" acima de R$ 20 a R$ 35 e não há evidência de recompra. Até R$ 50 vale 1. |
| Operação enxuta | 4 | Pagamento e entrega automáticos. Horas por semana com 100 clientes pagantes: cerca de 2, com suporte por e-mail, reembolso de leitura ruim e pedidos de exclusão de dados (LGPD). A revisão de amostra por advogado antes do lançamento é trabalho único, não semanal. |
| **Total** | **20/35** | Abaixo do corte de 25, e Potencial de receita 1 reprova sozinho. |

## Gate A
- [x] Conselho não votou "pass": 2 FUND IF (Offers 5, Product 6) e 1 PASS (Monopoly 3); média 4,7.
- [x] Concorrente cobrando: ClauseRadar e LegJur cobram por revisão de contrato com IA, para empresas e advogados ([planos ClauseRadar](https://clauseradar.com.br/planos/), [LegJur](https://www.legjur.com/cadastro/assine.php?f=contrato), consulta em 08/12/2026).
- [x] MVP cabe no core em até 3 semanas: 8 dias pela conta acima, sem OCR.
- [x] Área regulada: permitida com enquadramento estreito, ver seção abaixo.

O que reprova é a nota, não o gate.

## Área regulada
Toca direito (OAB), LGPD e CDC. Fontes em `founder/regulacao.md`, consulta em 08/12/2026.

- **Atividade privativa de advocacia:** consultoria e assessoria jurídica são privativas (Lei 8.906/94, art. 1º, II). Uma ferramenta que destaca cláusulas pela regra pública do art. 51 do CDC, explica em linguagem simples e deixa a decisão com o usuário cabe no que li, mas não achei caso nem parecer que trate de análise de contrato para consumidor no Brasil, então é inferência. O Conselho Federal da OAB aprovou em 17/08/2026 medidas contra empresas de IA que pratiquem atos privativos; a OAB SP processa a Enter. A DoNotPay pagou US$ 193 mil à FTC por promessa enganosa de "robô advogado".
- **Não pode prometer:** substituir advogado, "parecer" ou "assessoria jurídica", "contrato seguro", "cláusula é nula" como fato, indicar escritório ou receber comissão. A marca não deve usar "advogado" nem "jurídico".
- **Cobrança e canal:** cobrança por análise e SEO de conteúdo informativo são permitidos em princípio; não achei vedação específica.
- **LGPD:** o contrato traz dado pessoal e, às vezes, sensível (art. 11, consentimento específico); transferência a modelo fora do Brasil pede base do art. 33 e a Resolução CD/ANPD 19/2024; retenção curta e exclusão a pedido.
- **CDC:** o art. 14 impõe responsabilidade objetiva por informação insuficiente, e o aviso não exonera (art. 51, I). O CDC em regra não cobre locação nem trabalho, então o relatório tem de dizer a base de cada alerta.
- **O MVP precisa de:** aviso visível na tela, no relatório e no PDF; aceite e consentimento específico; política de retenção e exclusão, sem treino de modelo com os documentos; relatório sem verbos de aconselhamento; copy e marca revisadas por advogado.

## Conselho
2 FUND IF e 1 PASS. Os três levantaram o mesmo risco: o ChatGPT ou o Claude com o contrato colado entregam uma leitura parecida. Offers e Product exigem prova de que o relatório acerta mais do que o chatbot (teste cego com contratos reais), um extra concreto e garantia de reembolso; Monopoly só sairia do PASS com base de cláusulas curada para um tipo de contrato e canal repetível para os primeiros 100 clientes. Detalhe em `founder/board.md`.

## Concorrentes
Nenhum concorrente achado cobra por documento de pessoa física. Quem cobra: ClauseRadar (R$ 79 a R$ 790/mês, empresas e criadores), LegJur (R$ 39,90/mês, advogados), Jurídico AI (a partir de R$ 55,92/mês, advogados), AI Lawyer (R$ 499,90/mês, app). Os substitutos de consumidor são ChatGPT (Go R$ 39,99/mês), Claude e Gemini (grátis), Adobe com IA e ToS;DR (grátis). Revisão por advogado: não achei preço confirmado. Reclamações públicas quase não existem; o único texto crítico é a Exame, que aponta cláusula inventada, privacidade e lei desatualizada. Quem copia mais rápido: ClauseRadar. A barreira de tecnologia é baixa; o que protege é distribuição.

## Painel rápido
1 compra em 20 (5%), que é teto e não previsão. Objeções mais repetidas:
- **Confiança (9):** não querem mandar contrato com CPF e endereço a um site novo, e duvidam que a IA acha tudo.
- **Hábito e substituto grátis (7):** já leem sozinhos, mostram a um conhecido ou colam no ChatGPT.
- **Preço e compra única (2)** e **necessidade (1):** contrato assinado uma vez, advogado quando o valor é alto.

O que viraria um "não": relatório de exemplo que pegue algo que o chatbot não pega, prova de que o documento é apagado, possibilidade de ocultar CPF e endereço, garantia de reembolso e algum respaldo de advogado. Os compradores acharam "pechincha" entre R$ 5 e R$ 15 e "caro" entre R$ 20 e R$ 35. A única compradora está no segmento de locatário e comprador de primeira viagem.

## Riscos para as próximas etapas
Não há próximas etapas: a ideia está morta. Se voltar com evidência nova, o que o `/market` e o `/monetize` teriam de provar primeiro é que um grupo paga mais de R$ 150 no ano por isso (ver `variants.md` e `lesson.md`).
