---
id: lista-presentes-pix-sem-taxa
title: Lista de presentes de casamento com Pix direto, sem taxa
status: proposed
etapa: idea
veredito: continue
data: 2026-12-05
---

# Lista de presentes de casamento com Pix direto, sem taxa

> Para o casal que vai casar: um site de casamento com lista de presentes em que cada presente é um Pix
> direto na conta dos noivos, sem taxa por presente e sem esperar dias pelo saque.

## Problema

A lista de presentes em dinheiro virou o padrão nos casamentos, mas os sites que a oferecem ficam com uma
parte de cada presente: até 3,69% na iCasei, numa tabela que cai conforme o valor arrecadado, e 3,89% na
Casar.com e na Lejour. Em alguns deles o casal escolhe se a taxa sai do presente ou se é embutida no preço
que o convidado vê. O dinheiro só é liberado dias depois. Num casamento com R$ 15 mil em presentes, a taxa
passa de R$ 500.

No Reclame Aqui há queixas contra a Casar.com por taxa de gerenciamento e por valor de presente alterado,
e contra a iCasei por dúvidas sobre limites do plano grátis e taxa de cartão. O pedido do card cita também
cartão impresso descontado do presente e demora para liberar o saldo; o `/triage` confere essas duas.

A alternativa de hoje é pôr a chave Pix no convite ou no site. Não tem taxa, mas perde a lista: o casal não
sabe quem deu o quê, o convidado não escolhe um presente com nome e foto, e o agradecimento vira
adivinhação. A dor aparece uma vez por casal, num momento em que ele está gastando muito e comparando
preço.

## Público

Casais que vão casar nos próximos 12 meses, com cerimônia de porte pequeno a médio, e que querem receber
em dinheiro. Quem paga é o casal. O convidado usa o site para escolher e pagar o presente e não paga nada
ao produto, mas é ele quem vê o site e pode levar o produto para o próprio casamento.

Idioma e país de partida: português, Brasil.

## Solução

O menor produto que resolve tem cinco partes:

1. Site do casal com nome, data, local, uma história curta e fotos, num endereço dentro do domínio do
   produto.
2. Lista de presentes simbólicos (jantar na lua de mel, panela, passagem), cada um com valor, foto e
   cotas.
3. O convidado escolhe o presente e vê o QR Code e o Pix copia e cola com o valor já preenchido. Os dois
   são gerados a partir da chave dos noivos (BR Code estático), sem o dinheiro passar pelo produto. O
   convidado deixa nome e recado.
4. O casal confirma no painel os Pix que recebeu e marca o presente como dado. O painel lista quem deu o
   quê, para o agradecimento.
5. Confirmação de presença (RSVP) simples.

Ficam de fora do MVP: lista vinculada a lojas, pagamento por cartão, convite impresso e domínio próprio
do casal.

Como o produto não intermedeia dinheiro, não há taxa por presente nem prazo de saque, e ele não precisa
de licença de instituição de pagamento. O que sobra é CRUD, autenticação e uma cobrança única do casal,
que cabem no core.

## Por que agora

O Pix virou o jeito padrão de dar dinheiro no Brasil, e os próprios guias de casamento já mandam pôr a
chave Pix ou um QR Code no site para o convidado transferir o valor que quiser (blog do Nubank e
Casamentos.com.br, consultados em 2026-12-05). Receber Pix é gratuito para pessoa física pelas regras do
Banco Central, e o QR Code estático ligado à chave não expira enquanto a chave existir.

As plataformas grandes seguem cobrando percentual sobre cada presente porque intermedeiam o pagamento.
Gerar o QR Code com valor a partir da chave do casal dispensa o intermediário, e é isso que permite cobrar
um valor fixo baixo em vez de percentual.

## Monetização hipotética

O casal paga uma vez: R$ 99 pelo site com lista e RSVP, válido até 3 meses depois do casamento (a Lejour
mantém a lista ativa por 90 dias após a data, então o prazo é o do mercado). Para quem recebe R$ 10 mil
em presentes, a economia contra uma taxa de 3,7% é de R$ 370. Uma versão mais cara pode trazer modelo de
convite digital. O `/monetize` valida.

## Riscos que o /triage deve olhar

- O Quero de Casamento (Magazine Luiza) é grátis, e a iCasei tem plano básico grátis com taxa. O produto
  precisa convencer o casal a pagar R$ 99 contra o grátis com taxa escondida.
- A confirmação do Pix é manual, porque o produto não vê a conta do casal. Isso pode irritar o casal ou
  deixar presentes sem baixa.
- A compra é única e não se repete. O canal precisa ser SEO ("lista de presentes de casamento", "Pix de
  casamento") e indicação entre convidados, que veem o site.
- O pedido cita uma ideia anterior do mesmo público (presente e data especial), a Cápsula do Tempo,
  descartada na triagem. Ela não está em `ideas/PORTFOLIO.md` nem em `ideas/`, então não há dossiê para
  comparar. A diferença apontada no pedido: aqui a compra é obrigatória para quem casa e a entrega
  acontece no ato.

## Fontes

Consultadas em 2026-12-05.

- Taxas das plataformas: [my-best, sites para lista de casamento](https://br.my-best.com/20640),
  [Canaltech, como funciona a iCasei](https://canaltech.com.br/internet/como-funciona-o-site-de-casamentos-icasei/),
  [Casamentos.com.br sobre a Lejour](https://www.casamentos.com.br/artigos/celebre-o-amor-e-simplifique-a-lista-de-casamento-com-a-lejour--c11364).
- Reclamações: [Casar.com, taxas abusivas](https://www.reclameaqui.com.br/casar-com/empresa-cobra-taxas-abusivas-e-editado-pelo-reclame-aqui-clientes-prejudicando-o-valor-de-presentes_rw4XxeW-Z9B6DyTz/),
  [Casar.com, cobrança abusiva na lista](https://www.reclameaqui.com.br/casar-com/cobranca-abusiva-e-propaganda-enganosa-na-lista-de-presentes-online_vgT2BrPluk6lDAJb/),
  [iCasei, limites do plano basic e taxa de cartão](https://www.reclameaqui.com.br/i-casei/duvidas-sobre-limites-de-presentes-no-plano-basic-e-taxas-de-cartao_cDbzvdQ1YUXctsJL/).
- Pix no casamento: [Nubank, como criar lista de casamento](https://blog.nubank.com.br/lista-de-casamento-como-criar/),
  [Casamentos.com.br, Pix de casamento](https://www.casamentos.com.br/artigos/pix-de-casamento--c10086).
- Regras do Pix: [BCB, requisitos mínimos para a experiência do usuário](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/versoes_futuras/IV_RequisitosMinimosparaExperienciadoUsuario-versao7-0.pdf),
  [Asaas, QR Code estático](https://asaas.com/pix-asaas).
