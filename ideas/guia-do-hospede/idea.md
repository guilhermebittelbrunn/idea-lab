---
id: guia-do-hospede
title: Guia do Hóspede
status: proposed
etapa: idea
veredito: continue
data: 2026-12-17
resumo: "Versão lapidada: lista da portaria por reserva e guia da casa por link, para quem aluga de 1 a 20 imóveis sem PMS, a R$ 19 por imóvel por mês (R$ 15 a partir do quarto imóvel), com um MVP de cerca de 10 dias."
---

# Guia do Hóspede

> **Etapa:** Rascunhos (`/idea`), versão lapidada na Triagem · **Resultado:** versão pronta para a Triagem · 2026-12-17
>
> Lista da portaria por reserva e guia da casa por link, para quem aluga de 1 a 20 imóveis por temporada sem PMS, a
> R$ 19 por imóvel por mês (R$ 15 a partir do quarto imóvel). Cortes de MVP: sem tradução por IA, sem PDF e sem
> apagamento agendado.
>
> **Próximo passo:** a Triagem confere se o anfitrião paga pela lista da portaria quando o Google Forms, o WhatsApp
> e os sistemas brasileiros de R$ 39 a R$ 99 por mês já fazem parte do trabalho.

**Versão lapidada.** Veio da versão de 23 de 35 (R$ 29 por imóvel, 1 a 5 imóveis, MVP de 14 dias). Mudou o preço
(R$ 19, e R$ 15 para quem tem 4 imóveis ou mais), o público (de 1 a 20 imóveis, com o gestor pequeno incluído) e o
tamanho do MVP. A Espanha e Portugal saíram do lançamento. O histórico está em `refine.md`.

> Para quem aluga de 1 a 20 imóveis por temporada em prédio com portaria e não usa PMS: o hóspede preenche nomes,
> documento e placa num link antes de chegar, o anfitrião manda a lista pronta à portaria pelo WhatsApp, e o mesmo
> link vira o guia da casa, com o código da porta liberado só no dia.

"Guia do Hóspede" é nome de trabalho. A Smoobu já usa "Guia do Hóspede" como nome do módulo de guia dela em
português ([Smoobu](https://www.smoobu.com/pt/guia-hospede), consulta em 2026-12-17), então o nome visível sai da
Marca (`/brand`).

## Problema

A cada reserva, o anfitrião repete pelo chat as mesmas instruções: Wi-Fi, código da porta, onde estacionar, regras
do prédio, como fazer o check-out. Quem aluga em condomínio ainda junta nome, documento e placa de cada hóspede e
manda à portaria antes da chegada. Os guias do Airbnb para anfitriões e para síndicos de 2026 recomendam entregar
ao condomínio a lista de hóspedes e a placa do carro, e pedir documento no check-in
([guia para anfitriões 2026](https://news.airbnb.com/wp-content/uploads/sites/4/2026/08/2026_guia_anfitrioes.pdf);
[guia para síndicos 2026](https://news.airbnb.com/wp-content/uploads/sites/4/2026/07/guia_sindicos_2026.pdf),
consulta em 2026-12-17).

Hoje isso é feito à mão: pelo chat do Airbnb ou pelo WhatsApp, copiando para uma mensagem ao porteiro, ou num
formulário do Jotform ou do Google Forms. Há prédio que avisa no próprio formulário que o hóspede sem cadastro não
entra ([exemplo no Jotform](https://www.jotform.com/form/240556155808662), consulta em 2026-12-17). O custo aparece
em três pontos:

- tempo: de 10 a 20 minutos por reserva entre pedir, cobrar quem não respondeu, copiar e enviar (estimativa, a
  Triagem confere com o painel de compradores);
- risco: um nome errado ou uma placa faltando deixa o hóspede barrado na portaria, e o atraso vira avaliação ruim;
- vazamento: o código da porta mandado dias antes fica no histórico do chat de quem cancelou ou repassou a reserva.

Quem administra vários imóveis repete isso em prédios diferentes, cada um com o próprio formato de lista.

## Público

Anfitrião pessoa física ou pequeno gestor com 1 a 20 imóveis de temporada, que anuncia no Airbnb ou no Booking e
não usa um PMS completo (Stays, Hostaway, Guesty). Quem paga é o anfitrião ou o gestor. O hóspede usa o link sem
criar conta, e a portaria só recebe a mensagem.

Duas faixas: de 1 a 3 imóveis (a maioria dos anfitriões, com o loop do rodapé) e de 4 a 20 imóveis (o gestor
pequeno, que repete a lista em vários prédios e paga mais por cliente). O recorte é o Brasil: apartamento em
prédio com portaria, em cidade de praia ou capital.

## Mercados-alvo

- **Brasil, em português.** A lista da portaria é uma necessidade do condomínio brasileiro, e nenhum concorrente
  encontrado a monta. Pagamento por cartão pela Stripe; o Pix tem a ressalva de elegibilidade do `PAYMENTS.md`.
- **Portugal e Espanha ficam fora do lançamento.** Lá o que pesa é o registro de viajantes (SIBA, SES.Hospedajes),
  mercado ocupado por Chekin, Check-in Scan, Lodgify e Guesty. A expansão só volta se o Brasil provar a lista da
  portaria. Isso é uma mudança em relação à versão anterior, que levava a exportação do SES no MVP.
- **Inglês e espanhol de interface:** o core já fala pt-br, en e es, então os rótulos do link do hóspede saem nos
  três idiomas sem custo. O guia da casa fica no idioma em que o anfitrião escreve.

## Solução

O menor produto que resolve, já com os cortes:

1. cadastro do imóvel com o guia da casa: Wi-Fi, código da porta, estacionamento, regras do prédio, check-out,
   em seções fixas, escrito no idioma do anfitrião (1,5 dia);
2. página pública do guia por link, com rótulos nos três idiomas do core (1,5);
3. link de pré-check-in por reserva: datas, horário de chegada, nome e número do documento de cada pessoa e a placa;
   a foto do documento só quando o prédio exige, pelo upload que o core já tem (2);
4. lista da portaria gerada do pré-check-in, num modelo por prédio (campos e ordem), com envio por `wa.me` e página
   própria para imprimir (2,5);
5. Wi-Fi e código da porta ocultos até o dia do check-in, liberados no horário que o anfitrião escolhe (1);
6. apagamento dos dados do hóspede por dois caminhos sem agendador: botão "encerrar estadia" e expiração aplicada
   no próximo acesso ao painel, depois do prazo que o anfitrião definir (1).

São cerca de 9,5 dias pela conta da [`core-stack.md`](../../.claude/core-stack.md), nota 4 em Tamanho do MVP.

**Cortados do MVP:** tradução por IA do guia (1,5 dia e custo por uso), PDF (1,5), apagamento agendado com Vercel Cron
(2,5), exportação para o SES.Hospedajes (1,5). Ficam fora: integração com Airbnb, Booking ou PMS (a reserva é
criada à mão), envio automático ao SES, ao SIBA ou à FNRH, fechadura inteligente, upsell, mensagens automáticas e app
nativo.

## Por que agora

O Airbnb passou a tratar a relação com o condomínio como assunto dele: lançou o programa Condomínios Parceiros, com
um painel em que o síndico vê datas e número de hóspedes de cada reserva, fechou um protocolo com a Lello para
condomínios em São Paulo e, em 2026, publicou guias que pedem a lista de hóspedes e a placa na portaria
([Airbnb e Lello](https://news.airbnb.com/br/airbnb-e-lello-se-unem-para-aprimorar-gestao-e-seguranca-em-condominios/);
[página para condomínios](https://news.airbnb.com/br/pagina-especial-reune-informacoes-essenciais-para-a-comunidade-condominial),
consulta em 2026-12-17). A exigência de cadastro deixou de ser regra de um prédio e virou prática recomendada pela
plataforma.

A Ficha Nacional de Registro de Hóspedes digital (FNRH) ficou obrigatória para os meios de hospedagem desde 20 de
abril de 2026 ([Panrotas](https://www.panrotas.com.br/hotelaria/mercado/2026/04/ficha-nacional-de-registro-de-hospedes-fnrh-passa-a-ser-obrigatoria-no-brasil_227816.html),
consulta em 2026-12-17). Pela leitura da Portaria MTur 41/2025, ela vale para quem está no Cadastur, e o anfitrião
comum não foi incluído nominalmente ([Facilite](https://www.facilite.co/fnrh-airbnb), consulta em 2026-12-17). Não
cria obrigação para o público do MVP, mas mantém o assunto em pauta.

## Diferencial

Os substitutos resolvem partes. O guia do Airbnb e o plano grátis do Hostfully entregam o guia da casa
([Hostfully](https://www.hostfully.com/pt-br/precos/guias-digitais/), consulta em 2026-12-17). O Google Forms ou o
Jotform recolhem os dados, e o WhatsApp leva a mensagem ao porteiro. Sistemas brasileiros de entrada, como o
HotelGestão (R$ 99 por mês, até 3 imóveis, com pré-check-in), juntam reserva, pré-check-in e envio de código por
WhatsApp ([HotelGestão](https://hotelgestao.com.br/sistema-para-aluguel-por-temporada), consulta em 2026-12-17),
mas a página não menciona portaria nem condomínio. O que o produto faz a mais:

- **A lista da portaria sai pronta, no modelo do prédio.** Com o Forms, o anfitrião abre a planilha, filtra a
  reserva e redige a mensagem; com o chat, copia dado por dado. Nenhum guia digital nem sistema brasileiro de
  entrada encontrado monta essa lista.
- **O código da porta não vaza antes.** O guia mostra Wi-Fi e código só no dia do check-in.
- **Um link por reserva, e os dados somem depois.** Na planilha do Forms, documentos de centenas de hóspedes ficam
  guardados sem prazo, o que é risco de LGPD para o anfitrião.
- **Custa menos que um sistema completo e faz uma coisa só.** R$ 19 por imóvel, contra R$ 39 a R$ 99 por mês dos
  sistemas de entrada, que também trazem calendário e financeiro.

O preço menor entra como argumento de apoio, nunca como motivo da troca.

## Primeiros clientes

- **Loop do produto:** cada hóspede abre o link do guia, e o rodapé diz "feito com <nome>". O porteiro que recebe a
  lista padronizada atende outros anfitriões do prédio, o que abre um segundo loop: o síndico pode pedir a todos o
  mesmo formato.
- **Grupos de anfitriões** no Facebook e no WhatsApp, onde "lista para a portaria" e "modelo de mensagem para o
  porteiro" aparecem como dúvida (a Triagem mede o volume).
- **Gestores pequenos** em comunidades de coanfitriões, que repetem a lista em vários prédios.
- **Busca de cauda longa:** "modelo de lista de hóspedes para condomínio" e "cadastro de hóspede na portaria", com uma
  página grátis que gera a lista sem conta e chama para o produto.

## Vantagem de quem faz

Nenhuma declarada no pedido. A ideia veio da aba Descobertas, sem acesso informado a grupos de anfitriões, a
administradoras de condomínio ou a um PMS.

## Quem já cobra

Pagos (consulta em 2026-12-17):

- **HotelGestão:** sistema brasileiro com plano Anfitrião a R$ 99 por mês (R$ 85 no anual), até 3 imóveis, com
  pré-check-in e Pix no WhatsApp; plano Gestor a R$ 249 por mês, até 10 imóveis, com envio do código da porta e da
  senha do Wi-Fi 48 horas antes. Sem menção a portaria ([HotelGestão](https://hotelgestao.com.br/sistema-para-aluguel-por-temporada)).
- **Hospeda** e **Hospedei:** sistemas brasileiros de gestão para anfitrião pequeno. Pelo que a busca mostrou, o
  Hospeda cobra R$ 39,90 por mês por até 3 imóveis e fala em check-in digital com documento e selfie e guia digital; o
  Hospedei cobra R$ 39 por mês por 1 imóvel, com guia digital. Os preços vêm do resumo da busca, porque as páginas
  carregam o conteúdo por script e não puderam ser lidas; a Triagem trata como a confirmar
  ([Hospeda](https://brenonaraujo.github.io/hospeda-app/), [Hospedei](https://www.jahospedei.com.br/)).
- **Touch Stay:** US$ 99 por imóvel por ano ou US$ 12,50 no mensal, em inglês, sem pré-check-in nem lista de portaria
  ([preços](https://touchstay.com/pricing-page?hsLang=en)).
- **Hostfully Guidebooks:** grátis para 1 guia, com recomendações patrocinadas; plano Profissional por guia
  ([Hostfully](https://www.hostfully.com/pt-br/precos/guias-digitais/)).
- **Chekin:** pré-check-in e registro de viajantes na Europa, € 3,95 por imóvel por mês no anual
  ([preços](https://chekin.com/pt/preco/)).
- **Smoobu:** PMS com módulo "Guia do Hóspede" em português ([Smoobu](https://www.smoobu.com/pt/guia-hospede)).
- **Stays:** PMS brasileiro, com check-in remoto e integração com a Igoove, que o condomínio contrata
  ([Stays e Igoove](https://stays.net/blog/integracao-igoove-e-stays/)).

Onde não atuam: nenhum dos guias digitais nem dos sistemas de entrada lidos monta a lista da portaria do condomínio.
No Brasil, ela só aparece integrada quando o condomínio contrata a Igoove e o anfitrião usa a Stays.

Grátis: o guia do Airbnb e o PDF do Canva; o plano grátis do Hostfully; Google Forms ou Jotform mais WhatsApp; o
Painel do Condomínio do Airbnb, grátis para o síndico, que mostra datas e número de hóspedes, mas não nome,
documento nem placa.

## Monetização hipotética

Paga o anfitrião ou o gestor, por imóvel, todo mês, por cartão:

- grátis: 1 imóvel com o guia da casa, sem pré-check-in, com o rodapé da marca (alimenta o loop);
- **de 1 a 3 imóveis:** R$ 19 por imóvel por mês, cerca de US$ 3,60 (câmbio de R$ 5,30, não conferido), com
  pré-check-in, lista da portaria, código liberado no dia e sem rodapé;
- **de 4 a 20 imóveis:** R$ 15 por imóvel por mês. Um gestor com 5 imóveis paga R$ 75 por mês, R$ 900 por ano,
  cerca de US$ 170.

Um anfitrião de 1 imóvel rende R$ 228 por ano, cerca de US$ 43. O `/monetize` valida os preços e testa cobrança por
reserva para quem aluga pouco.

## Avisos das lições

- **`substituto-gratis`:** Forms, WhatsApp e o plano grátis do Hostfully fazem partes. A Triagem precisa mostrar que a
  lista no formato do prédio, por reserva, vale R$ 19 por mês.
- **`copia-facil`:** Hospeda, Hospedei e HotelGestão já têm pré-check-in e guia por R$ 39 a R$ 99, e podem acrescentar
  a lista da portaria em semanas. O que não se copia rápido é o modelo por prédio e o loop pelo porteiro.
- **`mercado-cheio`:** a Espanha e Portugal saíram do lançamento por isso.
- **`confianca`:** o hóspede sobe documento num site que não conhece. O link vem do anfitrião que ele escolheu, e o
  prédio exige o dado de qualquer forma. O painel confere se o hóspede trava.

## Perguntas em aberto

Nenhuma para quem acompanha. Ficam para a Triagem: quantos anfitriões alugam em prédio com portaria e usam um
formulário próprio; se o porteiro aceita a lista padronizada; e o que Hospeda e Hospedei entregam de fato no
check-in.
