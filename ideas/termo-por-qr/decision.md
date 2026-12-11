---
etapa: decide
veredito: kill
nota: 24
data: 2026-12-11
motivo: Potencial de receita caiu de 4 para 3 com os preços escolhidos (US$ 74 por cliente no 1º ano), e 0 de 100 compradores simulados compram enquanto ninguém sabe se a vigilância aceita a ficha digital
resumo: Reprovada: nota 24 de 35 (mínimo 25). Com Solo a R$ 29 e Estúdio a R$ 39, cada cliente rende cerca de US$ 74 no 1º ano (Potencial de receita 3), e o plano de negócio sai "Ainda não": 0 de 50 compradores no Brasil.
---

# Decisão: Inkfirma (Termo por QR)

> **Etapa:** Decisão (`/decide`) · **Resultado:** Reprovada: nota 24 de 35 (mínimo 25) · 2026-12-11
>
> Reprovada: nota 24 de 35 (mínimo 25). Com Solo a R$ 29 e Estúdio a R$ 39, cada cliente rende cerca de US$ 74 no 1º ano (Potencial de receita 3), e o plano de negócio sai "Ainda não": 0 de 50 compradores no Brasil.
>
> **Próximo passo:** o board pergunta se a ideia é descartada ou segue mesmo assim para a Graduação.

## Resultado

**Reprovada: nota 24 de 35 (mínimo 25).** A triagem aprovou a ideia em 25, no limite, contando com R$ 49 por mês. O
preço que o painel aceitou e que o board escolheu tira um ponto de Potencial de receita, e nenhum outro critério
subiu para compensar.

## Notas por critério

| Critério | Triagem | Final | O que mudou |
| --- | --- | --- | --- |
| Demanda | 4 | 4 | Nada novo. O Mercado confirmou a exigência do termo no Rio, em São Paulo e no Mato Grosso e achou a regra equivalente em Aragão e Madrid. O SEO não achou volume de busca com fonte, então não sobe para 5 |
| Disposição a pagar | 2 | 2 | Ficou pior por dentro, mas não cai para 1, porque InkDesk, Tattoo Studio Pro e TatTool cobram com o termo dentro. O painel completo deu 0 de 100 compras ([`market.md`](market.md)), 83 de 100 duvidam que a vigilância aceite a ficha digital e nenhuma das condições do conselho foi cumprida ([`founder/board.md`](founder/board.md)): nenhuma resposta de vigilância, nenhum dono real consultado |
| Aquisição barata | 3 | 3 | O SEO confirmou que a primeira página de "termo de consentimento tatuagem" é de modelos (forms.app, Jotform, Tally), sem produto de estúdio, mas são domínios fortes e não há volume medido ([`seo.md`](seo.md)). As associações seguem sem número de membros. O loop da página da ficha chega ao cliente do estúdio, não ao dono. CAC máximo de US$ 23 (R$ 131) |
| Tamanho do MVP | 4 | 4 | As Telas confirmaram 9,5 dias em 8 telas, sem nada fora do core ([`screens-review.md`](screens-review.md)) |
| Encaixe no portfólio | 4 | 4 | Stack do core, pt, es e en, Stripe nos três mercados; nenhum app do portfólio no ar |
| Potencial de receita | 4 | **3** | A triagem usou R$ 49 por mês (US$ 109 no ano). O modelo escolhido no board é Solo R$ 29 e Estúdio R$ 39 ([`pricing.md`](pricing.md)). Na mistura do CFO (60% Estúdio, 40% Solo, preço médio de R$ 35) o cliente rende R$ 420 no ano, US$ 74 (PTAX de 04/12/2026, US$ 1 = R$ 5,6934). Mesmo só no plano Estúdio, o do nicho, os 30 dias de teste deixam 11 mensalidades no 1º ano: R$ 429, US$ 75; o anual sai a R$ 390, US$ 69. Os US$ 82 do Estúdio só aparecem com 12 meses pagos e sem plano anual. A expansão com evidência (plano para mais de 6 profissionais, a referência do Tattoo Studio Pro até US$ 239 por mês) fica fora do nicho de 2 a 6 escolhido no Mercado. A Espanha a € 19 renderia cerca de US$ 247 por ano, mas o Mercado não achou canal com fonte lá, e a política só conta o melhor mercado com demanda e canal |
| Operação enxuta | 4 | 4 | O fluxo do `kickoff.json` é autoatendimento: cadastro, pagamento, PDF e exportação automáticos. Ficam de 3 a 5 horas por semana de suporte sobre o texto da ficha e pedidos de dados de saúde e de menores (LGPD) |
| **Total** | **25** | **24** | Mínimo 25; nenhum critério em 1 |

**O que poderia salvar a ideia numa rodada nova** (política, seção 7):

- **Onde vende:** lançar na Espanha, a € 19 no Estúdio, se uma rodada achar um canal com fonte lá (associação de tatuadores com número de membros, ou a página de modelo oficial por comunidade). O Potencial de receita iria a 5.
- **Evidência, não variante:** uma resposta escrita de uma vigilância (Rio ou São Paulo) aceitando a ficha digital levaria Disposição a pagar a 3 e a nota a 25 no Brasil, com os preços de hoje.

## Checagem da Decisão

- [x] founder-plan: Ainda não (Not yet). A margem e o ano 1 passam; falha a taxa de compra, 0 de 50 compradores no Brasil, com barra de 25% ([`founder/business-plan.md`](founder/business-plan.md)). Não é "Incomplete": todos os números existem.
- [x] Margem por venda: US$ 5,75 (R$ 32,74) por cliente-mês, 94%, com Vercel Pro e Resend Pro no custo fixo de US$ 40 por mês.
- [ ] Nota: 24/35, abaixo do mínimo de 25.
- [ ] "Sim" de quem decide: aprovação da coluna Decisão.

## Números

Todos de [`founder/cfo.md`](founder/cfo.md) e [`pricing.md`](pricing.md), Brasil, com US$ 1 = R$ 5,6934.

| Número | Valor |
| --- | --- |
| Margem por venda | US$ 5,75 (R$ 32,74) por cliente-mês, 94% |
| Ponto de equilíbrio | 7 clientes pagantes |
| Ano 1 | receita de US$ 1.310 (R$ 7.458) e lucro operacional de US$ 746 (R$ 4.247), de 1 a 40 clientes |
| Com metade dos clientes previstos | lucro de US$ 133 (R$ 757) no ano 1; dinheiro inicial de volta no mês 11 |
| CAC máximo | US$ 23 (R$ 131), quatro meses de margem ([`seo.md`](seo.md)) |
| Caixa necessário | US$ 88 (R$ 501) |

Espanha, se for aberta ([`founder/cfo-es.md`](founder/cfo-es.md)): margem de US$ 16,88 por cliente-mês, equilíbrio com 3
clientes e ano 1 de US$ 2.120.

## Mercados

| Mercado | Papel | Receita por cliente no 1º ano |
| --- | --- | --- |
| Brasil | Lançamento | Estúdio R$ 468 (US$ 82) com 12 meses pagos; Solo R$ 348 (US$ 61); média de US$ 74 |
| Espanha | Expansão 1 | Estúdio € 228 (US$ 247); Solo € 144 (US$ 156), sem IVA |
| EUA e Austrália | Expansão 2 | Estúdio US$ 348; Solo US$ 228, preço não testado em painel |
| Reino Unido | Fora | Menor de 18 não pode ser tatuado, segundo guia de fornecedor, o que tira o fluxo do menor |

## Riscos

1. **A vigilância exigir o papel ou o livro autenticado.** É a objeção de 83 de 100 compradores e dos três membros do
   conselho, e a Lei RJ 7.970/2018 descreve livro de papel. O que fazer: antes de qualquer código, pedir por escrito à
   vigilância do Rio ou de São Paulo se a ficha assinada no celular, com PDF por cliente, atende. Quando: antes da
   Graduação, se a ideia seguir.
2. **Ninguém pagar.** 0 de 100 no painel completo e nenhum dono real consultado. O que fazer: dez conversas com donos
   de estúdio com equipe numa capital com norma lida, com a oferta de 30 dias de teste; a meta do conselho é 3 pagando
   ou reservando. Quando: nas duas primeiras semanas depois de graduar, antes de passar do MVP.
3. **Dados de saúde e de menores.** Anamnese é dado sensível (LGPD, art. 5º, II), e o menor tem regra própria (art. 14 e
   ECA Digital, não lido). O que fazer: revisão por advogado da política de privacidade e do consentimento do
   responsável. Quando: antes do primeiro cliente real.

## Se graduar

Repositório sugerido: `inkfirma`. O `/kickoff --specs` do fork recebe o [`kickoff.json`](kickoff.json) com as 6
entidades, os 4 fluxos, as 12 regras e as 8 telas, mais o `brand.md` (tema Dose) e os planos Solo e Estúdio do
`pricing.md`. A landing não pode dizer que a vigilância aceita a ficha digital nem que o produto protege de processo.

## Expansão

Do `pricing.md`, em ordem de prioridade:

1. Mercado espanhol, a € 12 e € 19: maior receita por cliente e regra equivalente por comunidade; falta canal.
2. Modelos de ficha por estado e por comunidade autônoma, condicionados a revisão jurídica.
3. Plano para equipe maior que 6 ou para mais de uma unidade.
4. Agenda ou ligação com a agenda do estúdio, que abre o mercado em inglês.

## Regra dos 90 dias

Data-limite: 90 dias depois do lançamento sem venda, o app congela ou sai do ar. Não há data de lançamento, porque a
ideia não graduou.
