---
etapa: triage
veredito: continue
nota: 24
data: 2026-12-08
decisao: guilhermebittelbrunn arrastou o card após o kill (seguir mesmo assim), 2026-12-08
motivo: 24/35 abaixo do corte de 25; a melhor variante (cobranca-fechada) fez 23, e o painel rápido teve 0 de 20 compras com o Tricount grátis e sem limite como substituto
---

# Triagem: Racha Casa

## Veredito
Decisão: o kill abaixo foi sobreposto por quem arrastou o card (seguir mesmo assim); a análise não mudou.
Kill. A ideia original fez 24 de 35, um ponto abaixo do corte, e nenhuma das quatro variantes passou (a melhor, `cobranca-fechada`, fez 23). O gate A passa inteiro; o que derruba é a nota, em Disposição a pagar e Potencial de receita.

## Scorecard
| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 4 | Splitwise tem 7,5 mil classificações na [App Store BR](https://apps.apple.com/br/app/splitwise/id458023433); o [Canaltech](https://canaltech.com.br/apps/4-apps-para-dividir-contas-de-casa-que-voce-precisa-conhecer/) (12/11/2025) e o [Correio Braziliense](https://www.correiobraziliense.com.br/aqui/?p=14846) (21/11/2025) listam apps para o problema; Mercado Pago, Nubank e QuintoAndar têm guias sobre rateio de república. Sem volume de busca e sem Reclame Aqui ou fórum achado. Nota 4 e não 5: as avaliações são do app em geral, não de contas de casa. Consultas em 2026-12-08. |
| Disposição a pagar | 2 | Cobram pelo mesmo problema: Splitwise Pro (a partir de R$ 9,90) e Settle Up (R$ 24,90 por mês). Pelo teste do substituto grátis, o Tricount é grátis, sem anúncio e sem limite ([Tricount](https://tricount.com/new-app)), e planilha e WhatsApp também. O que o produto faz a mais é o Pix copia e cola pronto, e o DivideAe já faz isso para corridas. O plano de R$ 6,90 vende histórico, exportação e lembrete, e no painel 12 de 20 recusam por hábito. Máximo 2 pela regra. |
| Aquisição barata | 4 | Loop do produto: o organizador envia o link da casa, e cada morador abre a página dele sem usar o app antes. Nota 4 e não 5: o loop fica dentro da mesma casa e não há prova de que o morador vira organizador em outra. SEO de cauda longa ("como dividir contas de república") tem Mercado Pago, QuintoAndar, Nubank e Serasa na primeira página, então não é fraco. Com nota 3 aqui o total seria 23, e o veredito seria o mesmo. |
| Tamanho do MVP | 4 | Grupo é a organização do core (pronto), com convite por link adaptado (1 dia); lançamentos fixos e variáveis (1,5); recorrência mensal sem agendador, gerada ao abrir o mês (1,5); regras de rateio igual, porcentagem, renda e exceção (2); fechamento com menos transferências (1,5); página pública por morador com o Pix (1,5); gerador de BR Code estático (0,5); histórico no plano pago (0,5) = 10 dias, nota 4 no limite. Sem item de "fora do core" no fluxo principal: a baixa do Pix é manual. |
| Encaixe no portfólio | 4 | Stack do core em pt-br e no Brasil, sem app do portfólio no mercado (nota máxima possível hoje, política seção 1). |
| Potencial de receita | 2 | R$ 6,90 vezes 12 = R$ 82,80 por organizador pagante no primeiro ano. A expansão ("mais de um grupo") não tem evidência. Os "caro demais" do painel ficaram entre R$ 8 e R$ 15, mediana R$ 9, então o preço não sobe com evidência. |
| Operação enxuta | 4 | Com 100 pagantes: cerca de 2 horas por semana de suporte por e-mail (chave Pix errada, rateio contestado), cobrança pela Stripe, nada a produzir nem moderar. A conferência de quem pagou não existe no produto; o morador paga por fora. |
| **Total** | **24/35** | Nenhum critério com nota 1. Corte: 25. |

## Gate A
- [x] Conselho não votou "pass": 3 FUND IF, média 4,7 de 10.
- [x] Concorrente cobrando: Splitwise Pro (a partir de R$ 9,90) e Settle Up Premium (R$ 24,90 por mês), [App Store BR](https://apps.apple.com/br/app/settle-up-dividir-despesas/id737534985), consulta em 2026-12-08.
- [x] MVP cabe no core em até 3 semanas: 10 dias pela conta da [`core-stack.md`](../../.claude/core-stack.md), na tabela do Tamanho do MVP.
- [x] Área regulada: o app só gera o texto do Pix e não custodia nem inicia pagamento; ver abaixo. Passa, com a ressalva de que é leitura das fontes, não parecer jurídico.

## Área regulada
Toca finanças de leve, por causa do Pix e de dados financeiros.
- **Pix copia e cola estático:** é o BR Code, padrão público do Banco Central ([Manual do BR Code](https://www.bcb.gov.br/content/estabilidadefinanceira/ativosdosite/Manual%20do%20BR%20Code.pdf)); o campo da chave identifica o recebedor no DICT sem expor dados bancários ([TabNews](https://www.tabnews.com.br/usrbinenv/entendendo-o-payload-do-pix-copia-e-cola-e-gerando-um-qr-code-estatico)), consultas em 2026-12-08. A regra do manual de padrões muda por versão e precisa ser conferida na vigente.
- **Quem precisa de autorização:** o iniciador de transação de pagamento é a instituição de pagamento que inicia a transação sem deter os fundos, e precisa de autorização do BCB ([Mattos Filho sobre a Resolução BCB 24](https://www.mattosfilho.com.br/unico/resolucao-bcb-24/), consulta em 2026-12-08). Aqui o morador copia o código e paga no app do próprio banco, então o produto não inicia nem custodia. Não achei fonte que diga isso expressamente para um gerador de código.
- **Dados:** chave Pix e renda de cada morador são dados pessoais comuns, não sensíveis pela lista do art. 5º, II da LGPD ([Planalto](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm); análise da [Migalhas](https://www.migalhas.com.br/depeso/350335/dados-pessoais-bancarios-sao-considerados-dados-sensiveis-para-a-lgpd), que é doutrina e não decisão da ANPD).
- **O que não pode prometer:** que o pagamento foi feito ou confirmado, e que o app "recebe" ou "repassa" dinheiro.
- **Cobrança e canal:** assinatura pela Stripe e convite por link são permitidos.
- **O que o MVP precisa ter:** política de privacidade, aviso de que a renda só aparece ao organizador e uma opção de rateio sem informar renda (a objeção de confiança do painel). Se um dia entrar confirmação automática do Pix, o produto passa a depender de um PSP autorizado.

## Conselho
3 FUND IF (Offers 4, Monopoly 4, Product 6), média 4,7. Os quatro riscos repetidos: Tricount grátis e sem limite com um diferencial fácil de copiar; o app termina fora do produto porque não confirma o Pix; dois públicos num MVP; plano pago que vende o que o grátis quase cobre. Detalhe em [`founder/board.md`](founder/board.md).

## Concorrentes
Splitwise, Tricount, Settle Up, Splid e Splitty são os diretos; DivideAe e 99Pay geram Pix a partir da divisão, o primeiro para corridas. Só Splitwise e Settle Up cobram; o Tricount encerrou o Premium e é grátis. Reclamações achadas, todas finas: limite diário do plano grátis do Splitwise (o número varia de duas a cinco despesas por fonte) e preço do Pro. A brecha (Pix pronto numa casa com contas recorrentes) existe e se fecha com uma atualização. Detalhe em [`founder/competitors.md`](founder/competitors.md).

## Painel rápido
0 de 20 compram, em todos os segmentos (teto, não previsão). Motivos: hábito 12, confiança 4, necessidade 3, preço 1. Objeções que mais se repetem: o app não confirma o Pix, então o organizador continua cobrando (10 de 20); planilha e WhatsApp já funcionam; o Tricount faz de graça (6). O que mudaria o não: confirmação de quem pagou e lembrete no plano grátis. Detalhe em [`founder/panel-quick/results.md`](founder/panel-quick/results.md).

## Riscos para as próximas etapas
Não há próximas etapas com este veredito. Se a ideia voltar numa rodada nova, o que precisa de evidência antes: alguém que pague pela cobrança fechada numa pré-venda e um caminho para confirmar o Pix sem sair do core.
