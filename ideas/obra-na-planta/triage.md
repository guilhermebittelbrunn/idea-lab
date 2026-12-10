---
etapa: triage
veredito: pivot
variante: evento-carta
nota: 25
data: 2026-12-10
motivo: A original (assinatura mensal) tira 24/35 e tem 0 de 20 no painel; a variante evento-carta (grátis e pagamento único no atraso) tira 25/35 e passa no gate A.
resumo: A original reprova com 24/35 e 0 de 20 compradores no painel rápido. A variante evento-carta, com acompanhamento grátis e R$ 149 uma vez no atraso, passa com 25/35 e conselho sem PASS, por margem mínima.
---

# Triagem: Obra na Planta

> **Etapa:** Triagem (`/triage`) · **Veredito:** pivot · 2026-12-10
>
> A original reprova com 24/35 e 0 de 20 compradores no painel rápido. A variante evento-carta, com acompanhamento grátis e R$ 149 uma vez no atraso, passa com 25/35 e conselho sem PASS, por margem mínima.
>
> **Próximo passo:** o `/market` mede o canal (grupo de prédio atrasado) e o primeiro mercado pequeno; o `/monetize` testa o preço (R$ 149 a R$ 199) e a garantia, que decidem a nota de Receita e de Disposição a pagar.

## Veredito

Pivot para `evento-carta`: o comprador usa o acompanhamento de graça e paga uma vez, quando o prazo e a tolerância acabam, pela conta da indenização e pela carta. A original (assinatura durante a obra) não passa porque a calculadora grátis cobre a conta do INCC e a indenização só é paga na entrega.

## Scorecard

Esta é a tabela da variante escolhida; a da original (24/35) está em `variants.md`.

| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 4 | Alta de 44,6% nas reclamações por atraso no Procon-SP no 1º semestre de 2025 ([Band](https://www.band.com.br/noticias/bora-brasil/ultimas/atrasos-novos-imoveis-em-sp-202509111021), 2026-12-09); queixas de resíduo de INCC e de atraso no Reclame Aqui (`founder/competitors.md`); a correção por INCC é obrigação do contrato. Sem volume de busca com fonte pública. |
| Disposição a pagar | 3 | Substituto grátis: calculadoras do Banco Central, MySide e Partnr, e orientação do Idec. O que o produto faz a mais: guarda a tabela inteira, avisa o fim da tolerância e entrega a conta da indenização e a carta prontas. O dinheiro em jogo se mede (R$ 3.600 no exemplo de R$ 60 mil pagos e 6 meses; [Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13786.htm), 2026-12-10). Painel: 0 de 20 na assinatura e cerca de 13 que mudariam com cobrança só no atraso. Não chega a 4: a indenização é paga só na entrega e não há caso de carta que funcionou. |
| Aquisição barata | 4 | Loop: o link do acompanhamento vai ao grupo do prédio. Grupos de compradores existem e se organizam quando a obra atrasa ([Sul21](https://sul21.com.br/?p=274986), [Diário do Rio](https://www.diariodorio.com/comprei-um-imovel-na-planta-a-obra-atrasou-e-agora/), 2026-12-10). Falta sinal de que o administrador aceite o link. SEO: a primeira página é de blogs de advogados e portais. |
| Tamanho do MVP | 4 | Contrato e parcelas (2 dias) + regra de correção e de indenização (2,5) + série do Banco Central e aviso por tarefa agendada (2,5) + PDF da carta (1,5) + página pública do empreendimento (1,5) = 10 dias, nota 4. Pagamento único pela Stripe já está no core. |
| Encaixe no portfólio | 4 | Stack, idiomas e Stripe (avulso e Pix) do core; nenhum app do portfólio no mercado. |
| Potencial de receita | 2 | R$ 149 por cliente no primeiro ano, cerca de US$ 27 a R$ 5,50 por dólar (câmbio do rascunho, `/monetize` confere), sem recompra. Brasil é o melhor mercado-alvo; México e Espanha não têm fórmula (ver Mercados). Com R$ 179 a R$ 199 (US$ 33 a US$ 36) a nota seria 3. |
| Operação enxuta | 4 | Índice por API e avisos automáticos. Passos manuais: suporte por e-mail sobre contrato fora do padrão e dúvida da carta, 3 a 5 horas por semana com 100 pagantes (estimativa). Nada a conferir à mão. |
| **Total** | **25/35** | Nenhum critério em 1. |

## Gate A

- [x] Conselho não votou "pass": 3 FUND IF na original (média 5,7) e 3 FUND IF na variante (média 5,7).
- [x] Concorrente cobrando ou demanda de busca: não há concorrente cobrando pelo acompanhamento; a demanda tem fonte (Procon-SP, Reclame Aqui) e o substituto pago é o advogado. O item passa pela demanda com fonte no Brasil, sem volume de busca.
- [x] MVP cabe no core em até 3 semanas: 10 dias pela conta da `core-stack.md`, com tarefa agendada (exige Vercel Pro, que o portfólio já paga).
- [x] Área regulada: ver a seção abaixo. Passa com condição.

## Área regulada

**Se aplica:** direito do consumidor e do advogado (OAB). O produto calcula uma indenização legal e redige uma carta de notificação.

- **Regra da conta (fonte primária):** art. 43-A da Lei 4.591/1964, incluído pela Lei 13.786/2018 ([Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13786.htm), 2026-12-10). A tolerância de 180 dias só vale se pactuada de forma clara e destacada. Passada a tolerância, o adquirente adimplente que fica no contrato recebe 1% do valor efetivamente pago por mês de atraso, pro rata die, corrigido, **por ocasião da entrega da unidade**. O §3º proíbe somar essa indenização à multa da resolução.
- **Lucros cessantes:** o STJ presume o prejuízo do comprador no atraso (Tema 996, REsp 1.729.593/SP, [TJDFT](https://www.tjdft.jus.br/consultas/jurisprudencia/jurisprudencia-em-temas/jurisprudencia-em-detalhes/compra-e-venda-de-imovel-em-construcao/indenizacao-a-titulo-de-lucros-cessantes-2013-presuncao-de-prejuizo-atraso-na-entrega-do-imovel-em-construcao), 2026-12-10, resultado de busca, não lido por inteiro). A relação entre a indenização do art. 43-A e os lucros cessantes tem divergência, e o app não escolhe um lado.
- **O que o produto não pode prometer:** que a construtora vai pagar, que a Justiça vai decidir de um jeito, que a conta substitui advogado, que a indenização é devida em qualquer contrato (a cláusula de tolerância e a de multa em favor do comprador mudam a conta). Cada tela com valor em reais diz que é estimativa a partir dos dados digitados e que o pagamento ocorre na entrega.
- **Cobrança e canal:** cobrar pela conta e por um modelo de carta que o próprio comprador envia não é indicar advogado nem captar clientela. O canal (grupo de WhatsApp do prédio, busca) não envolve advogado. O que a OAB veda e o dossiê já exclui: indicação de advogado e promessa de resultado. A regra da OAB não foi relida nesta rodada (vem do `idea.md`); a revisão jurídica da carta fica como condição.
- **O que o MVP precisa ter:** aviso de premissas; mensagem "não sei calcular este contrato" para tolerância não destacada, índice diferente do INCC-M ou atraso já em curso; nenhuma redação de petição; sem CPF nem contrato em arquivo (LGPD). Revisão do texto da carta por advogado de direito imobiliário antes do lançamento.
- **Troca de índice no atraso:** uma busca de 2026-12-10 cita que, em contratos do MCMV com atraso além da tolerância, o saldo passa a ser corrigido pelo IPCA (Tema 996, via [Valor Final](https://valorfinal.com.br/incc-acumulado), não confirmado na fonte primária). Se valer, a correção das parcelas muda depois do atraso, e o `/screens` e o `/decide` precisam tratar isso.

## Conselho

Original: Offers 6, Monopoly 4, Product 7, todos FUND IF (`founder/board.md`). Variante: Offers 6, Monopoly 5, Product 6, todos FUND IF (`founder/variant-evento-carta/board.md`).

Riscos repetidos: o dinheiro vem tarde (indenização na entrega); a carta não tem prova de que funciona; sem barreira à cópia (índice e lei são públicos); canal grupo a grupo sem prova de que o administrador aceita; funil longo, em que a maior parte dos cadastros grátis pode nunca pagar.

## Concorrentes

Ninguém cobra pelo acompanhamento do contrato. Quem resolve: calculadoras grátis (BCB, MySide, Partnr), apps das construtoras (boleto e extrato, sem conferir o índice), advogados (cobram quando o caso já é grande) e guias do Idec e do Creci-ES. As queixas são contra as construtoras: resíduo de INCC, atraso sem aviso, app que não gera boleto. Detalhe e fontes em `founder/competitors.md`.

## Mercados

| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | pt | calculadoras grátis, apps de construtoras, advogados; nenhum app pago de acompanhamento achado | R$ 149 (US$ 27) uma vez; original R$ 19,90 por mês | Procon-SP +44,6%, MCMV com 224.842 unidades lançadas em 2025, queixas no Reclame Aqui | Band, Agência Gov, Reclame Aqui (2026-12-09 e 10) |
| México | es | nenhum achado | sem referência de preço | mais de 480 queixas formais ao Profeco contra imobiliárias em Jalisco, 2024 a ago/2026; sem regra de indenização mensal achada | [N+](https://www.nmas.com.mx/jalisco/seguridad/profeco-suma-mas-de-480-quejas-contra-inmobiliarias-en-jalisco-desde-2024/), 2026-12-10 |
| Espanha | es | nenhum achado | sem referência de preço | orientação oficial para reclamar danos provados; sem fórmula nem índice | [DSCA](https://www.dsca.gob.es/ca/consumo/preguntas-frecuentes/compre-vivienda-plano-me-dijeron-que-estaria-lista-fecha-determinada), 2026-12-10 |
| Portugal, EUA, Reino Unido, Canadá, Austrália | pt, en | não pesquisados nesta rodada | n/d | n/d | O rascunho os deixou fora; a hipótese não foi conferida |

O INCC, o art. 43-A e o Pix são do Brasil. Sem equivalente achado, México e Espanha ficam como expansão com só prazo e carta, e a nota de Receita e de Demanda deles seria 2. O `/market` confirma o lançamento no Brasil e se a expansão em espanhol vale.

## Painel rápido

0 de 20 compram a assinatura de R$ 19,90 por mês (0%), um teto, não uma previsão. Motivos: confiança no cálculo e na carta (9), momento (4), falta de necessidade (3), preço (3), hábito (1). O que mais se repete para virar um "sim": cobrança só quando o atraso existir ou uma vez só (cerca de 13 de 20) e prova de que a carta funcionou com a construtora ou com um vizinho (10 de 20). Detalhe em `founder/panel-quick/results.md`.

## Riscos para as próximas etapas

1. `/market`: achar prédios já atrasados com grupo aberto ao link, e ver se o médio padrão ou o MCMV faixa 3 e 4 paga mais; confirmar que a expansão em espanhol compensa.
2. `/monetize`: testar R$ 149 contra R$ 179 e R$ 199 (muda Receita de 2 para 3), garantia de devolução e a hipótese de pagar só na entrega.
3. Prova de que a carta funciona (caso real ou garantia), a revisão jurídica do texto e o tratamento do contrato fora do padrão.
4. A troca de índice depois do atraso no MCMV (IPCA) e a divergência entre a indenização de 1% e os lucros cessantes.
5. O funil: quantos cadastros grátis chegam à tolerância. Se forem poucos, a receita fica abaixo de US$ 10 por cadastro, e o `/decide` pode reprovar.
