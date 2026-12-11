---
etapa: decide
veredito: kill
variante: ingles-primeiro
nota: 23
data: 2026-12-11
motivo: o plano de equipe, que sustentava a Receita em 4, teve 1 comprador em 50, e a automação dele já existe em apps do Slack e no Gusto; sem ele a receita por cliente é de US$ 14 a 25 (Receita 2) e a nota cai para 23/35.
resumo: Reprovada, nota 23 de 35 (mínimo 25). O avulso de US$ 7 tem comprador, mas rende US$ 14 a 25 por cliente no ano; o plano de equipe de US$ 149 teve 1 comprador em 50 simulados. O plano de negócio sai Not yet (20% compram).
---

# Decisão: Ovacio (Mural Coletivo)

> **Etapa:** Decisão (`/decide`) · **Resultado:** Reprovada: nota 23 de 35 (mínimo 25) · 2026-12-11
>
> Reprovada, nota 23 de 35 (mínimo 25). O avulso de US$ 7 tem comprador, mas rende US$ 14 a 25 por cliente no ano; o plano de equipe de US$ 149 teve 1 comprador em 50 simulados. O plano de negócio sai Not yet (20% compram).
>
> **Próximo passo:** quem acompanha o board escolhe entre descartar a ideia e seguir mesmo assim. A recomendação é descartar.

## Resultado

**Reprovada: nota 23 de 35 (mínimo 25).** A versão "inglês primeiro" passou na Triagem com 25, no corte, sob a
condição de o Mercado e a Monetização mostrarem comprador para o plano de equipe. Isso não aconteceu: o painel deu 1
comprador em 50, e o SEO achou a mesma automação de aniversários em apps do Slack e no Gusto. A Receita volta para a
parte provada, o avulso, e a ideia fica dois pontos abaixo do corte.

## Notas por critério

| Critério | Triagem | Final | O que mudou |
| --- | ---: | ---: | --- |
| Demanda | 4 | 4 | Nada. Kudoboard com mais de 700 avaliações no Capterra e cerca de 1.015 na G2, GroupGreeting com 1.314 na G2 (`triage.md`, consulta em 2026-12-10). Nenhuma etapa achou volume de busca com fonte. |
| Disposição a pagar | 4 | 4 | Fica, pelo avulso: Kudoboard cobra de US$ 5,99 a 19,99 por mural e GroupGreeting US$ 5,99 depois da alta de agosto de 2026, com reclamação de preço ([PricingSaaS](https://pricingsaas.com/companies/groupgreeting/diffs/2026W34), consulta em 2026-12-10, em `pricing.md`). O que enfraqueceu foi a parte da equipe: HuddleCard, BirthdayBot e o Gusto já criam o cartão de aniversário sozinhos (`seo.md`), e 38 de 50 compradores fazem o cartão de graça (`market.md`). Por isso a nota não sobe para 5. |
| Aquisição barata | 3 | 3 | Confirmada pelo SEO: a primeira página de "group card for coworker leaving" é de Kudoboard, Thankbox, GreetPool e GroupTogether. Sobram o loop do mural (sem taxa de conversão medida), G2, Capterra e a página "Kudoboard alternative". CAC máximo de US$ 4 (R$ 22) no avulso. |
| Tamanho do MVP | 3 | 3 | O `/screens` refez a conta com 8 telas: 14 dias, contra 13 na Triagem. Continua dentro das 3 semanas. |
| Encaixe no portfólio | 4 | 4 | Nada. Stack do core, inglês, cartão pela Stripe nos EUA e no Canadá, nenhum app do portfólio no mesmo mercado. |
| Potencial de receita | 4 | **2** | A Triagem deu 4 contando o plano de equipe de US$ 149 por ano. O painel do `/market` teve 1 comprador desse plano em 50 em inglês (e 1 em 50 em português), e o `pricing.md` pedia baixar para 2 sem comprador de equipe. Nenhuma pré-venda ou lista de espera foi feita, e a automação, que justificava o plano, já existe em apps do Slack e no Gusto. A receita provada é o avulso: US$ 14 (R$ 78) com dois murais no ano, ou US$ 25 (R$ 139) no pacote de 5. As duas ficam abaixo de US$ 30, nota 2. Câmbio de R$ 5,54 por dólar (PTAX de 27/11/2026, em `pricing.md`). |
| Operação enxuta | 3 | 3 | O fluxo do `kickoff.json` deixa a moderação com o organizador, cobra pela Stripe e apaga os dados depois da entrega. Ainda sobram suporte de planilha com erro, e-mail que cai no spam e pedidos de remoção de dados: de 3 a 4 horas por semana com 100 clientes, como na Triagem. |
| **Total** | **25** | **23** | |

Nenhum critério ficou em 1.

**O eixo que poderia salvar a ideia numa rodada nova** (política, seção 7): **quem paga**, com evidência real. Uma
lista de espera de dez pessoas de People Ops ou uma pré-venda paga do plano de equipe devolveria a Receita a 4 e a
nota a 25. Sem isso, o eixo **onde vende** (português e espanhol, onde ninguém vende o cartão em grupo) já foi
testado na Triagem e tirou 23, pelo ticket baixo.

## Checagem da Decisão

- [x] founder-plan: Not yet (não é Incomplete; falha só o painel, com 10 de 50 compradores, 20% contra a barra de 25%)
- [x] Margem por venda: US$ 16,84 (R$ 93) no mix e US$ 6,45 (R$ 36) no avulso sozinho, com os US$ 42 por mês de infra, Vercel Pro incluída
- [ ] Nota: 23/35, abaixo do corte de 25
- [ ] "Sim" de quem decide: aprovação da coluna Decisão

O `business-plan.md` lista como não feitas as seções de preço, marca, operação e lançamento do pacote `founder-*`. A
curva de preço existe por idioma (`founder/pricing-curve-en.md` e `pricing-curve-pt.md`) e a marca está no
`brand.md`. Operação e a parte física do lançamento não se aplicam a software (política, seção 4).

## Números

| Número | US$ | R$ | Fonte |
| --- | ---: | ---: | --- |
| Contribuição por venda, mix (75% avulso, 20% pacote, 5% equipe) | 16,84 | 93,29 | `founder/cfo.md` |
| Contribuição por venda, só avulso | 6,45 | 35,73 | `seo.md` |
| Custo fixo por mês | 42 | 232,68 | `founder/cfo.md` |
| Ponto de equilíbrio | 2,5 vendas por mês | | `pricing.md` |
| Lucro no ano 1, mix | 2.856 sobre 3.531 de receita | 15.822 sobre 19.562 | `founder/cfo.md` |
| Lucro no ano 1, só avulso | 721 | 3.994 | `founder/cfo.md` |
| CAC máximo, avulso | 4 | 22 | `seo.md` |
| CAC máximo, equipe | 48 | 266 | `seo.md` |

O lucro de US$ 2.856 depende de 5% das vendas serem do plano de equipe, que não teve comprador. O número que se
sustenta com o que foi provado é o de US$ 721 no ano.

## Mercados

| Mercado | Papel | Receita por cliente no 1º ano (US$) |
| --- | --- | --- |
| EUA | Lançamento | 14 no avulso (2 murais), 25 no pacote, 149 no plano de equipe |
| Canadá | Lançamento | cerca de 14, 24,47 e 146,15 (C$ 9,99, C$ 34,99 e C$ 209) |
| Reino Unido | Expansão 1 | cerca de 14,50, 25,13 e 157,41 (£ 5,49, £ 19 e £ 119) |
| Austrália | Expansão 2 | cerca de 10,80, 19,64 e 134,78 (A$ 7,99, A$ 29 e A$ 199) |
| Brasil | Expansão 3 | cerca de 6,86, 12,45 e 106,50 (R$ 19, R$ 69 e R$ 590) |
| Portugal | Expansão 4 | € 4,99 e € 99, sem conversão |
| México e Espanha | Expansão 5 | sem preço |

Ordem e motivos no `market.md`; preços no `pricing.md`.

## Riscos

1. **Plano de equipe sem comprador.** É o que decide se o ano 1 fica em US$ 2.856 ou em US$ 721. O que fazer: antes de
   qualquer código, uma lista de espera ou uma pré-venda com People Ops de verdade. Quando: na próxima rodada, se a
   ideia voltar.
2. **A automação não é diferencial.** HuddleCard, BirthdayBot e Celebrations by Airspeed, no Slack, e o Gusto já criam
   o cartão de aniversário. O que fazer: conferir na página oficial do HuddleCard o que o plano grátis inclui (as
   listagens se contradizem) e achar outro motivo para o RH trocar. Quando: antes de reabrir.
3. **Substituto grátis no avulso.** 38 de 50 compradores fazem o cartão no Slack, no Google Slides ou no Padlet. O que
   fazer: só o lançamento mede quantos organizadores passam de 10 recados e pagam US$ 7. Quando: se a ideia seguir,
   nos 90 dias depois do lançamento.

## Se graduar

Só vale se quem acompanha escolher "Seguir mesmo assim". O repositório seria `ovacio`, e o `/kickoff --specs` do fork
receberia o `kickoff.json` com as 8 telas e o domínio, os documentos gerados (`PRODUCT.md`, `DOMAIN.md`, `SCREENS.md`,
`DESIGN-PROMPT.md`), o `brand.md` e a pasta `founder/`. O Produto do conselho recomendou construir primeiro o avulso
com uma revelação muito boa e deixar a importação de planilha e a criação automática para depois de a pré-venda dar
sinal. Isso tira uns 3,5 dias do MVP.

## Expansão

Em ordem de prioridade, do `pricing.md`:

1. Plano de equipe, se a pré-venda der sinal; depois, o plano Empresa, acima de 100 pessoas.
2. Mural de homenagem póstuma com prazo maior (o Kudoboard vende o Memorial Board a US$ 99).
3. Integração com Slack e Teams, que é onde estão os concorrentes da automação.
4. Logo da empresa e criação em massa.
5. Ocasião pessoal (aniversário de amigo, casamento), sem número próprio.

## Regra dos 90 dias

Se não houver venda 90 dias depois do lançamento, o app congela ou sai do ar, e o motivo vira regra na política.
