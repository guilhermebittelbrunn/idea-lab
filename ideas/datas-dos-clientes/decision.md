---
etapa: decide
veredito: kill
nota: 24
data: 2026-12-23
motivo: "Tamanho do MVP caiu de 4 para 3 (12,5 dias na conta refeita, contra 8,5 na triagem) e Disposição a pagar segue em 2, com 2 de 50 compradores simulados no Brasil"
resumo: "Reprovada: nota 24 de 35 (mínimo 25). O MVP desenhado soma 12,5 dias, não 8,5, e tira o ponto que segurava a ideia. A margem é boa (US$ 7,37 por mês), mas só 2 de 50 corretores simulados comprariam."
---

# Decisão: Constaviso (Datas dos Clientes)

> **Etapa:** Decisão (`/decide`) · **Resultado:** Reprovada: nota 24 de 35 (mínimo 25) · 2026-12-23
>
> Reprovada: nota 24 de 35 (mínimo 25). O MVP desenhado soma 12,5 dias, não 8,5, e tira o ponto que segurava a ideia. A margem é boa (US$ 7,37 por mês), mas só 2 de 50 corretores simulados comprariam.
>
> **Próximo passo:** o board pergunta se a ideia é descartada ou segue mesmo assim para a Graduação.

## Resultado

**Reprovada: nota 24 de 35 (mínimo 25).** A triagem aprovou no limite, e as telas mostraram um produto maior do que o estimado. Nenhum outro critério subiu para compensar.

A diferença é de um ponto e depende de como se contam os dias. As Telas chegaram a 10 dias, o teto da nota 4, e pediram que esta etapa conferisse a conta. A conferência está abaixo.

## Notas por critério

| Critério | Triagem | Final | O que mudou |
| --- | --- | --- | --- |
| Demanda | 4 | 4 | A assistência na renovação segue entre as atribuições do corretor (Lei 14.430/22, [`triage.md`](triage.md)). Há dois sinais contra: quase nenhum termo do corretor tem sugestão de busca, e o art. 53 da Lei 15.040/24 dá à seguradora um dever de aviso em parte das renovações automáticas ([`seo.md`](seo.md)). Por isso não sobe |
| Disposição a pagar | 2 | 2 | 2 de 50 comprariam no Brasil e 0 de 50 na Espanha; 31 dos 48 que recusaram no Brasil citam o hábito da planilha e do WhatsApp ([painel](founder/panel/results.md)). O registro é a diferença para o Brevo e o Agendor grátis, mas segue sem parecer e sem corretor pagante. Não cai para 1 porque há sistemas pagos que cobrem a renovação |
| Aquisição barata | 3 | 3 | O canal tem nome (grupo do CQCS, contato direto, cauda longa), sem contato feito. CAC máximo de US$ 44 (R$ 255) no mensal ([`seo.md`](seo.md)) |
| Tamanho do MVP | 4 | **3** | 12,5 dias na conta refeita, contra 8,5 na triagem e 10 nas Telas |
| Encaixe no portfólio | 4 | 4 | Stack, idioma e cobrança do core; nenhum app do portfólio no ar |
| Potencial de receita | 4 | 4 | US$ 93 (R$ 539) no mensal, com o mês grátis, e US$ 85 (R$ 490) no anual ([`pricing.md`](pricing.md)). Passa dos US$ 80 com pouca folga. A Expansão não entrou na conta, porque ninguém comprou nada dela |
| Operação enxuta | 4 | 4 | O fluxo do [`kickoff.json`](kickoff.json) é de autoatendimento. Restam planilhas com problema, e-mails devolvidos e pedidos de exclusão, estimados na triagem em 2 a 3 horas por semana |
| **Total** | **25** | **24** | Mínimo 25; nenhum critério em 1 |

### Conta do Tamanho do MVP

Faixas da [`core-stack.md`](../../.claude/core-stack.md), aplicadas ao que as Telas desenharam:

| Item | Telas | Decisão | Por que mudou |
| --- | --- | --- | --- |
| Importar planilha, apólices e página do aviso | 4,5 | 4,5 | |
| Tarefa agendada das 8h | 2,5 | 2,5 | |
| E-mail, lista do dia, descadastro e CSV | 2 | 2 | |
| Registro: entidade própria, com lista, filtro e somente leitura | 0,5 | 1 | A tabela pede de 1 a 2 dias por recurso; usei o mínimo |
| Seu aviso: entidade própria, com logo e prévia do e-mail | 0,5 | 1 | Idem |
| Renovar e arquivar, com os três avisos recontados para a data nova | dentro de Apólices | 1 | Regra com estado, de 1 a 3 dias; usei o mínimo |
| Receber a devolução de e-mail do Resend | não contado | 0,5 | O registro mostra "e-mail devolvido", e a documentação copiada do core não cita esse retorno. Estimativa minha, sem linha na tabela |
| **Total** | **10** | **12,5** | Nota 3: de 10 a 15 dias |

Só levar Registro e Seu aviso ao mínimo da tabela já dá 11 dias. A nota cai mesmo sem os outros dois itens. As páginas de SEO da landing também ficaram fora da soma.

### O que poderia salvar a ideia numa rodada nova

- **O que soma (política, seção 7):** um MVP menor. Tirar a tela Seu aviso, a exportação e o retorno de devolução economiza 2 dias e leva a conta a 10,5; falta ainda outro corte, como a página pública do aviso (1,5). Isso devolveria o ponto, mas também tira parte do registro, que é o que os dois compradores valorizaram.
- **Evidência:** três corretores com pré-pagamento, ou um parecer sobre o valor do registro, poderiam levar Disposição a pagar a 3. Com os outros critérios iguais, a nota iria a 25 sem cortar o produto.

O segundo caminho responde à dúvida principal. O primeiro só recupera a nota.

## Checagem da Decisão

- [x] founder-plan: Ainda não (Not yet). Margem e ano 1 passam; a compra no painel falha, com 4% contra a barra de 25% ([`founder/business-plan.md`](founder/business-plan.md))
- [x] Margem por venda: US$ 7,37 (R$ 42,52) por corretor por mês; Vercel Pro e Resend Pro, US$ 40 por mês, são pagos por 6 corretores
- [ ] Nota: 24/35, abaixo do mínimo de 25
- [ ] "Sim" de quem decide: aprovação da coluna Decisão

## Números

Câmbio de R$ 5,77 por US$ 1, o do `pricing.md`.

| Número | Valor | Fonte |
| --- | --- | --- |
| Margem por venda | US$ 7,37 (R$ 42,52) por mês no mensal; US$ 6,18 (R$ 35,66) no anual | [`cfo.md`](founder/cfo.md), [`cfo-anual.md`](founder/cfo-anual.md) |
| Ponto de equilíbrio | 6 pagantes no mensal; 7 se todos forem anuais | idem |
| Ano 1 | Receita de US$ 1.367 (R$ 7.888) e lucro operacional de US$ 707 (R$ 4.079), com 30 pagantes no mês 12 | [`cfo.md`](founder/cfo.md) |
| Caixa necessário | US$ 91 (R$ 525) | [`cfo.md`](founder/cfo.md) |
| CAC máximo | US$ 44 (R$ 255) no mensal; US$ 37 (R$ 214) no anual | [`seo.md`](seo.md) |

A rampa de 30 pagantes não tem canal testado. O lucro também não desconta as horas de desenvolvimento.

## Mercados

| Ordem | Mercado | Receita por cliente no 1º ano |
| --- | --- | --- |
| Lançamento | Brasil | US$ 93 (R$ 539) no mensal com teste; US$ 85 (R$ 490) no anual |
| Expansão, 1ª | Espanha, só se o Brasil provar venda | US$ 118 (R$ 679) com 12 meses a € 9; 0 de 50 comprariam |
| Expansão, 2ª | Portugal | Sem preço definido |

México, o resto da América Latina e os países de língua inglesa ficaram fora no [`market.md`](market.md).

## Riscos

1. **O corretor não pagar por e-mail.** Cerca de 27 de 50 dizem que o segurado responde no WhatsApp. O que fazer: 10 conversas com corretores e 3 pré-pagamentos. Quando: antes de qualquer código.
2. **O registro não valer como prova.** Era o motivo de compra dos dois que comprariam. O que fazer: pedir um parecer curto a um advogado de seguros ou ao Sincor. Quando: antes de publicar a landing, que até lá só fala em "registro de cada aviso enviado".
3. **Não chegar aos corretores.** Quem fundou não tem acesso a eles, e 30 pagantes pedem uns 750 corretores alcançados na taxa do painel. O que fazer: perguntar ao CQCS as regras de divulgação do grupo e buscar um parceiro. Quando: junto com as 10 conversas.

## Se graduar

Só vale com "Seguir mesmo assim". Repositório sugerido: `constaviso`. O `/kickoff --specs` do fork recebe o [`kickoff.json`](kickoff.json), com 3 entidades, 5 fluxos e 8 telas, a marca do [`brand.md`](brand.md) e os planos do [`pricing.md`](pricing.md). Antes, falta conferir o nome à mão no TMview, na WIPO e no Instagram.

## Expansão

Do `pricing.md`, em ordem de prioridade:

1. Aviso direto pelo WhatsApp do segurado, pago por crédito: 20 de 50 pedem. Depende da API paga, fora do core.
2. Importar do sistema de gestão: cerca de 25 de 50 reclamam de subir a planilha de novo.
3. Plano Corretora, até 3 usuários.
4. Espanha, a € 9 por mês, depois de o Brasil provar venda.

## Regra dos 90 dias

Data-limite: 90 dias depois do lançamento sem venda, o app congela ou sai do ar. Não há data de lançamento, porque a ideia não graduou.
