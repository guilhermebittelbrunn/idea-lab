---
id: vigilancia-de-marca
title: Marca Vigiada
status: proposed
etapa: idea
veredito: continue
data: 2026-12-10
resumo: Alerta semanal, para a pequena empresa com marca no INPI, dos pedidos novos parecidos com a dela, com os 60 dias da oposição contados. Assinatura de R$ 39 (US$ 7) por marca ao mês. O risco a medir na triagem é o substituto grátis.
---

# Marca Vigiada

> **Etapa:** Rascunhos (`/idea`) · **Veredito:** continue · 2026-12-10
>
> Alerta semanal, para a pequena empresa com marca no INPI, dos pedidos novos parecidos com a dela, com os 60
> dias da oposição contados. Assinatura de R$ 39 (US$ 7) por marca ao mês. O risco a medir na triagem é o
> substituto grátis.
>
> **Próximo passo:** o `/triage` dá a nota e confere quanto custa e quem já oferece a vigilância (Siga Sua Marca,
> escritórios de marca que incluem o serviço no pacote de registro).

> Para o dono de pequena empresa que depositou ou registrou a marca no INPI: toda semana o app lê a Revista da
> Propriedade Industrial, acha os pedidos novos parecidos com a marca dele e avisa com o prazo de oposição
> contado e o custo de agir.

"Marca Vigiada" é nome de trabalho. O nome visível sai do `/brand`.

## Problema

Registrar a marca no INPI não garante que ninguém vai pedir uma parecida. O INPI não avisa o titular quando
entra um pedido semelhante: ele publica o pedido na Revista da Propriedade Industrial (RPI), que sai toda
semana, e a partir dali corre o prazo de 60 dias para a oposição. Quem não acompanha a RPI perde o prazo
([Âmbito Jurídico](https://ambitojuridico.com.br/como-monitorar-minha-marca-registrada/);
[Migalhas, "Marca registrada exige vigilância: o que o INPI não garante"](https://www.migalhas.com.br/depeso/461037/marca-registrada-exige-vigilancia-o-que-o-inpi-nao-garante),
consultados em 2026-12-10).

Perdido o prazo, sobram dois caminhos. Um é o processo de nulidade, que custa R$ 850 de taxa contra R$ 360 da
oposição (R$ 180 com o desconto para pequenas empresas e pessoas físicas) e demora mais
([tabela do INPI em vigor desde 20/12/2025](https://www.gov.br/inpi/pt-br/servicos/custos-e-pagamento/NovaTabeladeRetribuiesINPI_MARCAS_Final_20_dez_25.pdf)).
O outro é conviver com um concorrente de nome igual ou quase igual na mesma classe. Para quem vende pela
internet, isso divide a busca pelo nome e confunde o cliente.

A conferência teria de ser semanal: buscar no site do INPI cada variação do nome (grafia, som, prefixo) em
cada classe relevante. A consulta do INPI é grátis, mas procura o termo que a pessoa digita e não diz o que é
parecido. Para o dono de um restaurante ou de uma marca de roupa, fazer isso toda semana não cabe na rotina, e
na prática ninguém faz ([Monitor Mercantil](https://monitormercantil.com.br/descuido-no-monitoramento-de-marcas/)
diz que muitos titulares só controlam a data da prorrogação).

O mesmo dono também espera o próprio pedido andar. O TCU apontou que o prazo médio de decisão de um pedido sem
oposição foi de 7 para 19 meses entre 2020 e 2025, e que o estoque passou de 791 mil pedidos
([TCU](https://portal.tcu.gov.br/imprensa/noticias/tcu-analisa-sistema-para-solicitar-registro-de-marca-de-produto-no-inpi),
consultado em 2026-12-10). Nesse tempo saem exigências e despachos com prazo na mesma RPI, e quem depositou
sozinho, sem procurador, fica sem ninguém olhando.

## Público

Quem usa e paga: o dono de pequena empresa ou de marca própria com marca depositada ou registrada no INPI
(e-commerce, restaurante, clínica, marca de roupa, prestador de serviço com nome próprio). O grupo central é
quem depositou sem procurador ou cujo despachante não vigia depois do registro.

Segundo público: contadores, despachantes de marca e pequenos escritórios que atendem várias marcas e querem
oferecer vigilância aos clientes sem montar o processo à mão. Paga por faixa de marcas.

O pedido separa os dois públicos e diz qual vem primeiro, então não há leitura ambígua para perguntar.

## Mercados-alvo

- **Português, Brasil (lançamento).** É onde o problema está descrito, com a RPI semanal, o prazo de 60 dias e a
  tabela de taxas acima. Cobrança em reais, com Pix e cartão.
- **Português, Portugal (expansão, a conferir).** O INPI português publica os pedidos no Boletim da Propriedade
  Industrial e também tem prazo de oposição depois da publicação. Muitas marcas de pequenas empresas de lá são
  da União Europeia (EUIPO), o que muda a fonte de dados. A triagem confere prazo, formato do boletim e
  concorrentes.
- **Espanhol, México e Espanha (expansão).** O IMPI publica a Gaceta da Propriedade Industrial e a OEPM publica
  o BOPI, os dois com prazo de oposição contado da publicação. O produto é o mesmo com outra fonte de dados e
  outra tabela de classes vizinhas. Na Espanha vale a mesma observação da EUIPO. Os prazos e o formato de cada
  boletim ficam para a triagem conferir.
- **Inglês (fora do lançamento).** EUA e Reino Unido já têm serviços de vigilância de marca estabelecidos, com
  bases próprias e escritórios que vendem o serviço. Entrar ali seria disputar com quem já faz a mesma coisa em
  inglês. O idioma sai com esse motivo; volta se a triagem achar um público pequeno que esses serviços não
  atendem.

## Solução

O menor produto que resolve:

1. Cadastro da marca: nome, número do processo no INPI e classes (Nice). O app preenche titular, situação e
   datas a partir do número, com as RPIs passadas.
2. Importação semanal da RPI de marcas. O INPI disponibiliza a revista em XML para download
   ([manual do XML da RPI de marcas](https://www.gov.br/inpi/pt-br/backup/servicos/arquivos/rpi_xml_marcas_versao_103.pdf)).
3. Busca por semelhança entre os pedidos novos da semana e cada marca cadastrada: grafia parecida, som parecido
   em português, a marca contida no pedido, mesma classe ou classe vizinha.
4. Alerta por e-mail toda semana, mesmo quando não há conflito ("nenhum pedido parecido nesta RPI"), com cada
   pedido encontrado, o motivo da semelhança, a data final da oposição e a taxa do INPI para opor.
5. Acompanhamento do próprio processo com os despachos da mesma RPI e a data da prorrogação, com aviso antes de
   cada prazo.
6. Página pública grátis: a pessoa digita uma marca e vê os pedidos parecidos das últimas semanas, com o
   convite para vigiar.

Fica de fora do MVP: protocolar a oposição, dar parecer sobre colidência, vigiar marcas figurativas pela
imagem, vigiar domínio e redes sociais, e as fontes de Portugal, México e Espanha.

O app não diz se o pedido colide nem representa ninguém no INPI. Ele mostra o pedido parecido a tempo, explica
o prazo e o custo, e diz que a decisão de opor é do titular ou de um agente ou advogado que ele escolher. Não
cobra comissão por indicação.

## Por que agora

- O INPI recebeu quase 505 mil pedidos de marca em 2025, um recorde, e a maioria veio de microempreendedores
  individuais e pequenas empresas
  ([LexLegal, republicando a Agência Brasil](https://lexlegal.com.br/?p=55242);
  [ABC da Comunicação](https://www.abcdacomunicacao.com.br/recorde-de-marcas-no-inpi-em-2025-teve-maioria-dos-pedidos-de-microempreendedores-individuais-e-pequenas-empresas/),
  consultados em 2026-12-10). Em 2023, 51% dos 387 mil pedidos já eram de MEI, ME ou EPP. Cada pedido novo é
  um titular que vai precisar vigiar, e uma marca nova que pode ser parecida com a de alguém.
- Com mais pedidos, a RPI de cada semana fica maior, e a busca à mão fica mais longa.
- A espera pela decisão (19 meses em média, pelo TCU) deixa o titular mais de um ano com o processo aberto e
  prazos saindo na RPI sem aviso.
- A tabela de taxas do INPI que vale desde 20/12/2025 deixa clara a diferença de custo entre agir no prazo
  (oposição, R$ 360 ou R$ 180) e agir depois (nulidade, R$ 850).
- O INPI criou filas de exame separadas para pedidos com e sem oposição
  ([Portaria INPI/PR nº 36/2025](https://www.gov.br/inpi/pt-br/central-de-conteudo/legislacao/arquivos/documentos/2025pr-36-portaria-sobre-a-criacao-de-novas-filas-de-exame-no-ambito-do-projeto-oposicao-2-0-para-marcas-republicacao.pdf)).
  A triagem confere se isso muda o peso da oposição para o pequeno titular.

## Diferencial

O que se usa hoje é a consulta grátis do INPI, feita à mão e quase nunca, ou o escritório de marcas, que
cobra pela vigilância à parte ou inclui no pacote de quem registrou com ele. Há também ferramentas de alerta,
como o Siga Sua Marca, citado pelo Âmbito Jurídico, sem preço público encontrado; a triagem precisa levantar o
que ele faz e quanto cobra.

O produto faz o que a consulta do INPI não faz: lê a RPI inteira toda semana, compara por grafia, som e
classe, e entrega o resultado com o prazo contado. Não depende de a pessoa lembrar de entrar no site nem de
saber que variações procurar. Para quem depositou sozinho, é a única vigilância que existe, já que não há
escritório no meio.

O chatbot de IA não resolve: ele não tem a RPI da semana. O dado público precisa ser baixado, guardado e
cruzado com a marca do cliente toda semana.

Contra o escritório, o produto atende quem não tem um, com preço de assinatura de software, e serve ao
próprio escritório pequeno como ferramenta para vigiar a carteira.

## Primeiros clientes

- **Busca.** Termos de quem já sentiu o problema ou está no meio do processo: "acompanhar processo INPI",
  "alguém registrou marca parecida com a minha", "vigilância de marca", "oposição de marca prazo". O volume de
  cada termo fica para o `/seo` medir.
- **Página pública grátis.** Quem checa uma marca vê os pedidos parecidos das últimas semanas, já com prazos
  abertos quando houver. É a demonstração do produto e o ponto de cadastro. Cada página de checagem pode virar
  página indexável por marca ou por termo, o que alimenta a busca.
- **Contadores, despachantes e pequenos escritórios de marca.** Um contador com 50 clientes que têm marca
  própria leva todos de uma vez num plano de escritório. É o canal com mais marcas por venda.
- **Conteúdo para quem acabou de depositar.** Quem deposita sem procurador é o público central e chega pela busca sobre o
  próprio processo. O e-book do INPI para pequenas empresas
  ([gov.br/inpi](https://www.gov.br/inpi/pt-br/central-de-conteudo/publicacoes-de-propriedade-industrial/ebook_registro_de_marcas_para_mpmes.pdf))
  mostra que o órgão também mira esse público.

Quem pediu não indicou acesso próprio a um nicho; os canais acima são hipótese para a triagem medir.

## Monetização hipotética

O titular paga assinatura por marca vigiada: cerca de R$ 39 por mês (perto de US$ 7) ou R$ 390 por ano (perto
de US$ 72). Uma marca em mais de uma classe continua sendo uma assinatura. Escritórios e contadores pagam por
faixa de marcas, com preço por marca menor. Em Portugal e na Espanha o preço seria em euros e, no México, em
pesos, a partir do que os serviços de lá cobram.

Câmbio aproximado. É hipótese; o `/monetize` valida.

## Avisos das lições

- **`substituto-gratis` (as oito ideias do portfólio).** A consulta do INPI é grátis, e há ferramenta de alerta
  no mercado (Siga Sua Marca). Em Assinaturas em Dia e Vencimentos SST, o painel ficou com o grátis porque o
  produto não mostrou o que fazia a mais. Aqui a triagem precisa mostrar que a busca por semelhança na RPI
  inteira acha o que a consulta grátis não acha, e saber o preço e o alcance do Siga Sua Marca e do que os
  escritórios incluem no registro.
- **`ticket-baixo` e retenção (Garantia Guardada).** R$ 468 por ano passa do piso de R$ 50 por cliente, mas o
  valor aparece num evento raro, o pedido parecido. Garantia Guardada morreu porque ninguém pagava anuidade por
  algo que só serve quando dá problema. Para não repetir, o produto precisa entregar algo toda semana (o
  relatório da RPI, o andamento do próprio processo e os prazos dele) e a triagem precisa de sinal de que o
  titular renova depois de meses sem conflito. O plano anual ajuda.
- **`copia-facil`.** A RPI em XML é pública, e qualquer escritório ou concorrente pode fazer a mesma leitura. O
  que dá trabalho copiar é a qualidade da comparação por som e grafia em português e o índice acumulado de
  semanas. A triagem deve medir se isso basta.
- **`sem-canal` (Assinaturas em Dia, Fiado em Dia, Leitor de Cláusulas).** O loop da página pública é desenho
  até ser medido. A triagem precisa do volume dos termos de busca e de quem ocupa a primeira página deles
  (provavelmente escritórios de marca e o próprio INPI).
- **`area-regulada`.** O Leitor de Cláusulas perdeu a variante B2B porque o relatório chegava perto de
  consultoria jurídica. Aqui o produto mostra dado público e prazo, não diz se há colidência e não indica
  advogado com comissão. A triagem confere a linha da OAB sobre captação e o que se pode prometer.

## Perguntas em aberto

Nenhuma para quem acompanha o board. O nome visível sai do `/brand`, e o público está definido no pedido.
