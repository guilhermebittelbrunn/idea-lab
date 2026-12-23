---
id: vale-presente-na-carteira
title: Vale-Presente na Carteira
status: proposed
etapa: idea
veredito: continue
data: 2026-12-23
resumo: "O pequeno negócio paga R$ 79 por mês (US$ 13,69) por um link que vende vale-presente com Pix direto na conta dele e controla o saldo. GIFITI e Desio já vendem vale com Pix ou gateway; a diferença prometida é não ter comissão nem exigir loja virtual."
---

# Vale-Presente na Carteira

> **Etapa:** Rascunhos (`/idea`), reescrito no ajuste da Triagem · **Resultado:** versão ajustada pronta para nova triagem · 2026-12-23
>
> O pequeno negócio paga R$ 79 por mês (US$ 13,69) por um link que vende vale-presente com Pix direto na conta dele e controla o saldo. GIFITI e Desio já vendem vale com Pix ou gateway; a diferença prometida é não ter comissão nem exigir loja virtual.
>
> **Próximo passo:** a Triagem roda de novo sobre esta versão.

Esta é a versão `pagina-de-venda`, que veio da ideia original (vale com passe na carteira e aviso de vencimento) pelo ajuste registrado no [`refine.md`](refine.md).

"Vale-Presente na Carteira" é nome de trabalho. Nesta versão o vale fica num link, e o nome visível sai da Marca.

## Problema

O pequeno negócio vende vale-presente por conversa: combina o valor no WhatsApp, recebe o Pix, monta a imagem, anota o
código num caderno e confere o saldo de memória. O gerador da Upuou mostra o uso: a pessoa edita a arte e manda pelo
WhatsApp, com validade escrita no vale ([Upuou](https://upuou.com/pt/ferramentas/modelo-de-vale-presente/), consulta em
2026-12-23). Quem quer presentear fora do horário de atendimento espera, e a venda pode não acontecer. Não achei número
de quanto se perde assim.

## Público

Quem paga: dono de restaurante, spa, salão, estúdio ou loja com 1 a 5 unidades que já vende vale-presente. Quem usa sem
pagar: quem compra o presente e quem o recebe.

## Mercados-alvo

Brasil primeiro. Portugal depois, com MB Way no lugar do Pix. Espanhol como expansão. Inglês fora do lançamento, porque
Gift Up e Square atendem.

## Solução

1. O negócio cadastra os vales (valor livre ou serviço, com validade) e a chave Pix.
2. Ganha um link para o Instagram e o WhatsApp.
3. O comprador escolhe o vale, escreve a mensagem e paga no Pix do negócio.
4. O negócio confirma o pagamento e o presenteado recebe o link do vale, com saldo e mensagem.
5. No balcão, o caixa lê o código com a câmera do celular e baixa o valor.
6. O painel mostra vales vendidos, usados e a vencer.

Fora do MVP: passe na carteira do celular, aviso agendado, repasse de dinheiro, confirmação automática do Pix e
integração com caixa.

Tamanho pela [`core-stack.md`](../../.claude/core-stack.md): modelos de vale (1,5) + saldo, baixa e validade (2) + página
de venda (1,5) + página do vale (1,5) + leitura no balcão (1) + dois e-mails (1) + painel (1) = 9,5 dias, nota 4.

## Diferencial

Sem comissão por venda, Pix na conta do negócio e nenhuma loja virtual exigida. Nenhum dos três é exclusivo.

## Quem já cobra

| Produto | Preço | O que faz |
| --- | --- | --- |
| [GIFITI](https://gifiti.com.br/vendedor) | R$ 69,90 a R$ 299,90/mês | link e vitrine de venda, gateway parceiro, uso parcial |
| [Desio](https://desio.app/) (restaurantes) | sem mensalidade no plano grátis, 5% ou 10% por venda (as páginas divergem) | vale e experiência com Pix, pela busca; o site recusou a leitura direta |
| [Passtastic](https://passtastic.io/en/pricing) | R$ 64,90/mês | página de vale e saldo nas carteiras; venda online só na Europa |
| [Gifty](https://gifty.lat/pt-br/precos) (loja virtual) | R$ 89 + 3% ou R$ 149/mês | venda e resgate parcial para quem tem loja |
| [Gift Up](https://www.giftup.com/pricing) | 3,49% por venda | venda online com gateway próprio |

De graça: arte com caderno e Pix.

## Monetização hipotética

R$ 79 por mês no Brasil (US$ 13,69), R$ 948 (US$ 164) no primeiro ano. € 19 em Portugal e Espanha.

## Primeiros clientes

- Abordagem direta a quem anuncia vale-presente no Instagram e no Google Maps, antes do Dia das Mães, dos Namorados e do
  Natal.
- Gerador grátis de vale com link, para quem busca "modelo de vale-presente".
- O link de venda publicado pelo negócio leva o nome do produto ao consumidor. Chega pouco a outros donos.

## Vantagem de quem faz

Nenhuma informada.

## Riscos conhecidos

- `substituto-gratis`: arte, caderno e Pix já vendem vale.
- `so-preco` e `mercado-cheio`: GIFITI vende quase o mesmo por R$ 69,90.
- `operacao-manual`: o negócio confere cada Pix antes de o vale sair.
- Regra de validade no Brasil e em Portugal sem fonte primária.
