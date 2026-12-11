---
id: rotina-do-bebe
title: Rotina do Bebê
status: proposed
etapa: idea
veredito: continue
data: 2026-12-11
resumo: Rascunho pronto. Diário de sono e refeições com previsão da próxima soneca e guia de introdução alimentar, em português e espanhol. Aviso para a Triagem: o Napper já prevê sonecas em pt e es e cobra de US$ 70 a US$ 90 por ano.
---

# Rotina do Bebê

> **Etapa:** Rascunhos (`/idea`) · **Resultado:** Aprovada · 2026-12-11
>
> Rascunho pronto. Diário de sono e refeições com previsão da próxima soneca e guia de introdução alimentar, em
> português e espanhol. Aviso para a Triagem: o Napper já prevê sonecas em pt e es e cobra de US$ 70 a US$ 90 por
> ano.
>
> **Próximo passo:** a Triagem confere se o diferencial resiste ao Napper e testa a versão que começa pela
> introdução alimentar, onde o Solid Starts só fala inglês.

Para pais de bebês de 0 a 24 meses que falam português ou espanhol: um diário de sonecas, mamadas e refeições que
prevê a próxima janela de sono do próprio bebê e guia a introdução alimentar alimento por alimento.

"Rotina do Bebê" é nome de trabalho. O nome visível sai do `/brand` e precisa funcionar em português e espanhol.

## Problema

Bebê que passa do ponto de cansaço, ou que vai para o berço antes da hora, dorme mal, e os pais passam meses
dormindo pouco. O intervalo que o bebê aguenta acordado entre uma soneca e outra (a "janela de sono") muda quase
todo mês, então a tabela que funcionou aos 4 meses já não serve aos 6
([Melhor Escola](https://www.melhorescola.com.br/artigos/janela-de-sono-bebe), consulta em 2026-12-11). A
informação está espalhada em blogs e perfis do Instagram, e a alternativa paga é a consultoria de sono, vendida
como acompanhamento individual de semanas ou em grupo
([Hotmart, Consultoria de Sono Infantil 45 dias](https://hotmart.com/pt-br/marketplace/produtos/hagsxd-consultoria-de-sono-infantil-45-dias-q14z0/P104659725W),
consulta em 2026-12-11). A busca não trouxe o preço dessas consultorias; a Triagem procura.

Aos 6 meses chega a introdução alimentar, com a mesma dúvida diária: como cortar cada alimento para a idade, quando
oferecer os alergênicos, o que já foi testado. A dor é diária e dura os dois primeiros anos, com o tema mudando a
cada fase.

## Público

Mães e pais de bebês de 0 a 24 meses, de classe média, que já pagam por apps e produtos do bebê. Quem paga é quem
cuida. A avó, a babá e o outro responsável entram como convidados e registram no mesmo diário.

## Mercados-alvo

- **Espanhol, primeiro:** pais hispânicos nos EUA, que pagam em dólar, depois México e Espanha. Os EUA tiveram
  quase 3,6 milhões de nascimentos em 2024, e os de mães hispânicas subiram 4% sobre 2023, ao contrário dos outros
  grupos ([ABC News/AP](https://abcnews.go.com/Health/wireStory/us-births-rose-year-experts-trend-119917942),
  [CDC, NVSR 75-2](https://www.cdc.gov/nchs/data/nvsr/nvsr75/nvsr75-02.pdf), consulta em 2026-12-11). Pagamento
  por cartão nos EUA; na Espanha, cartão e Bizum; no México, cartão e OXXO.
- **Português:** Brasil e Portugal. No Brasil, cartão e Pix; em Portugal, cartão e MB Way.
- **Inglês fica de fora no lançamento.** Huckleberry e Napper dominam as lojas em inglês; o Huckleberry anuncia
  nota 4,9 com mais de 40 mil avaliações ([Huckleberry](https://huckleberrycare.com/product/premium), dado do
  próprio desenvolvedor, citado pela descoberta). O inglês volta como expansão se a versão em espanhol vender nos EUA.

O problema é o mesmo nos três mercados. Muda o concorrente local (seção "Quem já cobra") e, na introdução
alimentar, a orientação oficial de cada país (Ministério da Saúde no Brasil, AAP nos EUA, AEP na Espanha), que o
conteúdo precisa seguir com fonte.

## Solução

O menor produto, como app web no celular:

- registro de soneca, mamada e refeição em dois toques, com início e fim pelo cronômetro;
- previsão da próxima soneca e da hora de dormir, a partir da faixa por idade ajustada pelo histórico do bebê
  (média das últimas janelas que terminaram em soneca boa);
- plano de sono de 7 dias pela idade, gerado por regras;
- convite para outro cuidador registrar no mesmo diário;
- resumo da semana para levar ao pediatra;
- lembrete da próxima janela por e-mail ou na tela aberta.

Fica de fora do MVP: notificação push e app nativo, desfralde, módulo de introdução alimentar completo (entra como
segundo módulo depois do sono), segundo filho, integração com babá eletrônica, qualquer conteúdo que diagnostique
ou prometa resultado médico.

## Por que agora

Duas coisas mudaram. A primeira é o público: os nascimentos de mães hispânicas nos EUA foram os únicos a crescer em
2024 (fontes em "Mercados-alvo"). A segunda é a categoria: apps de previsão de soneca saíram do inglês nos últimos
anos. Napper, Luli, SleepyAI, Dulces Noches e Dormia têm fichas em português ou espanhol nas lojas do Brasil e do
México (links em "Quem já cobra"), o que mostra que a categoria vende nesses idiomas. O Huckleberry, líder em
inglês, continua só em inglês na loja do México
([App Store MX](https://apps.apple.com/mx/app/id1169136078), consulta em 2026-12-11).

## Diferencial

Este é o ponto fraco do rascunho, e a Triagem precisa testá-lo.

O pedido dizia que o app que resolve o problema não fala português nem espanhol. Isso vale para o Huckleberry e
para o Solid Starts, mas não para o Napper, que tem ficha em português e espanhol e cobra por assinatura (seção
"Quem já cobra"). Contra o Napper, o que sobra:

- **sono e introdução alimentar no mesmo diário, em pt e es.** O Napper é só sono. O Solid Starts, referência em
  introdução alimentar, só tem inglês nas lojas dos EUA, do Brasil e do Peru
  ([App Store BR](https://apps.apple.com/BR/app/id1564189151),
  [App Store US](https://apps.apple.com/us/app/solid-starts/id1564189151), consulta em 2026-12-11). Os apps
  brasileiros de BLW (BLW Brasil, Mundo BLW) guiam a comida, mas não têm diário de sono;
- **conteúdo de cada país.** Introdução alimentar segue a orientação oficial local, coisa que um app traduzido
  do inglês não faz;
- **cobrança mês a mês sem anual obrigatório**, para os 3 a 6 meses em que a fase dura. É preço, e preço sozinho
  não é diferencial; só ajuda junto com os dois itens acima;
- **web, sem instalar.** O convite à avó ou à babá abre num link. É também uma desvantagem: o Napper e o
  Huckleberry avisam por notificação no celular, e aqui o lembrete é por e-mail.

Contra o substituto grátis (tabela de janelas em blog, Instagram, diário sem previsão): a tabela não se ajusta ao
bebê, e o diário com histórico é o dado próprio que ela não tem.

## Primeiros clientes

- **Busca de cauda longa por idade**, uma página por mês de vida nos dois idiomas: "janela de sono bebê 4 meses",
  "ventana de sueño bebé 5 meses", "como servir brócolis bebê 6 meses". São 24 meses vezes dois temas vezes dois
  idiomas. A Triagem confere quem ocupa a primeira página.
- **Grupos de mães** no Facebook e no WhatsApp e perfis de maternidade, nos dois idiomas.
- **Loop do produto:** cada diário convida pelo menos mais um cuidador (o outro responsável, a avó, a babá), e
  quem recebe o link conhece o app usando.

## Vantagem de quem faz

Nenhuma registrada. O pedido não cita acesso a grupos de mães, a pediatras ou a consultoras de sono.

## Quem já cobra

Consultado em 2026-12-11.

| Produto | Preço | Idiomas e mercados | Fonte |
| --- | --- | --- | --- |
| Huckleberry (sono) | Premium US$ 14,99/mês ou US$ 119,99/ano; Plus US$ 9,99/mês ou US$ 58,99/ano (dados da descoberta) | Só inglês, inclusive na loja do México | [App Store US](https://apps.apple.com/us/app/huckleberry-baby-child/id1169136078), [App Store MX](https://apps.apple.com/mx/app/id1169136078) |
| Napper (sono) | De US$ 9,99 a US$ 119,99 nas compras do app; anual de US$ 69,99 a US$ 89,99 | Ficha em português (BR) e espanhol (MX); preço varia por país | [App Pricing Lab, checado em jul/2026](https://apppricinglab.com/iap/apple/1491340863), [App Store BR](https://apps.apple.com/BR/app/id1491340863), [App Store MX](https://apps.apple.com/MX/app/id1491340863) |
| Baby Daybook (diário com previsão de sono) | Varia por país: mensal de US$ 1,99 a US$ 11,99, anual de US$ 9 a US$ 69,99, vitalício até US$ 99,99 | Ficha em espanhol (MX) | [App Store US](https://apps.apple.com/us/app/-/id1446283219), [App Store MX](https://apps.apple.com/MX/app/id1446283219) |
| Luli, SleepyAI, Dulces Noches, Dormia, Bebê em Dia (sono) | Grátis para baixar, com compras no app; preço não conferido | pt ou es nas lojas | [Luli](https://apps.apple.com/us/app/luli-%EC%95%84%EA%B8%B0%EC%96%B4%ED%94%8C-%EC%88%98%EC%9C%A0%EC%96%B4%ED%94%8C-%EB%B2%A0%EC%9D%B4%EB%B9%84-%EC%88%98%EB%A9%B4%ED%8A%B8%EB%9E%98%EC%BB%A4/id6737125193?l=pt-BR), [Dulces Noches](https://apps.apple.com/mx/app/dulces-noches/id1640506108), [Dormia](https://apps.apple.com/app/id6761785574), [SleepyAI](https://www.coddykit.com/pt/apps/sleepyai), [Bebê em Dia](https://mwm.ai/apps/beb-em-dia/6759272279) |
| Solid Starts (introdução alimentar) | US$ 99,99/ano e US$ 19,99 no plano com diário (EUA); € 10,49 e € 22,99 (Espanha) | Só inglês, inclusive nas lojas do Brasil e do Peru | [App Store US](https://apps.apple.com/us/app/solid-starts/id1564189151), [App Store ES](https://apps.apple.com/es/app/solid-starts/id1564189151) |
| BLW Brasil (introdução alimentar) | Guia de alimentos grátis; premium com cardápios e receitas | Português | [App Store BR](https://apps.apple.com/BR/app/id1478347645) |
| Consultoria de sono infantil | Acompanhamento individual ou em grupo; preço não aparece no resumo da busca | Português | [Hotmart](https://hotmart.com/pt-br/marketplace/produtos/hagsxd-consultoria-de-sono-infantil-45-dias-q14z0/P104659725W) |

De graça: tabelas de janela de sono em blogs, perfis do Instagram, o guia de alimentos do BLW Brasil e os planos
grátis dos apps acima.

A proposta da descoberta citava reclamações de previsões genéricas no Huckleberry e de pais do Solid Starts que
preferiam pagar por mês. Esta etapa não reabriu essas avaliações; a Triagem confere.

## Monetização hipotética

Hipótese da proposta, que o `/monetize` valida. Os preços em reais são preço local, não conversão.

- US$ 4,99 / R$ 4,99: plano de sono de 7 dias pela idade do bebê (entrada).
- US$ 19,99 / R$ 19,99 por mês: diário, previsão das sonecas e ajuste do plano.
- US$ 29,99 / R$ 29,99 por três meses.
- Extras: introdução alimentar (US$ 4,99/mês), relatório em PDF para o pediatra (US$ 2,99), segundo filho
  (US$ 4,99).

A entrada de US$ 4,99 é compra única abaixo de US$ 30, e por isso precisa de motivo para o cliente pagar de novo:
a janela de sono muda quase todo mês, o plano de 7 dias vence, e aos 6 meses começa a introdução alimentar. A conta
que importa é a da assinatura: US$ 9,99 a US$ 19,99 por mês durante 4 a 6 meses dá de US$ 40 a US$ 120 por
cliente no primeiro ano, faixa em que o Napper (US$ 69,99 a US$ 89,99 por ano) já cobra.

## Avisos das lições

- **`mercado-cheio` (Assinaturas em Dia, Aulas em Pacote, Fiado em Dia, Orçamento por Link).** Napper, Baby
  Daybook, Luli, Dulces Noches e outros já preveem sonecas em português ou espanhol. Para não repetir o resultado,
  a ideia precisa de algo que esses apps não fazem; a candidata é a introdução alimentar em pt e es junto do sono.
  A Triagem deve testar a versão "introdução alimentar primeiro", onde o Solid Starts só fala inglês.
- **`substituto-gratis` (as oito ideias do portfólio).** Tabelas grátis de janelas e o guia grátis do BLW Brasil
  cobrem parte do núcleo. A resposta é o diário próprio e a previsão ajustada ao bebê; ela só vale se a previsão
  for melhor que a tabela, e isso a Triagem não prova sem usuários.
- **`ticket-baixo` (Garantia Guardada, Cápsula do Tempo, Assinaturas em Dia).** O plano de US$ 4,99 sozinho não paga
  a aquisição. A ideia depende da assinatura mensal por vários meses.
- **`copia-facil` (seis ideias).** O Napper pode adicionar espanhol de introdução alimentar ou baixar preço. O que
  se acumula com o uso é o histórico do bebê, e ele também existe no Napper.
- **`confianca` e área regulada.** Dados de crianças pedem consentimento do responsável (LGPD art. 14; GDPR na
  Espanha e em Portugal; nos EUA, a Triagem confere se a COPPA vale quando quem usa é o adulto). Nenhuma promessa
  médica: só recomendações públicas de sono seguro e de introdução alimentar, com fonte.

## Perguntas em aberto

Nenhuma para quem acompanha o board. O nome visível sai do `/brand`, e o público está claro no pedido. As dúvidas
que ficam são de evidência e vão para a Triagem: se o diferencial resiste ao Napper, quanto custa a consultoria
de sono no Brasil e quem ocupa a primeira página das buscas por idade.
