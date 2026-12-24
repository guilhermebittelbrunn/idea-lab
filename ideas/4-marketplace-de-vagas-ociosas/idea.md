---
id: 4-marketplace-de-vagas-ociosas
title: Horário Vago
status: proposed
etapa: idea
veredito: continue
data: 2026-12-23
resumo: "O estabelecimento paga cerca de R$ 59 por mês (US$ 10,42) para oferecer o horário que ia perder a quem está perto. A Fresha já tem desconto de última hora em português, por R$ 39,95; a diferença está no alerta único para várias categorias e em não exigir troca de agenda."
---

# Horário Vago

> **Etapa:** Rascunhos (`/idea`) · **Resultado:** rascunho pronto para a triagem · 2026-12-23
>
> O estabelecimento paga cerca de R$ 59 por mês (US$ 10,42) para oferecer o horário que ia perder a quem está perto. A Fresha já tem desconto de última hora em português, por R$ 39,95; a diferença está no alerta único para várias categorias e em não exigir troca de agenda.
>
> **Próximo passo:** a Triagem confere se um estabelecimento paga por isso sozinho e se dá para juntar consumidores suficientes numa cidade sem anúncio pago.

> Para quem atende com hora marcada e tem um horário vazio hoje: publicar a vaga com desconto em segundos e avisar
> quem mora ou trabalha perto e já disse que quer aquele serviço.

"Horário Vago" é nome de trabalho. O pedido fala em "vagas ociosas", mas "vaga" sozinha lembra emprego. O nome visível
sai da Marca (`/brand`) e precisa funcionar em inglês e espanhol.

## Problema

Um horário vazio não vai para o estoque: às 17h01 a cadeira, a maca ou a quadra das 17h já não rendem nada, e o
aluguel e parte da equipe custam o mesmo. Uma cartilha do Sebrae de Pernambuco para tatuadores e designers de
sobrancelhas trata o cancelamento como tempo ocioso e sugere cobrar adiantamento para reduzir faltas
([Sebrae PE](https://sebrae.com.br/Sebrae/Portal%20Sebrae/UFs/PE/Anexos/Tatuadores-e-designers-de-sobrancelhas-saiba%20-como-evitar-o-temido-no-show.pdf),
resultado de busca em 2026-12-23).

Hoje quem quer preencher a vaga posta nos stories, manda mensagem aos clientes ou chama a lista de espera. Isso só
alcança quem já é cliente. Quem está a dois quarteirões e faria uma massagem com 40% de desconto não fica sabendo.

O custo é o preço do serviço menos o material e a comissão do profissional, a cada horário perdido. Não achei número
público de taxa de ocupação ou de faltas em salões, barbearias ou quadras no Brasil. A frequência fica como hipótese.

## Público

**Quem paga:** o estabelecimento pequeno que atende com hora marcada e tem horários fracos ou cancelamentos. O pedido
cita clínicas de estética, barbearias e salões, massagem, quadras, aulas particulares, estúdios fotográficos e serviços
automotivos.

**Quem usa de graça:** o consumidor com horário flexível, que escolhe os interesses e a região uma vez e recebe só o que
combina. No pedido ele aparece como "membro"; aqui, membro é quem tem cadastro, sem mensalidade.

As sete categorias do pedido continuam no produto. O lançamento proposto é menor, porque um marketplace vazio não serve
a nenhum dos lados: uma cidade e duas categorias, **estética com massagem** e **quadras**. A primeira é o exemplo do
pedido e é a mais disputada. A segunda fica fora do foco de Booksy e Fresha, que são de beleza e bem-estar, e a hora
vazia da quadra não gasta material. O `/market` confirma ou troca as duas.

## Mercados-alvo

O problema é igual nos três idiomas. O que muda é a concorrência. Como a oferta é local, cada cidade nova é um
lançamento novo: traduzir o app não abre um país.

- **Português, Brasil primeiro.** Fresha e Booksy atuam aqui e não cobram comissão por cliente novo (tabela abaixo). O
  consumidor paga no local, então o Pix não depende do app. Portugal fica para a expansão; a Booksy já tem página de
  preços lá.
- **Espanhol: México, Espanha, Colômbia, Argentina e Chile.** A Fresha promete descontos fora do pico e de última hora
  também em espanhol ([ficha do app](https://idescargar.com/fresha/), resultado de busca em 2026-12-23). Na Espanha, o Belleceo deixa filtrar vagas na próxima hora
  ([Google Play](https://play.google.com/store/apps/details?id=com.belleceo.app&hl=es), resultado de busca em
  2026-12-23). Não pesquisei concorrente local na América Latina; a Triagem confere.
- **Inglês: EUA, Reino Unido, Canadá e Austrália.** Preço maior e concorrência mais direta: o Lately faz isto em Los
  Angeles, e a Booksy cobra comissão por cliente novo nos EUA e no Reino Unido.

## Solução

O menor produto que resolve:

1. Cadastro do estabelecimento: nome, categoria, endereço e serviços com o preço cheio.
2. Publicar a vaga pelo celular: serviço, horário e desconto. Funciona com qualquer agenda, inclusive a de papel.
3. Interesses do consumidor: categorias, região (bairro ou CEP, com raio), desconto mínimo e horários em que aceita
   aviso.
4. Alerta para quem combina, por notificação do navegador e por e-mail, com limite de avisos por dia.
5. Página pública da vaga, com preço cheio, preço com desconto e botão de reservar. O primeiro que reserva leva, e a
   vaga some.
6. Reserva com estados simples (reservada, cancelada, compareceu, faltou) e contato por `wa.me`. O pagamento é no local.
7. Painel do estabelecimento com vagas publicadas, preenchidas e valor recuperado no mês.

Ficam de fora: pagamento pelo app com repasse, que exigiria Stripe Connect; WhatsApp por API; integração com as agendas;
app nativo; avaliações; preço dinâmico.

Conta do Tamanho do MVP pela [`core-stack.md`](../../.claude/core-stack.md): estabelecimento e serviços (1,5) + vaga
(1,5) + interesses (1,5) + distância a partir do CEP (1) + regra de combinação com limite de avisos (2) + página pública
com reserva (1,5) + estados da reserva (1,5) + notificação do navegador (2,5) + dois e-mails (1) + `wa.me` (0,5) = 14,5
dias. Nota 3, no limite dos 15. A notificação do navegador não está na tabela do core e o valor dela é estimativa minha.

O aviso é o ponto técnico mais frágil. Com duas horas até o horário, o e-mail pode chegar tarde. No iPhone, a
notificação do navegador só funciona a partir do iOS 16.4 e se a pessoa puser o site na tela de início
([WebKit](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/), 2026-12-23).

## Por que agora

- Há mais gente disputando o mesmo cliente: 236 mil pequenos negócios de beleza abriram no Brasil em 2025, 18,5% a mais
  que no ano anterior
  ([Agência Sebrae](https://agenciasebrae.com.br/cultura-empreendedora/a-cada-hora-27-negocios-de-beleza-sao-abertos-no-pais-crescimento-foi-de-185-em-2025/),
  2026-12-23).
- Desde 2023 um site consegue mandar notificação ao iPhone sem app na loja (WebKit, acima).
- Há produtos novos testando a mesma tese: o Lately em Los Angeles e o Carden Last Minute na França.

O argumento contrário também pesa. A tese é antiga e já falhou: o Beautified, de vagas de última hora em Nova York,
fechou em 2015 ([Quartz](https://qz.com/quartzy/1203605/glamsquad-vensette-and-beautified-the-problem-with-on-demand-beauty-apps),
trecho lido só no resultado de busca em 2026-12-23). O Regi, da Allergan, encerrou em junho de 2020, pouco mais de um ano
depois do lançamento, com 370 profissionais em três cidades
([Yahoo/WWD](https://www.yahoo.com/news/allergan-shuts-down-demand-beauty-205030313.html), 2026-12-23). O Vaniday,
marketplace de beleza, saiu do Brasil e de outros países, e o ex-presidente admitiu que não dava lucro
([KrASIA](https://kr-asia.com/why-beauty-booking-app-vaniday-relaunched-in-singapore-after-a-sudden-global-closure),
2026-12-23).

## Diferencial

"Desconto de última hora" não é diferencial: a Fresha já o oferece em português, e a Booksy o anuncia na página dos EUA
(a página brasileira não cita o recurso). "Sem comissão" também não é, porque nenhuma das duas cobra por cliente novo nas
páginas em reais. O que sobra, como hipótese:

- **Não exige trocar de agenda.** As ofertas da Fresha e da Booksy saem da agenda delas. Quem usa outro sistema, caderno
  ou WhatsApp teria de migrar tudo para anunciar um horário. Aqui ele publica a vaga e mantém o que usa.
- **Um alerta para várias categorias.** O consumidor diz uma vez que quer massagem, quadra e lavagem de carro perto do
  trabalho. Booksy e Fresha ficam em beleza e bem-estar, e os apps de quadra, em esporte. Não achei quem junte as
  categorias.
- **O aviso vai até a pessoa.** Nos stories e na lista de espera, só vê quem já segue ou já é cliente.
- **A oferta não vira tabela de preços.** Ela aparece para quem recebeu o alerta e some depois. Isso reduz, sem
  eliminar, o medo de o cliente fixo passar a esperar o desconto.

O primeiro item é o mais defensável, mas a vaga digitada à mão pode ser vendida duas vezes se o dono esquecer de baixar
a que preencheu por fora. Nenhum dos quatro impede cópia. O que se acumularia com o uso é a base de consumidores de uma
cidade, e ela ainda não existe.

## Primeiros clientes

Hipótese: uma cidade, um grupo de bairros e as duas categorias do lançamento.

- **Estabelecimentos (os primeiros 100):** abordagem direta pelo Google Maps e pelo Instagram, começando por quem já
  posta "horário disponível hoje" nos stories. Esse post mostra que a dor existe e que a pessoa aceita divulgar. A
  mensalidade só começa depois da primeira vaga preenchida.
- **Consumidores:** o estabelecimento divulga o link da vaga nos próprios stories e no WhatsApp. Quem abre e perde a
  vaga deixa os interesses e passa a receber as próximas.
- **Busca:** páginas por categoria e bairro, como "massagem hoje em Pinheiros", quando houver oferta.

O loop tem um custo: o estabelecimento manda o próprio público para um lugar onde os vizinhos também anunciam. Se ele
perceber assim, para de divulgar. Chegar aos primeiros 100 também depende de conversa individual, o que pesa em
Operação enxuta a cada cidade nova.

## Vantagem de quem faz

Nenhuma informada. Uma associação comercial, uma rede de arenas ou um grupo de donos de salão ao alcance de quem pediu
mudaria a nota de Aquisição barata. Dá para verificar com uma lista de dez estabelecimentos, pelo nome, que topem
publicar vagas por um mês.

## Quem já cobra

Consultas em 2026-12-23. Câmbio: US$ 1 = R$ 5,6635, PTAX de venda de 2026-12-22
([Banco Central](https://ptax.bcb.gov.br/ptax_internet/consultarUltimaCotacaoDolar.do)).

| Produto | Preço | O que faz pela vaga vazia | Onde não atua |
| --- | --- | --- | --- |
| [Fresha](https://www.fresha.com/pricing) | R$ 39,95/mês (US$ 7,05) para um profissional; R$ 26,95/mês por membro na equipe; cliente novo do marketplace grátis na página em reais | [Oferta de última hora](https://www.fresha.com/help-center/knowledge-base/marketing/101318-create-last-minute-offers-on-appointments) com janela e desconto; o [app em português](https://apps.apple.com/br/app/fresha/id1297230801) anuncia descontos de última hora | Foco em beleza e bem-estar; exige a agenda deles |
| [Booksy Brasil](https://biz.booksy.com/pt-br/precos) | R$ 99,99/mês (US$ 17,66) + impostos; R$ 20 por agenda extra; sem comissão por cliente novo no Brasil | Lista de espera e marketplace; [desconto de última hora e happy hour](https://biz.booksy.com/en-us/features/marketing-tools) na página dos EUA; [52 mil avaliações](https://apps.apple.com/br/app/booksy-para-clientes/id723961236) no app de clientes | Foco em beleza; exige a agenda deles |
| [Boona](https://boona.app/) | US$ 2/mês + US$ 1 por funcionário | Mostra a vaga com desconto na página de reservas do salão; site em português | Só a página do próprio salão |
| [Carden Last Minute](https://carden.app/en/last-minute) | € 29,90/mês + 10% do acréscimo | Abre vagas do dia por um preço maior e recusa desconto | Só na França |
| [Lately](https://apps.apple.com/us/app/id6758861104) | Grátis para o consumidor; preço do salão não encontrado | O mais parecido: vagas do mesmo dia com desconto em salões e spas | Só em Los Angeles; 11 avaliações |
| [Treatwell](https://whito.co.uk/beauty-salons/treatwell-cost-salons-uk/) | 35% + imposto na primeira reserva do cliente novo, no Reino Unido, segundo análise de terceiro | Marketplace de beleza | Fora de beleza |
| [Partiu Play](https://www.partiuplay.com.br/software-para-aluguel-de-quadras) | R$ 139,90/mês (US$ 24,70) | Cupom para horário ocioso e fila de espera nas quadras | A página não descreve vitrine para jogadores |
| [EspelhoPro](https://espelhopro.com.br/) | R$ 69,90/mês (US$ 12,34) | Desconto automático por dia, horário e serviço | Só clientes do próprio salão |

Na França, o [Anybuddy](https://www.anybuddyapp.com/en) junta quadras livres de mais de 2 mil clubes, pelos números
dele, e seria gratuito para o clube
([Made in Marseille](https://madeinmarseille.net/actualite/marseille/49038-anybuddy-appli-terrain-tennis/), resultado de
busca em 2026-12-23). A pesquisa não achou, no Brasil, um marketplace de vagas ociosas que junte categorias. Isso pode ser
espaço livre ou sinal de que o modelo não se paga.

**O que resolve de graça:** stories do Instagram, status e grupos do WhatsApp e a lista de espera anotada à mão. Sistemas
baratos já automatizam isso: o [wendaa](https://wendaa.com.br/) (R$ 30/mês) gera a imagem com os horários vagos do dia e
avisa a lista de espera. Nenhum deles alcança quem ainda não conhece o estabelecimento. É por esse alcance que ele
pagaria, e no primeiro dia o produto ainda não tem alcance para vender.

## Monetização hipotética

O estabelecimento paga uma assinatura, como no pedido. A hipótese é R$ 59 por mês (US$ 10,42) por endereço, com vagas
ilimitadas: R$ 708 (US$ 125) no primeiro ano se ficar os doze meses. O preço fica entre a Fresha e a Booksy, que
entregam a agenda inteira junto, então só se sustenta se as vagas forem preenchidas.

Num serviço de R$ 100 com 40% de desconto, uma vaga preenchida rende R$ 60 antes de material e comissão do profissional.
Uma por mês cobre a mensalidade no papel, e duas deixam sobra. O cliente continua pagando enquanto o painel mostrar mais
dinheiro recuperado do que mensalidade.

A mensalidade começa depois da primeira vaga preenchida, porque ninguém paga por um marketplace vazio. O consumidor não
paga. Comissão por reserva fica fora do MVP: com o pagamento no local, seria preciso conferir cada atendimento. O
`/monetize` compara a assinatura com a cobrança por vaga preenchida.

## Área regulada, para a Triagem conferir

- **Procedimentos médicos e odontológicos ficam fora do MVP.** Uma análise jurídica diz que a Resolução CFM 2.336/2023
  permite ao médico anunciar desconto, sem vantagem casada
  ([Jurídico Certo](https://juridicocerto.com/p/thiago-reis2/artigos/medico-pode-divulgar-preco-de-consulta-nas-redes-o-que-mudou-com-a-cfm-2-336-2023-7878),
  resultado de busca em 2026-12-23). A regra dos dentistas parece mais restrita, e não li o texto dela. Clínicas de
  estética entram com serviços como limpeza de pele e massagem, sem injetáveis.
- **Localização do consumidor é dado pessoal.** O MVP pede bairro ou CEP, e não a posição do aparelho.

## Avisos das lições

- **`mercado-cheio` e `copia-facil`.** O Roteiro Musical e a Obra em Fotos reprovaram porque o recurso que chamavam de
  diferença já existia num concorrente barato. Aqui a busca pelo recurso achou o mesmo: Fresha, Booksy e Boona têm
  desconto de última hora, a partir de US$ 2 por mês. Para ter outro resultado, a ideia precisa mostrar
  estabelecimentos que não usam nenhum dos três e não querem migrar, ou categorias que eles não atendem.
- **`substituto-gratis`.** Repetiu-se em 23 das 24 ideias do portfólio. O que o grátis não faz é alcançar quem ainda não
  é cliente, e isso só vale com consumidores cadastrados por perto. Sem essa prova, Disposição a pagar tende a ficar em 2.
- **`sem-canal`.** A Lista do Buffet e o Lance Certo pararam por falta de acesso a quem paga. Esta ideia precisa de dois
  públicos ao mesmo tempo e na mesma região. Muda o resultado um grupo de estabelecimentos já combinado numa cidade.
- **`operacao-manual`.** Cada cidade pede abordagem individual e acompanhamento até haver oferta dos dois lados.
- **Hábito de terceiro.** O Hora de Renovar ensinou a testar à mão quando o valor depende de outra pessoa agir. Dá para
  fazer isso sem código: um grupo de WhatsApp com 50 consumidores de um bairro e dez estabelecimentos, por duas semanas,
  contando quantas vagas foram preenchidas.

O Aulas em Pacote já tocou em aulas particulares, mas para controlar pacotes de alunos. Nenhuma ideia do portfólio trata
de vender horário vazio, então não há o que juntar.
