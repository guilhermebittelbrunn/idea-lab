---
etapa: triage
veredito: kill
nota: 20
data: 2026-12-08
motivo: nota 20/35 abaixo do corte de 25; substituto grátis resolve, o canal "como cancelar" é das centrais de ajuda e a receita fica em R$ 39 a R$ 59 por cliente; nenhuma variante passou (melhor: saas-equipe, 22).
---

# Triagem: Assinaturas em Dia

## Veredito
Kill. Nota 20 de 35, abaixo do corte de 25. O gate A passa, mas o scorecard não. Testei três variantes e a melhor, `saas-equipe`, fez 22.

## Scorecard
| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 3 | Sinais indiretos: guias de controle de assinaturas na [Exame](https://exame.com/tecnologia/examelab/auditoria-de-assinaturas-como-descobrir-e-cortar-servicos-que-drenam-a-sua-conta/), [Canaltech](https://canaltech.com.br/apps/sem-susto-na-fatura-5-apps-para-controlar-assinaturas-de-streamings-e-mais/) e Showmetech; dezenas de queixas de cobrança após teste grátis no [Reclame Aqui](https://www.reclameaqui.com.br/mubi-filmes/cobranca-indevida-de-assinatura-anual-nao-autorizada-apos-periodo-de-teste-gratuito-na-mubi_yoYHBG0amwTGP3oz/); pesquisa Vindi/Opinion Box citada no `idea.md`. Os rastreadores têm quase nenhuma avaliação (TrackMySubs: 14 no G2). Sem volume de busca com fonte. Consultas em 2026-12-08. |
| Disposição a pagar | 2 | O custo de esquecer é medido (R$ 20 a R$ 60 por mês), mas o teste do substituto grátis limita a 2: a lista da App Store e do Google Play, o Subby e o plano grátis até 5 já entregam; o Subcontrole já manda e-mail de vencimentos. O que o produto faz a mais (catálogo de cancelamento verificado) é manutenção contínua, não diferença provada. Cobram: ReSubs US$ 10 por mês, Organizze R$ 199,90 por ano. Painel: 1 de 20 compraria, e 17 de 20 passaram por "cadastro à mão". |
| Aquisição barata | 2 | O canal é a página "como cancelar" por serviço. A busca é dominada pelas centrais de ajuda ([Netflix](https://help.netflix.com/pt-br/node/407), [Disney+](https://help.disneyplus.com/pt-BR/article/disneyplus-cancel)), Tecnoblog, Canaltech e Mercado Pago, e quem busca já decidiu sair. Nenhum loop de produto: o aviso vai para quem já cadastrou. Sem dado de ranking. |
| Tamanho do MVP | 4 | Conta pela `core-stack.md`: cadastro de assinatura com catálogo (1,5 dia) + regra de renovação e ciclo (2) + agendador diário com Vercel Cron (2,5) + 2 e-mails (1) + páginas públicas de cancelamento do catálogo (1,5) = 8,5 dias. Login, cobrança e e-mail já estão no core. Nota 4. |
| Encaixe no portfólio | 4 | Stack do core em pt-br e Brasil; o portfólio ainda não tem app no ar (política, seção 1). |
| Potencial de receita | 2 | R$ 4,90 × 12 = R$ 58,80 ou R$ 39 por ano; sem expansão com evidência. Até R$ 150 por cliente no ano. |
| Operação enxuta | 3 | Com 100 pagantes: suporte por e-mail (1 a 2 h por semana), conferir mensalmente preços do catálogo e passos de cancelamento que mudam (2 a 3 h por semana), monitorar entrega do e-mail de aviso. Algumas horas por semana. |
| **Total** | **20/35** | Nenhum critério com 1, abaixo do corte de 25. |

## Gate A
- [x] Conselho não votou "pass": 2 FUND IF e 1 PASS, média 3,7. Maioria não é PASS.
- [x] Concorrente cobrando ou demanda de busca: ReSubs (US$ 10 por mês) e Organizze (R$ 199,90 por ano) cobram; fonte em `founder/competitors.md`.
- [x] MVP cabe no core em até 3 semanas: 8,5 dias.
- [x] Área regulada: não se aplica (ver abaixo).

## Área regulada
Não se aplica. O produto lista assinaturas e manda e-mail; não toca crédito, investimento nem conselho financeiro e não lê dados bancários. Há só LGPD comum para o e-mail do usuário e uma regra do SAC (Decreto 13.135/2026) que o `idea.md` cita e que eu não reconferi nesta etapa.

## Conselho
2 FUND IF (Offers 4, Product 4) e 1 PASS (Monopoly 3). Os três apontam: cadastro à mão contra substitutos grátis e a lista das lojas; canal "como cancelar" com intenção errada; sem prova de que alguém paga. O Monopoly vê cópia fácil e nada que se acumule. Detalhe em `founder/board.md`.

## Concorrentes
Pagos: ReSubs, Organizze, Cledara (empresas). Grátis: Subby, Subcontrole, Subscription Tracker, listas das lojas, centrais de ajuda, planilha. A lacuna possível é um catálogo de cancelamento verificado em português, que exige manutenção constante. Detalhe em `founder/competitors.md`.

## Painel rápido
1 compra e 19 passam (5%), que é teto e não previsão. Objeção repetida: cadastrar à mão (17 de 20 pelo motivo `habit`, 2 de `need`), e "o plano grátis até 5 já cobre". O que viraria um não: importar da fatura ou do e-mail, a resposta mais repetida. Preço: os R$ 4,90 ficam entre a "pechincha" (R$ 2 a 3) e o "caro" (R$ 6 a 9) dos compradores. Detalhe em `founder/panel-quick/results.md`.

## Riscos para as próximas etapas
Se alguém seguir mesmo assim: o `/market` precisa medir se alguém se cadastra pela página "como cancelar", e o `/monetize` precisa de um plano que não dependa do limite de 5 itens, já que o painel o apontou como motivo para ficar no grátis. A leitura de fatura ou e-mail é a mudança que o painel pede e está fora do core.
