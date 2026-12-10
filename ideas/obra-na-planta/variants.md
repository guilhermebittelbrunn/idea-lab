---
resumo: Quatro variantes testadas além da original (24/35). A melhor, evento-carta (acompanhamento grátis e pagamento único no atraso), tira 25/35 e passa no gate A; as outras três ficam abaixo do corte ou falham no gate.
---

# Variantes: Obra na Planta

> **Etapa:** Triagem (`/triage`) · **Veredito:** pivot · 2026-12-10
>
> Quatro variantes testadas além da original (24/35). A melhor, evento-carta (acompanhamento grátis e pagamento único no atraso), tira 25/35 e passa no gate A; as outras três ficam abaixo do corte ou falham no gate.
>
> **Próximo passo:** o `/market` segue com a evento-carta e mede o canal (grupos de prédios atrasados) e o primeiro mercado pequeno; o `/monetize` testa preço e garantia.

| id | Eixo | O que muda | Nota | Passa? |
| --- | --- | --- | --- | --- |
| original | | assinatura de R$ 19,90 por mês ou R$ 179 por ano durante a obra | 24/35 | não |
| evento-carta | como cobra | acompanhamento grátis; pagamento único de R$ 149 quando o prazo e a tolerância acabam, com a conta da indenização e a carta | 25/35 | sim |
| associacao-predio | quem paga | a comissão ou o grupo do prédio paga uma vez pela página do empreendimento com o rastreio do atraso | 23/35 | não |
| soma-evolucao-obra | o que soma | acrescenta a conta da taxa de evolução de obra da Caixa para o comprador do MCMV financiado | 25/35 | não (gate A) |
| mercado-es | onde vende | México e Espanha, só com o acompanhamento do prazo e da devolução, sem correção de parcelas | 19/35 | não |

Notas por critério, na ordem Demanda, Disposição a pagar, Aquisição, MVP, Encaixe, Receita, Operação:

- original: 4, 2, 4, 4, 4, 2, 4
- evento-carta: 4, 3, 4, 4, 4, 2, 4
- associacao-predio: 4, 2, 4, 3, 4, 3, 3
- soma-evolucao-obra: 4, 3, 4, 3, 4, 3, 4
- mercado-es: 2, 2, 2, 3, 4, 2, 4

## evento-carta

**O que muda.** O acompanhamento (cadastro, correção das parcelas, avisos de fim de prazo e de tolerância) fica grátis e serve de entrada. A cobrança é um pagamento único de R$ 149 (cerca de US$ 27 a R$ 5,50 por dólar, câmbio do rascunho que o `/monetize` confere) quando o atraso passa da tolerância: a conta da indenização acumulada mês a mês e a carta em PDF, com as atualizações enquanto durar o atraso.

**Evidência por critério.**

- Demanda 4: alta de 44,6% nas reclamações por atraso no Procon-SP no 1º semestre de 2025 ([Band](https://www.band.com.br/noticias/bora-brasil/ultimas/atrasos-novos-imoveis-em-sp-202509111021), consulta em 2026-12-09), queixas no Reclame Aqui (`competitors.md`) e a correção por INCC que o contrato obriga. Sem volume de busca com número, por isso não é 5.
- Disposição a pagar 3: o teste do substituto grátis (política, seção 1) pede a diferença para a calculadora e a orientação do Idec. A diferença no evento é a conta da indenização sobre o valor pago, atualizada, mais a carta pronta. O dinheiro em jogo se mede (R$ 3.600 a R$ 4.500 nos exemplos do dossiê, conta do art. 43-A em [Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13786.htm), consulta em 2026-12-10). No painel rápido, 0 de 20 compraram a assinatura e cerca de 13 disseram que mudariam de ideia com cobrança só no atraso ou uma vez só (`founder/panel-quick/results.md`). Fica em 3, não 4, porque a indenização é paga só na entrega e ninguém ainda provou que a carta funciona.
- Aquisição 4: o loop é o link do acompanhamento no grupo do prédio, e a evidência de que esses grupos existem vem de dois casos reais ([Sul21](https://sul21.com.br/?p=274986) e [Diário do Rio](https://www.diariodorio.com/comprei-um-imovel-na-planta-a-obra-atrasou-e-agora/), consulta em 2026-12-10). Não há sinal de que o administrador aceite o link, então não é 5.
- MVP 4: contrato e parcelas (2 dias) + regra de correção e de indenização (2,5) + série do Banco Central e aviso por tarefa agendada (2,5) + PDF da carta (1,5) + página pública do empreendimento (1,5) = 10 dias, nota 4.
- Encaixe 4: stack do core, idiomas do core, cobrança avulsa pela Stripe com Pix, sem app do portfólio no mercado.
- Receita 2: R$ 149 é cerca de US$ 27, abaixo de US$ 30, e quase nenhum cliente paga duas vezes. Um preço de R$ 179 a R$ 199 (US$ 33 a US$ 36) passaria para 3; o `/monetize` testa.
- Operação 4: o índice vem da API, os avisos saem sozinhos, mas há suporte por e-mail sobre contratos fora do padrão e sobre a carta. Em torno de 3 a 5 horas por semana com 100 pagantes (estimativa, a confirmar no `/monetize`).

**O que precisa ser verdade.** (1) A carta gerar resposta da construtora, com caso real ou garantia de devolução. (2) Uma fração relevante dos cadastros grátis chegar à tolerância e pagar. (3) A conta ficar certa nos contratos reais, inclusive a troca do índice depois do atraso em contratos do MCMV (busca de 2026-12-10 cita o IPCA no Tema 996; confirmar). (4) A carta e o texto do app passarem pela revisão jurídica sem virar consultoria.

Conselho rodado só para esta variante: 3 FUND IF, média 5,7 (`founder/variant-evento-carta/board.md`).

## associacao-predio

O pagamento sai de uma comissão ou de um grupo, e não do comprador. Demanda 4 (mesma). Disposição a pagar 2: os grupos que a busca achou se organizaram para cobrar a construtora, não para pagar software; uma petição de grupo de compradores pede só prova de legitimidade ([Change.org](https://www.change.org/p/comprovar-a-legitimidade-do-grupo-de-compradores), consulta em 2026-12-10). Aquisição 4. MVP 3: cobrança coletiva e papéis de comissão passam de 13 dias. Receita 3 (um pagamento de R$ 300 a R$ 600 por grupo, divididos entre muitos). Operação 3: moderar quem é da comissão e quem entra. Total 23.

## soma-evolucao-obra

O MCMV financiado paga a taxa de evolução de obra à Caixa mesmo depois do prazo, e há decisões e uma liminar do MPF contra essa cobrança ([MPF](https://www.mpf.mp.br/o-mpf/unidades/pr-pe/noticias/apos-atuacao-do-mpf-cobranca-de-taxa-de-evolucao-de-obra-e-suspensa), consulta em 2026-12-09). Disposição a pagar 3, MVP 3 (conta nova com estado, em torno de 13 a 14 dias). Total 25. Não passa no gate A: dizer ao comprador que a cobrança é indevida depende de interpretar decisões de tribunais regionais a favor dele (política, seção 8). Vale como recurso depois, não como variante.

## mercado-es

México e Espanha não têm índice como o INCC nem regra de indenização mensal fixa que o app possa calcular sozinho. A busca de 2026-12-10 achou queixas ao Profeco (mais de 480 contra imobiliárias em Jalisco desde 2024, [N+](https://www.nmas.com.mx/jalisco/seguridad/profeco-suma-mas-de-480-quejas-contra-inmobiliarias-en-jalisco-desde-2024/)) e orientação espanhola para reclamar danos provados, mas nenhuma fórmula nem concorrente pago. Sem conta objetiva, o produto vira prazo e carta genérica. Demanda 2, Disposição 2, Aquisição 2. Total 19.

## Escolha

A evento-carta, com 25/35. É a única que passa no corte e no gate A (a soma-evolucao-obra empata em 25 mas falha na área regulada). Ela passa com folga mínima: um 25 com Receita 2 e Disposição a pagar 3 sem prova externa de pagamento. As etapas seguintes precisam derrubar ou confirmar esses dois critérios.
