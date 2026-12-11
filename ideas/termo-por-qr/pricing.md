---
etapa: monetize
veredito: continue
data: 2026-12-11
resumo: Aprovada: assinatura em dois planos, Solo a R$ 29 e Estúdio a R$ 39 por mês (US$ 61 e US$ 82 no 1º ano). Cada mês deixa US$ 5,75 (94%) e o equilíbrio é de 7 clientes. Falta escolher o modelo de cobrança.
---

# Monetização: Termo por QR

> **Etapa:** Monetização (`/monetize`) · **Resultado:** Aprovada · 2026-12-11
>
> Aprovada: assinatura em dois planos, Solo a R$ 29 e Estúdio a R$ 39 por mês (US$ 61 e US$ 82 no 1º ano). Cada mês deixa US$ 5,75 (94%) e o equilíbrio é de 7 clientes. Falta escolher o modelo de cobrança.
>
> **Próximo passo:** escolher o modelo de cobrança no board. A recomendação é a assinatura por tamanho do estúdio; com a resposta, os planos fecham e o SEO usa o preço na página de preços.

## Modelo de cobrança

Recomendado: **assinatura mensal por tamanho do estúdio**, com plano anual de dez mensalidades. O Solo cobra R$ 29
por mês do tatuador que trabalha sozinho, e o Estúdio cobra R$ 39 de quem tem de 2 a 6 profissionais. Esse modelo
põe cada grupo abaixo da mediana de "caro" que ele mesmo deu no painel completo (R$ 30 para o solo, R$ 40 para o
estúdio com equipe), é o que os concorrentes de estúdio fazem e acompanha o custo, que continua enquanto a ficha
fica guardada por 3 anos.

A escolha final está em aberto no board (pergunta "Modelo de cobrança"). Os números abaixo usam a recomendação.

## Modelos comparados

Receita por cliente no 1º ano, no Brasil, com US$ 1 = R$ 5,6934 (PTAX de 04/12/2026).

| Modelo | Quem paga | Receita por cliente no 1º ano | Referência |
| --- | --- | --- | --- |
| Assinatura por tamanho: Solo R$ 29 e Estúdio R$ 39 por mês (recomendado) | Dono do estúdio; o solo paga menos | Estúdio R$ 468 (US$ 82); Solo R$ 348 (US$ 61); no anual, R$ 390 (US$ 69) e R$ 290 (US$ 51) | O Tattoo Studio Pro cobra de US$ 29 a US$ 239 por mês conforme a equipe ([Capterra](https://www.capterra.com/p/186802/TattooPro/)) |
| Assinatura única de R$ 49 por mês, a do rascunho | Dono do estúdio | R$ 588 (US$ 103) | InkDesk a partir de US$ 35, TatTool a partir de US$ 49 ([Capterra](https://www.capterra.com/p/10039007/InkDesk/), [GetApp](https://www.getapp.com/all-software/a/tattool/)). No painel, 29 de 50 compradores brasileiros põem R$ 49 no "caro demais" |
| Pacote de fichas: 100 fichas assinadas por R$ 35, válidas por 12 meses | Dono do estúdio, conforme o movimento | Estúdio com 120 clientes por mês: 15 pacotes, R$ 525 (US$ 92). Estúdio com 30 por mês: 4 pacotes, R$ 140 (US$ 25) | O Smartwaiver cobra por termo novo assinado acima da franquia ([Software Advice](https://www.softwareadvice.com/cms/smartwaiver-profile/)) |
| Grátis até 15 fichas por mês e Estúdio a R$ 39 acima disso | Só quem passa da franquia | R$ 468 (US$ 82) por pagante; a maioria dos solos fica no grátis | O Jotform grátis para em 10 documentos assinados por mês ([Jotform](https://www.jotform.com/answers/40282401-signature-limit-on-starter-plan)) |
| Licença única de R$ 290 | Dono do estúdio, uma vez | R$ 290 (US$ 51) e zero depois | Fichas prontas vendidas uma vez no Hotmart (`market.md`). Descartado: a guarda de 3 anos tem custo todo mês e ninguém paga por ela depois da compra |

O pacote de fichas acompanha o movimento, mas o estúdio pequeno rende abaixo de US$ 30 por ano, e o MEI que
"conta cada real" (6 de 50 no painel) não sabe quanto vai pagar no mês. O grátis com franquia derruba a objeção de
confiança, porque o dono testa antes de pagar, mas a ficha arquivada continua custando, e o solo, que é quase metade
do mercado, quase não paga. O teste de 30 dias que o core já tem (`isTrialEligible`) cumpre o papel do grátis sem
deixar uma base que não paga.

**Potencial de receita (revisão, informativa; quem dá a nota é o `/decide`):** no plano Estúdio, que é o do nicho
de lançamento, US$ 82 por cliente no 1º ano, nota 4 por US$ 2. Na média de 60% Estúdio e 40% Solo, US$ 74, nota
3, o que levaria a ideia de 25 para 24 de 35. A expansão com evidência (plano para equipes maiores) é o que segura
o 4.

## Planos

Estes planos valem para a recomendação e fecham com a resposta do board. As bonificações respondem às objeções do
painel completo (`market.md`).

| Plano | O que inclui | Para quem |
| --- | --- | --- |
| Solo, R$ 29 por mês ou R$ 290 por ano | 1 profissional, fichas ilimitadas, QR e modo tablet no balcão, fluxo do menor com o responsável por link, PDF por cliente, busca e exportação, guarda de 3 anos | Tatuador, perfurador ou micropigmentadora que trabalha sozinho |
| Estúdio, R$ 39 por mês ou R$ 390 por ano | Tudo do Solo, até 6 profissionais com acesso próprio, campos de tinta e lote por profissional | Estúdio com equipe de 2 a 6, o nicho de lançamento |
| Todos os planos | 30 dias de teste sem cobrança; ficha inicial de exemplo para editar; placa do QR em PDF para imprimir; PDF de cada ficha pronto para quem a vigilância obrigar a manter papel; exportação de tudo a qualquer hora | Responde a "a vigilância pode exigir papel" (83 de 100 compradores) e a "não passo dado de cliente a um app novo" (23 de 100) |

A promessa da oferta: a ficha de cada cliente, assinada no celular, guardada e achada em segundos quando o fiscal
pedir. O texto não diz que a vigilância aceita a ficha digital nem que o produto protege de processo (`triage.md`,
área regulada).

## Preço por mercado

Câmbio: US$ 1 = R$ 5,6934 e € 1 = US$ 1,0842 (PTAX de 04/12/2026,
[Portal de Finanças](https://www.portaldefinancas.com/cambio/ptax/2026)).

| Mercado | Moeda | Preço | Em US$ | Concorrente de referência | Pagamento | Papel |
| --- | --- | --- | --- | --- | --- | --- |
| Brasil | BRL | Solo R$ 29, Estúdio R$ 39 por mês | US$ 5,09 e US$ 6,85 | Nenhum produto de ficha com preço aberto; substitutos grátis (papel, Google Forms, Jotform) | Cartão pela Stripe; Boleto como pagamento assíncrono; Pix só por convite da Stripe | Lançamento |
| Espanha | EUR | Solo € 12, Estúdio € 19 por mês, sem o IVA | US$ 13,01 e US$ 20,60 | Tattoo Studio System a partir de € 20, Tattoogenda a partir de € 24 ([Capterra ES](https://www.capterra.es/directory/31616/tattoo-studio/pricing/free/software)) | Cartão e débito SEPA pela Stripe; Bizum fica fora da cobrança recorrente | Expansão 1 |
| EUA e Austrália | USD, AUD | Solo US$ 19, Estúdio US$ 29 por mês | US$ 19 e US$ 29 | Vagaro US$ 23,99, Tattoo Studio Pro US$ 29, InkDesk US$ 35 ([Vagaro](https://www.vagaro.com/learn/best-tattoo-studio-software)) | Cartão pela Stripe | Expansão 2 |

Na Espanha, o painel deu "caro" a € 22 e "caro demais" a € 30 (medianas). O dono de estúdio com equipe dá "caro" a
€ 25, então os € 19 ficam abaixo. O solo dá "caro" a € 15, por isso o Solo sai a € 12. O preço nos EUA não passou
por painel: fica no piso dos concorrentes e deve ser testado antes de abrir o mercado.

## Faixa de preço

Brasil, painel completo de 50 compradores (`founder/pricing-curve.md`): faixa aceitável de R$ 14,97 a R$ 39,97;
"barato" e "caro" se cruzam em R$ 28,83. Por grupo, a mediana de "caro" foi R$ 30 para o tatuador solo, R$ 40 para o
estúdio com equipe e R$ 32,50 para piercing e micropigmentação; a de "caro demais" ficou entre R$ 42,50 e R$ 45 nos
três. O Solo a R$ 29 fica no ponto de cruzamento, e o Estúdio a R$ 39 fica no teto da faixa e abaixo do "caro" de
quem tem equipe. Os R$ 49 do rascunho passam da faixa.

Espanha, 50 compradores (`founder/pricing-curve-es.md`): faixa aceitável de € 5,06 a € 25,02, cruzamento em
€ 11,92.

O painel é simulado e não teve nenhuma compra em 100 respostas. A faixa serve para escolher o que testar com donos
de verdade, não como prova de que pagam.

## Unit economics

Copiado de `founder/cfo.md` (Brasil). A unidade é um cliente pagante num mês, com preço médio de R$ 35 (US$ 6,15),
de 60% Estúdio e 40% Solo.

| Número | Valor |
| --- | --- |
| Custo variável por cliente-mês | US$ 0,40 (Stripe US$ 0,38, Firebase US$ 0,02) |
| Margem por venda | US$ 5,75 (94%) |
| Custo fixo | US$ 40 por mês (Vercel Pro e Resend Pro) |
| Ponto de equilíbrio | 7 clientes pagantes |
| Margem com 100 clientes | 87% |
| Ano 1 (de 1 a 40 clientes) | receita de US$ 1.310 (R$ 7.458), lucro operacional de US$ 746 (R$ 4.247) |
| Dinheiro inicial de volta | mês 7 |
| Caixa necessário | US$ 88 (R$ 501) |

O que mais muda o resultado é o ritmo de entrada de clientes: com metade do previsto, o ano 1 cai para US$ 133 e o
dinheiro inicial volta só no mês 11. Com todos no Solo, o ano 1 fica em US$ 520. A condição do conselho ("se o solo
só paga abaixo de R$ 30, a conta não fecha") não se confirma com estes custos, porque o Solo fecha a R$ 29.

Espanha (`founder/cfo-es.md`, expansão): preço médio de € 16,20 (US$ 17,56), margem por venda de US$ 16,88 (96%),
equilíbrio com 3 clientes, ano 1 de US$ 2.120 num ritmo de 1 a 28 clientes.

Um contador deve conferir o regime (MEI ou Simples), o imposto sobre a receita e o IVA espanhol antes de lançar.

## Custos da infra

Nenhum app do portfólio está no ar (todo `outcome.md` traz `lancamento: null`), então o custo fixo é todo desta
ideia. Consultas de 2026-12-11; detalhes em `founder/cfo-sources.md`.

| Item | Custo | Fonte |
| --- | --- | --- |
| Vercel Pro | US$ 20 por mês, exigido para uso comercial | [Vercel](https://vercel.com/docs/plans/pro-plan) |
| Resend Pro | US$ 20 por mês para 50.000 e-mails; o grátis vai até 3.000 por mês, que a cópia da ficha ao cliente passa com uns 25 estúdios | [Resend](https://resend.com/pricing) |
| Firebase Blaze | cerca de US$ 0,02 por cliente-mês (estimativa: ~25 MB de PDFs e poucas centenas de operações no Firestore) | [Firebase](https://firebase.google.com/pricing) |
| Stripe Brasil | 3,99% + R$ 0,50 por cobrança de assinatura no cartão nacional; a venda avulsa sai a 3,99% + R$ 0,39 | resumo de busca da tabela brasileira; a [página oficial](https://stripe.com/br/payments/pricing) não mostrou os valores, conferir antes de lançar |
| Stripe Billing | 0,7% do valor cobrado | [Stripe](https://stripe.com/en-fi/payments/pricing), página de país do EEE; sem confirmação para o Brasil |
| Stripe Espanha | 1,5% + € 0,25 no cartão padrão do EEE | [Stripe](https://support.stripe.com/questions/pricing-updates-for-businesses-based-in-the-european-economic-area-(eea)) |
| Domínios | cerca de US$ 20 por ano (.com e .com.br) | estimativa; nada é registrado no idea-lab |

## Expansão

Fora do MVP.

| O que | Para quem | Evidência de que pagam |
| --- | --- | --- |
| Plano para equipe maior que 6 ou com mais de uma unidade | Estúdio grande ou rede | O Tattoo Studio Pro sobe até US$ 239 por mês pelo tamanho da equipe ([Capterra](https://www.capterra.com/p/186802/TattooPro/)) |
| Agenda ou ligação com a agenda do estúdio | Estúdio que hoje paga um software de agenda | InkDesk, TatTool e Vagaro cobram de US$ 23,99 a US$ 49 com agenda e termo juntos; 8 de 100 compradores dizem que a agenda deles já tem ficha |
| Modelos de ficha por estado e por comunidade autônoma | Dono que não quer escrever o texto | Fichas prontas vendidas no Hotmart (`market.md`); fica condicionado a revisão jurídica |
| Mercado espanhol | Estúdio na Espanha | Tattoo Studio System e Tattoogenda cobram de € 20 a € 24 ([Capterra ES](https://www.capterra.es/directory/31616/tattoo-studio/pricing/free/software)) |

## Perguntas em aberto

1. **Modelo de cobrança** (no board): assinatura por tamanho (recomendada), preço único de R$ 49, pacote de fichas
   ou grátis até 15 fichas com Estúdio pago.
2. **A vigilância aceita a ficha digital?** Segue sem resposta desde a triagem, e nenhum preço resolve isso.
3. **Taxa da Stripe no Brasil para assinatura:** usei 3,99% + R$ 0,50 mais 0,7% do Billing, o caso mais caro. Confira
   na conta da Stripe antes de lançar.
4. **A oferta não passou por um painel novo.** As bonificações respondem às objeções do painel completo, mas não foram
   testadas com compradores. O `/simulate` pode usar esta oferta.
