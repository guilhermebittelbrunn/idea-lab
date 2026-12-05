---
etapa: idea
veredito: continue
data: 2026-12-04
---

# Cápsula do Tempo (nome de trabalho)

> Para quem quer marcar uma data importante de alguém com uma lembrança: você grava mensagem, fotos e
> vídeos hoje, escolhe quem recebe e quando, e a plataforma entrega um link por e-mail no dia certo, com a
> cápsula se abrindo na tela.

## Problema

Quem quer deixar uma mensagem para uma data futura (o casamento de um casal, o aniversário de 18 anos de
um filho, um objetivo pessoal para daqui a cinco anos) não tem onde guardar isso com a garantia de que vai
chegar na hora. As saídas de hoje são improvisadas: um e-mail agendado no Gmail não aceita datas distantes
nem vídeo pesado, uma pasta no Google Drive depende de alguém lembrar de compartilhar, e uma carta
física se perde ou precisa de alguém guardando por anos. O resultado é que a mensagem não é gravada, ou
é gravada e esquecida.

O custo não é dinheiro, é a chance perdida: a data passa sem a lembrança, ou a lembrança chega sem
cerimônia, como mais um link no WhatsApp. O problema aparece algumas vezes por ano para cada pessoa, a
cada data marcante de alguém próximo, e o pedido cita pelo menos quatro situações em que ele aparece.

## Público

Quem paga é quem cria a cápsula; quem recebe não paga e muitas vezes nem sabe que ela existe. Idioma
de partida: português, com o Brasil como primeiro país (o pedido veio em pt-br, e a política manda partir
dele).

O pedido lista vários nichos com o mesmo mecanismo:

- pais e mães gravando para um filho abrir aos 18 anos;
- noivos gravando para o parceiro abrir no dia do casamento;
- parentes juntando memórias para alguém próximo;
- pessoas escrevendo metas e objetivos para o próprio futuro.

Este rascunho parte de **presente para uma data especial em até alguns anos** (casamento, aniversário,
aniversário de namoro, formatura): quem compra tem uma data certa, já está disposto a gastar com
presente, e o prazo curto reduz o risco de a plataforma precisar existir por 18 anos para cumprir a
promessa. Os nichos de prazo longo (filho aos 18) e de metas pessoais ficam como expansão. Qual nicho
abre o produto é a pergunta 1 em "Perguntas em aberto".

## Solução

O menor produto que resolve tem um fluxo só:

1. quem compra cria a cápsula: escreve a mensagem e anexa fotos, vídeos e outros arquivos, até um limite
   de tamanho por plano;
2. informa o nome e o e-mail de quem recebe, e a data e a hora de abertura;
3. paga e sela a cápsula; até a data, pode editar o conteúdo, mas não a data de abertura;
4. na data, a plataforma manda o e-mail com o link para quem recebe e avisa quem criou que a entrega
   saiu;
5. o link abre uma página com a animação da cápsula se abrindo, seguida do conteúdo, que fica
   disponível para ver e baixar.

Fica de fora do MVP: aplicativo nativo, gravação de vídeo dentro do navegador (o usuário sobe o arquivo
que já gravou), cápsula coletiva com vários autores, mais de um destinatário, entrega por WhatsApp ou SMS,
entrega física, temas de animação personalizados e prazo de abertura acima de 5 anos.

Dois riscos do mecanismo precisam de resposta já no MVP: o e-mail do destinatário pode mudar até a data
(por isso quem criou recebe o aviso de entrega e pode reenviar o link), e o vídeo guardado por anos custa
armazenamento, que precisa entrar no preço.

## Por que agora

Gravar vídeo pelo celular virou o jeito comum de registrar um momento, e o que falta é um lugar para
guardar esse vídeo com data marcada para chegar a alguém. A categoria está se movendo lá fora: em
consulta de 2026-12-04, a App Store mostrava vários apps de cápsula do tempo com vídeo e entrega
agendada, como o [Vellum: Time Capsule](https://apps.apple.com/app/id6768291137), o
[MailToFuture](https://apps.apple.com/us/app/mailtofuture/id6757543281) e o
[MessageFuture](https://apps.apple.com/app/messagefuture/id6762098129). Todos em inglês e centrados no
aplicativo de celular.

Em português, uma busca pelo mesmo termo (consulta de 2026-12-04) trouxe só cápsulas físicas de escolas,
museus e prefeituras, como a da [Gazeta SP](https://www.gazetasp.com.br/cotidiano/criancas-deixaram-mensagens-em-uma-capsula-enterrada-no-parque-para-ser-aberta-em-2056-quando-elas-ja-terao-outra-vida/),
e um guia do [Dropbox](https://www.dropbox.com/pt_BR/resources/time-capsule) que ensina a montar uma
cápsula na nuvem por conta própria. Isso sugere espaço para um serviço web em pt-br. A triagem confirma
ou derruba essa leitura com concorrentes e volume de busca.

## Monetização hipotética

Pagamento único por cápsula, cobrado de quem cria, com faixas por tamanho do conteúdo e prazo de
abertura. Ponto de partida para testar:

- cápsula de texto e fotos, abertura em até 1 ano: R$ 19 a R$ 29;
- cápsula com vídeo, abertura em até 5 anos: R$ 49 a R$ 79.

Assinatura não combina com o uso, porque a pessoa cria uma cápsula por data marcante, não todo mês. A
referência de preço vem dos apps citados acima: o MailToFuture lista faixas de US$ 6,99 a US$ 14,99 por
cápsula, e o Vellum vende pacotes de três cápsulas de vídeo entre US$ 12,99 e US$ 149,99, conforme o prazo
(App Store, consulta de 2026-12-04). O custo de guardar vídeo por anos entra na conta do `/monetize`, que
valida preço, faixas e margem.

## Perguntas em aberto

1. **Qual nicho abre o produto?** Recomendação: presente para data especial em até alguns anos
   (casamento, aniversário, namoro). As alternativas são família e marcos de longo prazo (filho aos 18),
   metas pessoais para si mesmo, ou todos os nichos desde o lançamento. Dependem dela as seções
   **Público** e **Solução** (o prazo máximo de 5 anos vale para a recomendação; o nicho de família
   pediria prazos maiores) e a **Monetização hipotética** (faixas de prazo).
