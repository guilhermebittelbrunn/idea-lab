---
id: termo-por-qr
title: Termo por QR
status: proposed
etapa: idea
veredito: continue
data: 2026-12-10
resumo: Termo de responsabilidade assinado no celular por QR, com versão do texto congelada, fluxo de menor e busca no balcão, para negócios de atividade com risco. Assinatura mensal por local; 29/35 estimado, a triagem confere.
---

# Termo por QR

> **Etapa:** Rascunhos (`/idea`) · **Veredito:** continue · 2026-12-10
>
> Termo de responsabilidade assinado no celular por QR, com versão do texto congelada, fluxo de menor e busca no
> balcão, para negócios de atividade com risco. Assinatura mensal por local; 29/35 estimado, a triagem confere.
>
> **Próximo passo:** o `/triage` testa o substituto grátis (Google Forms e o módulo de contrato dos sistemas de
> academia) e o que um termo vale no Brasil diante do Código de Defesa do Consumidor.

> Para o dono de negócio de atividade com risco (parque de trampolim, operador de passeio de aventura, escola de
> surfe, escalada ou luta, box de crossfit, estúdio de tatuagem): o termo de responsabilidade é escrito uma vez,
> cada participante assina no próprio celular por um QR no balcão, e o termo certo aparece em segundos quando
> alguém se machuca.

"Termo por QR" é nome de trabalho. O nome visível sai do `/brand`.

## Problema

Todo negócio em que o cliente pode se machucar pede um termo antes da atividade: ciência dos riscos, declaração
de saúde, autorização de uso de imagem e, para menor de idade, a assinatura do responsável. Hoje isso é papel ou
formulário genérico.

O papel falha de quatro jeitos. Fica ilegível ou incompleto, sem a assinatura do responsável do menor. Ocupa
pastas que ninguém consulta. Não diz qual versão do texto a pessoa leu, se o termo mudou no meio do ano. E some
quando mais importa: depois de um acidente, a seguradora ou o advogado pede a prova e alguém passa a tarde
procurando uma folha.

O formulário genérico (Google Forms, Jotform) resolve a coleta, mas não guarda o texto exato aceito por cada
pessoa, não separa o menor do responsável, não avisa quando o termo anual vence e não tem uma busca rápida para o
atendente confirmar, na hora do check-in, que aquela pessoa já assinou.

A frequência depende do negócio. Num parque de trampolim ou num passeio de aventura, quase todo participante é
novo e assina no dia; numa academia ou num box, a assinatura é anual, mas a conferência acontece em toda entrada.
O custo aparece como fila no balcão, tempo do atendente e, no pior caso, um processo sem a prova de que o cliente
foi informado do risco.

## Público

Quem paga é o dono ou o gerente do negócio, com 50 a 2.000 participantes por mês. Quem usa sem pagar é o
participante, que assina pelo celular, e o atendente, que consulta no balcão.

São dois grupos com o mesmo produto e ritmos diferentes:

- **Entrada avulsa:** parque de trampolim, operador de passeio de aventura (rafting, tirolesa, rapel), escola de
  surfe e de escalada com aula experimental, estúdio de tatuagem. Muitos participantes novos por mês, assinatura a
  cada visita ou evento. É onde o Smartwaiver construiu o mercado nos EUA e onde o QR traz mais gente nova à
  página do termo.
- **Matrícula recorrente:** academia pequena, box de crossfit, escola de luta. Termo anual, renovação e busca na
  entrada. Parte desse público já usa um sistema de gestão (EVO, Tecnofit, Next Fit) que pode ter contrato
  digital; a triagem confere.

O rascunho mantém os dois porque o produto é o mesmo. A recomendação é começar pela entrada avulsa, onde o volume
de assinaturas e o loop são maiores e o sistema de academia não chega. O `/market` decide.

## Mercados-alvo

Português, espanhol e inglês, nessa ordem.

- **Português (Brasil e Portugal):** as buscas por termo de responsabilidade em português devolvem modelos de
  documento e formulários genéricos, sem produto do nicho
  ([forms.app](https://forms.app/pt/modelos/formularios-de-liberacao),
  [Rocket Lawyer](https://www.rocketlawyer.com/br/pt/familia-e-pessoal/declaracoes/guia-legal/termo-de-responsabilidade),
  consultados em 2026-12-10). No Brasil, a validade da assinatura eletrônica entre particulares vem da MP
  2.200-2/2001 (art. 10, § 2º), que aceita qualquer meio de comprovar autoria que as partes admitam
  ([Planalto](https://www.planalto.gov.br/ccivil_03/mpv/antigas_2001/2200-2.htm)). A Lei 14.063/2020 trata da
  assinatura em interações com o poder público
  ([Planalto](https://planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l14063.htm)). Em Portugal vale o
  regulamento europeu eIDAS e a GDPR para os dados.
- **Espanhol (México, Espanha, Colômbia, Argentina, Chile):** há ferramentas em inglês com página traduzida
  (aWaiver e Waiver Electronic no [Capterra Argentina](https://www.capterra.com.ar/software/205159/awaiver) e no
  [Capterra México](https://www.capterra.mx/reviews/168335/waiverelectronic)) e sistemas de academia com contrato
  digital ([Virtuagym](https://business.virtuagym.com/es/gestion-de-contratos-digitales/)), consultados em
  2026-12-10. Nenhum produto do nicho nasceu em espanhol, pelo que se achou até aqui. Cada país tem a própria lei
  de proteção ao consumidor; a triagem confere o que o termo vale no México e na Espanha.
- **Inglês (EUA, Reino Unido, Canadá, Austrália):** mercado cheio. Smartwaiver cobra a partir de US$ 18 por mês,
  com cobrança por termo assinado ([Software Advice](https://www.softwareadvice.com/cms/smartwaiver-profile/),
  [Capterra](https://www.capterra.com/p/168238/Smartwaiver/)); WaiverSign, WaiverForever e outros atendem bem.
  As reclamações no [G2](https://www.g2.com/products/smartwaiver) citam o quiosque que não roda em Android e o
  status que demora a atualizar no check-in (consultas em 2026-12-10). O inglês entra como expansão, com esse
  ponto fraco como argumento, não como mercado de lançamento.

A cobrança é pela Stripe nos três idiomas. Não há diferencial que dependa de um meio de pagamento local.

## Solução

O menor produto que resolve:

- editor do termo por local, com os campos padrão (dados do participante, declaração de saúde, ciência dos
  riscos, uso de imagem) e versão: editar o texto cria uma versão nova, e as assinaturas antigas continuam presas
  à versão que aceitaram;
- página pública de assinatura, aberta pelo QR impresso ou num tablet no balcão, sem app para instalar e sem
  conta para o participante;
- fluxo do menor: o responsável assina por um ou mais filhos num só envio;
- registro de cada assinatura com data, hora, IP, aparelho e o texto da versão, e um PDF por participante;
- validade por termo (anual, por evento ou por pacote), com aviso ao participante quando vence e status na busca;
- busca no balcão por nome ou telefone, com "válido", "vencido" ou "não assinou".

Fica de fora do MVP: integração com sistemas de academia e de reserva, check-in por catraca, assinatura com
certificado ICP-Brasil, pagamento da atividade, app nativo de quiosque e modelos jurídicos prontos por atividade
(o produto traz um texto inicial de exemplo, e o dono é quem responde pelo conteúdo).

## Por que agora

O celular com câmera que lê QR virou o jeito comum de entrar em qualquer coisa: cardápio, ingresso, check-in.
Pedir ao cliente que assine no próprio aparelho já não estranha ninguém, e o balcão não precisa de tablet.

O mercado em inglês está pronto há anos, com Smartwaiver e concorrentes cobrando por mês e por assinatura, mas
nenhum deles fala português nem trata o termo como o negócio daqui escreve. Em português, quem procura um termo
de responsabilidade acha modelo para baixar, não ferramenta (consultas em 2026-12-10, links em Mercados-alvo). A
tecnologia já existe; falta o produto no idioma e no nicho.

## Diferencial

Contra o papel: o termo aparece em segundos, legível, com a versão do texto e a assinatura do responsável do
menor.

Contra o Google Forms e o Jotform, que são grátis ou baratos, o produto faz quatro coisas que o formulário não
faz sem montagem manual:

- prova de qual texto foi aceito, porque a versão fica congelada em cada assinatura e vai para o PDF;
- busca no balcão com o status de validade, em vez de abrir uma planilha de respostas;
- validade com aviso de renovação, que o formulário não tem;
- um envio do responsável cobrindo vários filhos, com os dados de cada um separados.

Contra o Smartwaiver e parecidos: idioma, preço na moeda local e um quiosque que é só uma página web, e por isso
roda em qualquer tablet, inclusive Android, que é a reclamação do G2.

O que ainda não está provado, e é a pergunta central da triagem: se o dono de negócio paga por essas quatro
coisas quando o formulário grátis já coleta o "aceito".

## Primeiros clientes

- **Loop do produto:** todo participante abre a página do termo, que leva "termo feito com Termo por QR". Num
  parque de trampolim são centenas de pessoas por mês, e entre elas há pais que gerenciam escolinhas, instrutores
  e donos de outros negócios do nicho.
- **Comunidades e diretórios:** grupos de donos de box de crossfit, a ABETA (Associação Brasileira das Empresas de
  Turismo de Aventura) e os operadores certificados que ela lista, federações e associações de surfe e de
  escalada, grupos de estúdios de tatuagem.
- **Busca de cauda longa:** "termo de responsabilidade academia modelo", "termo de responsabilidade passeio menor
  de idade", "termo de responsabilidade tatuagem". A primeira página hoje é de modelos para baixar; uma página por
  atividade, com o modelo grátis e o botão para assinar online, disputa esses termos.

## Monetização hipotética

O dono paga uma assinatura mensal por local, com franquia de assinaturas por mês e um plano maior por volume.

- Brasil: cerca de R$ 59 por mês (cerca de US$ 11, câmbio aproximado; o `/monetize` confere a cotação e a fonte).
- Mercados em espanhol e inglês: cerca de US$ 19 por mês, perto do piso do Smartwaiver.

No primeiro ano, de US$ 130 a US$ 230 por cliente (R$ 700 a R$ 1.250), sem contar plano maior. Na conta da
política, é Potencial de receita entre 4 e 5. O `/monetize` valida o preço e o corte da franquia.

## Avisos das lições

- **`substituto-gratis`** (caiu em todas as 8 ideias do portfólio; em especial `vencimentos-sst-consultor`, onde
  a planilha grátis bastava, e `assinaturas-em-dia`). Aqui os substitutos são o Google Forms e o módulo de
  contrato dos sistemas de academia. A ideia precisa mostrar, com fonte de fora do painel, que donos reais
  reclamam do formulário genérico ou pagam por algo parecido, e que o sistema de academia não cobre a entrada
  avulsa. Por isso a recomendação de começar pela entrada avulsa.
- **`ticket-baixo`** (5 ideias). Evitado no desenho: assinatura mensal do negócio, não compra avulsa. O risco é o
  plano brasileiro ficar perto dos R$ 19,90 de `aulas-em-pacote`; abaixo de R$ 40 por mês a conta volta a ficar
  apertada.
- **`copia-facil`** (6 ideias). O Jotform e os sistemas de academia podem lançar um modelo parecido. O que prende o
  cliente é o arquivo de termos assinados que se acumula no produto, e isso só vale depois de alguns meses de uso.
- **`sem-canal`** (3 ideias, entre elas `caderneta-fiado-pix`, onde o extrato por link era só desenho). O QR no
  balcão também é desenho até alguém medir. A triagem precisa de um canal nomeado e alcançável além do loop: a
  lista de operadores da ABETA ou um grupo de donos de box com número de membros.
- **`area-regulada`** (nenhuma ideia ainda, mas esta toca duas áreas). Dados de menores (LGPD, art. 14, e GDPR) e
  o valor jurídico do termo: em relação de consumo, a cláusula que exonera o fornecedor da responsabilidade é nula
  (CDC, arts. 25 e 51, I). O termo prova que o cliente foi informado do risco e declarou a própria saúde; não
  isenta o negócio de culpa. O produto não pode prometer "proteção contra processo". A triagem escreve a seção
  "Área regulada" com o que a página de venda pode e não pode dizer.
