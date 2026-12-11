---
id: appcc-digital
title: APPCC Digital
status: proposed
etapa: idea
veredito: continue
data: 2026-12-11
resumo: Rascunho pronto para a Triagem. Registros de APPCC no celular para restaurantes de 1 a 5 unidades, a € 25 por mês por unidade (US$ 326 no primeiro ano). Concorrentes cobram de € 29 a US$ 199; o risco é o plano grátis do SafetyCulture e o papel.
---

# APPCC Digital

> **Etapa:** Rascunhos (`/idea`) · **Resultado:** rascunho pronto para a Triagem, ainda sem nota · 2026-12-11
>
> Registros de APPCC no celular para restaurantes de 1 a 5 unidades, a € 25 por mês por unidade (US$ 326 no
> primeiro ano). Concorrentes cobram de € 29 a US$ 199; o risco é o plano grátis do SafetyCulture e o papel.
>
> **Próximo passo:** a Triagem testa se o restaurante paga pelo lembrete e pelo alerta de registro esquecido, que
> o papel não tem, e se o plano grátis do SafetyCulture já faz isso.

"APPCC Digital" é nome de trabalho. O nome visível sai do `/brand`.

> Para o dono ou gerente de um restaurante, café ou padaria pequena: os registros diários de temperatura, limpeza,
> recebimento e óleo feitos no celular da cozinha, com lembrete na hora certa, alerta quando algo sai do limite ou
> fica sem fazer, e o relatório pronto para a inspeção sanitária.

## Problema

Na União Europeia, todo negócio de alimentação precisa manter procedimentos baseados nos princípios do
APPCC/HACCP (Regulamento CE 852/2004, artigo 5) e guardar os registros que eles geram. No Brasil, a RDC 216/2004
da Anvisa pede registros parecidos aos serviços de alimentação, e o roteiro de inspeção da prefeitura de São Paulo
exige a temperatura de refrigeração "registrada em planilhas"
([roteiro de restaurantes, Prefeitura de SP](https://www.prefeitura.sp.gov.br/cidade/secretarias/upload/chamadas/roteiro_restaurantes_e_similares_intern_1363118221.pdf),
consulta em 2026-12-11). Na Espanha, o programa de inspeção do Plano Nacional de Controle 2026-2030 da AESAN diz
que o inspetor revisa a documentação do sistema e os registros gerados, e confere no local se são aplicados
([AESAN, Programa 2.1](https://www.aesan.gob.es/dam/jcr:afe233a1-b725-444a-9669-55fbf0fe6f6e/Programa_2.1_Inspeccion.pdf),
consulta em 2026-12-11).

Na cozinha, o registro é uma folha de papel pendurada na parede. Ela tem dias em branco, que alguém preenche de
memória antes da inspeção, e não avisa ninguém quando a câmara fria passa do limite: o problema aparece quando a
comida estraga. O custo tem três partes: a mercadoria perdida, a autuação quando falta registro e o tempo do
gerente conferindo papel no fim da semana. Não achamos o valor da multa por falta de registro numa fonte oficial;
um blog comercial cita sanções leves de € 300 a € 3.000 na Espanha
([Combo, 2026-12-11](https://combohr.com/es/blog/inspeccion-de-sanidad-restaurante)), sem citar a norma. O
`/triage` precisa achar a faixa em lei.

## Público

Quem paga é o dono ou o gerente de restaurante, café, padaria, cozinha central ou buffet com 1 a 5 unidades. Quem
registra são os funcionários, no celular ou tablet que fica na cozinha. O consultor de segurança alimentar, que
atende vários restaurantes, entra como canal e pode ter acesso de leitura aos registros dos clientes, mas não é o
comprador.

## Mercados-alvo

Os três idiomas do core, com o espanhol primeiro, porque o pedido escolheu a Espanha como mercado de partida.

- **Espanha (es):** "APPCC" é o termo que o setor usa, e há concorrentes com preço publicado (appticc, FoodDocs,
  Qamarero). Cobrança em euro por cartão, com Bizum como meio local a conferir na Stripe.
- **México, Colômbia, Argentina e Chile (es):** a norma muda por país (no México, a NOM-251-SSA1-2009 trata de
  práticas de higiene). Não pesquisamos aqui se ela exige registro diário; fica para o `/market`.
- **Portugal (pt):** o mesmo Regulamento 852/2004, com "HACCP" como termo mais comum. MB Way como meio local.
- **Brasil (pt):** RDC 216/2004, mais as normas estaduais (CVS 5/2013 em São Paulo). Não achamos concorrente
  brasileiro com preço publicado; o que aparece são modelos grátis de checklist da RDC 216 no SafetyCulture. Pix
  como meio de pagamento.
- **Reino Unido e Irlanda (en):** o Reino Unido tem o pacote "Safer Food, Better Business" da FSA, grátis em
  papel, e o app SFBB+ por £ 4,99 por mês por estabelecimento (US$ 6,48; R$ 37)
  ([App Store, 2026-12-11](https://apps.apple.com/gb/app/sfbb/id1405688537)). Com esse preço, o Reino Unido é o
  mercado mais difícil para € 25.
- **EUA, Canadá e Austrália (en):** o FoodDocs vende ali a US$ 199. Nos EUA, a regra é o Food Code da FDA,
  aplicado por cada condado, e o registro diário não é exigido do mesmo jeito em todo lugar; fica como expansão.

Nenhum idioma sai.

## Solução

O MVP:

1. planos de registro prontos por tipo de cozinha (restaurante, café, padaria, cozinha central), com os limites da
   regra do país já preenchidos; o dono ajusta equipamentos, horários e limites;
2. registro no celular em poucos toques, com data, hora e autor gravados pelo sistema e foto opcional;
3. lembrete no horário de cada registro e alerta ao gerente quando um valor sai do limite ou quando um registro
   não é feito no prazo, com a ação corretiva anotada;
4. relatório do período em PDF para a inspeção, organizado pelo plano APPCC, com o histórico sem edição (correção
   vira um registro novo que aponta o anterior);
5. várias unidades na mesma conta e acesso de leitura para o consultor.

Fica de fora: sensores de temperatura sem fio, etiquetas de validade, plano APPCC escrito por IA, controle de
estoque e integração com PDV.

## Por que agora

A obrigação tem mais de vinte anos, então a regra sozinha não explica o momento. O que mudou:

- a AESAN abriu o Plano Nacional de Controle 2026-2030, que mantém a revisão dos registros como parte da inspeção
  ([AESAN, Programa 2.1](https://www.aesan.gob.es/dam/jcr:afe233a1-b725-444a-9669-55fbf0fe6f6e/Programa_2.1_Inspeccion.pdf),
  consulta em 2026-12-11);
- a Lei 1/2025 de prevenção do desperdício alimentar passou a valer para a hotelaria espanhola em 2026, com multa
  de € 2.001 a € 60.000 para infração grave, e pôs o restaurante pequeno de novo diante de uma obrigação nova
  ([La Moncloa, 2025-04-02](https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/agricultura/paginas/2025/020425-ley-desperdicio-alimentos.aspx);
  [El Español, 2026-04-15](https://www.elespanol.com/sociedad/20260415/entrado-vigor-multas-restaurantes-no-ofrezcan-tapers-gratis-sobras/1003744204930_0.html)).
  Ela não exige registro de APPCC, e o plano de prevenção não vale para estabelecimentos com menos de 1.300 m²;
  serve como sinal de que o dono está ouvindo falar de fiscalização, não como motivo de compra;
- o celular já fica na cozinha e o funcionário já usa WhatsApp no turno, então registrar ali deixou de ser
  treinamento novo.

É o ponto mais fraco do rascunho: não há prazo novo que obrigue a trocar o papel.

## Diferencial

Contra o papel e a planilha: eles não lembram a hora do registro, não avisam o gerente quando a câmara sai do
limite e não provam que o registro foi feito naquele dia e não na véspera da inspeção. Aqui o sistema grava data,
hora e autor, avisa o gerente do registro que ficou sem fazer, e o relatório sai pronto.

Contra o plano grátis do SafetyCulture, que é o substituto grátis mais forte: ele é um app genérico de checklists,
com 10 usuários, inspeções ilimitadas e só 5 modelos ativos
([SafetyCulture, ajuda](https://help.safetyculture.com/000867), consulta em 2026-12-11). Uma cozinha com
temperatura por equipamento, limpeza, recebimento, óleo e pragas já passa de 5 modelos. Ele também não traz o
plano montado por tipo de cozinha com os limites da regra de cada país, e não sabemos se o plano grátis agenda
registros e avisa quando um fica sem fazer; o `/triage` confere.

Contra os pagos: o FoodDocs cobra US$ 199 e foi feito para quem tem várias unidades; o Qamarero só vende o APPCC
junto com o PDV dele; o SFBB+ só atende o Reino Unido. Contra o appticc, que cobra € 29, os € 25 daqui não são
diferencial: o que falta provar é que o appticc não atende Portugal, o Brasil e a América Latina, ou que deixa de
fora o alerta de registro esquecido.

## Primeiros clientes

- **Busca de cauda longa por modelo grátis:** "plantilla registro temperaturas APPCC pdf", "planilha controle de
  temperatura RDC 216", "HACCP temperature log template". O modelo em PDF serve de isca, e a página oferece fazer o
  mesmo registro no celular. O `/seo` mede quem ocupa a primeira página.
- **Consultores de segurança alimentar:** cada um atende dezenas de restaurantes e entrega o plano APPCC no papel.
  Com acesso de leitura aos registros dos clientes, o consultor confere à distância e indica o app aos próximos. É o
  único loop do produto, e é fraco: depende do consultor indicar.
- **Associações de hotelaria** regionais na Espanha e em Portugal, e sindicatos de bares e restaurantes no Brasil,
  como canal de parceria. Ainda sem contato.

## Vantagem de quem faz

Nenhuma informada no pedido: não há acesso declarado a restaurantes, consultores ou associações.

## Quem já cobra

Consulta em 2026-12-11. Câmbio de 2026-12-09: € 1 = US$ 1,0866
([Pound Sterling Live](https://www.poundsterlinglive.com/data/currencies/eur-pairs/EURUSD-exchange-rate/history/2026)),
US$ 1 = R$ 5,71 ([brapi](https://brapi.dev/news/dolar-recua-0-28-a-r-5-709-antes-de-decisoes-do-e438a3af)) e,
em 2026-12-04, £ 1 = US$ 1,2987
([Pound Sterling Live](https://www.poundsterlinglive.com/data/currencies/gbp-pairs/GBPUSD-exchange-rate/history/2026)).

| Produto | Preço | Onde atua | Fonte |
| --- | --- | --- | --- |
| appticc | Starter € 29 por mês (US$ 31,51; R$ 180). O pedido cita Professional € 69 e Asesor de € 69 a € 189, que não confirmamos | Espanha, em espanhol | [Capterra](https://www.capterra.com/p/10045648/appticc/) |
| FoodDocs | Standard US$ 199 e Professional US$ 299 por mês (R$ 1.136 e R$ 1.707); a página dele mostra também um plano em libras | EUA, Reino Unido e Europa, em inglês | [fooddocs.com/pricing](https://www.fooddocs.com/pricing); [Capterra](https://www.capterra.com/p/214198/FoodDocs/pricing/) |
| Qamarero | APPCC dentro do PDV, a partir de € 119 por mês (US$ 129; R$ 738) | Espanha | [qamarero.com](https://qamarero.com/software-appcc-restaurantes/) |
| SFBB+ | £ 4,99 por mês por estabelecimento (US$ 6,48; R$ 37), 90 dias grátis | Reino Unido | [App Store](https://apps.apple.com/gb/app/sfbb/id1405688537) |
| SafeTap | a partir de 15 por mês (moeda não informada), 90 dias grátis | Reino Unido | [GetApp](https://www.getapp.com/all-software/a/safetap/) |

De graça: o papel e a planilha; o pacote "Safer Food, Better Business" da FSA no Reino Unido; o plano grátis do
SafetyCulture, com modelos prontos da RDC 216 em português
([SafetyCulture](https://safetyculture.com/library/hospitality/auditoria-sanitaria-rdc-216-plhjg4wisgohp4jh));
e apps grátis de registro de temperatura como o Amparo
([App Store](https://apps.apple.com/us/app/id1614620314)) e o GoTemp
([App Store](https://apps.apple.com/es/app/gotemp/id1080248530)).

## Monetização hipotética

O dono paga uma assinatura mensal por unidade: € 25 por mês (US$ 27,17; R$ 155). No primeiro ano, € 300 por
unidade, ou US$ 325,98 (R$ 1.861). A expansão vem da segunda unidade e do consultor que traz clientes. No Brasil e
no Reino Unido o preço provavelmente fica abaixo disso: no Reino Unido o SFBB+ cobra £ 4,99, e no Brasil não
achamos referência paga. O `/monetize` valida o preço por mercado.

## Avisos das lições

- **`substituto-gratis`**, o padrão das 8 ideias que reprovaram. A mais parecida é a
  `vencimentos-sst-consultor`: obrigação legal provou que o problema existe, mas não que alguém paga quando a
  planilha basta, e o painel deu 0 de 20. Aqui o rascunho precisa mostrar, com fonte, o que o papel e o plano grátis
  do SafetyCulture não fazem: o alerta de registro esquecido e de valor fora do limite, e o plano pronto por país.
  Sem isso, a Disposição a pagar fica em 2.
- **`so-preco`:** contra o appticc, a diferença de preço é de € 4. O diferencial precisa ser o mercado que ele não
  atende (Portugal, Brasil, América Latina) ou o alerta.
- **`mercado-cheio`:** a Espanha tem pelo menos três pagos e o Reino Unido tem um app a £ 4,99. O `/market` olha
  país por país antes de chamar algum de cheio.
- **`copia-facil`:** o SafetyCulture ou o FoodDocs copiam o fluxo em semanas. O que se acumula é o histórico de
  registros, que o restaurante precisa guardar para a inspeção; isso segura o cliente, mas não impede a cópia.
- **`ticket-baixo`** não se aplica: é assinatura com uso diário.
