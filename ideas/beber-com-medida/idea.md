---
id: beber-com-medida
title: Beber com Medida
status: proposed
etapa: idea
veredito: continue
data: 2026-12-17
resumo: Rascunho sem nota; a nota sai na Triagem. Reframe e Sunnyside cobram US$ 60 a 120 por ano sem português, mas o ModeraSP da Prefeitura de São Paulo já dá grátis meta semanal e diário de doses, e a Triagem precisa provar o que o plano por evento faz a mais.
---

# Beber com Medida

> **Etapa:** Rascunhos (`/idea`) · **Resultado:** rascunho pronto para a Triagem, ainda sem nota · 2026-12-17
>
> Rascunho sem nota; a nota sai na Triagem. Reframe e Sunnyside cobram US$ 60 a 120 por ano sem português, mas o
> ModeraSP da Prefeitura de São Paulo já dá grátis meta semanal e diário de doses, e a Triagem precisa provar o que
> o plano por evento faz a mais.
>
> **Próximo passo:** a Triagem confere o preço do Soberly em português, se o Reframe já atende o público
> hispânico, quem paga por moderação em reais e euros, e se um produto web (sem loja de apps) chega a esse público.

> Para o adulto que bebe socialmente mais do que gostaria e não quer parar de vez: uma meta semanal de doses, um
> plano para cada festa ou churrasco e um programa de 30 dias, em português e espanhol.

## Problema

Quem bebe "um pouco demais" (vinho todo dia, a cerveja que vira seis no sábado) sente o efeito no sono, no peso, no
humor e no bolso, e muitas vezes nem percebe que passou do ponto: numa pesquisa Ipsos-Ipec de 2025, oito em cada
dez brasileiros com consumo abusivo disseram beber com moderação
([SBT News](https://sbtnews.sbt.com.br/noticia/brasil/oito-em-cada-dez-brasileiros-que-abusam-de-alcool-acham-que-bebem-moderadamente),
consultado em 2026-12-17). O consumo abusivo (quatro doses ou mais numa ocasião para mulheres, cinco ou mais para
homens) ficou em 15% dos adultos em 2025
([InfoMoney](https://www.infomoney.com.br/?p=3100436), 2026-12-17).

Essa pessoa não se reconhece no AA nem num contador de dias sem beber, que é o formato da maioria dos apps em
português. O que falta é um plano de redução: quantas doses nesta semana, como passar pelo aniversário de sábado sem
exagerar e o que mudou no sono e no gasto depois de um mês. Hoje ela tenta "beber menos" de cabeça, sem número, e
volta ao padrão anterior na primeira festa.

O custo é de saúde (sono ruim, ganho de peso, ressaca que come o domingo) e de dinheiro: quem toma uma garrafa de
vinho de R$ 50 por dia gasta mais de R$ 1.000 por mês.

## Público

Adultos de 25 a 55 anos que bebem socialmente acima do que gostariam e querem reduzir sem parar de vez. Quem paga é a
própria pessoa.

Quem tem dependência fica fora do público. O cadastro aplica o AUDIT-C (as três primeiras perguntas do questionário
AUDIT da OMS, de uso livre): pontuação alta leva a um aviso para procurar um médico antes de cortar, porque a
abstinência pode ser perigosa, com o link do CAPS AD e do AA no Brasil e dos serviços equivalentes em cada país.

## Mercados-alvo

O pedido traz português e espanhol, nessa ordem.

- **Português (Brasil e Portugal):** é a lacuna mais clara. Reframe e Sunnyside não têm português, e o Burn Bar,
  que cobra em reais, é todo em inglês e usa medidas americanas
  ([Mobile Time](https://www.mobiletime.com.br/tapps/26/10/2026/burn-bar-dica-de-app/), 2026-12-17). No Brasil, o
  pagamento sai por cartão ou Pix pela Stripe (o Pix na Stripe é por convite para empresa brasileira, ver
  `core/docs/PAYMENTS.md`). Em Portugal, cartão; o MB Way precisa ser conferido na Stripe.
- **Espanhol (México, Espanha, Colômbia, Argentina, Chile e o público hispânico dos EUA):** a lacuna é menor, porque
  o Reframe já tem versão em espanhol ("Reframe: Bebe Menos y Prospera",
  [App Store da Venezuela](https://apps.apple.com/ve/app/reframe-bebe-menos-y-prospera/id1485756576), 2026-12-17).
  O espanhol fica como mercado de expansão, a confirmar no `/market`.
- **Inglês fica fora**, com motivo: é onde a categoria está mais cheia. Reframe tem cerca de 41 mil avaliações na
  App Store dos EUA, Sunnyside diz ter atendido 600 mil pessoas, e o Try Dry, da Alcohol Change UK, faz de graça e
  sem anúncio a meta semanal de unidades, o dinheiro e as calorias poupados
  ([Alcohol Change UK](https://alcoholchange.org.uk/get-involved/campaigns/dry-january/the-dry-january-app),
  2026-12-17).

O problema é o mesmo nos três países principais. O que muda é a dose-padrão (14 g de álcool no Brasil pela
referência do CISA, 10 g na Espanha, a UBE), as datas de redução (Carnaval no Brasil, janeiro em todos) e o serviço
de ajuda para onde o produto encaminha.

## Solução

O menor produto que resolve, web responsivo (o core não faz app nativo):

1. **Cadastro curto:** quanto a pessoa bebe numa semana típica, o AUDIT-C e uma meta semanal de doses sugerida a
   partir disso.
2. **Registro em dois toques:** botões fixos (cerveja, taça de vinho, dose de destilado) que somam a dose-padrão do
   país e mostram quanto falta para a meta da semana. Funciona salvo na tela inicial do celular.
3. **Plano para o evento:** a pessoa marca "sábado, aniversário" e define o limite (3 doses, água entre elas); no dia,
   o registro mostra o placar do evento.
4. **Revisão de domingo:** doses da semana contra a meta, sono e humor numa escala de 1 a 5, e o dinheiro e as
   calorias poupados em relação à semana típica. Vai por e-mail.
5. **Programa de 30 lições curtas** sobre hábito, gatilhos, sono e como recusar uma dose, escritas uma vez e liberadas
   uma por dia.

Fica de fora: app nativo, coach humano, chat com IA, comunidade, integração com Apple Health ou relógio, e qualquer
promessa de tratar dependência.

## Por que agora

- **Beber menos virou comportamento comum.** No Brasil, 64% dos adultos disseram não ter bebido em 2025, número
  inédito na série da Ipsos-Ipec ([InfoMoney](https://www.infomoney.com.br/?p=3100436), 2026-12-17). Nos EUA, a
  parcela que bebe caiu para 54%, a menor desde 1939, e pela primeira vez a maioria (53%) diz que beber com
  moderação faz mal ([Gallup](https://news.gallup.com/poll/693362/alcohol-consumption-record-low.aspx), agosto de
  2025). Quem ainda bebe sente a pressão para reduzir, e o modelo de moderação já foi validado em inglês pelo Reframe
  e pelo Sunnyside.
- **O poder público entrou no assunto.** O ModeraSP, da Prefeitura de São Paulo, passou de 111 mil usuários em maio de
  2026 ([Prefeitura de SP](https://prefeitura.sp.gov.br/web/saude/w/modera-sp-estimula-redu%C3%A7%C3%A3o-no-consumo-de-%C3%A1lcool-e-ultrapassa-114-mil-acessos),
  2026-12-17). O número mostra que o brasileiro procura ferramenta de redução, e o ModeraSP é também o principal
  substituto grátis (veja "Quem já cobra").

## Diferencial

Contra o contador de sobriedade grátis: o contador mede dias sem beber e não serve para quem quer beber menos. Este
produto mede doses contra uma meta, aceita o "bebi o que planejei" como vitória e prepara o evento antes de ele
acontecer.

Contra o ModeraSP, que já tem meta de redução e diário semanal de graça: ele fica dentro do e-saúdeSP, um app de
serviços de saúde da prefeitura, foi desenhado em torno da triagem de risco e do encaminhamento, e atende o morador
de São Paulo. Este produto é só sobre moderação, tem o plano por evento e a revisão de domingo com sono e dinheiro,
e atende Portugal e os países de língua espanhola. A Triagem precisa conferir se essa diferença basta para alguém
pagar, porque o núcleo (meta e diário) existe grátis em português.

Contra Reframe e Sunnyside: a mesma proposta de moderação, em português, com a dose-padrão de cada país e preço em
reais e euros. Isso, sozinho, é idioma e preço; o que sustenta a troca é o plano por evento, que nenhum dos dois traz
como recurso principal, e as lições escritas para o contexto local (churrasco, happy hour, Carnaval).

## Primeiros clientes

- **Busca de cauda longa em português:** "como beber menos", "quantas doses por semana é normal", "beber todo dia faz
  mal", "calculadora de doses". A landing pode ter uma calculadora grátis de doses e gasto que leva ao cadastro. O
  `/seo` confere o volume.
- **Datas de redução:** janeiro e a Quarta-feira de Cinzas, com o "desafio de 30 dias" como gancho.
- **Criadores de conteúdo de saúde, sono e emagrecimento** com plano de afiliado (comissão sobre a assinatura).
- **Loop do produto:** a revisão de domingo vira um cartão compartilhável ("4 semanas, 38 doses a menos, R$ 640
  poupados"), sem expor o histórico.

Risco de canal: a categoria vive na App Store e no Google Play, e um produto web não aparece lá. Os primeiros 100
precisam vir da busca e dos criadores.

## Vantagem de quem faz

Nenhuma informada no pedido.

## Quem já cobra

| Produto | Preço | Idiomas | Fonte (consultada em 2026-12-17) |
| --- | --- | --- | --- |
| Sunnyside | US$ 99,99 por ano (teste de 14 dias); mensal de US$ 13,99 a 24,99; plano com coach de US$ 298 a 299 por ano | só inglês | [App Store](https://apps.apple.com/us/app/-/id1593489083), [Choosing Therapy](https://www.choosingtherapy.com/reframe-vs-sunnyside/) |
| Reframe | anual de US$ 59,99 a 119,99 na App Store ou US$ 19,99 por mês; 4,8 estrelas com cerca de 41 mil avaliações nos EUA | inglês, coreano e espanhol, sem português | [App Store](https://apps.apple.com/US/app/id1485756576), [Healthline](https://www.healthline.com/health/mental-health/reframe-app-review) |
| Burn Bar | R$ 9 por mês ou R$ 99 por ano no Brasil | só inglês, medidas dos EUA | [Mobile Time](https://www.mobiletime.com.br/tapps/26/10/2026/burn-bar-dica-de-app/) |
| Soberly | grátis com compras no app; preço não encontrado | português e espanhol, entre outros | [App Store](https://apps.apple.com/us/app/-/id6480185029) |
| DrinkControl | grátis, com assinatura Premium | só inglês na loja do México | [App Store](https://apps.apple.com/mx/app/drinkcontrol-sober-tracker/id456207840) |

Onde não atuam: nenhum dos pagos com mais avaliações (Reframe, Sunnyside) tem português, e o Burn Bar cobra em reais
sem traduzir o app.

O que resolve de graça:

- **ModeraSP** (pt, Prefeitura de São Paulo): AUDIT, plano de mudança, metas de redução, diário semanal de consumo e
  uma assistente virtual com conteúdo educativo
  ([Prefeitura de SP](https://prefeitura.sp.gov.br/web/saude/w/modera-sp-estimula-redu%C3%A7%C3%A3o-no-consumo-de-%C3%A1lcool-e-ultrapassa-114-mil-acessos)).
  É o substituto mais próximo do núcleo em português.
- **Try Dry** (en, Alcohol Change UK): meta semanal de unidades, dias de limite, dinheiro e calorias poupados,
  sem custo e sem anúncio.
- **Contadores de sobriedade** (I Am Sober e vários outros) e o app do AA, em pt, en e es: servem a quem quer parar,
  não a quem quer reduzir.

## Monetização hipotética

Sete dias grátis. Depois, assinatura paga pela própria pessoa:

- Brasil: R$ 24,90 por mês ou R$ 199 por ano (cerca de US$ 37 por ano com o real a R$ 5,30; a Triagem confere o
  câmbio do dia);
- Portugal e Espanha: € 49 por ano (cerca de US$ 55);
- público hispânico dos EUA e América Latina: US$ 49 por ano, se o `/market` mantiver o espanhol.

O anual fica acima de US$ 30. O risco de recompra é outro: o programa tem 30 dias, e quem assina o mensal pode
cancelar quando ele acaba. O que justifica o segundo mês é a meta semanal, o plano por evento e a revisão de domingo,
que continuam depois das lições. O `/monetize` decide se o anual vira o plano principal.

## Avisos das lições

- **`substituto-gratis`** (as 14 ideias do portfólio reprovaram com ele; em
  [Obra em Fotos](../obra-em-fotos/lesson.md), o diferencial prometido já estava no plano grátis de um concorrente):
  aqui o ModeraSP já entrega meta e diário em português, e o Try Dry faz o mesmo em inglês. A ideia precisa mostrar
  que o plano por evento e a revisão de domingo fazem alguém pagar, e não só usar o grátis.
- **`copia-facil`** e **`so-preco`** (em [Certificados Verificáveis](../certificados-verificaveis/lesson.md),
  tradução e modelo local eram conteúdo copiável): o Reframe já traduziu para o espanhol e pode traduzir para o
  português. Idioma e preço em reais não seguram o produto sozinhos; o que se acumula com o uso é o histórico de
  doses, sono e eventos da pessoa.
- **`mercado-cheio`**: vale para o inglês, que por isso ficou fora, e talvez para o espanhol.
- **`confianca`** (em [Inventário em Ordem](../inventario-em-ordem/lesson.md), 12 de 20 compradores simulados não
  subiram CPF num site novo): dose de álcool é dado de saúde (LGPD, art. 11; GDPR, art. 9). O produto guarda só doses,
  metas e um apelido, sem nome real nem documento, e pede consentimento explícito no cadastro.
- **`area-regulada`**: saúde. Nenhuma promessa de tratar dependência e o encaminhamento pelo AUDIT-C. A Triagem
  confere as regras de publicidade de saúde e de bebida em cada mercado.

## Perguntas em aberto

Nenhuma para quem pediu. O nome de trabalho segue até o `/brand`, que propõe o nome visível.
