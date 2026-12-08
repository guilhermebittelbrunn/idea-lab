# Cápsula do Tempo (nome de trabalho)

- What it is: serviço web em que quem compra grava uma mensagem com fotos, vídeos e arquivos para uma pessoa e escolhe a data e a hora em que ela recebe um link por e-mail, que abre uma página com a cápsula se abrindo e o conteúdo.
- Who it is for: adulto que presenteia o parceiro, um amigo ou um parente numa data marcante dentro de até 5 anos (casamento, aniversário, aniversário de namoro, formatura). Quem paga é quem cria; quem recebe não paga e muitas vezes nem sabe que a cápsula existe. Brasil, pt-br.
- What it sells, at what price: pagamento único por cápsula, cobrado de quem cria. Texto e fotos, abertura em até 1 ano: R$ 19 a R$ 29. Com vídeo, abertura em até 5 anos: R$ 49 a R$ 79. Até a data o conteúdo pode ser editado, a data de abertura não.
- Where and how: online, só web (sem app nativo). O comprador chega por busca ou indicação; o destinatário recebe o link por e-mail na data e vê o produto (página pública por link, sem login). Quem criou recebe aviso de entrega e pode reenviar o link. Um destinatário por cápsula, sem gravação de vídeo no navegador (o usuário sobe o arquivo), sem WhatsApp, SMS ou entrega física.
- Budget and constraints: MVP em até 3 semanas sobre o core (Next.js, Firebase, Stripe, Resend). O core não tem agendador (Vercel Cron, plano Pro) nem armazenamento de vídeo grande. O custo de guardar vídeo por anos precisa caber no preço. Expansão (filho aos 18, memórias de família, metas pessoais, prazos acima de 5 anos) fica para depois.

## Contexto adicional

- Pedido original: plataforma que vende "cápsulas do tempo"; o usuário escreve mensagens, anexa fotos, vídeos e outros arquivos, escolhe um destinatário por e-mail e uma data/hora; na data a plataforma envia um link e o destinatário vê a cápsula abrindo e o conteúdo. Nichos citados: pai gravando para o filho aos 18, noivo gravando para a noiva no casamento, parentes juntando memórias, pessoa escrevendo metas para si.
- Nicho de entrada escolhido: presente para data especial em até alguns anos.
- Concorrentes vistos na App Store em 2026-12-04 (todos em inglês, centrados em app de celular): Vellum: Time Capsule (pacotes de 3 cápsulas de vídeo entre US$ 12,99 e US$ 149,99), MailToFuture (US$ 6,99 a US$ 14,99 por cápsula), MessageFuture. Em português só apareceram cápsulas físicas de escolas e museus.
- Substitutos: e-mail agendado no Gmail (não aceita datas distantes nem vídeo pesado), pasta no Google Drive compartilhada na data, carta física, mensagem de WhatsApp agendada por app de terceiros.
- Riscos já conhecidos: o e-mail do destinatário pode mudar até a data; o vídeo guardado por anos custa armazenamento; a promessa depende de a plataforma existir na data da entrega.
