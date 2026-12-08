---
etapa: triage
veredito: continue
decisao: guilhermebittelbrunn arrastou o card depois do kill, em 2026-12-08 (seguir mesmo assim)
nota: 22
data: 2026-12-08
motivo: Original e melhor variante (plano-completo) ficam em 22/35; receita de R$ 99 por casal e baixa manual do Pix travam Potencial de receita e Operação enxuta em 2.
---

# Triagem: lista de presentes de casamento com Pix direto, sem taxa

## Veredito
A triagem deu kill; o card foi levado adiante por decisão de guilhermebittelbrunn em 2026-12-08 (seguir mesmo assim), então vale `continue`. A análise abaixo não mudou: A ideia original tem 22 de 35, abaixo do corte de 25, e nenhuma das quatro variantes passou (a melhor também tem 22). O problema é estrutural: o casal paga R$ 99 uma vez, e o fluxo depende de o casal conferir cada Pix no extrato.

## Scorecard
| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 4 | 948.925 casamentos civis em 2024, dezembro o mês mais procurado com 103,5 mil ([IBGE via Agência IBGE, 2026-12-08](https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2012-agencia-de-noticias/noticias/45423-numero-de-divorcios-cai-em-2024-apos-tres-anos-de-alta.html), números replicados em [IBDFAM](https://ibdfam.org.br/noticias/13484/Div%C3%B3cios+caem+e+casamentos+sobem+em+2024,+aponta+IBGE)); iCasei com 119 reclamações em seis meses e Casar.com com 706 no total ([Reclame Aqui](https://www.reclameaqui.com.br/empresa/i-casei/lista-reclamacoes), [Casar.com](https://www.reclameaqui.com.br/empresa/casar-com/lista-reclamacoes/)); guias de Nubank, Serasa e Casamentos.com.br mandam pôr Pix na lista. Sem volume de busca público: não achei fonte gratuita. |
| Disposição a pagar | 3 | Cinco concorrentes cobram de 3% a 3,89% por presente (tabela em `founder/competitors.md`) e os clientes reclamam de taxa efetiva e de liberação. Pelo teste do substituto grátis, a diferença existe: o Quero de Casamento vira crédito no Magalu e a chave Pix não tem lista nem painel. No painel, 6 das 15 recusas são por preço (o grátis existe), mas só 4 de 20 têm o teto em R$ 99 ou menos: a barreira é pagar antes de saber se os convidados usam (5 de 20), mais que o valor. A conta só vence o plano Basic do iCasei acima de cerca de R$ 2.700 em presentes (R$ 99 ÷ 3,69%). |
| Aquisição barata | 3 | Canal nomeado: SEO de cauda longa ("Pix de casamento", "lista de presentes sem taxa") e o link do site visto pelos convidados. Os termos centrais estão com Casamentos.com.br, Nubank, Serasa e Shopee em blogs ([resultados da busca, 2026-12-08](https://www.casamentos.com.br/artigos/pix-de-casamento--c10086)). O loop é fraco: o convidado vê o site, mas só casa depois. Nenhum canal de indicação comprovado: os 3 compradores "segue a assessora" do painel não compraram, e 3 de 20 mudariam de ideia com indicação da assessora ou do buffet. |
| Tamanho do MVP | 4 | Página pública do casal (1,5 dia) + lista com cotas e recados (1,5) + gerador de BR Code estático (0,5) + painel de baixa com estado (2) + RSVP (1,5) + e-mail ao casal (0,5) + tema visual (2) = 9,5 dias, nota 4 pela [`core-stack.md`](../../.claude/core-stack.md). Cobrança única, login, upload e idioma já vêm no core. |
| Encaixe no portfólio | 4 | Stack do core, pt-br, Brasil; portfólio ainda sem app no ar, então 4 é o máximo (política, seção 1). |
| Potencial de receita | 2 | R$ 99 uma vez por casal, sem recompra: R$ 99 no primeiro ano. O plano maior (R$ 169) só chega a 3 na variante `plano-completo`, e a referência de mercado (iCasei Black, cerca de R$ 150) vem de sites de cupom. |
| Operação enxuta | 2 | Com 100 casais pagantes, o suporte fica em poucas horas por semana, mas a baixa do Pix é manual (o casal confere o extrato e marca cada presente). Pela política, passo manual do cliente pesa contra. Foi a objeção mais repetida do painel (9 de 20). |
| **Total** | **22/35** | |

## Gate A
- [x] Conselho não votou "pass": 3 FUND IF, nota média 4,7/10.
- [x] Concorrente cobrando: iCasei, Casar.com, Lejour, Festeggiare e Zankyou, de 3% a 3,89% por presente.
- [x] MVP cabe no core em até 3 semanas: cerca de 9,5 dias úteis.
- [x] Área regulada: o produto não toca no dinheiro; ver a ressalva abaixo.

O gate A passa. A nota fica abaixo do corte, então a triagem foi para as variantes.

## Área regulada
Toca pagamentos, mas não os intermedeia: o convidado paga direto na chave do casal, e o produto só monta o QR Code (BR Code estático, padrão do [Manual de Padrões para Iniciação do Pix, BCB](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/II_ManualdePadroesparaIniciacaodoPix.pdf), consultado em 2026-12-08). Pix de pessoa física não tem tarifa ([MeuTudo, citando o BCB](https://meutudo.com.br/blog/tarifa-pix/)). Não li o manual inteiro: a premissa de que gerar BR Code estático dispensa autorização do BCB vem do rascunho e da página do [Asaas](https://asaas.com/pix-asaas), e o `/market` deve confirmar. O que o MVP precisa por causa disso: aviso ao casal sobre expor CPF ou telefone como chave (dado pessoal, LGPD) com recomendação de chave aleatória, e texto que não prometa "recebimento garantido" nem confirmação automática.

## Conselho
3 FUND IF, nota média 4,7/10 (Offers 5, Monopoly 3, Product 6). Riscos repetidos: diferença só de preço contra o grátis, cópia fácil por qualquer concorrente e baixa manual do Pix. Resumo em `founder/board.md`.

## Concorrentes
Cinco cobram de 3% a 3,89%; Quero de Casamento e a chave Pix no convite são grátis e fazem metade do trabalho. Queixas confirmadas no Reclame Aqui: taxa efetiva acima do anunciado (Casar.com), cartão impresso descontado do presente (iCasei) e demora para liberar o saldo (iCasei). Não achei site brasileiro com Pix direto e cobrança única. Detalhes em `founder/competitors.md`.

## Painel rápido
5 compram e 15 recusam (25%, teto, não previsão). Motivos de recusa: preço 6, hábito de usar só a chave Pix 5, desconfiança de marca nova 4. Compram mais quem faz planilha (3 de 4), quem quer tudo num lugar só (2 de 3) e o casal de renda alta (2 de 4). Objeções repetidas: pagar R$ 99 antes de saber se os convidados vão usar, conferir Pix à mão, marca desconhecida. O que viraria um não: ver casais reais ou avaliações (8), publicar de graça e pagar só depois do primeiro presente (7), confirmação automática do Pix (5) e indicação da assessora ou do buffet (3).

## Riscos para as próximas etapas
Ideia descartada: não há próximas etapas. Se voltar com evidência nova, o `/market` teria de confirmar primeiro que casais pagam R$ 99 ou mais numa pré-venda real e que a assessora ou o fornecedor indica o site.
