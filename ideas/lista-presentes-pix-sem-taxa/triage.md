---
etapa: triage
veredito: kill
nota: 16
data: 2026-12-05
motivo: conselho não passa (média 4,67, um pass) e nota 16 fica abaixo do corte de 18; o grátis e a chave Pix solta vencem os R$ 99 no painel.
---

# Triagem: Lista de presentes de casamento com Pix direto, sem taxa

## Veredito

Kill. A dor existe e os concorrentes cobram, mas o conselho não passa (média 4,67), a nota é 16 de 25, e 16 dos 20 compradores simulados preferem o grátis ou a chave Pix no convite.

## Scorecard

| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 3 | 948,9 mil casamentos civis em 2024 ([IBGE via IBDFAM](https://ibdfam.org.br/noticias/divorcios-caem-e-casamentos-sobem-em-2024-aponta-ibge), consulta em 2026-12-05) e guias de casamento que mandam pôr Pix no site ([Casamentos.com.br](https://www.casamentos.com.br/artigos/pix-de-casamento--c10086)). Volume de busca para "lista de presentes de casamento" e "Pix de casamento" não encontrado em fonte pública; sem número, a nota não passa de 3. |
| Disposição a pagar | 4 | Quatro concorrentes cobram 3% a 3,89% por presente e há queixas no Reclame Aqui (`founder/competitors.md`). Perde um ponto porque o grátis existe (iCasei básico, Quero de Casamento) e o painel rápido mostrou só 20% de compra a R$ 99 (teto, não previsão). |
| Aquisição barata | 2 | Canal pretendido é SEO e indicação de convidado, sem anúncio. Os três líderes ocupam a busca principal e o convidado não casa de novo (conselho, Offers e Monopoly). Sem volume de busca nem custo por casal. |
| Tamanho do MVP | 4 | Site, lista, QR Code estático, painel e RSVP cabem no core (CRUD, auth, cobrança única) em 1 a 2 semanas. O ponto difícil é a confirmação do Pix, que o conselho (Product) pede para desenhar e testar primeiro. |
| Encaixe no portfólio | 3 | Reaproveita a stack do core e o português do Brasil. O portfólio está vazio, então não há mercado já atendido para somar. |
| **Total** | **16/25** | Abaixo do corte de 18. Nenhum critério com nota 1. |

## Gate A

- [ ] Conselho não votou "pass": **falhou.** Votos: Offers 5 (fund if), Monopoly 3 (pass), Product 6 (fund if). Média 4,67, abaixo de 5, que a política conta como "pass".
- [x] Concorrente cobrando ou demanda de busca: iCasei, Casar.com, Lejour e Festeggiare cobram 3% a 3,89% por presente ([my-best](https://br.my-best.com/20640), [Casamentos.com.br](https://www.casamentos.com.br/artigos/celebre-o-amor-e-simplifique-a-lista-de-casamento-com-a-lejour--c11364), [Festeggiare](https://intercom.help/festeggiare/pt-BR/articles/8755004-como-funciona-taxas-e-forma-de-pagamento); consultas em 2026-12-05).
- [x] MVP cabe no core em até 3 semanas: site do casal, lista com cotas, QR Code e copia e cola estáticos, painel de confirmação e RSVP, em 1 a 2 semanas.

## Conselho

Voto: 2 fund if, 1 pass, média 4,67. Os riscos que mais de um membro levantou:

- Concorrer com o grátis e com a chave Pix solta. O ponto de equilíbrio contra 3,7% de taxa fica perto de R$ 2.700 em presentes; abaixo disso, R$ 99 fixos custam mais.
- Distribuição sem custo conhecido, com SEO disputado e indicação que não se repete.
- Confirmação manual do Pix, que vira trabalho para o casal.
- Compra única, sem prova, sem garantia e sem pré-venda.

O Monopoly ainda aponta que o diferencial é de preço e qualquer concorrente o copia em semanas. Detalhes em `founder/board.md`.

## Concorrentes

| Quem | Cobra |
| --- | --- |
| iCasei | 3,69%, tabela regressiva, plano básico grátis |
| Casar.com | 3,69% a 3,89% |
| Lejour | 3,89% |
| Festeggiare | 3%, saque grátis, aceita Pix |
| Quero de Casamento | grátis, presente vira crédito de loja |
| Joy | sem taxa de plataforma, em pt-PT |

Queixas no Reclame Aqui: valor do presente maior para o convidado, taxa de 5,99% embutida, saldo que demora semanas e cartão de mensagem descontado do presente (relatos não verificados, cada tema com poucas ocorrências). Não achei produto brasileiro que entregue Pix direto, sem taxa, de ponta a ponta, mas a busca não varreu os sites de nicho. O Festeggiare já aceita Pix e já deixa repassar a taxa ao convidado, então a lacuna é pequena e fácil de fechar.

## Painel rápido

20 compradores simulados: **4 compram, 16 passam (20%)**. É teto, não previsão. Compram os que comparam preço (4 de 4) e quem tem renda alta (43%); renda abaixo de US$ 72 mil não compra (0 de 6).

Motivos de recusa: confiança (7: site e marca desconhecidos, sem histórico no Reclame Aqui), hábito (5: já usam o grátis ou vão pôr a chave Pix no convite), conveniência (3: família mais velha quer cartão parcelado) e necessidade (1). O que mais viraria um não: casais reais que já usaram, versão grátis para testar, cartão parcelado e conferência automática dos Pix.

Faixa de preço (Van Westendorp, 20 respostas): aceitável de R$ 30 a R$ 179, ponto ótimo perto de R$ 31, indiferença em R$ 69. O R$ 99 cabe na faixa, mas a mediana de "começa a ficar caro" é R$ 129.

## Riscos para as próximas etapas

A ideia morre aqui. Se alguém reabrir, o primeiro teste é uma pré-venda a R$ 99 (ou um plano grátis com upgrade), o levantamento do valor médio de presentes por casal e o fluxo "já paguei" do convidado, antes de qualquer código.
