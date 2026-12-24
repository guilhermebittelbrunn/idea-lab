---
id: 1-clube-das-experiencias-surpresa
title: Clube das Experiências Surpresa
status: proposed
etapa: idea
veredito: continue
data: 2026-12-23
resumo: "Rascunho pronto, com uma pergunta aberta: assinatura para uma pessoa ou para dois. A R$ 249 por mês para dois, só sobra lucro se o parceiro receber menos de 70% da tabela. O Buckt, clube inglês quase igual, entrou em liquidação em outubro de 2025."
---

# Clube das Experiências Surpresa

> **Etapa:** Rascunhos (`/idea`) · **Resultado:** rascunho pronto, com uma pergunta aberta · 2026-12-23
>
> Rascunho pronto, com uma pergunta aberta: assinatura para uma pessoa ou para dois. A R$ 249 por
> mês para dois, só sobra lucro se o parceiro receber menos de 70% da tabela. O Buckt, clube inglês quase igual,
> entrou em liquidação em outubro de 2025.
>
> **Próximo passo:** responder quem é o assinante. Depois, a Triagem confere se ateliês e academias aceitam vender
> vaga ociosa pela metade do preço e quanto trabalho por semana a curadoria exige.

> Para quem quer sair da rotina e não quer pesquisar, escolher e reservar: uma assinatura mensal que marca uma
> experiência diferente na cidade, já paga, e só conta qual é na véspera.

"Clube das Experiências Surpresa" é nome de trabalho, tirado do pedido. O nome visível sai da Marca (`/brand`).

## Problema

Quem mora numa cidade grande tem muita oferta de oficina, degustação e aula experimental, e repete os mesmos
programas. Fazer algo diferente pede pesquisa em vários sites, combinar data, conferir preço e reservar. A decisão
cansa, e o fim de semana passa.

O custo é tempo e a sensação de rotina, não uma perda em dinheiro. É um desejo, e não uma urgência: a pessoa pode
adiar sem consequência, o que também torna fácil cancelar.

Do outro lado, ateliês, academias de escalada e casas de degustação têm horários com vaga sobrando. Uma vaga vazia
numa turma que já vai acontecer custa pouco para preencher e pode trazer um aluno novo.

## Público

**Quem paga (hipótese deste rascunho):** casais e duplas de amigos de 25 a 45 anos, com renda para lazer pago todo
mês, numa cidade grande. A assinatura vale para duas pessoas.

O pedido fala em "o assinante" e não diz se ele vai sozinho. As duas leituras são plausíveis e mudam o preço, o
número de vagas por reserva e a comunicação, por isso o público virou pergunta (última seção). O rascunho segue com
a dupla por três motivos:

- cada assinatura vendida rende o dobro com quase o mesmo trabalho de curadoria e de atendimento;
- ir sozinho a um lugar desconhecido é uma barreira a mais;
- "o encontro do mês já está marcado" é um motivo de compra mais claro do que "uma atividade por mês".

**Quem fornece:** pequenos negócios com turma ou horário marcado (ateliê, escalada, cozinha, café, chocolate,
fotografia). Eles recebem por vaga usada e não pagam nada para participar.

## Mercados-alvo

- **Português, primeiro:** Brasil. A busca não achou clube brasileiro de experiência local surpresa por mês; achou
  venda avulsa, vale-presente e viagem surpresa. Pagamento por cartão recorrente. Portugal vem depois.
- **Espanhol:** o modelo já é vendido na Espanha pela [Miss Sorpresa](https://misssorpresa.com/), a 99 € por mês.
  No México e na Colômbia, a busca não achou nenhum.
- **Inglês:** é onde o modelo foi mais testado e onde mais fechou (seção "Quem já cobra"). Fica por último.

O problema é igual nos três idiomas. O que muda é que este negócio não se expande traduzindo o app: cada cidade
nova exige uma rede própria de parceiros. O lançamento é em **uma cidade só**. São Paulo é a hipótese, porque foi
onde houve preço publicado para fazer a conta. Se quem pediu mora em outra cidade grande e conhece os
estabelecimentos de lá, essa cidade é um começo melhor.

## Solução

O menor produto que resolve, numa cidade:

1. O assinante escolhe o plano e preenche o perfil: bairro, dias livres, alergias, limites físicos e o que não quer
   de jeito nenhum.
2. Todo mês o sistema cruza o perfil com as vagas cadastradas e reserva uma experiência que ele ainda não fez.
3. Uma semana antes, ele recebe data, horário, região, como se vestir e uma pista. Na véspera, recebe o lugar.
4. Uma troca por mês, sem explicação, antes da revelação.
5. O parceiro recebe a reserva por um link, confirma a vaga e marca a presença. O repasse sai uma vez por mês.
6. Depois, o assinante avalia e pode receber uma oferta do parceiro para voltar.

**Fica de fora:** app nativo, chat, escolha pelo catálogo, várias cidades, encontro entre desconhecidos e repasse
automático ao parceiro. O repasse automático usaria Stripe Connect, que está fora do core
([`core-stack.md`](../../.claude/core-stack.md)); no começo, é um Pix por mês para cada parceiro.

**O trabalho manual é parte do negócio.** Alguém precisa achar parceiros, visitar, negociar preço, repor o que
saiu e resolver a reserva que deu errado no sábado. Software organiza isso, mas não elimina.

## Por que agora

- **Intenção de gasto:** 40,7% dos brasileiros dizem que pretendem gastar mais com experiências, segundo a
  [Serasa Experian](https://www.serasaexperian.com.br/sala-de-imprensa/servicos-de-marketing/experiencias-e-bem-estar-ganham-espaco-nas-intencoes-de-consumo-dos-brasileiros-revela-pesquisa-da-serasa-experian/)
  (julho de 2025). É intenção, e o número inclui viagens.
- **Oferta mais fácil de achar:** a Fever vende oficinas em hotéis de São Paulo por
  [R$ 250 a R$ 350](https://feverup.com/pt/sao-paulo/workshops-diy?thm=1652), e a
  [Elarah](https://elarah.com.br/) reúne experiências criativas de parceiros na cidade.

Nada mudou na tecnologia ou na lei que torne a ideia possível só agora. O "por que agora" é fraco.

## Diferencial

Contra marcar por conta própria (Sympla, Fever, Airbnb, Instagram): o assinante não pesquisa, não decide e não
reserva. A data já está paga, então o programa acontece.

Contra os clubes de desconto, como o Duo Gourmet: lá a pessoa ainda escolhe o restaurante e paga a conta. Aqui não
há conta no dia.

Contra o Buckt, o caso mais parecido, o produto muda em três pontos que aparecem nas reclamações dele:

| Reclamação no [Trustpilot do Buckt](https://www.trustpilot.com/review/buckt.uk) | O que este clube faz |
| --- | --- |
| Atividades que "não valem a pena" | Uma experiência completa por mês, em vez de cinco ingressos baratos |
| Lugar que não sabia da reserva, ingresso que não chegou | Nada é revelado sem o parceiro confirmar a vaga; sem confirmação, troca ou crédito |
| Cancelamento difícil e cobrança depois de cancelar | Cancelamento em um clique no portal de cobrança, que o core já tem |

A surpresa, sozinha, não protege o negócio: qualquer plataforma com catálogo pode criar um botão "me surpreenda". O
que se acumula é a rede de parceiros com preço negociado e o histórico de gosto de cada assinante.

## Primeiros clientes

- **Os parceiros:** cada ateliê ou academia divulga o clube aos próprios alunos e ganha por assinante indicado. É o
  canal mais barato, e depende de fechar os primeiros 10 a 15 parceiros à mão.
- **Presente:** três meses de assinatura para dar no Dia dos Namorados, no Natal ou em aniversário de namoro. Quem
  ganha conhece o clube sem ter pago.
- **A revelação:** a pista e o lugar são fáceis de publicar. O assinante mostra aonde foi e leva um código para
  convidar outra dupla.
- **Busca:** "o que fazer a dois em São Paulo" e "presente experiência casal". Guias e portais já disputam esses
  termos; o `/seo` mede se sobra espaço.

A meta do teste é menor do que 100: vender 20 assinaturas de três meses numa cidade antes de construir o app.

## Vantagem de quem faz

Nenhuma declarada no pedido. Acesso a donos de ateliês, restaurantes ou academias numa cidade mudaria a nota de
aquisição, e se verifica com uma lista de parceiros que aceitem por escrito um preço por vaga.

## Quem já cobra

Consultas em 2026-12-23.

| Quem | O que vende | Preço | Situação |
| --- | --- | --- | --- |
| [Miss Sorpresa](https://misssorpresa.com/) (Espanha) | Uma experiência surpresa por mês; mínimo de 3 meses | 99 € por mês | No ar; cidades não confirmadas |
| [Buckt / Mystery Ticket Club](https://mysteryticketclub.com/) (Reino Unido) | Ingressos surpresa todo mês; hoje, um evento | £ 10 por pessoa; em 2023, [£ 15 por cinco ingressos](https://dluxe-magazine.co.uk/birmingham/buckt-levels-up-its-experience-subscription-service/) | [Buckt Ltd em liquidação](https://find-and-update.company-information.service.gov.uk/company/10479275/filing-history) desde outubro de 2025; o site segue no ar |
| [Alma](https://www.nycforfree.co/events/alma-nyc-dino-hunt) (Nova York) | Duas experiências surpresa por mês | Não encontrado | Não confirmada: vista só no resultado da busca, e o site não abriu |
| [Delightful](https://techcrunch.com/2014/04/23/delightful-the-date-concierge-startup-out-of-okcupid-labs-hits-the-deadpool/) (São Francisco) | Encontros prontos para casais | US$ 12 por mês, mais o encontro | Fechou três meses depois do lançamento, em 2014 |
| [BeCouply](https://techcrunch.com/2012/01/03/becouply/) (São Francisco) | Um encontro completo por mês | US$ 149 por casal | Lançado em 2012; situação atual não verificada |
| [Duo Gourmet](https://www.melhorescartoes.com.br/promocao-duo-gourmet-dez26.html) (Brasil) | Dois pratos pelo preço de um | R$ 708 por ano | No ar; é desconto, não surpresa |
| [Original Experience](https://corporativo.originalexperience.com.br/gift-cards-vale-presente/) (Brasil) | Vale para escolher entre 1.500 experiências | A partir de R$ 30 | No ar; compra avulsa |

**O caso do Buckt merece atenção.** Ele dizia ter
[mais de mil parceiros](https://dluxe-magazine.co.uk/birmingham/buckt-levels-up-its-experience-subscription-service/),
recebeu [investimento da Midven](https://www.bristol247.com/business/news-business/company-mystery-tickets-activities-expanding-bristol/)
e tem 397 avaliações no Trustpilot, então havia gente disposta a assinar. A Buckt Ltd aprovou a liquidação em 2 de
outubro de 2025. Que é a mesma empresa é inferência forte: o rodapé do Mystery Ticket Club traz "Buckt Ltd", e o
diretor registrado tem o nome do fundador. A causa não foi encontrada. O documento com as dívidas está no registro
inglês e não abriu nesta pesquisa.

**De graça:** as unidades do Sesc em São Paulo oferecem
[oficina de cerâmica para iniciantes](https://www.sescsp.org.br/programacao/oficina-de-ceramica-para-iniciantes-2/)
e [escalada](https://saopaulosecreto.com/en/where-to-climb-in-sp/) sem custo, com vaga limitada. Um chatbot sugere
um programa diferente por mês em segundos. Há também o pôster raspadinha com 100 ideias de encontro, por
[R$ 59,90](https://www.amazon.com.br/P%C3%B4ster-Raspadinha-Encontros-para-Casal/dp/B0G2PKB7H3) uma vez só. Esses
substitutos dão a ideia; não dão a vaga reservada e paga.

## Monetização hipotética

O pedido exige que a mensalidade pague as experiências e ainda sobre lucro. A conta abaixo mostra em que condição
isso acontece. Câmbio de R$ 5,6635 por dólar
([PTAX de 22/12/2026](https://www.piranot.com.br/2026/12/22/noticias/economia/dolar-ptax-fecha-em-r-56635-nesta-terca-feira-22-12-2026-veja-a/)).

**Preço:** R$ 249 por mês para dois (US$ 44). Como alternativa, R$ 129 por mês para uma pessoa (US$ 23).

**Quanto custam as experiências na tabela, para dois:**

| Experiência | Preço para dois | Fonte |
| --- | --- | --- |
| Oficina de cerâmica | R$ 550 | R$ 275 por pessoa na [Shoyu Crafts](https://shoyucrafts.com.br/); há aulas a partir de [R$ 150](https://elarah.com.br/aula-de-ceramica-em-sp.html) |
| Diária de escalada com equipamento | R$ 166 | R$ 83 por pessoa, de um guia citado na busca, a confirmar na academia |
| Degustação | R$ 240 | R$ 120 por pessoa, **suposição sem fonte** |
| **Média** | **R$ 319** | |

A média da tabela já passa da mensalidade. **Pagar preço cheio dá prejuízo; o negócio só existe com desconto de
vaga ociosa.**

| O parceiro recebe | Custo da experiência | Sobra por mês (R$ 249, dois) |
| --- | --- | --- |
| 40% da tabela | R$ 127 | R$ 95 (US$ 17) |
| 60% da tabela | R$ 191 | R$ 31 (US$ 5) |
| 70% da tabela | R$ 223 | prejuízo de R$ 1 |

A sobra já desconta a [taxa da Stripe](https://stripe.com/br/pricing) (3,99% + R$ 0,39, mais 0,7% de assinatura) e 6%
de imposto, que é suposição. Não desconta anúncio, atendimento, a infraestrutura nem as horas de quem faz a
curadoria. Com 100 duplas e 40% de repasse, sobram cerca de R$ 9.500 por mês (US$ 1.670) antes desses custos.

Os 40% vêm de um exemplo publicado sobre o
[ClassPass](https://www.fitbudd.com/insights/what-is-classpass-how-does-it-work?c84a98fb_page=9), que também compra
vaga ociosa. É ilustrativo: nenhum parceiro brasileiro foi ouvido.

**Regras que protegem a margem:**

- teto de custo por mês: cerca de R$ 130 para dois; cerâmica entra uma vez a cada três ou quatro meses;
- vaga em dia de semana ou horário fraco, que é o que o parceiro aceita vender barato;
- plano de três meses como padrão, para diluir uma experiência cara no primeiro mês;
- nunca contar com quem paga e não usa: esse caminho gera a reclamação de cobrança que o Buckt recebeu.

**Receita por cliente:** quem fica 12 meses paga R$ 2.988 (US$ 528), mas 62% disso vai para
o parceiro, a taxa e o imposto com repasse de 40%, e 88% com repasse de 60%. Quem fica 3 meses paga R$ 747 (US$ 132)
e deixa perto de R$ 285 (US$ 50) no melhor caso.
Nenhuma fonte pública de permanência foi encontrada, e é o número que mais muda o resultado.

**Receita extra possível:** presente de três meses, categoria superior e comissão quando o assinante volta ao
parceiro e vira aluno.

## Cuidados legais

Não é uma área de conselho profissional, mas a Triagem precisa olhar três pontos do
[Código de Defesa do Consumidor](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm):

- quem compra pela internet pode desistir em 7 dias e receber tudo de volta (art. 49);
- numa ofensa com mais de um responsável, todos respondem juntos (art. 7º e art. 25), o que pode incluir o clube num
  acidente de escalada ou numa reação alérgica;
- o consumidor tem direito a informação clara, inclusive sobre riscos (art. 6º, III). A surpresa não pode esconder
  esforço físico, altura, álcool ou alergênico: isso aparece antes, sem revelar o lugar.

## Avisos das lições

- **`operacao-manual`** (Aulas em Pacote): é o maior risco aqui. Achar parceiro, negociar vaga e resolver problema
  de reserva é trabalho toda semana, e cresce a cada cidade. Para ter outro resultado, a ideia precisa mostrar que
  100 assinaturas cabem em algumas horas por semana, com o parceiro publicando as próprias vagas.
- **`substituto-gratis`** (23 das 24 ideias do portfólio): a ideia do programa sai de graça de um chatbot, e o Sesc
  dá a oficina. O que este clube faz a mais é a vaga reservada, paga e confirmada, com desconto que a pessoa não
  consegue sozinha.
- **`copia-facil`** (17 ideias): Fever, Elarah ou Original Experience já têm catálogo e parceiros. Só a rede com
  preço negociado numa cidade segura a posição.
- **`sem-canal`** (9 ideias): o canal dos parceiros é bom no papel e não foi testado.
- **`confianca`** (8 ideias): a pessoa paga sem saber o que vai receber. Pista, troca grátis e cancelamento em um
  clique respondem a isso; o teste com 20 assinaturas mostra se bastam.

**O que precisa ser verdade para a ideia passar:** 10 parceiros numa cidade aceitando até metade da tabela, e
assinantes que ficam seis meses ou mais. O primeiro ponto se confere com 15 conversas, sem escrever código.

## Perguntas em aberto

1. **Quem é o assinante: uma dupla, uma pessoa, ou os dois planos?** Dependem da resposta as seções Público,
   Diferencial, Primeiros clientes e Monetização hipotética. O rascunho assume a dupla.
