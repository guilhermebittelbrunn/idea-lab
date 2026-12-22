---
etapa: triage
veredito: kill
nota: 23
data: 2026-12-16
motivo: nota 23 de 35 (mínimo 25): a família entrega o inventário ao advogado e não sobe CPF num site novo, e nenhuma das cinco versões alternativas passa de 23.
resumo: "Reprovada: nota 23 de 35 (mínimo 25). 0 de 20 compradores simulados compram: 12 não confiam em subir documentos com CPF e 6 deixam tudo com o advogado. A melhor versão alternativa também fica em 23."
---

# Triagem: Inventário em Ordem

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-16
>
> Reprovada: nota 23 de 35 (mínimo 25). 0 de 20 compradores simulados compram: 12 não confiam em subir documentos com CPF e 6 deixam tudo com o advogado. A melhor versão alternativa também fica em 23.
>
> **Próximo passo:** o card espera a decisão: descartar, ajustar a ideia e triar de novo, seguir mesmo assim ou seguir com uma versão alternativa.

## Resultado
**Reprovada: nota 23 de 35 (mínimo 25).** Faltam 2 pontos, em Disposição a pagar, Aquisição barata, Potencial de receita e Operação enxuta (todos em 3). A checagem da Triagem passa inteira e nenhum critério está em 1. O que derruba é a soma: a família que paga o advogado não vê motivo para pagar R$ 297 a mais, e quase todo comprador simulado só mudaria de ideia se o próprio advogado indicasse o app, canal que a ideia não tem.

## Notas por critério
| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 4 | Obrigação legal com multa: prazo de 60 dias e multa de 10% a 20% do ITCMD em SP, 20% em SC, e 247 mil inventários e partilhas em cartório em 2024, 49,7% a mais que em 2020 ([CNB/SP](https://cnbsp.org.br/2025/09/22/valor-economico-volume-de-inventarios-digitais-cresce-no-pais/), 2026-12-16). Sem volume de busca, vídeo ou fórum com número (`founder/research-demand.md`), e a multa é contestada no TJSP ([CNB/SP, 2024-05-09](https://cnbsp.org.br/2024/05/09/tributario-nos-bastidores-multa-sobre-o-itcmd-em-inventario-extrajudicial-e-cancelada-pelo-tjsp/)). Por isso 4 e não 5. | Volume de busca com fonte para "documentos para inventário" e "prazo inventário multa" |
| Disposição a pagar | 3 | Há quem cobre: o LegJur vende checklist de inventário por herdeiro a R$ 39,90 por mês para advogado (resumo de busca, a página deu 403), e o software de probate dos EUA custa de US$ 39 a US$ 499. No Brasil não achei preço público de organização de inventário para a família. Teste do substituto grátis: Drive, WhatsApp, a calculadora grátis do escritório Smargiassi e o chatbot cobrem o núcleo. O que o app faz a mais é o aviso de prazo e a cobrança dos herdeiros por link. Painel: 0 de 20 compram; "caro" mediano perto de R$ 300, e 2 passam por preço. | Um comprador real ou pré-venda a R$ 297, e um advogado que aceite a pasta e a trate como trabalho a menos |
| Aquisição barata | 3 | Há canais nomeados: advogados de família, funerárias, busca de cauda longa. O link do herdeiro é um loop fraco: o herdeiro não compra, porque o inventário é um evento só. O TED da OAB-SP veda advogado contratado por funerária e convênio com plano funerário (captação), mas a indicação do software pela funerária parece permitida (`founder/research-regulado.md`, leitura de resumos). A busca por custo do inventário é ocupada por sites grandes. 15 dos 20 compradores só mudam de ideia se o advogado indicar. | Dois ou três advogados de sucessões que aceitem a pasta e mandem o link, ou uma funerária que distribua o acesso |
| Tamanho do MVP | 3 | Conta da `core-stack.md`: recursos de caso, bens e herdeiros (3 dias) + lista pelo caso (2) + prazo e multa por estado (1,5) + link do herdeiro com upload (1,5) + estimativa de custos (2) + lembrete agendado (2,5) + link de leitura para o advogado (1) = 13,5 dias, nota 3. Upload e e-mail já vêm no core. | Cortar a estimativa de custos e o agendador leva a 9,5 dias, nota 4, mas tira o aviso de prazo |
| Encaixe no portfólio | 4 | Stack do core, pt-br, cobrança pela Stripe com cartão e Pix. Sem app do portfólio no ar, 4 é o máximo (política, seção 1). | Não sobe |
| Potencial de receita | 3 | R$ 297 são US$ 51,7 a R$ 5,74 por dólar (PTAX de venda de 2026-12-11), compra única, sem recompra. Faixa de US$ 30 a US$ 80. Sem expansão com evidência. Na Espanha, € 49 a € 69 dão US$ 53 a US$ 74. | Plano de escritório (US$ 207 a US$ 311 por ano) com prova de que o advogado paga acima de R$ 40 por mês |
| Operação enxuta | 3 | Com 100 clientes pagantes: 4 a 6 horas por semana. Passos manuais: suporte a herdeiros que não conseguem enviar documento, pedidos de exclusão (LGPD), curadoria de 27 tabelas de ITCMD e emolumentos, que a LC 227/2026 vai mudar em 2026 e 2027, e conferência de erro de prazo ou multa. Começar por poucos estados reduz isso. | Começar com um ou dois estados e mostrar a data de revisão da tabela na tela |
| **Total** | **23/35** | Abaixo do mínimo de 25, sem critério em 1. | |

Moeda: R$ 297 a R$ 5,74 por US$ (PTAX de venda de 2026-12-11, [Brasil 61](https://brasil61.com/n/preco-do-dolar-fecha-em-alta-de-0-11-a-r-5-74-bras2617608)); o `idea.md` usava US$ 55, perto de US$ 52 com esse câmbio.

## Checagem da Triagem
- [x] Conselho: a maioria não disse "não investiria": 3 investiriam com condições, média 5,3 (Offers 6, Monopoly 4, Product 6) (`founder/board.md`).
- [x] Concorrente cobrando ou demanda de busca: o LegJur cobra R$ 39,90 por mês por checklist de inventário (consulta em 2026-12-16); nos EUA, EstateExec US$ 199 e SwiftProbate de US$ 39 a US$ 59 ([SwiftProbate](https://www.swiftprobate.com/compare/empathy), 2026-12-16).
- [x] MVP cabe no core em até 3 semanas: 13,5 dias.
- [x] Área regulada: o modelo de compra única, a calculadora grátis e a indicação do software por funerária parecem permitidos, com as condições abaixo. É inferência a partir de resumos, sem norma que decida; precisa de revisão por advogado antes de lançar.

## Área regulada
Direito (OAB) e dados pessoais (LGPD). Fontes lidas só em resumo de busca, consulta em 2026-12-16 (`founder/research-regulado.md`):
- **Inventário em cartório exige advogado:** a Resolução CNJ 571/2024 manteve o advogado obrigatório ([CNJ](https://atos.cnj.jus.br/atos/detalhar/5705)). O produto não substitui o advogado.
- **Captação de clientela:** o Tribunal de Ética da OAB-SP decidiu que advogado não pode ser contratado por funerária para orientar clientes nem fechar convênio com plano funerário para dar desconto em honorários ([Conjur](https://www.conjur.com.br/?p=445860)). Plataforma que conecta advogado e cliente é lida como captação.
- **Dados:** a ANPD diz que a LGPD não cobre dado de falecido (NT 3/2023), mas cobre o dos herdeiros e o do menor (art. 14). Agente de pequeno porte dispensa encarregado, salvo tratamento de alto risco (Res. CD/ANPD 2/2022).
- **Não pode prometer:** que o prazo ou a multa mostrados valem para o caso, que o inventário saiu sem multa, qual via escolher (cartório ou Justiça), nem indicar advogado, com comissão ou desconto.
- **Cobrança e canal:** compra única, SEO informativo e indicação do software por funerária parecem permitidos; indicar advogado, não.
- **O MVP precisa de:** aviso de que organiza e não orienta, termo e consentimento por herdeiro, política de retenção e exclusão (apagar no fim dos 12 meses ou a pedido), data e fonte em cada prazo, multa e alíquota, e um relatório de impacto curto.

## Conselho
3 investiriam com condições, nenhum não investiria. Riscos que mais de um levantou: a família paga só o advogado, o produto não tem vantagem durável sobre o Drive e o WhatsApp, e a curadoria das tabelas e a confiança com CPF pesam. Product dá 6 e quer um núcleo menor (prazo e multa, depois a lista pelo caso). Monopoly dá 4: as tabelas são curadoria, não segredo. Detalhe em `founder/board.md`.

## Concorrentes
A premissa do pedido ("nenhum app organiza o inventário") não se sustenta por inteiro. A Herdei vende crédito a 2,9% ao mês e anuncia um "hub digital" de documentos, custos e prazos; a LastWish tem parceria com planos funerários, o mesmo canal da ideia; o LegJur dá checklist de inventário ao advogado. Nenhum entrega lista pelo caso, prazo e multa por estado, link por herdeiro e pasta para o advogado numa compra única de software (não consegui abrir o produto da Herdei). O substituto que mais pesa é o advogado, que já cobra honorários de R$ 3.000 a R$ 20.000 e pede os documentos. Detalhe em `founder/competitors.md`.

## Mercados
| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | pt | Herdei, LastWish, LegJur (advogado), escritórios | R$ 297 (US$ 52); advogado R$ 3.000 a R$ 20.000 | 247 mil inventários em cartório em 2024 | [CNB/SP](https://cnbsp.org.br/2025/09/22/valor-economico-volume-de-inventarios-digitais-cresce-no-pais/) |
| Portugal | pt | serviço público do IRN | € 150 a € 425 (US$ 162 a US$ 459); cônjuge e filhos isentos do imposto do selo | fraco: o Estado tem balcão e dispensa advogado | [gov.pt](https://www2.gov.pt/pt/servicos/fazer-a-habilitacao-de-herdeiros-heranca) |
| Espanha | es | gestorias, Heritae (€ 2.999); nenhum serve o organizador com coleta de herdeiros | € 49 a € 69 (US$ 53 a US$ 74); gestoria € 150 a € 1.500 | prazo de 6 meses; 21,8 milhões de segurados de decesos (canal e substituto) | `founder/variant-espanha.md` |
| México | es | nenhuma plataforma achada | sem preço; sem imposto federal sobre herança | fraco: sem prazo com multa | `founder/research-demand.md` |
| EUA | en | EstateExec, SwiftProbate, Atticus, Empathy | US$ 39 a US$ 499 | provado (quem paga existe), mercado cheio | [SwiftProbate](https://www.swiftprobate.com/compare/empathy) |

Nenhum concorrente de software atende o Brasil em português fora o LegJur (para advogado) e a Herdei (crédito). Nos outros mercados, o diferencial do Brasil (multa do ITCMD por estado) vira outra regra, e a Espanha é a que mais se parece.

## Compradores simulados
0 de 20 comprariam (teto, não previsão). Motivos: confiança 12, hábito 6, preço 2. Objeções que mais se repetem: não mandar CPF e certidões a um site que não conhece; o advogado já pede os documentos e cobra por isso; o grupo da família e o Drive resolvem; os irmãos não abrem link; medo de prazo ou multa errados. O que viraria um "não": 15 dos 20 pedem que o advogado indique e aceite a pasta (alguns, que abata honorário), e alguns pedem a fonte e a data de cada prazo e alíquota. Os R$ 297 caem entre "caro" e "caro demais" (mediana de "caro" perto de R$ 300); o preço não é o centro da objeção (`founder/panel-quick/results.md`).

## Riscos para as próximas etapas
Se a ideia seguir: provar com advogados de sucessões que aceitam a pasta e recomendam o link, antes de qualquer tela; checar o produto da Herdei e o portal do LegJur; definir os estados de partida e quem mantém as tabelas; escrever a política de retenção e exclusão como parte do produto.
