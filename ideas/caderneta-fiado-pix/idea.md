---
id: caderneta-fiado-pix
title: Fiado em Dia
status: proposed
etapa: idea
veredito: continue
data: 2026-12-05
---

# Fiado em Dia

> Para o mercadinho, a padaria e o salão de bairro que vendem fiado: cada compra é lançada em segundos, o
> cliente confere o próprio extrato por link, e a cobrança vai pelo WhatsApp com um Pix copia e cola no
> valor certo.

"Fiado em Dia" é nome de trabalho. O nome definitivo sai do `/brand`.

## Problema

Vender fiado é comum no comércio de bairro, e a anotação ainda é a caderneta de papel. Um trabalho
apresentado na FEBRACE em 2022 aponta que cerca de 57% dos microempreendedores pesquisados anotavam o
fiado em caderneta ([pôster](https://virtual.febrace.org.br/2022/SOC/283/poster), consulta em
2026-12-05). A amostra é pequena e regional; o `/triage` precisa de fonte melhor para a demanda.

A caderneta some, molha e fica ilegível. O cliente contesta o total porque não vê os lançamentos. Cobrar
é constrangedor, então o dono evita o assunto e o dinheiro fica parado.

Isso acontece a cada venda fiada, todo dia. O custo aparece de três jeitos: dívida que nunca volta, horas
somando páginas no fim do mês e atrito com cliente antigo, que é justamente o cliente que o comércio de
bairro não quer perder.

## Público

Donos de pequeno comércio de bairro que vendem "para pagar no fim do mês": mercadinho, padaria, açougue,
lanchonete, salão e loja de roupa. Quem usa no dia a dia é o dono ou o caixa; quem paga é o dono. O
cliente do comércio abre o extrato e recebe a cobrança, mas não paga nada nem cria conta.

Idioma de partida: português. País de partida: Brasil.

## Solução

O menor produto que resolve:

- cadastro de cliente com nome, telefone e limite de crédito opcional;
- lançamento rápido de compra (valor e descrição curta) e de pagamento, parcial ou total;
- saldo por cliente e lista ordenada por quem deve mais e há mais tempo;
- extrato por link, que o cliente abre sem cadastro, com cada lançamento e a data;
- botão de cobrança que abre o WhatsApp (`wa.me`) com mensagem pronta e um Pix copia e cola estático no
  valor do saldo, gerado a partir da chave Pix do dono;
- aviso na hora do lançamento quando o cliente passa do limite.

Fica de fora do MVP: maquininha, estoque, nota fiscal, juros e multa, conciliação automática do Pix
recebido, envio automático pela API do WhatsApp e app nativo. O pagamento continua sendo baixado à mão
pelo dono quando o Pix cai na conta dele.

## Por que agora

O Pix virou o meio de pagamento mais usado no país: no segundo semestre de 2025 respondeu por 54,7% das
transações de varejo, segundo o Banco Central
([Band, 2026-04-08](https://www.band.com.br/economia/noticias/pix-lidera-pagamentos-no-brasil-com-547-das-transacoes-diz-banco-central-202604081055),
consulta em 2026-12-05). O cliente do fiado já paga por Pix; falta o valor certo chegar até ele sem
constrangimento.

As duas peças técnicas dispensam integração paga. O Pix copia e cola estático segue o padrão público do
BR Code do Banco Central e não depende de banco nem de PSP. O link `wa.me` com texto pronto abre a
conversa no WhatsApp do próprio dono, sem a API comercial.

Já existe app de fiado cobrando por isso. O [Pindureta](https://apps.apple.com/BR/app/id1584653275)
oferece recebimento por Pix e score de clientes, com plano pago de R$ 29,90 por mês ou R$ 249,90 por ano
(consulta em 2026-12-05). Mesmo assim, a caderneta continua sendo o padrão no balcão. Ferramentas de
cobrança como InfinitePay e Asaas mandam lembrete por WhatsApp, mas são feitas para quem emite cobrança
formal, não para quem anota fiado de cliente conhecido.

## Monetização hipotética

Quem paga é o dono do comércio, por assinatura mensal:

- grátis até 15 clientes com saldo aberto;
- plano da loja por volta de R$ 19,90 por mês, com clientes ilimitados, extrato por link e relatório
  mensal.

O argumento de venda é a conta que o dono faz de cabeça: recuperar um fiado esquecido por mês paga o
plano. O preço fica abaixo do Pindureta de propósito, para competir com a caderneta, que é grátis. O
`/monetize` valida o preço, o limite do plano grátis e se vale cobrar anual.
