---
id: guia-do-hospede
title: Guia do Hóspede
status: proposed
etapa: idea
veredito: continue
data: 2026-12-17
resumo: "Rascunho pronto: guia da casa por link e pré-check-in que monta a lista da portaria, para quem aluga de 1 a 5 imóveis por temporada, a R$ 29 (cerca de US$ 5,50) por imóvel por mês. O Hostfully já dá um guia grátis em português, então o que vende é a lista da portaria, no Brasil."
---

# Guia do Hóspede

> **Etapa:** Rascunhos (`/idea`) · **Resultado:** rascunho pronto para a Triagem · 2026-12-17
>
> Rascunho pronto: guia da casa por link e pré-check-in que monta a lista da portaria, para quem aluga de 1 a 5
> imóveis por temporada, a R$ 29 (cerca de US$ 5,50) por imóvel por mês. O Hostfully já dá um guia grátis em
> português, então o que vende é a lista da portaria, no Brasil.
>
> **Próximo passo:** a Triagem confere se o anfitrião paga pela lista da portaria quando o Google Forms e o
> WhatsApp fazem quase o mesmo de graça, e se a Espanha e Portugal valem a entrada com Chekin e Check-in Scan lá.

> Para quem aluga de 1 a 5 imóveis por temporada em prédio com portaria: o hóspede preenche nomes, documento e
> placa num link antes de chegar, o anfitrião manda a lista pronta à portaria pelo WhatsApp, e o mesmo link vira
> o guia da casa, com o código da porta liberado só no dia.

"Guia do Hóspede" é nome de trabalho. A Smoobu já usa "Guia do Hóspede" como nome do módulo de guia dela em
português ([Smoobu](https://www.smoobu.com/pt/guia-hospede), consulta em 2026-12-17), então o nome visível sai da
Marca (`/brand`) e precisa funcionar em espanhol também.

## Problema

A cada reserva, o anfitrião repete pelo chat as mesmas instruções: Wi-Fi, código da porta, onde estacionar, regras
do prédio, como fazer o check-out. Quem aluga em condomínio ainda junta nome, documento e placa de cada hóspede e
manda à portaria antes da chegada. Os guias do Airbnb para anfitriões e para síndicos de 2026 recomendam
exatamente isso: entregar ao condomínio a lista de hóspedes e a placa do carro, e pedir documento no check-in
([guia para anfitriões 2026](https://news.airbnb.com/wp-content/uploads/sites/4/2026/08/2026_guia_anfitrioes.pdf);
[guia para síndicos 2026](https://news.airbnb.com/wp-content/uploads/sites/4/2026/07/guia_sindicos_2026.pdf),
consulta em 2026-12-17).

Hoje isso é feito à mão. O anfitrião pede os dados pelo chat do Airbnb ou pelo WhatsApp, copia para uma mensagem e
manda ao porteiro ou ao síndico. Alguns montam um formulário no Jotform ou no Google Forms, e há prédio que avisa
no próprio formulário que o hóspede sem cadastro não entra
([exemplo no Jotform](https://www.jotform.com/form/240556155808662), consulta em 2026-12-17). O custo aparece em
três pontos:

- tempo: de 10 a 20 minutos por reserva entre pedir, cobrar quem não respondeu, copiar e enviar (estimativa, a
  Triagem confere com o painel de compradores);
- risco: um nome errado ou uma placa faltando deixa o hóspede barrado na portaria, e o atraso vira avaliação ruim,
  que pesa no ranking do anúncio;
- vazamento: o código da porta mandado dias antes fica no histórico do chat de quem cancelou ou de quem
  repassou a reserva.

Na Espanha o problema tem multa. Desde 2024 o anfitrião manda os dados de cada hóspede ao SES.Hospedajes, do
Ministério do Interior, em até 24 horas, e o envio fora do prazo é infração leve, com multa de 100 € a 600 €
([Chekin, multas](https://chekin.com/blog/multas-por-incumplimiento-del-registro-de-viajeros-evita-riesgos-legales/),
consulta em 2026-12-17). Em Portugal, os hóspedes estrangeiros são comunicados à AIMA pelo portal SIBA, em até três
dias ([GuestReady](https://www.guestready.com/pt/blog/siba-comunicacao-boletim-sef-aima/), consulta em
2026-12-17).

## Público

Anfitrião pessoa física ou pequeno gestor com 1 a 5 imóveis de temporada, que anuncia no Airbnb ou no Booking e
não usa um PMS (Stays, Smoobu, Hostaway). Quem paga é o anfitrião. O hóspede usa o link sem criar conta, e a
portaria só recebe a mensagem ou o PDF.

O recorte principal é o Brasil: apartamento em prédio com portaria, em cidade de praia ou capital. Gestor com mais
de 5 imóveis já tende a usar PMS, que tem portal do hóspede, e fica fora do MVP.

## Mercados-alvo

- **Português primeiro, Brasil antes de Portugal.** A lista da portaria é uma necessidade do condomínio
  brasileiro, e nenhum concorrente encontrado a monta. Pagamento por cartão e Pix pela Stripe, com a ressalva de
  elegibilidade do Pix no `PAYMENTS.md`. Em Portugal não há portaria no mesmo formato; o que pesa é o registro
  no SIBA, e aí já atuam Chekin, Check-in Scan, Lodgify e Guesty, este com envio grátis para quem usa o PMS dele
  ([Guesty](https://www.guesty.com/pt/blog/entrega-de-relatorios-ao-sef/), consulta em 2026-12-17). Portugal entra
  como expansão, com o guia e o pré-check-in, e sem prometer integração com o SIBA.
- **Espanhol em seguida: Espanha, depois México, Argentina e Chile.** Na Espanha o gancho é o SES.Hospedajes, mas
  o mercado de registro de viajantes está cheio (Chekin, Check-in Scan, Smoobu, Lodgify), e cobrança de 4 a 5 €
  por imóvel já existe. O produto ali só exporta os dados no formato do SES para o anfitrião enviar. No México e na
  Argentina há prédio com portaria e "lista de invitados" na recepção, o que repete a dor do Brasil; a Triagem
  confere se o hábito é o mesmo. Pagamento por cartão pela Stripe; Bizum e OXXO ficam para o `/monetize`.
- **Inglês fica fora como mercado de venda.** O guia digital em inglês é o mercado mais disputado (Touch Stay,
  Hostfully, Enso Connect), e a lista de portaria não é hábito nos EUA nem no Reino Unido, onde o acesso é por
  fechadura eletrônica ou cofre de chaves. O inglês entra só como idioma do hóspede, na tradução do guia. Esse corte
  veio do pedido ("pt/es") e foi mantido pelo motivo acima.

## Solução

O menor produto que resolve:

1. cadastro do imóvel com o guia da casa: Wi-Fi, código da porta, estacionamento, regras do prédio, check-out,
   indicações do bairro, em seções fixas;
2. página pública do guia por link, traduzida para o idioma do navegador do hóspede (pt, es, en);
3. link de pré-check-in por reserva: o hóspede informa datas, horário de chegada, nome e documento de cada
   pessoa e a placa do carro, e pode subir a foto do documento quando o prédio pede;
4. lista da portaria gerada a partir do pré-check-in, num modelo por prédio (quais campos, em que ordem), com
   envio por `wa.me` ou e-mail e PDF para quem imprime;
5. Wi-Fi e código da porta ocultos até o dia do check-in, liberados no horário que o anfitrião escolhe;
6. apagamento dos dados do hóspede depois do check-out mais o prazo que o anfitrião definir, por causa da LGPD
   e do RGPD;
7. na Espanha, exportação dos dados do pré-check-in num arquivo com os campos do SES.Hospedajes, para o anfitrião
   subir ele mesmo.

Fica de fora: integração com Airbnb, Booking ou PMS (a reserva é criada à mão ou pelo link copiado), envio
automático ao SES.Hospedajes, ao SIBA ou à FNRH, fechadura inteligente, upsell, mensagens automáticas e app
nativo.

Conta do pedido para o Tamanho do MVP, que a Triagem confere com a
[`core-stack.md`](../../.claude/core-stack.md): editor do guia 1,5 dia, página pública 1,5, pré-check-in com upload
2, lista da portaria e `wa.me` 1,5, liberar código no dia 1, tradução por IA 1,5. São 9 dias, sem contar o
apagamento agendado (o core não tem agendador) e a exportação para o SES, que a Triagem soma.

## Por que agora

O Airbnb passou a tratar a relação com o condomínio como assunto dele. Lançou o programa Condomínios Parceiros, com
um painel em que o síndico vê datas e número de hóspedes de cada reserva, fechou um protocolo com a Lello para
condomínios em São Paulo e, em 2026, publicou guias para anfitriões e síndicos que pedem a lista de hóspedes e a
placa na portaria ([Airbnb e Lello](https://news.airbnb.com/br/airbnb-e-lello-se-unem-para-aprimorar-gestao-e-seguranca-em-condominios/);
[página para condomínios](https://news.airbnb.com/br/pagina-especial-reune-informacoes-essenciais-para-a-comunidade-condominial),
consulta em 2026-12-17). A exigência de cadastro deixou de ser regra de um prédio e virou prática recomendada pela
própria plataforma.

No mesmo ano, a Ficha Nacional de Registro de Hóspedes digital (FNRH) ficou obrigatória para os meios de hospedagem
desde 20 de abril de 2026 ([Panrotas](https://www.panrotas.com.br/hotelaria/mercado/2026/04/ficha-nacional-de-registro-de-hospedes-fnrh-passa-a-ser-obrigatoria-no-brasil_227816.html),
consulta em 2026-12-17). Pela leitura da Portaria MTur 41/2025, ela vale para quem está no Cadastur, e o anfitrião
comum de temporada não foi incluído nominalmente ([Facilite](https://www.facilite.co/fnrh-airbnb), consulta em
2026-12-17). Isso não cria obrigação para o público do MVP, mas deixa o assunto "registro de hóspede" em pauta.

Na Espanha, o Real Decreto 933/2021 e o SES.Hospedajes, centralizado desde 2024, transformaram o registro de
viajantes em obrigação com prazo e multa para todo anfitrião.

## Diferencial

Os substitutos grátis resolvem metade do problema cada um. O guia do Airbnb e o plano grátis do Hostfully (um guia,
em português e espanhol, com recomendações patrocinadas) entregam o guia da casa
([Hostfully, preços dos guias](https://www.hostfully.com/pt-br/precos/guias-digitais/), consulta em 2026-12-17). O
Google Forms ou o Jotform recolhem os dados. O WhatsApp leva a mensagem ao porteiro. Nenhum deles junta as três
coisas por reserva, e é isso que o produto faz:

- **A lista da portaria sai pronta.** O hóspede preenche o link, e a mensagem para o porteiro já vem no modelo
  daquele prédio, com todos os nomes, documentos e a placa, pronta para o `wa.me`. Com o Forms, o anfitrião abre a
  planilha de respostas, filtra a reserva e redige a mensagem; com o chat, copia dado por dado. Nenhum guia digital
  encontrado (Touch Stay, Hostfully, Smoobu) monta essa lista, e o Chekin, que faz pré-check-in, é pensado para o
  registro policial da Espanha e de Portugal.
- **O código da porta não vaza antes.** O guia mostra Wi-Fi e código só no dia do check-in. No chat e no PDF do
  Canva, a senha fica disponível desde o envio.
- **Um link por reserva, que se apaga sozinho.** Os dados do hóspede somem depois do check-out. Na planilha do
  Forms, documentos de centenas de hóspedes ficam guardados sem prazo, o que é um risco de LGPD para o anfitrião.
- **Na Espanha,** os dados saem no formato do SES.Hospedajes. Esse ponto não diferencia contra o Chekin, que envia
  automaticamente; serve só para quem tem 1 ou 2 imóveis e não quer pagar um software de registro.

O preço menor que o do Touch Stay entra como argumento de apoio, nunca como motivo da troca.

## Primeiros clientes

- **Loop do produto:** cada hóspede abre o link do guia, e o rodapé diz "feito com <nome>". Parte dos hóspedes
  de temporada também aluga o próprio imóvel. E o porteiro que recebe a lista padronizada é o mesmo que atende
  outros anfitriões do prédio, o que abre um segundo loop: o síndico pode pedir a todos o mesmo formato.
- **Grupos de anfitriões** no Facebook e no WhatsApp, onde "lista para a portaria" e "modelo de mensagem para o
  porteiro" aparecem como dúvida recorrente (a Triagem mede o volume).
- **Busca de cauda longa:** "modelo de lista de hóspedes para condomínio", "cadastro de hóspede na portaria",
  "registro de viajeros SES Hospedajes" e "modelo parte de viajeros", com uma página grátis que gera a lista sem
  conta e chama para o produto.

## Vantagem de quem faz

Nenhuma declarada no pedido. A ideia veio da aba Descobertas, sem acesso informado a grupos de anfitriões, a
administradoras de condomínio ou a um PMS.

## Quem já cobra

Pagos (consulta em 2026-12-17):

- **Touch Stay:** US$ 99 por imóvel por ano (US$ 8,25 por mês) no plano anual ou US$ 12,50 no mensal; o plano grátis
  limita a 20 visualizações por guia por mês. Em inglês, sem pré-check-in nem lista de portaria
  ([preços](https://touchstay.com/pricing-page?hsLang=en); [guia grátis](https://touchstay.com/free-guidebook),
  dados do pedido).
- **Hostfully Guidebooks:** grátis para 1 guia, com recomendações patrocinadas; plano Profissional até 199 guias,
  com tradução para mais de 16 idiomas, cobrado por guia e não por imóvel. Comparação do Touch Stay cita a partir de
  US$ 19 por mês. Tem páginas em pt-BR, pt-PT e es
  ([Hostfully](https://www.hostfully.com/pt-br/precos/guias-digitais/);
  [comparação do Touch Stay](https://touchstay.com/blog/guest-experience-platforms-vacation-rentals)).
- **Chekin:** pré-check-in e registro de viajantes na Espanha, em Portugal e em outros países. O blog dele de maio
  de 2026 fala em 5 € por imóvel por mês no mensal e 4 € no anual; a página de preços mostra plano básico a 3,95 €
  ([preços](https://chekin.com/precio/);
  [Chekin em números 2026](https://chekin.com/en/blog/chekin-by-the-numbers-2026/)).
- **Smoobu:** PMS com módulo "Guia do Hóspede" em português, com teste grátis de 14 dias; o guia vem dentro do
  PMS ([Smoobu](https://www.smoobu.com/pt/guia-hospede)).
- **Stays:** PMS brasileiro, com check-in remoto por integração (WebCheckin) e integração com a Igoove, sistema de
  gestão condominial que leva os dados da reserva à portaria. Pelo texto da Stays, quem contrata a Igoove é o
  condomínio ([Stays e Igoove](https://stays.net/blog/integracao-igoove-e-stays/)). Atende gestor com PMS, não o
  anfitrião de 1 imóvel.

Onde não atuam: nenhum dos guias digitais monta a lista da portaria do condomínio brasileiro, e os que fazem
pré-check-in (Chekin) focam o registro policial europeu. No Brasil, a lista para a portaria só aparece integrada
quando o condomínio contrata um sistema (Igoove) e o anfitrião usa PMS (Stays).

Grátis:

- o guia do próprio Airbnb e PDF feito no Canva;
- o plano grátis do Hostfully (1 guia);
- Google Forms ou Jotform para recolher os dados, e o WhatsApp para mandar ao porteiro;
- o modelo grátis de recolha de dados da GuestReady, em Portugal;
- o Painel do Condomínio do Airbnb, grátis para o síndico, que mostra datas e número de hóspedes, mas não nome,
  documento nem placa;
- o Check-in Scan na Espanha, grátis para baixar, com compras dentro do app
  ([App Store](https://apps.apple.com/es/app/check-in-scan/id1349699274)).

## Monetização hipotética

Paga o anfitrião, por imóvel, todo mês:

- grátis: um imóvel com o guia da casa, sem pré-check-in, com o rodapé da marca (é o que alimenta o loop);
- **Brasil:** R$ 29 por imóvel por mês, cerca de US$ 5,50 (câmbio aproximado de R$ 5,30), ou US$ 66 por ano, com
  pré-check-in, lista da portaria, código liberado no dia e sem rodapé;
- **Espanha e Portugal:** 6 € por imóvel por mês, cerca de US$ 7 (R$ 37), ou US$ 84 por ano (R$ 445), com a
  exportação para o SES na Espanha.

É cobrança recorrente: o anfitrião paga de novo porque recebe reservas toda semana, e a lista se repete a cada uma.
Um anfitrião com 3 imóveis no Brasil rende cerca de US$ 200 por ano (R$ 1.040). O `/monetize` valida o preço, e
vale testar cobrança por reserva para quem aluga pouco.

## Avisos das lições

- **`substituto-gratis` (as 14 ideias do portfólio).** Aqui há três substitutos grátis, cada um com uma parte: o
  plano grátis do Hostfully em português, o Google Forms e o WhatsApp. A ideia precisa mostrar na Triagem que juntar
  as três partes por reserva, com a lista no formato do prédio, vale R$ 29 por mês. Sem isso, cai como
  `certificados-verificaveis` e `obra-em-fotos`, que morreram com o plano grátis do concorrente fazendo o núcleo.
- **`copia-facil` e o "link sem app" (`manutencao-de-frota`).** A Frota em Dia passou raspando e morreu porque o
  diferencial de link sem app já existia. Aqui, Hostfully e Touch Stay podem acrescentar um formulário de
  pré-check-in em semanas. O que não se copia rápido é o recorte: o condomínio brasileiro, o modelo de lista por
  prédio e o loop pelo porteiro e pelo síndico. A ideia precisa ganhar o Brasil antes de olhar a Espanha.
- **`mercado-cheio` na Espanha e em Portugal.** Chekin, Check-in Scan, Lodgify, Guesty e Smoobu já resolvem o
  registro de viajantes, alguns com envio automático. Prometer o SES como diferencial repete
  `vigilancia-de-marca`, que morreu com três concorrentes vendendo o mesmo. A Espanha entra só como expansão do
  guia, e a Triagem dá a nota pelo Brasil.
- **`confianca` (`inventario-em-ordem`).** O hóspede sobe documento num site que não conhece. A diferença é que o
  link vem do anfitrião que ele já escolheu, e o prédio exige o dado de qualquer forma. A Triagem confere no painel
  se o hóspede preenche ou trava.

## Perguntas em aberto

Nenhuma para quem acompanha. Ficam para a Triagem:

- quantos anfitriões no Brasil alugam em prédio com portaria e quantos já usam um formulário próprio (Mercados-alvo
  e Disposição a pagar);
- se a lista padronizada pega com o porteiro e o síndico, ou se cada prédio insiste no próprio formato
  (Diferencial e Primeiros clientes);
- se o envio ao SES.Hospedajes pode ficar com o anfitrião sem integração automática, e se a exportação de arquivo
  basta (Solução, Espanha).
