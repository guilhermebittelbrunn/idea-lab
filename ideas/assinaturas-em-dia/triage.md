---
etapa: triage
veredito: kill
nota: 14
data: 2026-12-05
motivo: conselho com média 4,3 (abaixo de 5) reprova o gate A; já há rastreadores grátis e a busca "como cancelar" é ocupada pelas centrais de ajuda.
---

# Triagem: Assinaturas em Dia

## Veredito
Kill. A nota é 14 de 25, abaixo do corte de 18, e o conselho deu média 4,3, que a política trata como "pass" no gate A.

## Scorecard
| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 3 | O problema aparece em guias e queixas em português: [Fast Company Brasil](https://fastcompanybrasil.com/tech/esqueceu-de-cancelar-a-assinatura-do-teste-gratis-de-um-aplicativo-veja-o-que-fazer/), [Catraca Livre](https://catracalivre.com.br/economize/assinaturas-esquecidas-5-dicas-para-identificar-cobrancas-indevidas-e-cancelar/), várias queixas no Reclame Aqui (consulta em 2026-12-05). Não achei volume de busca com fonte pública, e a busca por "como cancelar" do Spotify não trouxe página nenhuma. |
| Disposição a pagar | 2 | Os rastreadores só de assinatura são grátis ou de compra única: Subby grátis, Bobby de US$ 0.99 a 2.99, Subscription Tracker grátis até 3 ([Canaltech](https://canaltech.com.br/apps/sem-susto-na-fatura-5-apps-para-controlar-assinaturas-de-streamings-e-mais/), [WhistleOut](https://www.whistleout.com/CellPhones/Apps/bobby-app-review), consulta em 2026-12-05). Quem cobra mensal no Brasil vende controle financeiro completo (Mobills, Organizze). Não achei queixa de clientes dos rastreadores. |
| Aquisição barata | 2 | Os resultados de "como cancelar" são dominados pelas centrais de ajuda da Netflix e do Disney+ e por Tecnoblog, Canaltech e Olhar Digital ([busca de 2026-12-05](https://help.netflix.com/pt-br/node/407)). Quem busca isso está saindo do serviço, e a conversão para cadastro é desconhecida. Sem dado de ranking, a nota não passa de 2. |
| Tamanho do MVP | 4 | Cadastro, auth, e-mail agendado, cobrança e um catálogo estático cabem no core em cerca de 1 a 2 semanas. A manutenção contínua do catálogo não entra na estimativa. |
| Encaixe no portfólio | 3 | Usa a stack do core (CRUD, auth e cobrança, conforme o `CLAUDE.md`) e o português. O portfólio está vazio (`ideas/PORTFOLIO.md`), então não há mercado já atendido para reaproveitar. |
| **Total** | **14/25** | Nenhum critério com 1, mas abaixo de 18. |

## Gate A
- [ ] Conselho não votou "pass": 3 FUND IF, nenhum PASS, mas média 4,3, e média abaixo de 5 conta como pass. **Falhou.**
- [x] Concorrente cobrando ou demanda de busca: há concorrentes cobrando por controle financeiro (Mobills R$ 99,90/ano, [Mobills](https://www.mobills.com.br/planos/)) e demanda por conteúdo em português (fontes acima).
- [x] MVP cabe no core em até 3 semanas: cadastro, aviso por e-mail, catálogo e plano pago, em 1 a 2 semanas.

## Conselho
Notas: Offers 4, Monopoly 3, Product 6; todos FUND IF. Mais de um membro levantou: cadastro manual como ponto de abandono, falta de defesa contra cópia e contra substitutos grátis, canal de busca ainda sem prova e a manutenção do catálogo sem dono. Detalhe em `founder/board.md`. A versão mais forte que o conselho vê é um site de conteúdo "como cancelar" com lembrete como retenção, não um painel pago.

## Concorrentes
Rastreadores diretos grátis ou de compra única (Subby, Bobby, Subscription Tracker), apps de finanças que cobram e já têm cartão conectado (Mobills, Organizze) e as centrais de ajuda dos próprios serviços. Preços e descrições vêm de resultados de busca, sem leitura das páginas de cada app; a lista e as fontes estão em `founder/competitors.md`.

## Painel rápido
Não rodado. O gate A já falha pelo conselho, e o painel só mediria um teto de compra feito por modelos de linguagem, que não mudaria o veredito. Se a ideia voltar, `founder/customer.json` e `founder/pitch.md` ainda precisam ser escritos.

## Riscos para as próximas etapas
Não há próximas etapas: a ideia está descartada. Se alguém reabrir, o primeiro teste é medir se páginas "como cancelar" trazem cadastro e se alguém paga R$ 4,90/mês por algo que o Subby entrega de graça no Android.
