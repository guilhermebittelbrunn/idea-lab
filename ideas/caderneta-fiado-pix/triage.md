---
etapa: triage
veredito: kill
nota: 21
data: 2026-12-08
motivo: nota 21 abaixo do corte de 25; 17 de 20 compradores simulados ficam na caderneta e nenhuma das quatro variantes passa de 22
---

# Triagem: Fiado em Dia

## Veredito
Kill. A ideia fecha em 21 de 35, quatro abaixo do corte, com Disposição a pagar e Aquisição barata em 2. O gate A passa inteiro, mas a melhor variante (`plano-mercado`) chega a 22 e o conselho dá maioria de pass a ela. O que pesa: dois apps já cobram pelo mesmo, a caderneta e o WhatsApp são grátis, e a ideia só se diferencia pelo preço e por um extrato por link que ninguém provou que atrai donos novos.

## Scorecard
| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 3 | Pindureta (198 avaliações, nota 4,4) e Fiado Fácil (241, nota 4,9) na App Store ([Pindureta](https://apps.apple.com/BR/app/id1584653275), [Fiado Fácil](https://apps.apple.com/BR/app/id6477870794), 2026-12-05). Sebrae-SP 2022: 34,2% das MPEs paulistas tinham cliente com pagamento atrasado, e 56,8% dos MEIs que vendem a prazo têm até 20% do faturamento nessa modalidade ([Mercado e Consumo](https://mercadoeconsumo.com.br/13/11/2022/economia/clientes-inadimplentes-sao-realidade-para-34-dos-pequenos-negocios/), 2026-12-08). Pôster FEBRACE 2022, amostra pequena: 57% anotam fiado em caderneta ([pôster](https://virtual.febrace.org.br/2022/SOC/283/poster), 2026-12-05). Sem volume de busca público. |
| Disposição a pagar | 2 | Pindureta cobra R$ 29,90/mês e o Fiado Fácil de R$ 16,90 a R$ 64,90, mas há plano grátis (Fiado Fácil até 10 clientes), caderneta e WhatsApp. Teste do substituto grátis: o que o produto faz a mais é o extrato por link e o Pix no valor do saldo, e o Pindureta já recebe por Pix; não conferi se os concorrentes têm extrato por link. Painel: 17 de 20 ficam na caderneta; "caro demais" entre R$ 20 e R$ 40. |
| Aquisição barata | 2 | O extrato por link é um loop só no desenho: nenhum dado de abertura ou cadastro, e dois compradores simulados dizem que o cliente não abre link (P016, P020). Os termos de cauda longa de "controle de fiado" têm na primeira página Saipos, PagBank, InfinitePay e Mercado Pago ([busca](https://www.mercadopago.com.br/blog/parar-de-fiar-profissionalizar-cobranca), 2026-12-08), sites grandes. Sem comunidade nem parceiro provados. |
| Tamanho do MVP | 4 | Cadastro de clientes (1,5) + lançamentos (1,5) + saldo, ordenação e aviso de limite (2) + extrato por link (1,5) + `wa.me` (0,5) + Pix estático (0,5) = 7,5 dias, nota 4. O limite do plano grátis já vem do core. O relatório mensal fica fora do fluxo principal; com ele, 8,5 dias, mesma nota. |
| Encaixe no portfólio | 4 | Stack do core em pt-br e no Brasil, sem app no ar no mesmo mercado (`ideas/PORTFOLIO.md` vazio). |
| Potencial de receita | 3 | R$ 19,90 × 12 = R$ 238,80 por cliente pagante no primeiro ano. Não há expansão com evidência; o Fiado Fácil tem planos maiores, mas o painel rejeita preço acima de R$ 25. |
| Operação enxuta | 3 | Com 100 pagantes, cerca de 3 h por semana de suporte a lojista pouco técnico (dúvida de lançamento, baixa errada) e nenhum trabalho de conteúdo; a cobrança é automática. Pesa contra: a baixa do Pix é manual, feita pelo dono, e 10 dos 20 compradores simulados a citam como motivo de abandono. |
| **Total** | **21/35** | Corte 25. Nenhum critério com 1. |

## Gate A
- [x] Conselho não votou "pass": 2 fund if e 1 pass, média 4,3 (Offers 5, Monopoly 3, Product 5). A maioria não é pass.
- [x] Concorrente cobrando ou demanda de busca: Pindureta e Fiado Fácil cobram (fontes acima).
- [x] MVP cabe no core em até 3 semanas: 7,5 dias pela conta da `core-stack.md`.
- [x] Área regulada: não falha o gate (seção abaixo).

O gate passa, mas a nota não: o veredito vem do corte do scorecard e do resultado das variantes.

## Área regulada
Não toca as áreas fixas da política (finanças, saúde, direito, apostas), mas a cobrança e os dados de dívida pedem cuidado:

- **Cobrança.** O art. 42 do Código de Defesa do Consumidor proíbe cobrar com constrangimento, ameaça ou exposição ao ridículo, e o abuso grave pode ser crime (art. 71) ([TJDFT](https://www.tjdft.jus.br/consultas/jurisprudencia/jurisprudencia-em-temas/cdc-na-visao-do-tjdft-1/praticas-abusivas/proibicao-de-constrangimentos-ou-exposicao-do-consumidor-ao-ridiculo), 2026-12-08). A cobrança em si é direito do dono. O app não pode prometer "cobrar sem constrangimento" nem trazer mensagem-modelo com ameaça ou menção a terceiros.
- **Dados.** O extrato por link mostra nome e dívida de uma pessoa a quem tiver o link. Não pesquisei a LGPD a fundo; o MVP precisa de link não adivinhável e que o dono possa desativar.
- **Pix.** O Pix estático cai na conta do dono e o app não custodia dinheiro. Não consultei norma do Banco Central sobre isso; é leitura minha do desenho, a confirmar se a ideia voltar.
- **MVP precisa ter:** mensagem-modelo neutra, link com token longo e desativável, aviso de que o saldo é registro do dono.

## Conselho
2 fund if e 1 pass. Os três levantam que não há diferença além do preço e que a aquisição não tem prova; Offers e Product apontam lançar à mão e a baixa manual do Pix. Detalhe em `founder/board.md`.

## Concorrentes
Pindureta (PRO R$ 29,90/mês), Fiado Fácil (R$ 16,90 a R$ 64,90, grátis até 10 clientes) e o app Fiado, lançado em janeiro de 2026. Outros apps de fiado grátis na App Store (Minha Loja, PDV SIM, Crediado). Detalhe em `founder/competitors.md`.

## Painel rápido
0 de 20 compram, e a taxa é teto, não previsão. Passam por hábito 17, por preço e plano grátis 2, por constrangimento 1. Objeções mais repetidas: escrever no papel é mais rápido com a loja cheia; baixa do Pix à mão; já usam caderneta, planilha ou WhatsApp; cobrar conhecido por WhatsApp constrange. O que viraria o voto: baixa automática do Pix (10 de 20), lançamento em um ou dois toques, plano grátis sem limite e ver um conhecido usando. Detalhe em `founder/panel-quick/results.md`.

## Riscos para as próximas etapas
Se a ideia seguir mesmo assim, o `/market` e o `/monetize` precisam provar primeiro: um motivo de compra que não seja preço, conferido nos apps concorrentes (têm extrato por link?); quantos toques leva lançar uma venda; se o extrato por link traz donos novos; e se algum nicho paga acima de R$ 25 por mês.
