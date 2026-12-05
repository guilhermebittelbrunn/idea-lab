---
etapa: triage
veredito: kill
nota: 16
data: 2026-12-05
motivo: conselho com média 4,0 e voto de pass reprova o gate A; disposição a pagar sem prova e Tricount grátis sem limite derrubam o plano de R$ 6,90
---

# Triagem: Racha Casa

## Veredito
Kill. O conselho deu média 4,0 (um pass e dois fund if), o que a política conta como pass, e a nota 16 fica abaixo do corte de 18.

## Scorecard
| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 3 | Há conteúdo editorial em português sobre apps para dividir contas de casa ([Canaltech](https://canaltech.com.br/apps/4-apps-para-dividir-contas-de-casa-que-voce-precisa-conhecer/), [IONOS](https://www.ionos.com/pt-br/digitalguide/marketing-online/analise-web/melhores-apps-para-dividir-contas/), consultas em 2026-12-05). Nenhum volume de busca público foi achado; sem ele, não passa de 3. |
| Disposição a pagar | 3 | O Splitwise cobra o Pro e há reclamação do limite grátis ([App Store BR](https://apps.apple.com/br/app/splitwise/id458023433), [Trustpilot](https://br.trustpilot.com/review/splitwise.com?page=2), 2026-12-05). Contra: Tricount é grátis e sem limite ([App Store BR](https://apps.apple.com/br/app/tricount-dividir-contas/id349866256)), e a Cumbuca cobrava R$ 19,90 por grupo e abandonou a cobrança ([Startups](https://startups.com.br/negocios/fintech/cumbuca-pivota-e-inicia-nova-fase-como-proxy-do-open-finance/)). O painel rápido não rodou. |
| Aquisição barata | 3 | Existe tráfego editorial em pt-br que o SEO pode disputar, e o convite por link espalha dentro da casa. Sem custo por grupo medido, e o conselho (Monopoly) não vê canal próprio. |
| Tamanho do MVP | 4 | Rateio, convite e Pix copia e cola estático cabem no core em até 3 semanas, sem integração bancária (conselho, Offers e Product). |
| Encaixe no portfólio | 3 | Português e a stack do core. O portfólio está vazio ([PORTFOLIO.md](../PORTFOLIO.md)), então nenhum mercado já atendido sustenta nota maior. |
| **Total** | **16/25** | Abaixo do corte de 18. Nenhum critério com 1. |

## Gate A
- [ ] Conselho não votou "pass": **reprovou.** Voto 1 pass, 2 fund if, média 4,0 (Offers 4, Monopoly 3, Product 5). Média abaixo de 5 conta como pass.
- [x] Concorrente cobrando ou demanda de busca: Splitwise Pro cobra ([App Store BR](https://apps.apple.com/br/app/splitwise/id458023433), 2026-12-05).
- [x] MVP cabe no core em até 3 semanas: rateio, convite, fechamento e BR Code estático, sem mover dinheiro.

## Conselho
Os riscos que mais de um membro levantou:
- O produto não confirma o Pix, então quem organiza continua cobrando no WhatsApp; o ciclo fecha pela metade.
- O plano de R$ 6,90 depende de um morador pagar pelo grupo, sem número de disposição a pagar, contra um Tricount grátis.
- Dois públicos (república e casal) diluem a mensagem.
- Falta canal de aquisição com custo por grupo conhecido.

O Product (5) viu um momento de produto claro; o Monopoly (3) não viu nada que Splitwise ou Tricount não copiem em poucas semanas. Detalhes em `founder/board.md`.

## Concorrentes
Splitwise (grátis limitado, Pro pago, só registra), Tricount (grátis, sem limite), Settle Up (preço não verificado), DivideAe (Pix, só corridas), Cumbuca (encerrou o modelo de casal pago). Faixa de quem cobra: R$ 9,90 a R$ 19,90. Reclamação central: limite diário do Splitwise grátis, e o pagamento por fora. Detalhes em `founder/competitors.md`.

## Painel rápido
Não rodou. O gate A já reprovava pelo conselho, e a política manda matar sem gastar o painel em ideia que não passa. Quando alguém quiser reabrir, o primeiro número a conseguir é a disposição a pagar do organizador, que nenhuma fonte desta triagem traz.

## Riscos para as próximas etapas
Se a ideia for reaberta, o `/market` e o `/monetize` precisam provar, antes de qualquer outra coisa: (1) disposição a pagar do organizador em torno de R$ 6,90, com teste real e não só painel; (2) um público de entrada só; (3) "marcar como pago" e lembrete como centro do produto, fora do paywall; (4) um canal com custo por grupo medido. Sem os quatro, o plano pago não tem base.
