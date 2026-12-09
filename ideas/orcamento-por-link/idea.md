---
id: orcamento-por-link
title: Orçamento por Link
status: proposed
etapa: idea
veredito: continue
data: 2026-12-05
---

# Orçamento por Link

> Para o prestador de serviço autônomo: ele monta o orçamento no celular e manda um link pelo WhatsApp. O
> cliente aceita na própria página, e o recibo com Pix sai do orçamento aceito.

## Problema

Eletricista, pintor, técnico de manutenção, marceneiro e fotógrafo vivem de orçamento. Hoje o orçamento
sai como áudio, foto de uma folha do caderno ou PDF feito no Word. O cliente demora a responder, o
prestador esquece de voltar a falar, e quando o serviço acontece não há registro do que foi combinado:
valor, prazo e o que estava incluído. Depois do serviço, o recibo é feito à mão ou nem é feito.

Isso se repete a cada cliente novo, várias vezes por semana. O custo aparece em serviço perdido por falta
de retorno, em discussão sobre o que estava no preço e no tempo gasto refazendo documentos parecidos.

O Código de Defesa do Consumidor (Lei 8.078/1990, art. 40) obriga o prestador a entregar orçamento prévio
que discrimine mão de obra, materiais, condições de pagamento e datas de início e término. Salvo acordo em
contrário, o orçamento vale por 10 dias e, depois de aprovado, obriga as duas partes. Um áudio no WhatsApp
não deixa prova de nada disso.

A procura por "modelo de orçamento de prestação de serviços" sustenta conteúdo de empresas como a
[Contabilizei](https://www.contabilizei.com.br/contabilidade-online/modelo-de-orcamento-de-prestacao-de-servicos-veja-como-fazer/)
e a [Produttivo](https://www.produttivo.com.br/blog/planilha-orcamento-prestacao-de-servicos) (consultas
em 2026-12-05). É sinal de que muita gente ainda resolve isso com planilha ou modelo de Word.

## Público

Prestadores de serviço autônomos e MEIs que atendem pessoa física em casa: reformas e reparos, manutenção,
limpeza especializada, fotografia e eventos. Trabalham sozinhos ou com um ajudante, sem escritório. Quem
usa é quem paga. O cliente final só abre o link e não paga nada.

Idioma de partida: português. Primeiro país: Brasil.

## Solução

O menor produto que resolve:

- cadastro do prestador com logo, dados e chave Pix;
- catálogo de serviços e materiais com preço, reaproveitado entre orçamentos;
- orçamento com itens separados (mão de obra e material), prazo, validade e condições, publicado num link;
- página do cliente, sem login, com os botões "Aceitar" (registra nome, data e hora) e "Pedir ajuste";
- status de cada orçamento (enviado, visto, aceito, recusado, vencido) e lembrete para o prestador voltar
  a falar com quem não respondeu;
- recibo gerado a partir do orçamento aceito, com Pix copia e cola estático e PDF.

Fica de fora no MVP: nota fiscal, ordem de serviço com checklist, agenda, controle financeiro, equipe com
vários usuários, cobrança integrada a banco e app nativo. A interface é web responsiva, pensada para o
celular.

## Por que agora

O cliente já espera receber tudo por link no WhatsApp e já paga o autônomo por Pix. O Pix copia e cola estático segue o padrão público do Banco Central (BR Code), e
o app gera o código sem integração com banco nem custo por transação.

O aceite por link já existe no mercado, então a novidade não está nele. O
[Orçamento Perfeito](https://apps.apple.com/app/apple-store/id6503016707) coleta a assinatura do cliente e
fecha pelo WhatsApp, o [Fazer Orçamento](https://mwm.ai/apps/fazer-oramento-gesto-pj-e/6757764068) manda
PDF ou link com assinatura digital, e a [Produttivo](https://www.produttivo.com.br/orcamentos/) tem
aprovação com assinatura e status automático, num sistema feito para empresas com equipe de campo
(consultas em 2026-12-05). O espaço que sobra é juntar, num produto barato e só para o autônomo, três
coisas que aparecem separadas: aceite registrado, lembrete de quem não respondeu e recibo com Pix tirado
do mesmo orçamento. Se esse espaço é grande o bastante, o `/triage` decide.

## Monetização hipotética

Grátis até 5 orçamentos por mês. Plano Pro por volta de R$ 19,90 por mês, pago pelo prestador, com
orçamentos ilimitados, logo no documento, lembretes e recibo. Os apps da categoria cobram por compra no
app, o que indica disposição a pagar, mas os preços em reais não apareceram nas páginas consultadas. O
`/monetize` valida o modelo e o valor.
