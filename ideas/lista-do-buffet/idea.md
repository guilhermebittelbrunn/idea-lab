---
id: lista-do-buffet
title: Lista do Buffet
status: proposed
etapa: idea
veredito: continue
data: 2026-12-20
resumo: "O buffet infantil paga R$ 79 por mês (US$ 15,77) pela lista de convidados com a regra de idade do pacote, a portaria no celular e o fechamento aprovado pela família. A Oniplataforma já faz convite e portaria a R$ 399; a diferença está no fechamento e no espanhol."
---

# Lista do Buffet

> **Etapa:** Rascunhos (`/idea`) · **Resultado:** rascunho pronto para a triagem · 2026-12-20
>
> O buffet infantil paga R$ 79 por mês (US$ 15,77) pela lista de convidados com a regra de idade do pacote, a portaria no celular e o fechamento aprovado pela família. A Oniplataforma já faz convite e portaria a R$ 399; a diferença está no fechamento e no espanhol.
>
> **Próximo passo:** a Triagem confere se o buffet que não usa a Oniplataforma paga por esta parte sozinha e se o espanhol tem demanda com fonte.

> Para o buffet infantil e o salão de festas que cobram por convidado: a lista da família, a contagem pela regra do
> pacote e a portaria no celular numa lista só, que termina num fechamento que a família aprova na saída.

"Lista do Buffet" é nome de trabalho. O nome visível sai da Marca (`/brand`) e precisa funcionar em espanhol.

## Problema

O contrato do buffet infantil fixa um número de convidados e cobra cada pessoa excedente. Modelos de contrato trazem
essa cláusula com pagamento em até três dias úteis depois da festa
([Rocket Lawyer](https://www.rocketlawyer.com/br/pt/empresas-e-negocios/eventos/documento/contrato-prestacao-servicos-buffet),
consulta em 2026-12-20). Os pacotes cobram por faixa de idade: num exemplo de sistema do setor, adulto a R$ 98,
criança de 6 a 12 anos a R$ 55, criança de colo a R$ 25 e excedente a R$ 110, com mínimo de 50 pagantes
([Oniplataforma, central de ajuda](https://intercom.help/onboarding-oni/en/articles/10539295-tipos-de-pacote),
2026-12-20).

A contagem costuma ser feita com lista em papel na porta. A dúvida sobre quem conta (criança de colo, babá, quem
chegou sem confirmar) vira conflito na hora de fechar a conta. Há reclamação no Reclame Aqui com o título
"Cobrança indevida de excedente... números da lista não estava correto"
([Reclame Aqui](https://www.reclameaqui.com.br/kids-kingdom/cobranca-indevida-de-excedente-e-reembolso-nao-efetuado-numeros-da-lista-nao-estava-correto_pcRt83Uy7KV5xFWr/),
2026-12-20), e um TCC da Fatec Americana parte de buffets que ainda administram as festas em planilha
([CPS](https://ric.cps.sp.gov.br/bitstream/123456789/40140/1/20252S_Bruno%20Ramos%20Negri_OD2751.pdf), 2026-12-20).

A frequência é a do buffet: toda festa, de 4 a 30 por mês. O custo é a discussão na saída, o excedente que o buffet
deixa de cobrar para não brigar e a reclamação pública quando cobra.

## Público

Quem paga: o buffet infantil, a casa de festas ou o salão com 4 a 30 festas por mês que cobra por convidado ou por
faixa de convidados e ainda não usa um sistema de gestão com lista de convidados (usa planilha, papel ou um sistema
só de contrato e financeiro, como o BuffetFlow).

Quem usa de graça: a família que contratou a festa (manda o link aos convidados e aprova o fechamento) e os
convidados (confirmam adultos e crianças, com idade).

## Mercados-alvo

- **Português, Brasil primeiro.** O pacote por convidado, com faixa de idade e excedente, é o padrão do buffet
  infantil (fontes acima). Cobrança pela Stripe, com cartão e Pix.
- **Espanhol: México, Colômbia e Espanha.** O salón de fiestas infantiles mexicano e o espacio de cumpleaños
  espanhol vendem pacote por número de crianças. Não achei sistema para salão infantil em espanhol com lista e
  portaria: as buscas trouxeram plataformas genéricas de evento (zkipster, Eventsquid, Ticket Fairy) e o Event
  Control, que gerencia pacotes e compras sem falar de convidados
  ([App Store](https://apps.apple.com/ao/app/event-control/id6475635107), 2026-12-20). Nenhum dos sistemas
  brasileiros achados atende fora do Brasil. A Triagem precisa de fonte de que o salão mexicano cobra excedente
  por criança; no México a Stripe aceita cartão e OXXO.
- **Português de Portugal, expansão.** Espaços de festas infantis vendem por criança; a Triagem confere se há
  sistema local.
- **Inglês, fora.** Nos EUA, no Reino Unido, no Canadá e na Austrália, os espaços de festa infantil já usam
  plataformas de reserva que trazem convite com confirmação e preço por criança adicional: a lista de convidados do
  ROLLER ([ROLLER](https://www.roller.software/blog/party-guest-list)), o Omnify com taxa por convidado extra
  ([Omnify](https://www.getomnify.com/parties)) e o Aluvii com dez crianças no pacote e cobrança por criança a mais
  ([Aluvii](https://aluvii.com/modules/party-booking)), consultas em 2026-12-20. Entrar ali seria disputar com a
  plataforma de reserva inteira.

## Solução

O menor produto que resolve:

1. Festa com data, pacote contratado (número de convidados ou mínimo de pagantes) e regra de contagem: a idade a
   partir da qual a criança paga e quem fica isento (colo, babá).
2. Link da família para os convidados, sem login: confirmação por família, com adultos, crianças e idade de cada
   criança. A página mostra o nome e o logo do buffet.
3. Painel do buffet com a contagem pela regra do pacote e aviso, na tela e por e-mail, quando as confirmações passam
   do contratado.
4. Lista da portaria no celular: busca pelo nome, entrada marcada e cadastro de quem chega sem confirmar. A contagem
   atualiza ao recarregar a página; não há tempo real, que fica fora do core.
5. Fechamento da festa: a contagem conferida, separada por faixa, e o excedente pela regra do contrato, num link que
   a família abre e aprova na saída, com data e hora da aprovação.

Fica de fora: venda de pacotes, cardápio, contrato, financeiro, cobrança do excedente, envio por WhatsApp (o link vai
por `wa.me` com mensagem pronta) e app nativo.

Conta do Tamanho do MVP pela [`core-stack.md`](../../.claude/core-stack.md): festa e pacote (1,5) + regra de
contagem (2) + página pública de confirmação (1,5) + lista da portaria (1,5) + página pública do fechamento com
aprovação (1,5) + dois e-mails (1) + link `wa.me` (0,5) = 9,5 dias. Nota 4.

## Por que agora

O convite com confirmação pelo celular virou hábito da família: o Vindo, o Evite e o Partiful fazem isso de graça, e
o Evite já separa adultos e crianças na confirmação
([Evite](https://support.evite.com/support/solutions/articles/72000576051-adults-vs-children-rsvp-android),
2026-12-20). O buffet recebe a lista dessa confirmação em print ou PDF e redigita na porta. Ao mesmo tempo, os
sistemas de gestão para buffet chegaram ao setor (Oniplataforma, BuffetFlow, Buffet Mais, Buffetmax), o que mostra
que o buffet já paga software por mês; só parte deles traz a lista de convidados.

## Diferencial

Contra o convite grátis (Vindo, Evite, Partiful): o Vindo já imprime ou baixa a lista em PDF para a portaria
([App Store](https://apps.apple.com/br/app/vindo/id6753961655), 2026-12-20), então "o convite grátis não tem
portaria" não vale. O que ele não faz é contar pela regra do pacote do buffet (idade que paga, colo, isentos),
avisar o buffet quando a lista passa do contratado, deixar dois ou três recepcionistas marcarem a entrada no
celular e fechar a festa com a família aprovando a contagem. A lista é do buffet, não da família.

Contra o sistema de gestão que já tem lista e portaria: a Oniplataforma faz convite com confirmação, check-in na
portaria pelo celular com cadastro de quem chega sem confirmar e preço por faixa de idade com excedente, mas a
portaria só vem no plano Pro, de R$ 399 por mês, dentro de um sistema inteiro de contrato, estoque e financeiro
([Oniplataforma](https://oniplataforma.com.br/sistema-para-buffet-infantil/), 2026-12-20). Este produto é a parte
de convidados sozinha, para o buffet que não quer trocar de sistema: quem usa o BuffetFlow (R$ 69,90 a R$ 289,90 por
mês, sem convite nem portaria nas páginas de venda; [BuffetFlow](https://buffetflow.com.br/), 2026-12-20), uma
planilha ou o papel. Na página da Oniplataforma não achei fechamento aprovado pela família, e nenhum dos sistemas
achados atende em espanhol.

O que o rascunho ainda não prova: que o fechamento aprovado pela família é o que faz o buffet pagar, e não só o
preço menor que o da Oniplataforma. Se a Triagem concluir que a diferença é só preço, a ideia cai no padrão
`so-preco`.

## Primeiros clientes

- Buffets infantis no Google Maps e em guias de festa, abordados direto, começando pelos que têm reclamação de
  excedente ou de lista no Reclame Aqui.
- Usuários do BuffetFlow e de outros sistemas sem lista de convidados: o produto entra como complemento, sem trocar
  o sistema deles.
- Loop do produto: cada festa leva a página do buffet a 30 a 80 famílias, e o rodapé mostra o nome do produto. O loop
  ajuda o buffet a vender festas; para o produto, só chega a outro buffet quando um dono de buffet é convidado, então
  é hipótese fraca.
- No espanhol, o mesmo caminho pelo Google Maps no México (salones de fiestas infantiles) e por páginas em espanhol
  para "lista de invitados para salón de fiestas".

## Vantagem de quem faz

Nenhuma informada. Quem pediu não citou acesso a buffets nem a uma associação do setor; a Aquisição depende da
abordagem direta.

## Quem já cobra

Consultas em 2026-12-20. Câmbio: US$ 1 = R$ 5,008 em 2026-10-07 ([Suno](https://www.suno.com.br/analitica/moedas));
a Triagem confere o do dia.

| Produto | Preço | Para quem | O que faz de convidados |
| --- | --- | --- | --- |
| [Oniplataforma](https://oniplataforma.com.br/sistema-para-buffet-infantil/) | Starter R$ 199/mês (US$ 39,74); Pro R$ 399/mês (US$ 79,67); Enterprise R$ 799/mês | Buffet infantil e casa de festas, Brasil | Convite com confirmação, adultos e crianças, check-in na portaria (só no Pro), excedente no pacote |
| [BuffetFlow](https://buffetflow.com.br/) | R$ 69,90 a R$ 289,90/mês, por faixa de festas | Buffets no Brasil | Nada de convite ou portaria nas páginas de venda |
| [Buffet Mais](https://buffetmais.com/) | Sem preço público (planos Plus, Premium e Elite) | Buffets e salões | Confirmação por WhatsApp e QR do convidado no Premium |
| [Buffetmax](https://www.criodigital.com.br/software-para-gestao/buffetmax/) | Sem preço na página lida | Buffet infantil, casamento, casa de eventos | Convite virtual e lista para a recepcionista |
| [convite360](https://convite360.app/) | R$ 497 a R$ 1.497 por evento | Casamento | Confirmação nominal, crianças por idade (colo isento), lista de portaria com check-in |
| [Evite](https://support.evite.com/premium/what-is-premium/premium-pricing) | US$ 17,99 a US$ 99,99 por evento | Anfitrião | Convite e confirmação com adultos e crianças |
| [ConfirmAki Premium](https://apps.apple.com/us/app/id6470658724) | US$ 2,99 o app, com painel web | Recepção de eventos | Lista de convidados e registro de presença em vários pontos |
| [Infomaniak](https://www.infomaniak.com/pt/gerenciador-de-convidados) | Créditos por convidado, 200 grátis | Eventos | Convite e validação por QR na entrada |

De graça: Vindo (convite, confirmação e lista em PDF para a portaria), Partiful, o plano grátis do Evite e a lista no
papel.

## Monetização hipotética

Paga o buffet: R$ 79 por mês (US$ 15,77) com festas ilimitadas, e R$ 149 por mês (US$ 29,75) para mais de uma unidade.
Em 12 meses, R$ 948 (US$ 189) por buffet no plano de entrada. No espanhol, o preço sai em dólar ou peso mexicano
depois do `/market`. É hipótese: o `/monetize` valida, e o teto de referência é o Pro da Oniplataforma.

## Avisos das lições

- **`mercado-cheio` e `copia-facil`** (Lance Certo, APPCC Digital, Frota em Dia): a Oniplataforma já entrega
  confirmação e portaria, e o BuffetFlow ou o Buffet Mais podem acrescentar a lista em semanas. Para ter outro
  resultado, a Triagem precisa achar o que se acumula com o uso (o histórico de fechamentos aprovados que encerra a
  discussão do excedente) ou um mercado onde ninguém atende, como o espanhol.
- **`so-preco`**: se a única diferença para a Oniplataforma for custar R$ 79 em vez de R$ 399, a ideia repete o
  padrão. O fechamento aprovado pela família é a aposta de diferença e precisa de sinal de que o buffet o quer.
- **`substituto-gratis`**: o Vindo grátis já faz convite, confirmação e PDF para a portaria. A lição do Lance Certo
  pede conferir o plano grátis antes de escrever a diferença; isso está feito acima e tirou do pedido a frase de que
  o convite grátis não fala com a portaria.
- **Nota no corte** (APPCC Digital): o pedido estimou 25 de 35. Uma aprovação no limite com Disposição a pagar 2 não
  sustentou as etapas seguintes; aqui a Disposição a pagar tem concorrente que cobra (Oniplataforma), mas um buffet
  disposto a testar ajudaria a Aquisição.

## Perguntas em aberto

Nenhuma para esta etapa. O nome visível fica para a Marca, e o público (o buffet paga, a família usa) tem uma leitura
só.
