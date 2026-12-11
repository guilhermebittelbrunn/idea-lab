---
id: termo-por-qr
title: Termo por QR
status: proposed
etapa: idea
veredito: continue
data: 2026-12-11
resumo: Ficha de consentimento assinada no celular por QR para estúdio de tatuagem, piercing e micropigmentação, onde a vigilância sanitária exige o termo na ficha do cliente. Assinatura mensal por estúdio; versão lapidada, a triagem confere.
---

# Termo por QR

> **Versão lapidada** de 2026-12-11, vinda da `tatuagem-ficha-sanitaria` do [`refine.md`](refine.md). A versão
> anterior (termo para qualquer negócio de atividade com risco) está no git e na triagem de 2026-12-10.
>
> **Etapa:** Rascunhos (`/idea`, versão lapidada) · **Veredito:** continue · 2026-12-11
>
> Ficha de consentimento assinada no celular por QR para estúdio de tatuagem, piercing e micropigmentação, onde a vigilância sanitária exige o termo na ficha do cliente. Assinatura mensal por estúdio; versão lapidada, a triagem confere.
>
> **Próximo passo:** o `/triage` testa se o dono de estúdio, na maioria MEI, paga R$ 49 por mês e se a fiscalização aceita a ficha digital no lugar do papel.

> Para o dono de estúdio de tatuagem, piercing ou micropigmentação: a ficha de consentimento e de saúde é
> preenchida e assinada pelo cliente no próprio celular por um QR no balcão, o menor assina com o responsável, e
> o arquivo de cada cliente fica guardado, pesquisável e pronto para a fiscalização.

"Termo por QR" é nome de trabalho. O nome visível sai do `/brand`.

## Problema

Quem tatua ou perfura precisa de um termo de consentimento do cliente antes de começar, e a vigilância sanitária
local cobra isso na fiscalização. No Rio de Janeiro, a Lei 7.970/2018 manda arquivar a autorização por 3 anos no
estúdio e manter um livro de registro das pessoas atendidas, com advertência e multa para quem descumpre
([texto da lei](https://www.contabeis.com.br/legislacao/4851648/lei-rj-7970-2018/), consultado em 2026-12-11). No
Mato Grosso, o Decreto 2.461/2010 manda anexar o termo à ficha de cada cliente
([SES-MT](https://www.saude.mt.gov.br/storage/old/files/2461-[3338-120521-SES-MT].pdf)), e a Prefeitura de São
Paulo lista o termo entre os documentos exigidos
([orientação](https://www.prefeitura.sp.gov.br/cidade/secretarias/upload/saude/vigilancia_em_saude/vigilancia_sanitaria/Tatuadores_perguntas-respostas.pdf)).
Esses dois últimos vêm do resumo de uma busca; o PDF de cada um não foi lido por inteiro. A Anvisa afirma que não
há lei nacional e que a regra é estadual ou municipal
([Anvisa](https://www.gov.br/anvisa/pt-br/assuntos/servicosdesaude/saloes-tatuagens-creches/tatuagem-e-piercing)).

Hoje o termo é papel ou formulário genérico. O papel se perde, vem sem a assinatura do responsável do menor e
não diz qual texto a pessoa leu. O estúdio também precisa guardar anamnese (alergia, doença de pele, gravidez,
uso de anticoagulante) e, na Espanha, o lote e o registro da tinta usada, e junta tudo numa pasta que o fiscal
pode pedir a qualquer hora.

A frequência é alta: um estúdio atende de 30 a 300 clientes por mês, quase todos novos, e cada um assina uma
ficha por visita. Não há renovação anual.

## Público

Quem paga é o dono do estúdio de tatuagem, piercing ou micropigmentação, ou o tatuador que trabalha sozinho. O
Brasil tem 22.568 estúdios de tatuagem e piercing nos dados da Receita reunidos pelo Sebrae
([Agência Sebrae](https://agenciasebrae.com.br/dados/microempreendedores-individuais-representam-97-dos-estudios-de-tatuagem-e-piercing-abertos-em-2022/),
consultado em 2026-12-11), e 97% dos abertos em 2022 eram MEI. Quem usa sem pagar é o cliente, que assina no
celular, e o responsável do menor.

## Mercados-alvo

Português, espanhol e inglês, nessa ordem; o lançamento é no Brasil.

- **Português (Brasil):** a obrigação acima, por estado e por município, e nenhum produto do nicho achado em
  português com preço publicado. A busca "termo de consentimento tatuagem" devolve modelos de forms.app, Jotform e
  Docusign, páginas grandes e sem produto do estúdio. Há CRMs de estúdio em português, como o Tattoogenda e o
  DUBHCORE (em pré-lançamento), sem preço nem termo confirmados nas fontes lidas.
- **Espanhol (Espanha):** a regra é por comunidade autônoma. Aragão exige o consentimento informado com registro
  escrito no estabelecimento e o do representante legal para menor
  ([Aragón](https://www.aragon.es/documents/20127/674325/Orden%2012012005%20requisitos%20minimos.pdf/081cb4de-ed8e-f365-0efe-3aa78398a755)),
  e Madrid publica o modelo oficial, que pede o registro da tinta
  ([Comunidad de Madrid](https://www.comunidad.madrid/sites/default/files/doc/sanidad/samb/consentimiento_informado_tatuajes_2024.pdf)).
  Há produto pago: Clic2Sign a partir de €29 e Tattoo Studio System a partir de €20
  ([Capterra](https://www.capterra.com/p/10042434/Clic2Sign/)). Entra como expansão.
- **Inglês (EUA, Reino Unido, Austrália):** mercado cheio de software de estúdio com termo digital incluído:
  InkDesk a partir de US$ 35 por mês, Tattoo Studio Pro a partir de US$ 29, TatTool a partir de US$ 49
  ([Capterra](https://www.capterra.com/p/10039007/InkDesk/), [Vagaro](https://www.vagaro.com/learn/best-tattoo-studio-software),
  [GetApp](https://www.getapp.com/all-software/a/tattool/), consultados em 2026-12-11). Entra como expansão e
  serve de referência de preço.

A cobrança é pela Stripe nos três idiomas.

## Solução

O menor produto que resolve:

- editor da ficha por estúdio, com consentimento, anamnese e declaração de saúde, e versão: editar o texto cria
  uma versão nova, e cada assinatura fica presa à que o cliente aceitou;
- página pública de assinatura, aberta pelo QR impresso ou num tablet no balcão, sem app e sem conta para o
  cliente, com campo opcional para a saúde quando o texto permite;
- fluxo do menor: o responsável assina junto, com os dados dele;
- registro de cada assinatura com data, hora, IP, aparelho e o texto da versão, e um PDF por cliente, com campos
  de tinta e lote para o tatuador preencher;
- arquivo por cliente, com busca por nome ou telefone e exportação para a fiscalização, e prazo de guarda
  configurável (3 anos como padrão).

Fica de fora do MVP: aviso de vencimento (a ficha é por visita), integração com agenda e CRM de estúdio, livro
de registro autenticado pela vigilância (ver riscos), assinatura com certificado ICP-Brasil, nota fiscal e
modelos jurídicos por estado (o produto traz um texto inicial de exemplo, e o dono responde pelo conteúdo).

## Por que agora

O cliente de estúdio já preenche ficha no celular em muitos lugares, e o cliente chega por Instagram e WhatsApp.
O QR no balcão tira a prancheta. Em português não há produto do estúdio com a ficha e o arquivo para a fiscalização
em preço aberto; quem procura acha modelo para baixar.

## Diferencial

Contra o papel: legível, com a versão do texto e o responsável do menor, e o arquivo de 3 anos pesquisável em
vez de uma pasta.

Contra o Google Forms e o Jotform (o Jotform grátis trava em 10 documentos assinados por mês,
[Jotform](https://www.jotform.com/answers/40282401-signature-limit-on-starter-plan)): prova de qual texto foi
aceito, busca por cliente com a ficha e o PDF, e a exportação para o fiscal.

Contra os softwares de estúdio em inglês: idioma, preço em reais e a ficha como produto principal, sem pagar por
agenda e CRM que o dono já resolve com WhatsApp.

O que não está provado: que o fiscal aceita a ficha digital no lugar do papel e que o dono de estúdio paga R$ 49
por isso.

## Primeiros clientes

- **Associações e eventos:** Tattoo do Bem e Associação dos Tatuadores e Perfuradores do Brasil, sem número de
  membros achado; convenções de tatuagem (uma delas reuniu mais de 10 mil pessoas
  ([Vermelho](https://vermelho.org.br/?p=261472))).
- **Vigilância sanitária:** quem abre ou renova o alvará recebe a lista de documentos; um modelo gratuito com o
  selo do produto na página do estúdio dá visibilidade.
- **Busca de cauda longa:** "termo de consentimento tatuagem", "ficha de anamnese tatuagem", "termo de
  responsabilidade piercing menor de idade"; a primeira página são modelos, sem produto.
- **Loop do produto:** o cliente abre a página da ficha, que leva "feito com Termo por QR"; o alcance chega a
  clientes, e só uma parte deles é tatuador.

## Monetização hipotética

Assinatura mensal por estúdio: cerca de R$ 49 por mês (R$ 588 no ano, cerca de US$ 109, câmbio aproximado). Um
plano por número de tatuadores fica para o `/monetize` testar. Nos mercados em espanhol e inglês, de US$ 19 a
US$ 29 por mês, perto do piso dos concorrentes. Na conta da política, Potencial de receita 4.

## Avisos das lições

- **`substituto-gratis`**: o Google Forms e o papel já coletam o aceite. A versão se apoia na exigência da
  vigilância e no arquivo por cliente. Falta fonte de fora do painel de dono pagando por isso.
- **`area-regulada`**: toca dados de saúde (sensíveis na LGPD, art. 5º, II) e de menores (art. 14). O produto
  não pode prometer proteção contra processo nem que a ficha digital substitui o livro exigido pela vigilância.
- **`ticket-baixo`**: R$ 49 por mês passa do R$ 40 que a lição aponta como piso, mas o estúdio é MEI.
- **`copia-facil`**: os CRMs de estúdio podem incluir a ficha. O que prende é o arquivo que se acumula.
- **`sem-canal`**: as associações não têm número de membros; a triagem precisa nomear um canal com tamanho.
