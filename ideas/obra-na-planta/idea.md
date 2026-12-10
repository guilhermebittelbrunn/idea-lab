---
id: obra-na-planta
title: Obra na Planta
status: proposed
etapa: idea
veredito: continue
data: 2026-12-09
resumo: Acompanhamento do contrato de imóvel na planta para o comprador pessoa física, com a correção do INCC de cada parcela, alertas de prazo e a indenização da Lei 13.786/2018. Repete o risco de substituto grátis e de valor em evento raro; a triagem mede os dois.
---

# Obra na Planta

> **Etapa:** Rascunhos (`/idea`) · **Veredito:** continue · 2026-12-09
>
> Acompanhamento do contrato de imóvel na planta para o comprador pessoa física, com a correção do INCC de cada
> parcela, alertas de prazo e a indenização da Lei 13.786/2018. Repete o risco de substituto grátis e de valor em
> evento raro; a triagem mede os dois.
>
> **Próximo passo:** o `/triage` dá a nota e testa primeiro o que a calculadora grátis não faz e se o comprador
> paga antes de a obra atrasar.

> Para quem comprou imóvel na planta e paga as parcelas à construtora durante a obra: o app confere a correção
> do INCC de cada parcela, avisa quando o prazo de entrega e a tolerância acabam, calcula a indenização que a lei
> garante pelo atraso e monta a carta de notificação.

"Obra na Planta" é nome de trabalho. O nome visível sai do `/brand`.

## Problema

O contrato de imóvel na planta tem parcelas mensais corrigidas pelo INCC, uma data de entrega e uma tolerância de
180 dias. A obra leva de 2 a 3 anos, e nesse tempo o comprador não consegue conferir se o boleto veio corrigido
certo, se o "resíduo de INCC" cobrado na entrega das chaves faz sentido, nem quanto a construtora deve quando a
entrega atrasa.

A Lei 13.786/2018 (art. 43-A da Lei 4.591/1964) fixou a conta: passada a tolerância de 180 dias, o comprador que
fica no contrato tem direito a 1% ao mês do valor que já pagou, proporcional aos dias de atraso
([Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13786.htm), consulta em 2026-12-09).
Num contrato em que o comprador já pagou R$ 60 mil, seis meses de atraso depois da tolerância somam R$ 3.600. Quem
não acompanha os prazos não cobra, e o dinheiro fica com a construtora.

O problema aparece em reclamações públicas. Há queixas de resíduo de INCC cobrado depois das parcelas de entrada
([Reclame Aqui](https://www.reclameaqui.com.br/rpi-empreendimentos-imobiliarios-spe/cobranca-indevida-de-residuo-de-incc-apos-prestacoes-de-entrada_DaWeeE946dcE6Ne5/))
e de atraso sem aviso da construtora
([Reclame Aqui](https://www.reclameaqui.com.br/vl-construtora/atraso-na-entrega-de-apartamento-na-planta-e-falta-de-comunicacao-da-construtora_5__iWP4XUUkDCX-x/)).
O Procon-SP registrou alta de 44,6% nas reclamações por atraso ou falta de entrega de imóveis no primeiro semestre
de 2025, comparado ao de 2024 ([Band](https://www.band.com.br/noticias/bora-brasil/ultimas/atrasos-novos-imoveis-em-sp-202509111021),
consulta em 2026-12-09). O Idec e o Creci-ES publicam orientação ao comprador sobre atraso e tolerância
([Idec](https://idec.org.br/print/30552), [Creci-ES](https://crecies.gov.br/a-obra-do-seu-apartamento-na-planta-atrasou-conheca-os-seus-direitos)).

## Público

Pessoa física que comprou imóvel na planta, do Minha Casa Minha Vida ao médio padrão, e paga parcelas à
construtora durante a obra (sinal, mensais, intermediárias). Quem usa e quem paga é o próprio comprador.

O MCMV tem o maior volume e o menor bolso. Nas faixas 1 a 3, boa parte das compras é financiada pela Caixa ainda na
planta, e o comprador paga também a taxa de evolução de obra ao banco. Essa taxa é cobrada indevidamente depois do
prazo de entrega, segundo decisões do TRF2 e do TRF3 e uma liminar obtida pelo MPF em Pernambuco
([MPF](https://www.mpf.mp.br/o-mpf/unidades/pr-pe/noticias/apos-atuacao-do-mpf-cobranca-de-taxa-de-evolucao-de-obra-e-suspensa),
consulta em 2026-12-09). O médio padrão paga mais parcelas direto à construtora e tem mais dinheiro em jogo no
INCC. Qual dos dois paga melhor é pergunta do `/market`.

## Mercados-alvo

Português primeiro, com o Brasil: o INCC, a Lei 13.786/2018 e a taxa de evolução de obra são daqui.

Espanhol como expansão, com a parte do atraso. No México, a venda em pré-venda tem queixas à Profeco. Na Espanha,
a compra "sobre plano" tem a garantia das quantias antecipadas da Lei 20/2015. Nos dois, o preço costuma ser fixo
e não há índice equivalente ao INCC, então o produto ali seria o acompanhamento do prazo e da devolução, sem a
correção das parcelas. O `/market` confirma se isso ainda vende.

Portugal e o inglês ficam fora até alguém achar o equivalente. Em Portugal, o contrato-promessa tem preço fixo e a
multa por atraso é a que o contrato prevê, sem regra legal de indenização mensal. Nos países de língua inglesa, o
depósito do comprador fica em escrow regulado, e não achamos índice de reajuste das parcelas. O motivo de cada
saída é hipótese deste rascunho; o `/market` confere com fonte.

## Solução

O menor produto que resolve:

1. o comprador cadastra o contrato: valor, tabela de parcelas, índice (INCC-M ou INCC-DI, conforme o contrato),
   data de entrega e tolerância;
2. o app busca o índice todo mês na série pública do Banco Central (SGS) e mostra quanto cada parcela deveria
   custar, para o comprador comparar com o boleto;
3. alertas por e-mail: fim do prazo de entrega, fim da tolerância e cada mês de atraso depois dela, com a
   indenização acumulada pela regra do art. 43-A;
4. carta de notificação à construtora em PDF, com as contas, que o próprio comprador envia;
5. página do empreendimento por link, onde os compradores do mesmo prédio veem o prazo, o atraso e quantos
   acompanham.

Fica de fora do MVP: leitura automática do boleto ou do contrato, a conta da taxa de evolução de obra da Caixa
(candidata a segundo recurso se o MCMV for o público de lançamento), ação judicial e indicação de advogado. Indicar
advogado seria captação de clientela, vedada pela OAB.

## Por que agora

O MCMV teve 224.842 unidades lançadas em 2025, alta de 13,5% sobre 2024, e 196.876 vendidas, alta de 15,9%, pelos
dados da Abrainc e da Fipe ([Agência Gov](https://agenciagov.ebc.com.br/noticias/202602/com-minha-casa-minha-vida-mercado-imobiliario-bate-recordes-de-lancamentos-e-vendas-em-2025),
consulta em 2026-12-09). Em 2025 o governo criou a faixa 4, para renda de R$ 8.600 a R$ 12 mil
([Agência Gov](https://agenciagov.ebc.com.br/noticias/202601/minha-casa-minha-vida-superou-metas-investimentos-de-r-180-bilhoes)),
e a meta para 2026 é de 1 milhão de contratos novos
([InfoMoney](https://www.infomoney.com.br/economia/governo-lula-quer-mais-1-milhao-de-novos-contratos-no-mcmv-em-2026/)).
Com obras de 2 a 3 anos, os lançamentos de 2023 e 2024 chegam à data de entrega entre 2025 e 2027, e as
reclamações de atraso já sobem (Procon-SP, seção Problema).

A Lei 13.786/2018 já tem oito anos e tornou a indenização uma conta objetiva, que um app consegue fazer sem
interpretar o contrato.

## Diferencial

As calculadoras grátis (a "calculadora do cidadão" do Banco Central, a da
[MySide](https://myside.com.br/calculadora-incc) e a da [Partnr](https://www.partnr.ai/calculadoras/incc)) corrigem
um valor isolado entre duas datas. Nenhuma guarda a tabela de 30 a 40 parcelas, avisa quando a tolerância acaba
ou calcula a indenização do art. 43-A mês a mês. Uma busca em 2026-12-09 não achou app para o comprador acompanhar
o contrato; os resultados são calculadoras e artigos.

O que o produto faz e o substituto não faz: guarda o contrato inteiro, busca o índice sozinho todo mês, avisa na
data certa e entrega a carta com as contas prontas. O advogado só entra quando o problema já ficou grande, e cobra
por isso.

A página do empreendimento junta os compradores do mesmo prédio. Com o tempo, o app passa a ter o histórico de
atraso por construtora e por obra, que nenhuma calculadora tem e que um concorrente novo não copia em semanas.

## Primeiros clientes

O loop é o grupo de WhatsApp dos futuros moradores, que quase todo empreendimento tem, com dezenas a centenas de
compradores. Um comprador cadastra o contrato, manda o link da página do prédio no grupo, e os outros entram para
ver a própria conta. Um prédio atrasado leva o produto a todo o grupo de uma vez.

A busca é o segundo canal: "resíduo de INCC", "INCC parcelas apartamento na planta", "atraso na entrega do
apartamento" e "indenização atraso obra". Hoje a primeira página é de blogs de advogados e portais imobiliários
(MySide, QuintoAndar), sem ferramenta que acompanhe o contrato. O `/seo` mede o volume.

## Monetização hipotética

O comprador paga assinatura de R$ 19,90 por mês ou R$ 179 por ano, enquanto durar a obra. No primeiro ano, isso dá
de R$ 179 a R$ 238,80 por cliente, cerca de US$ 33 a US$ 43 a R$ 5,50 por dólar (o `/monetize` confere o câmbio do
dia). O plano grátis mostra a correção das parcelas; alertas de atraso, indenização e carta ficam no pago.

Uma alternativa a testar é a cobrança no evento: um valor único pela carta com a conta da indenização, quando a
tolerância acaba. É hipótese; o `/monetize` valida.

## Avisos das lições

- `substituto-gratis` (as oito ideias do portfólio, entre elas `garantia-guardada` e `vencimentos-sst-consultor`):
  a calculadora grátis do Banco Central e as dos portais corrigem um valor. A ideia precisa mostrar no painel que
  o comprador paga pelo acompanhamento das parcelas e pela conta da indenização, que nenhuma delas faz. Sem isso,
  Disposição a pagar fica em 2.
- `ticket-baixo` e valor em evento raro (`garantia-guardada`): o dinheiro aparece quando a obra atrasa ou quando
  chega o resíduo, e muitas obras entregam no prazo. Se o comprador só assina quando o atraso já começou, a
  assinatura dura poucos meses. A triagem precisa ver se a cobrança no evento (a carta da indenização) rende mais
  que a assinatura, como a lição da `garantia-guardada` recomenda.
- `sem-canal` (`assinaturas-em-dia`, `caderneta-fiado-pix`): o loop pelo grupo do prédio é desenho. A triagem
  precisa de sinal de que esses grupos existem e são abertos a links, não só a suposição.
- `area-regulada` (a variante `pequeno-locador-b2b` da `a-ideia-e-criar-uma` caiu por chegar perto de consultoria
  jurídica): a carta é do próprio comprador e só traz a conta da lei, como os modelos do Procon. O produto não
  indica advogado nem promete resultado judicial. A triagem confere se a carta gerada passa nesse limite.
- `confianca` (`a-ideia-e-criar-uma`): o comprador entrega dados do contrato a uma marca nova. O MVP não pede CPF
  nem o contrato em arquivo, só valores e datas, e a página do prédio não mostra nome de ninguém.
