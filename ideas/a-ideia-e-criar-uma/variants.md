# Variantes: Leitor de Cláusulas

Pesquisa em `founder/variant-*-pesquisa.md`, consulta em 08/12/2026. Nenhuma passou no corte de 25.

| id | Eixo | O que muda | Nota | Passa? |
| --- | --- | --- | --- | --- |
| original | | análise avulsa por documento, pessoa física, qualquer contrato | 20/35 | não |
| freela-pj | quem paga e como cobra | freelancer, MEI e PJ pequeno pagam assinatura mensal para revisar os contratos que assinam com clientes | 22/35 | não |
| locacao-prazos | o que soma | foco em locação residencial; depois da análise, calendário de prazos, reajuste e checklist de saída, cobrado por contrato | 20/35 | não |
| pequeno-locador-b2b | onde vende e quem paga | locador, corretor e microempresa assinam para revisar os próprios modelos de contrato e entregar o relatório ao cliente final | 20/35 | não |

O eixo "onde vende" (outro país) não foi testado: o `core` só tem pt-br, en e es, e o mercado de contrato de aluguel em inglês tem concorrentes consolidados que o dossiê não levantou. É uma lacuna do registro, não uma reprovação.

## freela-pj
Fonte: `founder/variant-freela-pj-pesquisa.md`.

| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 3 | Mais de 1,59 milhão de MEIs abertos de janeiro a abril de 2026 (Sebrae). Sem busca ou fórum medidos para a dor específica. |
| Disposição a pagar | 2 | ClauseRadar cobra R$ 79 a R$ 790/mês e o GeraContratos cobra R$ 39,90 por contrato para MEI, mas o ChatGPT escreve contraproposta de graça e não há evidência de que freelancer pague pelo extra. Teto 2 pelo teste do substituto grátis. |
| Aquisição barata | 2 | A primeira página dos termos de contrato para MEI e freelancer é de Rocket Lawyer, Serasa, Sebrae e Contabilizei. 99Freelas e Workana retêm o pagamento até a aprovação, o que reduz a dor. Nenhuma comunidade alcançável achada. |
| Tamanho do MVP | 4 | O mesmo da original (8 dias) mais assinatura, que o core já traz. |
| Encaixe no portfólio | 4 | Stack, idioma e mercado do core. |
| Potencial de receita | 3 | R$ 39 por mês por 4 meses = R$ 156; no cenário bom, 12 meses = R$ 468. A retenção é premissa, sem dado. |
| Operação enxuta | 4 | Autoatendimento, suporte por e-mail. |
| **Total** | **22/35** | |

Para dar certo, seria preciso que freelancers retenham a assinatura por mais de 4 meses e que a contraproposta pronta valha mais do que o ChatGPT entrega.

## locacao-prazos
Fonte: `founder/variant-locacao-prazos-pesquisa.md`.

| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 3 | 18,9 milhões de domicílios alugados em 2025 (IBGE); QuintoAndar com mais de 12 mil contratos novos por mês (dado da empresa). |
| Disposição a pagar | 2 | A dor tem valor em reais (multa de até 3 aluguéis, caução retida), mas não achei serviço pago parecido, e calendário do celular e lembretes do ChatGPT são grátis. |
| Aquisição barata | 2 | As buscas por calculadora de multa e de reajuste são de QuintoAndar, Serasa, MeuTudo e LegJur; a conta é trivial, então a isca não se defende. Sem comunidade de inquilinos achada. |
| Tamanho do MVP | 4 | Análise (1,5) + PDF (1,5) + extração de texto (1,5) + regra de prazos (2) + agendador com Vercel Cron (2,5) + e-mail (0,5) = 9,5 dias. |
| Encaixe no portfólio | 4 | Stack, idioma e mercado do core. |
| Potencial de receita | 1 | R$ 39 pagos uma vez, cerca de R$ 35 líquidos; mesmo teto de R$ 50 da original, sem expansão com evidência. |
| Operação enxuta | 4 | Lembretes automáticos, suporte por e-mail. |
| **Total** | **20/35** | |

## pequeno-locador-b2b
Fonte: `founder/variant-pequeno-locador-b2b-pesquisa.md`.

| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 2 | Cerca de 580 mil corretores ativos (COFECI); não achei quem usa contrato-modelo nem quem paga para revisá-lo. |
| Disposição a pagar | 2 | LegJur R$ 39,90, ClauseRadar R$ 79, Tecimob R$ 129,90, mas ninguém vende "revisão do meu modelo"; pode ser lacuna ou falta de demanda. A análise o ChatGPT faz de graça; só a recorrência e o relatório compartilhável são extras sem evidência de valor. Teto 2. |
| Aquisição barata | 2 | O SEO de "cláusula abusiva" é do consumidor, que não paga aqui; o canal via contadores é só indício (modelo distribuído pelo CFC e pela Fenacon), sem parceria nem volume achados. |
| Tamanho do MVP | 4 | Análise (1,5) + PDF (1,5) + extração (1,5) + página pública do relatório (1,5) + assinatura (core) = cerca de 6 dias. |
| Encaixe no portfólio | 4 | Stack, idioma e mercado do core. |
| Potencial de receita | 3 | R$ 99 por mês por 9 meses = R$ 891 por profissional; mistura de 25% profissional e 75% locador avulso, cerca de R$ 445. A retenção é premissa. |
| Operação enxuta | 3 | Profissional pede suporte e ajuste de modelo; algumas horas por semana. |
| **Total** | **20/35** | |

Reprova também o gate A: um relatório de conformidade entregue a terceiros chega perto de consultoria jurídica privativa, sem parecer que a autorize, e o STJ afasta o CDC da locação, então o art. 51 não serve de base para o caso principal. Variante que depende de interpretar a regra a favor não vale.

## Escolha
Nenhuma passou. A melhor foi `freela-pj`, com 22/35, e fica abaixo do corte porque Disposição a pagar e Aquisição barata continuam em 2: o ChatGPT faz o mesmo de graça e não achei canal alcançável. As outras ficam em 20 por receita de cerca de R$ 35 por cliente (`locacao-prazos`) e por canal, demanda e regulação (`pequeno-locador-b2b`).

O conselho não rodou de novo para a `freela-pj`: com a nota abaixo do corte, o resultado do conselho não mudaria o veredito. Fica registrado como passo pulado.

**O que faria a ideia voltar:** pré-venda com preço real para freelancers ou MEIs, com mais de 4 meses de retenção, ou um teste cego em que o relatório vença o chatbot geral para um único tipo de contrato.
