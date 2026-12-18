---
etapa: triage
veredito: kill
nota: 22
data: 2026-12-18
motivo: Sem assessor comprometido nem canal até eles, e 19 de 20 assessores simulados não pagariam R$ 99 por mês, porque a planilha deles já faz a conta e o PDF; a melhor versão alternativa fez 23.
resumo: "Reprovada: nota 22 de 35 (mínimo 25), depois da lapidação. A versão do assessor tem dinheiro de profissional no mercado (R$ 79 a R$ 180), mas só 1 de 20 compradores simulados pagaria e não há canal (Aquisição 2). Melhor versão alternativa: 23."
---

# Triagem: Lance Certo

> **Etapa:** Triagem (`/triage`, depois da lapidação) · **Resultado:** Reprovada · 2026-12-18
>
> Reprovada: nota 22 de 35 (mínimo 25), depois da lapidação. A versão do assessor tem dinheiro de profissional no mercado (R$ 79 a R$ 180), mas só 1 de 20 compradores simulados pagaria e não há canal (Aquisição 2). Melhor versão alternativa: 23.
>
> **Próximo passo:** o card espera a decisão: descartar, seguir mesmo assim ou seguir com a versão alternativa. Não há nova lapidação: ela já foi feita nesta ideia.

## Resultado
**Reprovada: nota 22 de 35 (mínimo 25).** Esta é a triagem da versão lapidada (quem paga é o assessor, R$ 99 por mês, relatório com a marca dele). Faltam 3 pontos, em Aquisição barata (2), Disposição a pagar (3), Demanda (3), Tamanho do MVP (3) e Operação enxuta (3). Os quatro itens da checagem da Triagem passam; o que reprova é a nota. Quatro versões alternativas foram testadas (`variants.md`) e a melhor fez 23. A versão anterior (comprador, R$ 39,90) tinha feito 22.

## Notas por critério
| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 3 | Sinais indiretos do problema: rodadas da Caixa de 220 e de mais de 900 imóveis ([Suno](https://www.suno.com.br/noticias/caixa-leilao-220-imoveis-descontos-70/), [Jornal Contábil](https://jornalcontabil.com.br/noticia/casa-a-venda-a-partir-de-r-35-mil-mais-de-900-imoveis-liberados-na-caixa/)), serviços de assessoria à venda ([Premium Leilões](https://hotmart.com/pt-br/marketplace/produtos/premium-leiloes-consultoria-e-assessoria-em-leiloes-investidor-profissional/R67222947H)) e reclamação de curso e acompanhamento "caro" ([Reclame Aqui](https://www.reclameaqui.com.br/smart-leiloes/servico-de-curso-e-acompanhamento-de-leilao-insatisfatorio-e-caro_uTKwVH6BSfzVYYLW/)), consultas em 2026-12-18. Não achei quantos assessores existem nem volume de busca por uma ferramenta deles. | Um número de assessores (registro de corretores que atuam em leilão) ou volume de busca por "relatório de leilão" |
| Disposição a pagar | 3 | Quatro serviços para investidor cobram de R$ 79 a R$ 180 por mês (Auket, Auctio, Leilancer, Leilão Ninja, páginas de 2026-12-17), então há concorrente cobrando por algo próximo. Pelo teste do substituto grátis, a planilha do assessor entrega a conta e o PDF; a diferença é o alerta por cliente, a tabela de ITBI e o relatório com link, e o painel não a valorizou: 1 de 20 pagaria. | Três assessores reais que usem o mês grátis com um cliente e digam o preço |
| Aquisição barata | 2 | Sem loop de assessor para assessor: o cliente final que abre o link é comprador, não assessor. Os consultores vendem no Instagram, no YouTube e na Hotmart, onde o produto é concorrente do que eles vendem. "Imóveis da Caixa em Curitiba" é quase todo do leilaoimovel.com.br ([busca de 2026-12-18](https://www.leilaoimovel.com.br/caixa/imoveis-caixa-em-curitiba-pr)), que tem páginas de bairro com "0 imóveis". O fundador não tem acesso a assessores. | Dez assessores comprometidos antes de construir, ou uma comunidade de assessores com porta aberta |
| Tamanho do MVP | 3 | Conta da `core-stack.md`: importação diária 2 + tarefa agendada 2,5 + cliente e filtros com alerta por e-mail 2,5 + conta do lance 2 + checklist do edital 1 + página pública por link 1,5 + PDF 1,5 = 13 dias. Até 15 dias vale 3. | Tirar a importação e o alerta do primeiro corte: 7 dias, nota 4 (variante `relatorio-sem-lista`) |
| Encaixe no portfólio | 4 | Stack, idiomas e cobrança do core; nenhum app do portfólio nesse mercado. | Já é o máximo enquanto o portfólio não tiver app no ar |
| Potencial de receita | 4 | R$ 99 por mês por 6 a 12 meses: de R$ 594 a R$ 1.188, ou de US$ 104 a US$ 208 (câmbio R$ 5,71 de 2026-12-09, não conferido no dia). O painel dá a mediana de "começa a ficar caro" em R$ 99 e 11 de 20 colocam o "caro" em R$ 99 ou mais. Sem prova de retenção. | Retenção medida de assessores pagantes por 3 meses |
| Operação enxuta | 3 | Com 100 assessores pagantes: importador que quebra quando a Caixa muda o formato (revisão semanal, 1 h), dúvidas de conta e de ITBI por cidade (2 a 3 h), tabela de ITBI e registro por município (1 h), cerca de 4 a 5 horas por semana. | Fonte única e estável da lista; ITBI de poucas cidades no começo |
| **Total** | **22/35** | | |

## Checagem da Triagem
- [x] Conselho: a maioria não disse "não investiria": 2 investiriam com condições, 1 não investiria; média 4,0 de 10
- [x] Concorrente cobrando ou demanda de busca: Auket, Auctio, Leilancer e Leilão Ninja, de R$ 79 a R$ 180 por mês, com fonte
- [x] MVP cabe no core em até 3 semanas: 13 dias, nota 3 (conta acima)
- [x] Área regulada: o relatório resume o edital, sem parecer; sem modelo, canal ou promessa proibidos no escopo atual

## Área regulada
Aplica-se em parte: o produto resume edital de imóvel (direito) e calcula custos.

- **OAB e parecer:** resumir o edital e calcular custo não é parecer jurídico se o produto não disser se vale comprar nem avaliar a matrícula; o escopo já deixa isso de fora. Nada no MVP indica advogado pago. A leitura vem do rascunho; não consultei fonte nova nesta etapa.
- **Responsabilidade do assessor:** o relatório sai com o nome do assessor. O produto precisa dizer em cada relatório que a conta é estimativa com os números informados, com a fonte de cada alíquota.
- **Lista da Caixa:** os termos de uso do site, atualizados em 13/09/2016, não citam raspagem ([Caixa](https://caixa.gov.br/termos-de-uso/)); isso não prova permissão, e os concorrentes importam a lista há anos. O conselho pediu plano para o caso de bloqueio.
- **O que o produto não pode prometer:** que o lance está certo, que o imóvel é seguro ou que o relatório substitui a leitura do edital e o advogado.
- **O que o MVP precisa ter:** aviso em cada relatório, fonte de cada alíquota, aviso de dado desatualizado e regra de correção quando um custo estiver errado.
- **Outros mercados:** Portugal e Espanha têm regras próprias para resumo de documento de leilão, sem fonte consultada aqui.

## Conselho
Dois membros investiriam com condições (lentes Offers, nota 4, e Product, nota 5) e um não investiria (Monopoly, nota 3). Riscos que mais de um levantou: nenhum assessor comprometido e nenhum canal até eles; nada prova que o assessor paga R$ 99 por mês; a conta errada vira culpa do assessor; o diferencial (nome e logo no relatório) é fácil de copiar. A versão que o conselho vê como mais forte é o relatório com a marca, sozinho, com a conta conferida em editais reais. As condições estão em `founder/board.md`.

## Concorrentes
Detalhe em `founder/competitors.md`. Para o assessor, o substituto é a planilha dele. Quem cobra algo próximo: Auket, Auctio, Leilancer e Leilão Ninja, de R$ 79 a R$ 180 por mês, para investidor, e o Leilão Imóvel, R$ 499,90 por relatório jurídico. Nenhum entrega relatório com a marca de quem assessora. Reclamações públicas são poucas e dispersas.

## Mercados
| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | pt | 4 serviços para investidor, 3 para comprador, 1 relatório jurídico | R$ 79 a R$ 180 por mês (US$ 13,84 a US$ 31,52) | Rodadas da Caixa de 220 a 900+ imóveis | [Suno](https://www.suno.com.br/noticias/caixa-leilao-220-imoveis-descontos-70/), 2026-12-17 |
| Portugal | pt | Nenhum agregador pago com alerta achado | Sem referência | Pouco mais de 5 mil imóveis vendidos em 2024, contra cerca de 10 mil em 2019 | [DN](https://www.dn.pt/economia/número-de-imóveis-leiloados-caiu-para-metade-desde-2019-mas-preço-médio-disparou-para-118-mil-euros), 2026-12-18 |
| Espanha | es | 7 serviços pagos; alerta grátis do BOE e da AEAT | 5 a 45 € por mês (US$ 5,73 a US$ 51,53) | Busca salva com alerta oficial | [AEAT](https://sede.agenciatributaria.gob.es/Sede/todas-noticias/2022/diciembre/1/nuevos-servicios-subastas-aeat-buscador-telefonica.html), 2026-12-17 |
| EUA | en | Foreclosure.com, PropertyRadar | US$ 39,80 a US$ 119 por mês | Concorrentes pagos | [PropertyRadar](https://www.propertyradar.com/pricing), 2026-12-17 |

O Arrematou não aparece em Portugal nem na Espanha. A brecha de Portugal não tem prova de pagamento, e o mercado perdeu metade das unidades. Sem equivalente do Pix pesando: o cartão e o MB Way cobrem Portugal.

## Compradores simulados
1 de 20 compraria (teto, não previsão): um consultor que já paga radar e refaz a conta toda vez que o edital muda. Os 19 que passaram deram dois motivos: hábito (10), porque a planilha já faz a conta e o PDF e R$ 99 fixos pesam para quem fecha poucos clientes por ano, e confiança (9), porque a conta errada sai com o nome deles e a lista da Caixa pode quebrar. O que faria virar: cobrança por cliente ativo ou por relatório, sem mensalidade (pelo menos 8 pediram), e a conta batendo com três editais que já fecharam. Faixa de preço: "barato" na mediana de R$ 44, "caro" em R$ 99 e "caro demais" em R$ 165.

## Riscos para as próximas etapas
Se a ideia seguir, o `/market` e o `/monetize` confirmam primeiro: (1) assessores reais que paguem, antes de construir; (2) um canal até eles que não seja o de quem já vende curso; (3) a conta de ITBI e registro por cidade, conferida em editais fechados; (4) cobrança por cliente ativo no lugar de mensalidade fixa.
