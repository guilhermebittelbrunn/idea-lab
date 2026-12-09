# Cápsula do Casamento (variante da Cápsula do Tempo)

- What it is: serviço web em que o casal cria uma cápsula do casamento, os convidados deixam mensagens em texto, foto e vídeo por um link ou QR Code, sem login, e a cápsula é entregue aos noivos no primeiro aniversário de casamento, com uma página que a abre.
- Who it is for: casais brasileiros que se casam em até 12 meses e já gastam com fornecedores de casamento. Quem paga é o casal; quem envia são os convidados, de graça.
- What it sells, at what price: pacote único por casamento, R$ 189 com até 50 convidados e R$ 289 com até 150 (hipótese; o concorrente presencial direto lista R$ 489 a R$ 579 em Curitiba). Pagamento por Pix ou cartão.
- Where and how: online. O casal compra antes do casamento, coloca o QR Code na festa ou manda o link no grupo dos convidados. Os convidados que gravam veem o produto (loop para futuros casais). A entrega ao casal sai por e-mail no aniversário de casamento.
- Budget and constraints: MVP em até 3 semanas sobre o core (Next.js, Firebase, Stripe, Resend). Sem agendador no core (Vercel Cron) e sem armazenamento de vídeo grande. Um casal por cápsula, sem app nativo, sem gravação de vídeo no navegador. O custo de guardar os vídeos por um ano precisa caber no preço.

## Contexto adicional

- Variante de uma ideia maior (cápsula do tempo como presente para uma data, R$ 19 a R$ 79 por cápsula). Aqui o comprador e a ocasião mudam: casal, casamento, convidados que contribuem.
- Concorrente direto em português: "Cápsula do Tempo" de Curitiba, listado no Casamentos.com.br com R$ 489 a R$ 579, nota 5,0 em 36 opiniões; os convidados gravam por QR Code na festa e os noivos recebem no primeiro aniversário. Outras unidades com o mesmo nome em Florianópolis e Londrina listam cabine de vídeo a partir de R$ 1.500 (outro produto).
- Outros: kit em PDF na Hotmart (cartões para imprimir), FutureMe (texto grátis, imagem e vídeo no Premium, em inglês, 20 milhões de cartas), Vellum (US$ 12,99 a 149,99 por pacote de vídeo).
- Substituto grátis: grupo de WhatsApp dos convidados, Google Drive ou Forms compartilhado, álbum de fotos por QR Code.
- Painel rápido da ideia original: 0 de 20 compraria; objeções: confiança em site novo para entrega daqui a anos, WhatsApp grátis, preço de algo que não se vê pronto, e-mail do destinatário que pode mudar.
