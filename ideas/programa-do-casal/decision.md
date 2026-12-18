---
etapa: decide
veredito: kill
nota: 24
data: 2026-12-18
motivo: sem o link de presente, que saiu do MVP porque 0 de 31 convidados compraram, a Aquisição cai para 3 e a nota fica em 24
resumo: "Reprovada: nota 24 de 35 (mínimo 25). O link de presente saiu do MVP e levou junto o ponto de Aquisição: sobra a busca, com Forbes e Casamentos.com.br na primeira página. A conta fecha (US$ 29 por casal), mas a nota não."
---

# Decisão: Prometemos

> **Etapa:** Decisão (`/decide`) · **Resultado:** Reprovada: nota 24 de 35 (mínimo 25) · 2026-12-18
>
> Reprovada: nota 24 de 35 (mínimo 25). O link de presente saiu do MVP e levou junto o ponto de Aquisição: sobra a
> busca, com Forbes e Casamentos.com.br na primeira página. A conta fecha (US$ 29 por casal), mas a nota não.
>
> **Próximo passo:** a pergunta do card: descartar ou seguir mesmo assim. Um canal com dono (cerimonialista ou site de
> casamento com acordo de indicação) traria a ideia de volta numa rodada nova.

## Resultado

**Reprovada: nota 24 de 35 (mínimo 25).** A Triagem aprovou com 25 contando 4 em Aquisição pelo link de presente: o
casal mandava o link, e padrinhos e convidados, gente que ainda não usa o produto, pagavam. O painel de 100 compradores
derrubou esse canal (0 de 31 convidados compraram; cerca de 47 dizem que presente de casamento é dinheiro ou cota), e a
Monetização o tirou do MVP com a escolha do board. Sem ele, o convite do parceiro fecha no casal e a busca de cauda longa
tem veículos grandes na primeira página. Aquisição volta a 3, e nenhum outro critério subiu para compensar.

Câmbio: US$ 1 = R$ 5,77 e € 1 = R$ 6,15 em 2026-12-16
([Brasil 61](https://brasil61.com/n/preco-do-dolar-fecha-em-r-5-77-e-euro-encerra-a-r-6-15-bras2617642)).

## Notas por critério

| Critério | Triagem | Final | O que mudou |
| --- | --- | --- | --- |
| Demanda | 4 | 4 | Somou Portugal, com 37.714 casamentos em 2025, o maior número em 15 anos ([RTP, INE](https://www.rtp.pt/noticias/pais/portugal-registou-quebra-de-casamentos-em-2024-ine_n1651216)), e a Espanha, com 175.364 em 2024 ([INE Espanha](https://www.ine.es/dyngs/Prensa/es/MNP2024.htm)). Continua sem volume de busca com fonte (`seo.md`, todos os termos "sem fonte"); é um 4 frágil, mas nada o derrubou |
| Disposição a pagar | 3 | 3 | O preço caiu de R$ 299 para R$ 199, dentro da faixa aceita no Brasil (R$ 59 a R$ 249, `founder/pricing-curve.md`), e a semana grátis responde a "quero testar antes" (cerca de 53 de 100). Mas o substituto grátis segue como a objeção mais repetida (cerca de 56 de 100, `market.md`), e o painel não é compra real. Concorrente cobra; ninguém reclama dele em português |
| Aquisição barata | 4 | 3 | O loop do link de presente saiu do MVP (`pricing.md`, modelo escolhido no board em 2026-12-18) depois de 0 de 31 convidados comprarem no painel. O convite do parceiro não chega a quem não é o casal. A busca é canal nomeado, mas a primeira página é de Forbes Brasil, Casamentos.com.br, IstoÉ e Montepio (`seo.md`), então não é "SEO fraco". Cerimonialistas e sites de casamento seguem sem aceite. O próprio `/seo` registrou que a nota fica em 3 |
| Tamanho do MVP | 4 | 4 | A página de presente (2 dias) saiu e entraram a liberação depois da semana grátis (1) e o consentimento da semana de intimidade (1): 10 dias de novo, no limite (`screens-review.md`). Escrever 36 perguntas e 6 roteiros fica fora da conta e pesa no prazo |
| Encaixe no portfólio | 4 | 4 | Stack do core, pt-br e pt-pt no core, cartão pela Stripe no Brasil e em Portugal. Pix só por convite da Stripe e MB Way indisponível para empresa no Brasil (`pricing.md`) não tiram ponto: o cartão cobra nos dois mercados |
| Potencial de receita | 3 | 3 | O preço caiu de US$ 52 para US$ 34,49 (R$ 199) no Brasil; Portugal, a € 39, dá US$ 41,57. Os dois na faixa de US$ 30 a 80. A expansão (programa do primeiro ano, pacote para cerimonialistas) não tem evidência de compra e não conta |
| Operação enxuta | 3 | 3 | Sem link de presente some o suporte a quem presenteia. Com 100 casais, sobra suporte por e-mail para convite que não chega, parceiro que não responde e pedido de apagar dados, e a revisão do conteúdo por alguém com formação antes do lançamento. Pagamento e liberação são automáticos (`kickoff.json`, fluxos). Não chega a "suporte raro" |
| **Total** | **25** | **24** | Nenhum critério em 1 |

## Checagem da Decisão

- [x] founder-plan: Not yet (não saiu Incomplete). Margem e ano 1 passam; a taxa de compra do painel, 3 de 100, fica
  abaixo da barra de 25% do `compile.py`
- [x] Margem por venda: US$ 29,17 (R$ 168) por casal, com a infra inteira paga só por este app (Vercel Pro incluída)
- [ ] Nota: 24/35, abaixo do mínimo de 25
- [ ] "Sim" de quem decide: aprovação da coluna Decisão

## Números

| | Brasil (R$ 199) | Portugal (€ 39) | Fonte |
| --- | --- | --- | --- |
| Margem por venda | US$ 29,17 (R$ 168), 85% | US$ 33,52 (R$ 193), 81% | `founder/cfo.md`, `founder/cfo-pt.md` |
| Custo fixo | US$ 41 (R$ 237) por mês: Vercel Pro US$ 20, Resend Pro US$ 20, domínio | contado no Brasil | `founder/cfo.md` |
| Ponto de equilíbrio | 1,4 casal por mês | sem custo fixo próprio | `founder/cfo.md` |
| Ano 1 | receita de US$ 6.881 (R$ 39.703), lucro de US$ 5.324 (R$ 30.719) | receita de US$ 1.671 (R$ 9.642), lucro de US$ 1.348 (R$ 7.778) | `founder/cfo.md`, `founder/cfo-pt.md` |
| Caixa antes de se pagar | US$ 275 (R$ 1.587), de volta no 4º mês | nenhum | `founder/cfo.md` |
| CAC máximo | US$ 14,50 (R$ 84) por casal | | `seo.md` |

O ritmo do ano 1 (de 3 casais no 1º mês a 30 no 12º) é estimativa; o painel dá teto, não previsão.

## Mercados

| Mercado | Papel | Receita por cliente |
| --- | --- | --- |
| Brasil | Lançamento (principal) | R$ 199, US$ 34,49 |
| Portugal | Lançamento (segundo) | € 39, US$ 41,57 |
| Espanha | Expansão, 1º | € 49 a testar, US$ 52,23 |
| México | Fora: o curso prenupcial oficial é grátis e obrigatório | |
| Inglês | Fora: Mrs & Mrs, Prepare/Enrich e Lasting já atendem | |

Fonte: `market.md` e `pricing.md`.

## Riscos

1. **Canal não provado.** É o que reprovou a ideia. O que fazer: antes de qualquer código, um acordo de indicação com um
   cerimonialista ou site de casamento (iCasei, Casar.com, Casamentos.com.br), ou o volume de busca medido numa página
   de teste no Search Console. Quando: numa rodada nova, antes da Triagem.
2. **Parceiro que não responde.** A revelação trava quando um dos dois some, e cerca de 46 de 100 compradores citam
   isso. O que fazer: piloto à mão com 10 a 20 casais medindo o aceite do convite e a conclusão da semana 1. Quando:
   junto com o teste de canal.
3. **Substituto grátis e confiança.** O ChatGPT, as listas e o curso da Igreja (cerca de 56 de 100) e o medo de guardar
   respostas íntimas num app novo (cerca de 36). O que fazer: exemplo real de um dia na página de venda, terapeuta com
   nome revisando o conteúdo, apagamento em autoatendimento. Quando: na página do teste de venda.

## Se graduar

Não gradua com este veredito. Se quem acompanha o board escolher seguir mesmo assim, o repositório sugerido é
`prometemos`, e o `/kickoff --specs` do fork recebe o `kickoff.json` (6 entidades, 4 fluxos, 11 regras, 8 telas), os
documentos gerados (`PRODUCT.md`, `DOMAIN.md`, `SCREENS.md`, `DESIGN-PROMPT.md`), a marca do `brand.md` e os preços do
`pricing.md`.

## Expansão

Em ordem de prioridade, do `pricing.md`:

1. Pacote para cerimonialistas e terapeutas: é o canal que falta à ideia, e cerca de 20 compradores dizem que a
   indicação mudaria a resposta. Nenhum cerimonialista consultado.
2. Espanha, em espanhol: o curso presencial de € 50 e a Ascension Press a US$ 52,95 cobram pelo mesmo problema.
3. Programa do primeiro ano de casados: o Paired cobra R$ 199,90 a R$ 499,90 por ano a casais em geral, mas a versão
   anual reprovou na primeira triagem.
4. Pedir o programa de presente: só depois de um casal real pedir; 0 de 31 convidados compraram no painel.

## Regra dos 90 dias

Não se aplica enquanto a ideia não gradua. Se seguir e lançar, a data-limite é 90 dias depois do lançamento: sem venda,
o app congela ou sai do ar.
