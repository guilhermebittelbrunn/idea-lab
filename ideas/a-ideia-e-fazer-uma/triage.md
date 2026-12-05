---
etapa: triage
veredito: kill
nota: 14
data: 2026-12-04
motivo: média do conselho 4,67 (abaixo de 5, conta como pass) e nota 14 de 25, abaixo do corte de 18; sem prova de demanda nem de canal de aquisição.
---

# Triagem: Cápsula do Tempo

## Veredito
Kill. A média do conselho é 4,67, o que reprova o gate A pela política, e a nota do scorecard é 14, abaixo do corte de 18. Nenhum critério ficou com 1, mas faltam prova de demanda e um canal de aquisição.

## Scorecard
| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 3 | Há interesse em pt-br por cartas ao futuro: [Tecnoblog](https://tecnoblog.net/responde/como-escrever-uma-carta-para-o-eu-do-futuro-futureme/), [Canaltech](https://canaltech.com.br/internet/o-que-e-e-como-usar-o-future-me/) e [Olhar Digital](https://olhardigital.com.br/2021/06/21/tira-duvidas/como-criar-uma-capsula-do-tempo-digital/) (consultas de 2026-12-04). Não achei volume de busca, então não passa de 3. |
| Disposição a pagar | 3 | Cobram: Vellum e MailToFuture (US$ 6,99 a 149,99, [App Store](https://apps.apple.com/app/id6768291137), 2026-12-04), FutureMe Premium para mídia ([futureme.org](https://www.futureme.org/), 2026-12-04) e pacote de evento a R$ 797. Contra: substituto grátis no WhatsApp; no painel, só 5 de 20 compram e o preço "começa a ficar caro" tem mediana de R$ 45. Não achei reclamações públicas dos concorrentes. |
| Aquisição barata | 2 | Nenhuma evidência de SEO ou comunidade que traga compradores. Ticket de R$ 29 a R$ 59, compra pontual sem recompra e sazonal: o conselho (Monopoly) diz que anúncio pago dificilmente fecha a conta. O painel mostra o canal alternativo (gente que já grava vídeo para o parceiro), mas isso é hipótese. |
| Tamanho do MVP | 3 | CRUD, auth e cobrança cabem no core. Somam-se upload de vídeo, armazenamento por anos, e-mail agendado confiável e a animação de abertura. Estimativa: 2 a 3 semanas, sem teste de custo de armazenamento. |
| Encaixe no portfólio | 3 | Reaproveita a stack do core e o idioma pt-br. O portfólio ainda está vazio (`ideas/PORTFOLIO.md`), então não há mercado já atendido que sustente nota maior. |
| **Total** | **14/25** | Corte: 18. |

## Gate A
- [ ] Conselho não votou "pass": falha. Os três votaram "FUND IF" (4, 4 e 6), média 4,67, abaixo de 5. Pela política, média abaixo de 5 conta como pass.
- [x] Concorrente cobrando ou demanda de busca: passa. Concorrentes cobram (ver scorecard) e há cobertura em pt-br sobre o tema; falta volume de busca.
- [x] MVP cabe no core em até 3 semanas: passa por pouco, com armazenamento de vídeo como ponto aberto (2 a 3 semanas).

## Conselho
Voto: 3 FUND IF, média 4,67 (Offers 4, Monopoly 4, Product 6). Riscos que mais de um membro levantou: confiança de pagar hoje por uma entrega em 1 a 5 anos de uma marca nova; custo de guardar vídeo por anos dentro de pagamento único; entrega que falha em silêncio por e-mail errado ou spam; ausência de canal de aquisição e de barreira contra cópia. Detalhe em `founder/board.md`.

## Concorrentes
Direto em inglês: FutureMe, Vellum, MailToFuture, MessageFuture. Em pt-br: Cisne Love (página de presente no Hotmart, sem agendamento confirmado, preço não exibido) e serviços de evento com vídeo guardado e liberado em data futura. O substituto principal é o WhatsApp, de graça. Não encontrei avaliações públicas, então não há lista de reclamações. Detalhe em `founder/competitors.md`.

## Painel rápido
5 compram, 15 não (25%), teto e não previsão. Compram os "profissionais estabelecidos" (50%) e os românticos de datas; os jovens com renda de entrada não compram (0 de 8). Objeções mais repetidas: o site pode sumir antes da data (confiança, 8 buyers); dá para mandar pelo WhatsApp de graça (preço, 4); lembram da data em cima da hora (hábito, 3). O que reverteria um não: entrega por WhatsApp, garantia de reembolso ou de conteúdo salvo se o site fechar, cápsula de exemplo grátis. Faixa de preço (mediana): R$ 9 barato demais, R$ 19 pechincha, R$ 45 começa a ficar caro, R$ 85 caro demais. Resultados em `founder/panel-quick/results.md`.

## Riscos para as próximas etapas
Se alguém quiser reabrir a ideia, o /market e o /monetize precisam provar primeiro: (1) demanda com dinheiro, por pré-venda ou lista de espera com preço; (2) um canal de aquisição com custo por cliente abaixo da margem; (3) o custo de guardar vídeo por 5 anos dentro de R$ 49 a R$ 79; (4) uma garantia de entrega ou reembolso que o CFO consiga pagar.
