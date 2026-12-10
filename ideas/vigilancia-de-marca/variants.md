---
resumo: Quatro variantes testadas; a melhor, escritório, fez 23/35 e o conselho deu 2 PASS. Nenhuma passou no corte de 25.
---

# Variantes: Marca Vigiada

> **Etapa:** Triagem (`/triage`) · **Veredito:** kill · 2026-12-10
>
> Quatro variantes testadas; a melhor, escritório, fez 23/35 e o conselho deu 2 PASS. Nenhuma passou no corte de 25.
>
> **Próximo passo:** o board decide; a variante `escritorio` só passaria com diferença de produto sobre Nicio, Monitor Brasil e Wallip.

| id | Eixo | O que muda | Nota | Passa? |
| --- | --- | --- | --- | --- |
| original | | dono de marca, R$ 39/mês por marca | 21/35 | não |
| escritorio | quem paga | contador, despachante e escritório pequeno pagam por faixa de marcas, com fila de oposição e relatório em PDF | 23/35 | não |
| mercado-es | onde vende | México e Espanha, em espanhol, com Gaceta e BOPI | 20/35 | não |
| decenal | como cobra | pagamento único de R$ 590 por 10 anos de vigilância de uma marca, o ciclo do registro | 22/35 | não |
| marketplaces | o que soma | vigilância da RPI mais marketplaces, redes e domínios, a R$ 59/mês | 21/35 | não |

Notas por critério (Demanda, Disposição, Aquisição, MVP, Encaixe, Receita, Operação):

| id | D | DP | A | MVP | E | R | O | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| original | 3 | 2 | 2 | 3 | 4 | 3 | 4 | 21 |
| escritorio | 3 | 3 | 2 | 3 | 4 | 4 | 4 | 23 |
| mercado-es | 2 | 3 | 2 | 2 | 4 | 3 | 4 | 20 |
| decenal | 3 | 2 | 2 | 3 | 4 | 4 | 4 | 22 |
| marketplaces | 3 | 3 | 2 | 2 | 4 | 4 | 3 | 21 |

## escritorio

Quem paga: contador, despachante ou escritório pequeno com 20 a 200 marcas. R$ 89 por mês até 50 marcas, R$ 179 até 150 (cerca de US$ 16 e US$ 33); R$ 1.068 por ano = cerca de US$ 194 por cliente, Receita 4. Disposição 3: Nicio, Monitor Brasil e Wallip cobram do mesmo público (Nicio R$ 59 e R$ 129; Monitor Brasil R$ 59,90 e R$ 149,90; Wallip R$ 59,90 a R$ 329,90, páginas dos serviços, 2026-12-10). Aquisição 2: o canal é o mesmo dos três, e o público é pequeno e fala com quem já vende. MVP 3: organização do core, importar planilha de marcas, comparação, tarefa agendada, e-mail, PDF, cerca de 14 dias. Conselho: Offers 4 PASS, Monopoly 3 PASS, Product 4 FUND IF (`founder/variant-escritorio/board.md`). Maioria PASS: reprova o gate A. Para dar certo, o produto teria de provar uma comparação melhor que a de três concorrentes que já cruzam a carteira, ou cobrar menos, o que cai em `so-preco`.

## mercado-es

México e Espanha. Demanda 2: a OEPM recomenda vigilância a PMEs e a Basham diz que marcas do sistema de Madrid entram no México sem procurador, mas não achei número de demanda nem SaaS concorrente com preço. Disposição 3: há escritórios que vendem vigilância e uma cifra de € 49 a € 150 por marca por ano de um fornecedor, não verificada. Aquisição 2: nenhum canal confirmado; na Espanha o EUIPO oferece alertas pelo eSearch plus, substituto grátis. MVP 2: cada país pede uma fonte nova (Gaceta do IMPI, BOPI da OEPM) cuja disponibilidade em formato legível por máquina não se confirmou, mais o prazo de oposição de cada país por conferir; cerca de 16 dias ou mais. Receita 3 a € 60 por ano (cerca de US$ 65). Fontes: basham.com.mx, oepm.es, apify.com, 2026-12-10.

## decenal

Pagamento único de R$ 590 (cerca de US$ 107) por 10 anos de vigilância, no ciclo do registro. Há precedente em Portugal: Radar Marca cobra € 240 + IVA por 10 anos de uma marca (radarmarca.pt, 2026-12-10). Receita 4 no primeiro ano. Disposição 2: continua existindo o plano grátis e o de R$ 7,90, e prometer dez anos de serviço é pedir confiança a uma marca nova (padrão `confianca`). Aquisição 2: mesmo canal do original. Passa o problema do e-mail vazio (o pagamento já foi feito), mas não o do substituto grátis nem o do reembolso.

## marketplaces

Soma vigilância de marketplaces, redes e domínios à da RPI, a R$ 59 por mês (cerca de US$ 129 por ano). O Registrando Marca já anuncia varredura de marketplaces e domínios (registrandomarca.com.br, 2026-12-10). MVP 2: coleta em marketplaces e redes é integração de terceiros fora do core. Operação 3: coletores quebram e exigem manutenção toda semana.

## Escolha

Nenhuma passou. A melhor, `escritorio`, fez 23/35 e o conselho deu 2 PASS contra 1 FUND IF. O que faria uma rodada nova passar: um teste cego, com semanas reais da RPI, em que a comparação ache pedidos que Radar INPI e Nicio não acham, ou um canal fechado (contadores comprometidos antes de construir).
