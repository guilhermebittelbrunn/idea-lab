---
etapa: triage
veredito: kill
nota: 22
data: 2026-12-17
motivo: O Arrematou entrega de graça alerta, calculadora com teto de lance e a Caixa; 0 de 20 compradores simulados pagariam R$ 39,90 e nenhuma das cinco versões alternativas passou de 23.
resumo: "Reprovada: nota 22 de 35 (mínimo 25). O plano grátis do Arrematou já entrega alerta, conta do lance e a Caixa (Disposição a pagar 2), e a ideia não tem canal (Aquisição 2). Melhor versão alternativa: 23."
---

# Triagem: Lance Certo

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-17
>
> Reprovada: nota 22 de 35 (mínimo 25). O plano grátis do Arrematou já entrega alerta, conta do lance e a Caixa (Disposição a pagar 2), e a ideia não tem canal (Aquisição 2). Melhor versão alternativa: 23.
>
> **Próximo passo:** o card espera a decisão: descartar, ajustar a ideia para tentar passar, seguir mesmo assim ou seguir com a versão alternativa.

## Resultado
**Reprovada: nota 22 de 35 (mínimo 25).** Faltam 3 pontos, em Disposição a pagar (2), Aquisição barata (2) e Operação enxuta (3). Os quatro itens da checagem da Triagem passam; o que reprova é a nota. Cinco versões alternativas foram testadas (`variants.md`) e a melhor fez 23.

## Notas por critério
| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 4 | Rodadas da Caixa de 220 e de mais de 900 imóveis ([Suno](https://www.suno.com.br/noticias/caixa-leilao-220-imoveis-descontos-70/), [Jornal Contábil](https://jornalcontabil.com.br/noticia/casa-a-venda-a-partir-de-r-35-mil-mais-de-900-imoveis-liberados-na-caixa/)); pelo menos 9 serviços pagos no Brasil, 7 na Espanha e 2 nos EUA; reclamações no Reclame Aqui de arrematantes (consulta em 2026-12-17). Sem volume de busca com fonte. | Volume de busca com número para "imóveis da Caixa" |
| Disposição a pagar | 2 | O Arrematou grátis tem alerta por e-mail, calculadora com teto de lance e a Caixa ([arrematou.com](https://arrematou.com/)); o Aqui Leilão cobra R$ 29,90 ([aquileilao.com.br](https://aquileilao.com.br/assine)). A diferença proposta (texto para iniciante) é conteúdo. Pelo teste do substituto grátis, o teto é 2. No painel, 0 de 20 compram. | Mostrar um erro de conta que o Arrematou grátis não pega, em imóveis reais; ou um segmento que pague e não tenha o grátis |
| Aquisição barata | 2 | Sem loop. O leilaoimovel.com.br já tem páginas da Caixa por cidade; as comunidades vendem o próprio radar na Hotmart; o fundador não tem acesso a um nicho. SEO por cidade é um canal nomeado mas disputado, e a primeira página é de quem já vende. | Quem ocupa a primeira página de "imóveis da Caixa em <cidade>" ser fraco, medido; ou assessores comprometidos antes de construir |
| Tamanho do MVP | 4 | Conta da `core-stack.md`: importação diária da lista (1 a 2 dias) + tarefa agendada (2 a 3) + filtros e alerta por e-mail, com o template (1 a 1,5) + regra de negócio da conta do lance (1 a 3) + checklist do edital (1 a 3) = 9 dias de pedido, de 6 a 12 pela faixa. Até 10 dias vale 4. O item de risco é o formato da lista da Caixa mudar. | Cortar o checklist do edital do primeiro corte: 6 dias, nota 5 |
| Encaixe no portfólio | 4 | Stack do core, pt-br, es e en no core, cobrança pela Stripe com cartão e Pix; nenhum app do portfólio no mesmo mercado | Já é o máximo enquanto o portfólio não tiver app no ar |
| Potencial de receita | 3 | R$ 39,90 por mês por 6 a 12 meses, de US$ 42 a US$ 84 no primeiro ano (câmbio R$ 5,71 do rascunho, de 2026-12-09, não conferido no dia). A faixa fica em 3. A expansão (investidor que volta) não tem evidência. | Preço de R$ 99 aceito por um assessor, com retenção medida |
| Operação enxuta | 3 | Com 100 pagantes: importador quebra quando a Caixa muda o formato (revisão semanal, 1 h), dúvidas de custo e de ITBI por cidade (2 a 3 h), tabela de ITBI e de registro por município a manter (1 h). Cerca de 4 a 5 horas por semana. | Fonte única e estável da lista; ITBI de poucas cidades no começo |
| **Total** | **22/35** | | |

## Checagem da Triagem
- [x] Conselho: a maioria não disse "não investiria": 2 investiriam com condições, 1 não investiria; média 4,0 de 10
- [x] Concorrente cobrando ou demanda de busca: o Aqui Leilão (R$ 29,90) e mais 8 serviços no Brasil, com fonte
- [x] MVP cabe no core em até 3 semanas: 9 dias, nota 4 (conta acima)
- [x] Área regulada: o checklist resume o edital, sem parecer; sem modelo, canal ou promessa proibidos no escopo atual

## Área regulada
Aplica-se em parte: o produto resume edital de imóvel (direito) e calcula custos que o comprador informa.

- **OAB e parecer:** resumir o edital e calcular custo não é parecer jurídico se o produto não disser se vale comprar nem avaliar a matrícula; o rascunho já deixa isso de fora. A regra da OAB sobre captação de clientela vale se o produto indicar advogado mediante pagamento. Nada no MVP indica advogado pago. Sem fonte nova consultada nesta etapa: a leitura é a do rascunho, de 2026-12-17.
- **Lista da Caixa:** a busca de 2026-12-17 não achou termos que proíbam a raspagem. Os termos de uso do site, com última atualização em 13/09/2016, tratam de garantias e responsabilidade e não citam raspagem ([Caixa](https://caixa.gov.br/termos-de-uso/)). Isso não prova permissão. Os concorrentes importam a lista há anos, e há um robô público no [Apify](https://apify.com/leadercorp/caixa-leiloes-scraper.md).
- **O que o produto não pode prometer:** que o lance está certo, que o imóvel é seguro ou que o resumo substitui a leitura do edital e do advogado.
- **O que o MVP precisa ter:** aviso em cada conta e em cada checklist, fonte de cada alíquota, e uma regra de correção quando um custo estiver errado (condição do conselho).
- **Outros mercados:** na Espanha e em Portugal o resumo de documento de leilão tem regras próprias de cada país e sem fonte consultada aqui.

## Conselho
Dois membros investiriam com condições (lentes Offers, nota 4, e Product, nota 5) e um não investiria (Monopoly, nota 3). Os riscos que mais de um levantou: o Arrematou grátis entrega o núcleo, nada impede a cópia (lista pública, conta aritmética, texto), e não há canal nem acesso a uma comunidade de leilão. As condições estão em `founder/board.md`; a mais cobrada é provar com compradores reais o que o grátis não entrega. A versão mais forte que o conselho vê é um passe por período, ligado a um imóvel escolhido, com a conta provada em casos reais e garantia.

## Concorrentes
Detalhe em `founder/competitors.md`. Quem cobra: Aqui Leilão R$ 29,90, Arrematou Pro R$ 47, Leilão Index R$ 39, Auctio, Auket, Leilancer e Leilão Ninja de R$ 79 a R$ 150 (e até R$ 499), Leilão Imóvel R$ 499,90 por relatório jurídico. Grátis: busca da Caixa, Arrematou, Leilão Index (3 alertas). Reclamações públicas são poucas e dispersas; as que aparecem são de arrematantes que pagaram dívida de condomínio anterior.

## Mercados
| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | pt | 9 serviços pagos, 3 grátis | R$ 29,90 a R$ 150 por mês (US$ 5,24 a US$ 26,27) | Rodadas da Caixa de 220 a 900+ imóveis | [Suno](https://www.suno.com.br/noticias/caixa-leilao-220-imoveis-descontos-70/), 2026-12-17 |
| Portugal | pt | Nenhum agregador pago com alerta achado | Sem referência | 404 milhões de euros em vendas em 2025; unidades pela metade desde 2019 | [Idealista](https://www.idealista.pt/news/taxonomy/term/13233), [DN](https://www.dn.pt/economia/número-de-imóveis-leiloados-caiu-para-metade-desde-2019-mas-preço-médio-disparou-para-118-mil-euros), 2026-12-17 |
| Espanha | es | 7 serviços pagos; alerta grátis do BOE e da AEAT | 5 a 45 €/mês (US$ 5,73 a US$ 51,53) | Busca salva com alerta oficial | [AEAT](https://sede.agenciatributaria.gob.es/Sede/ayuda/consultas-informaticas/aplicaciones-moviles-aeat-ayuda-tecnica/gestiones-disponibles-app-agencia-tributaria/otras-gestiones-suscripciones-buscador-inmuebles-subastas.html), 2026-12-17 |
| EUA | en | Foreclosure.com, PropertyRadar, Auction.com | US$ 30 a US$ 119 por mês | Concorrentes pagos | [PropertyRadar](https://www.propertyradar.com/pricing), 2026-12-17 |

Onde o concorrente principal não atua: o Arrematou não aparece em Portugal nem na Espanha, e a busca de hoje não achou agregador pago com alerta para o e-leilões e as Finanças. Isso abre uma brecha, mas sem prova de que alguém pague: o e-leilões é grátis para licitar, o mercado perdeu metade das unidades desde 2019 e não achei volume de busca. O equivalente do Pix não pesa aqui; o cartão e o MB Way cobrem Portugal. Na Espanha o BOE avisa de graça e há sete serviços, então o mercado está cheio em outro idioma.

## Compradores simulados
0 de 20 comprariam (teto, não previsão). Objeções: preço, para quem ainda não comprou nada (8), já tem a planilha do curso (5), medo de a conta errar o ITBI da cidade ou uma dívida do edital (5) e o grátis já basta (2). O que faria virar: teste grátis de 30 dias com a conta num imóvel real, preço perto de R$ 19, passe só no mês da disputa, fonte de cada alíquota e garantia se a conta estiver errada.

## Riscos para as próximas etapas
Se a ideia seguir, o `/market` e o `/monetize` confirmam primeiro: (1) alguém paga pelo que o Arrematou grátis não faz; (2) um canal que não seja a primeira página de quem já vende; (3) a conta de ITBI e registro por cidade com fonte; (4) um passe por período no lugar da assinatura mensal.
