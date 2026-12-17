---
resumo: "Quatro versões alternativas e uma combinada testadas: a melhor chega a 23 de 35, igual à original, e nenhuma passa do mínimo de 25."
---

# Variantes: Inventário em Ordem

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-16
>
> Quatro versões alternativas e uma combinada testadas: a melhor chega a 23 de 35, igual à original, e nenhuma passa do mínimo de 25.
>
> **Próximo passo:** a ideia reprovada espera a decisão no board. O que a faria passar é prova de que o advogado recomenda e aceita a pasta (Aquisição) e de que a família paga além dele (Disposição a pagar).

Notas na ordem: Demanda, Disposição a pagar, Aquisição, Tamanho do MVP, Encaixe, Receita, Operação.

| id | Eixo | O que muda | Nota (mínimo 25) | Passa? |
| --- | --- | --- | --- | --- |
| original | | a família paga R$ 297 uma vez | 23 de 35 (4, 3, 3, 3, 4, 3, 3) | não |
| escritorio-paga | quem paga | o escritório de sucessões assina por mês e o cliente e os herdeiros usam o link grátis | 22 de 35 (4, 3, 2, 3, 4, 4, 2) | não |
| espanha | onde vende | lançar na Espanha, em espanhol, a € 49 a € 69 por herança | 21 de 35 (3, 2, 3, 3, 4, 3, 3) | não |
| por-herdeiro | como cobra | o organizador usa grátis e cada herdeiro paga uma cota de R$ 79 a R$ 99 | 21 de 35 (4, 2, 3, 2, 4, 3, 3) | não |
| mvp-nucleo | o que soma | MVP menor (prazo, lista pelo caso e link do herdeiro) a R$ 149 | 22 de 35 (4, 2, 3, 4, 4, 2, 3) | não |
| escritorio-nucleo | combinada: quem paga + o que soma | o escritório assina por mês e recebe só o núcleo: lista pelo caso, link do herdeiro e pasta | 23 de 35 (4, 3, 2, 4, 4, 4, 2) | não |

## escritorio-paga
Os preços de software para advogado são públicos: Projuris ADV Start R$ 79 por mês, LegJur R$ 39,90, Astrea Up R$ 209, EasyJur START R$ 229 e ADVBOX Essencial R$ 220 (US$ 14 a US$ 44 a R$ 5,74 por dólar) (`founder/variant-escritorio-paga.md`, consulta em 2026-12-16). A hipótese de R$ 99 a R$ 149 por mês (US$ 17 a US$ 26) dá de US$ 207 a US$ 311 no ano.
- Demanda 4: 247 mil inventários e partilhas em cartório em 2024 ([CNB/SP](https://cnbsp.org.br/2025/09/22/valor-economico-volume-de-inventarios-digitais-cresce-no-pais/), 2026-12-16) e 14% dos advogados com família e sucessões como área principal (Perfil ADV, OAB e FGV, via a pesquisa da variante). Sem volume de busca.
- Disposição a pagar 3: o LegJur já cobra R$ 39,90 por mês por um checklist de inventário por herdeiro e por bem, com ITCMD e prazos (a página deu 403; o dado vem do resumo da busca). Isso prova que alguém cobra, e puxa o preço para baixo. Não confirmei se o portal dele recebe upload do cliente.
- Aquisição 2: não achei canal alcançável sem venda direta (grupo, evento ou diretório de advogados de família); o produto não tem loop que leve um advogado a outro.
- Tamanho 3: o core já traz organizações, equipe e assinatura; faltam o painel de vários casos por escritório e o contrato de operador de dados, perto de 15 dias.
- Receita 4: US$ 207 a US$ 311 no primeiro ano, mas só com o preço acima do LegJur; sem retenção medida.
- Operação 2: onboarding e demonstração para cada escritório, suporte em horário comercial e curadoria das tabelas.
Precisa ser verdade: o advogado paga mais que o piso de R$ 40 do LegJur, e a diferença é o link por herdeiro. Não passa por canal e operação.

## espanha
Prazo de 6 meses do óbito para o imposto, com prorrogação de mais 6, e 21,8 milhões de segurados de seguro de decesos (44,4% da população), o que dá um canal (`founder/variant-espanha.md`, 2026-12-16). € 49 a € 69 são US$ 53 a US$ 74 (EUR/USD 1,0782 de 2026-12-11).
- Demanda 3: 445 mil mortes em 2025 e prazo legal, mas a família nuclear paga imposto perto de zero em várias comunidades (Madri, Andaluzia, Valência), o que tira a urgência da multa. Não achei o número de aceitações de herança nem volume de busca.
- Disposição 2: não achei software de consumidor a cerca de € 50 na Espanha. Quem cobra é humano: gestorias de € 150 a € 1.500 e a Heritae a € 2.999. A Mapfre oferece gestão de trâmites em algumas apólices, que é substituto.
- Aquisição 3: a seguradora de decesos é canal e também concorrente.
- Tamanho 3 (17 comunidades no lugar de 27 estados, mesma conta de 13,5 dias), Encaixe 4 (es no core, Bizum e cartão pela Stripe), Receita 3 (US$ 53 a US$ 74), Operação 3.
Não passa por Disposição a pagar sem prova de que alguém paga o preço de um software.

## por-herdeiro
O organizador usa grátis e cada herdeiro paga uma cota (`founder/variant-cobranca-e-nucleo.md`, 2026-12-16). O Pix pela Stripe cobra 1,19%, com link avulso por herdeiro e sem Connect.
- Disposição 2: não achei serviço que cobre uma cota de cada herdeiro, e nenhuma fonte trata a taxa de um app como despesa do espólio; as fontes sobre o rateio das custas (art. 1.997 do Código Civil) são secundárias.
- Aquisição 3: o loop continua, mas o link do herdeiro passa a ter parede de pagamento, e o painel mostra irmãos que não abrem link.
- Tamanho 2: cobrança por herdeiro e conta do racha levam o MVP a cerca de 17 dias (13,5 + 1,5 + 2).
- Demanda 4, Encaixe 4, Receita 3 (o número médio de herdeiros não tem fonte), Operação 3.
Não passa porque troca uma objeção de preço por uma de confiança dos irmãos, e o painel já mostra que a confiança pesa mais.

## mvp-nucleo
Só prazo e multa por estado, lista pelo caso e link do herdeiro, sem estimativa de custos e sem lembrete agendado, a R$ 149 (US$ 26). A conta do core cai para 9,5 dias.
- Disposição 2: o SwiftProbate vende um miolo parecido a US$ 39 a US$ 59 nos EUA e planilhas no Etsy saem por € 11 a € 20; no Brasil a Herdei dá o checklist de graça e não achei evidência de pagamento abaixo de R$ 200 por organizar documentos. No painel, só 2 de 20 recusaram por preço.
- Receita 2: US$ 26 fica abaixo da faixa de US$ 30 a US$ 80.
- Tamanho 4 (9,5 dias); Demanda 4, Aquisição 3, Encaixe 4, Operação 3.
Não passa porque o corte tira o aviso de prazo, que era o que separava o app de uma planilha, e porque baixar o preço mexe na objeção menor.

## escritorio-nucleo
Combina os dois eixos com a melhor nota relativa: o escritório assina (Receita 4) e recebe só o núcleo (Tamanho 4). Demanda 4, Disposição 3, Aquisição 2, Encaixe 4, Operação 2. Mesma nota da original, 23, porque o ganho em Tamanho e Receita volta em Aquisição e Operação. Depende de o escritório pagar mais que o LegJur, que já cobra pelo checklist de inventário.

Não rodei o conselho de novo: a melhor versão fica abaixo de 25 e o voto do conselho não entra na nota.

## Escolha
Nenhuma passou. A original e a combinada empatam em 23, a dois pontos do mínimo. Quem paga e o que se soma dão mais nota em Receita e Tamanho, mas custam Aquisição e Operação. O que muda o resultado é evidência nova sobre o advogado: se ele recomenda e aceita a pasta, Aquisição sobe; se a família paga mesmo com advogado, Disposição a pagar sobe.
