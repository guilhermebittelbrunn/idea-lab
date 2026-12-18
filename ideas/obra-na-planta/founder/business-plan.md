# ObraLupa (Obra na Planta, versão evento-carta) · Business plan

**Verdict: Not yet**

- ✓ Each carta de indenização vendida (pagamento único) earns $26.85 before fixed costs (85% contribution).
- ✓ Year 1 operating profit: $2,169.
- ✗ 0 of 100 simulated buyers buy (0%, the bar is 25%).

| key number | |
| --- | ---: |
| Price | $31.44 a carta de indenização vendida (pagamento único) |
| Profit margin at plan | 81% per carta de indenização vendida (pagamento único) |
| Break-even | 1 carta de indenização vendida (pagamento único)s a day |
| Year 1 operating profit | $2,169 |
| Startup spend | $263 |
| Cash needed before it pays for itself | $284 |
| Startup money earned back | month 6 |
| Buyer panel | 0 buy · 100 pass |

## The idea

- What it is: app web gratuito que acompanha o contrato de imóvel na planta: confere a correção do INCC de cada parcela, avisa quando o prazo de entrega e a tolerância de 180 dias acabam e, passada a tolerância, vende a conta da indenização da Lei 13.786/2018 (art. 43-A da Lei 4.591/1964: 1% ao mês do valor pago, pro rata die, paga na entrega) mês a mês, com a carta de notificação à construtora em PDF.
- Who it is for: pessoa física de médio padrão (e o pequeno investidor) que comprou imóvel na planta, paga parcelas direto à construtora e está a menos de um ano da entrega ou dentro da tolerância. Quem usa e quem paga é o comprador.
- What it sells, at what price: acompanhamento grátis (cadastro, correção das parcelas, avisos do fim do prazo e da tolerância, página do empreendimento). Pagamento único de R$ 179 (US$ 31,44 pela PTAX de 2026-12-04), cobrado só depois do fim da tolerância, que libera a conta da indenização e a carta, atualizadas enquanto durar o atraso, com garantia de devolução de 30 dias se a conta não bater com o contrato digitado.
- Where and how: web, em português, lançamento só no Brasil; México e Espanha como expansão, sem preço definido. Canal: o grupo de WhatsApp dos compradores do prédio, com a página do empreendimento por link; segundo canal, busca ("indenização atraso na entrega apartamento", "resíduo de INCC"). O índice vem da série pública do Banco Central (SGS). Cobrança pela Stripe (cartão e Boleto; Pix se a conta for liberada).
- Budget and constraints: MVP de 13,5 dias na stack do core. Sem CPF nem contrato em arquivo, só valores e datas. Não indica advogado nem promete resultado judicial; o texto da carta passa por advogado de direito imobiliário antes do lançamento (cerca de R$ 1.500). Fora do MVP: leitura de boleto ou contrato, taxa de evolução de obra da Caixa, ação judicial.

## Summary

O que precisa mudar primeiro: falta prova de que alguém compra. Nenhum dos 100 compradores simulados comprou, e o
mínimo do plano é 25%. O painel não tinha ninguém com a obra atrasada, então o número é um teto e não uma
previsão. Só uma venda de verdade, num prédio que já passou da tolerância, responde isso (`founder-launch`).

O ObraLupa acompanha de graça o contrato de quem comprou imóvel na planta e paga parcelas à construtora. Quando a
tolerância de 180 dias acaba, cobra R$ 179 uma vez pela conta da indenização da Lei 13.786/2018 e pela carta de
notificação.

**Veredito do plano: Not yet.** A conta fecha: cada carta deixa US$ 26,85 (85%) depois da Stripe e da reserva da
garantia, menos de uma carta por mês paga a infra (US$ 21 por mês, Vercel Pro incluída), e o ano 1 projeta
US$ 2.169 de lucro operacional. O que reprova é a taxa de compra do painel.

O conselho (três "investiria, com condições") e o painel concordam que o comprador só paga no atraso e só confia
depois de ver a conta bater com a de um vizinho. Discordam do tamanho do risco: o Product lens vê um MVP enxuto, o
Monopoly lens vê um produto fácil de copiar.

Maior risco: o grupo do prédio atrasado não aceitar o link, ou aceitar e ninguém pagar. A resposta é testar num
prédio real antes de terminar o MVP.

Para começar: US$ 284 de caixa, quase todo na revisão jurídica da carta (cerca de R$ 1.500).

Esta semana: achar um empreendimento já fora da tolerância, com grupo de compradores, e oferecer a conta e a carta
a R$ 179 com a garantia, mesmo que montadas à mão.

Os compradores são simulados e os números são projeções. Não é orientação financeira, jurídica ou tributária.

## What the board said

**Voto:** 3 FUND IF, nenhum PASS. Notas: Offers 6, Monopoly 4, Product 7. Média 5,7 de 10.

### Riscos que mais de um membro levantou

1. **A dor e o pagamento estão em momentos diferentes.** Os três apontam que a indenização só vem com o atraso (e é paga na entrega), enquanto a assinatura de R$ 19,90 cobra durante a obra inteira. Offers e Product pedem que o valor único no momento do atraso seja testado contra a mensalidade.
2. **Nenhuma barreira à cópia.** Offers e Monopoly: o índice (SGS 192) e a regra do art. 43-A são públicos, e as calculadoras grátis fazem boa parte da conta.
3. **Confiança no número.** Offers e Product: a conta sai de valores digitados, o app não lê o contrato, e uma conta errada ou lida como promessa quebra o produto.
4. **Canal grupo a grupo sem prova.** Offers e Monopoly: o loop pelo WhatsApp do prédio é desenho, e ninguém mostrou que o administrador do grupo aceita o link.

### Condições (lista para as próximas etapas)

- [ ] Provar que o comprador paga antes de o MVP completo existir, e comparar valor único com assinatura (`/monetize`).
- [ ] Ancorar a oferta no momento da dor, com garantia explícita (`/monetize`, `/screens`).
- [ ] Revisão da fórmula, da tolerância e da correção por quem conhece direito imobiliário, com aviso das premissas que o app não confirma.
- [ ] Primeiro canal provado: um grupo de empreendimento atrasado que aceite a página do prédio, com cadastros e conversão medidos (`/market`, `/seo`).
- [ ] Definir o primeiro mercado pequeno (uma construtora ou empreendimento) e mostrar que há mais de um prédio igual.
- [ ] Apontar o que se acumula com o uso (dado por empreendimento) em vez de só o cálculo público.
- [ ] Primeiros cinco minutos com poucos campos; plano grátis útil com dados parciais.
- [ ] Mostrar a fonte da conta (lei, índice, data-base) em cada tela com valor em reais, e tratar contrato fora do padrão com "não sei" em vez de número.

### A versão mais forte que o conselho vê

O acompanhamento grátis serve de entrada e de dado, e a cobrança vem uma vez só, quando o prazo e a tolerância acabam e o comprador sente a dor: a conta da indenização e a carta. É a variante `evento-carta`, que não é o que foi proposto (assinatura mensal). Os membros discordam do tamanho do risco: o Product lens vê um MVP disciplinado e pontua 7; o Monopoly lens vê um produto copiável de ciclo curto e pontua 4.

## The competition

Consulta em 2026-12-10. Preço, avaliação e número de avaliações que a fonte não mostra estão como "n/d". Os resultados vêm de buscas e não de leitura página a página; o que está em tabela é o que as buscas devolveram.

### Quem resolve hoje

| Quem | Tipo | Preço | O que entrega |
| --- | --- | --- | --- |
| [Calculadora do cidadão do Banco Central](https://www.bcb.gov.br/) | Substituto | Grátis | Corrige um valor entre duas datas |
| [MySide](https://myside.com.br/calculadora-incc) e [Partnr](https://www.partnr.ai/calculadoras/incc) | Substituto | Grátis | Calculadora de INCC; o portal vive de guias e de lead imobiliário |
| Apps das construtoras (Meu MRV, [Cury Cliente](https://apps.apple.com/es/app/cury-cliente/id6504584275), Tenda, Mangaí, DN) | Indireto | Grátis para quem comprou da construtora | Boleto, extrato, andamento da obra, antecipação de parcelas |
| [Homepay](https://www.portaltela.com/economia/2026/07/03/apps-de-atendimento-otimizam-a-gestao-de-imoveis/) | Indireto | n/d | Acompanhamento da obra à distância |
| Advogados de direito imobiliário ([exemplo](https://www.rosenbaum.adv.br/advogado-especialista-em-direito-imobiliario/multa-por-atraso-na-entrega-de-imovel/)) e o [Jusbrasil](https://www.jusbrasil.com.br/advogados/atraso-na-entrega-de-imovel/) | Substituto e diretório | n/d | Ação por atraso e cálculo da multa |
| [Idec](https://idec.org.br/print/30552) e Creci-ES | Substituto | Grátis | Orientação escrita sobre tolerância e indenização |

Nenhum concorrente cobra pelo acompanhamento do contrato. A busca de 2026-12-10 por app, calculadora com notificação e serviço pago de cobrança de atraso devolveu só calculadoras, guias, apps de construtoras e escritórios. Isso não prova que não exista: o Reclame Aqui e as lojas de apps não foram varridos.

Faixa de preço do item comparável: sem concorrente pago, não há mínimo, mediana nem máximo. O parâmetro de preço é o custo do substituto (grátis) e o dinheiro em jogo: R$ 3.600 a R$ 4.500 de indenização nos exemplos do dossiê.

### Mapa

Eixos: "conferência do contrato do comprador" (nenhuma, só um valor, a tabela inteira) e "age quando há atraso" (não, orienta, entrega a carta).

- Calculadoras grátis: só um valor, não agem no atraso.
- Apps das construtoras: tabela e boleto, mas da própria construtora e sem conferir o índice; não agem no atraso (é ela que atrasa).
- Advogado: não confere parcelas, age no atraso, cobra e entra tarde.
- Obra na Planta: tabela inteira, avisa e entrega a carta. Esse espaço está vazio na busca, e é onde o produto se coloca.

### Do que os clientes reclamam

Reclamações são das construtoras, não de concorrentes do produto. Elas mostram a dor, com fonte:

- Resíduo de INCC cobrado depois das parcelas de entrada: [Reclame Aqui](https://www.reclameaqui.com.br/rpi-empreendimentos-imobiliarios-spe/cobranca-indevida-de-residuo-de-incc-apos-prestacoes-de-entrada_DaWeeE946dcE6Ne5/) e [PRH](https://www.reclameaqui.com.br/prohidro-construtora/reclamacao-contra-prh-cp-empreendimentos-imobiliarios-spe-ltda-atraso-na-formalizacao-de-financiamento-e-cobranca-indevida-de-incc_G-IjT_w9f9hhtI5z/).
- Atraso sem comunicação: [VL Construtora](https://www.reclameaqui.com.br/vl-construtora/atraso-na-entrega-de-apartamento-na-planta-e-falta-de-comunicacao-da-construtora_5__iWP4XUUkDCX-x/), [Mais Lar](https://www.reclameaqui.com.br/mais-lar-engenharia/descumprimento-contratual-ausencia-de-transparencia-atraso-na-execucao-da-obra-e-solicitacao-de-esclarecimentos-formais_L--UGqdz5MJK9S_9/) e [Ferrazza](https://www.reclameaqui.com.br/ferrazza/atraso-da-entrega-da-data-de-contrato-e-omissao-de-informacao_oa9nLyf4uPf-Ov5F/).
- App da construtora que não funciona para pagar: [Cyrela](https://www.reclameaqui.com.br/cyrela-brazil-realty/problemas-com-aplicativo-e-atendimento-para-pagamento-de-imovel-na-planta_pg-9Z7S7qwY6nm7u/).
- Procon-SP: alta de 44,6% nas reclamações por atraso no primeiro semestre de 2025 ([Band](https://www.band.com.br/noticias/bora-brasil/ultimas/atrasos-novos-imoveis-em-sp-202509111021)). Não achei ranking por construtora.

### A brecha

Quem confere a tabela de parcelas contra o índice e avisa a data do fim da tolerância, sem estar do lado da construtora. O que a brecha não resolve: o substituto grátis cobre a conta do INCC, e a indenização é paga na entrega (art. 43-A, §2º, conferido no [Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13786.htm)), então o valor do app aparece depois do atraso, não durante a obra.

### Quem copia mais rápido

MySide e Partnr (já têm a calculadora e o tráfego de "INCC"), um escritório de advocacia que ofereça a conta e a carta como isca, ou um app de construtora que mostre o prazo e a tolerância. Nenhum tem hoje o histórico de atraso por empreendimento.

## The buyer panel

**0 buy · 100 pass** (0% buy) out of 100 simulated buyers. Seed 948010, so the same cards can be dealt again.

These are simulated buyers, not customers. Use this to find objections and weak spots, then confirm the big ones with real people before you spend.

### By segment

| group | buyers | buy rate |
| --- | ---: | ---: |
| MCMV faixas 3 e 4 | 40 | 0% |
| Médio padrão | 45 | 0% |
| Investidor pequeno | 15 | 0% |

### By buying behaviour

| group | buyers | buy rate |
| --- | ---: | ---: |
| Delega à construtora | 30 | 0% |
| Confere tudo | 20 | 0% |
| Só age com problema | 20 | 0% |
| Resolve no grupo do prédio | 20 | 0% |
| Só grátis | 10 | 0% |

### By income

| group | buyers | buy rate |
| --- | ---: | ---: |
| under $10,000 | 30 | 0% |
| $17,000 and up | 35 | 0% |
| $10,000 to $17,000 | 35 | 0% |

### Why they pass

| reason | buyers | in their words |
| --- | ---: | --- |
| trust | 37 | "A parte grátis eu até testo, porque já confiro cada boleto mesmo. Pagar R$ 149 por uma conta e uma carta que eu mesmo tenho que mandar eu só pensaria se a entrega realmente passasse da tolerância, e aí prefiro um advogado que cobra só se ganhar." (P006) · "Eu pago o boleto que a construtora manda e só olho quando acho estranho. O app grátis até serve de curiosidade, mas pagar R$ 149 por uma carta que eu mesmo tenho que mandar, sem ninguém garantir que a construtora liga pra isso, não me convence. E a entrega nem passou da tolerância." (P007) |
| timing | 33 | "A parte gratis eu uso, conferir o INCC contra o boleto me serve. Mas o pagamento so faz sentido se a obra atrasar alem dos 180 dias, e a indenizacao so vem na entrega, entao pagar R$ 149 agora seria adiantar dinheiro por algo que talvez nem aconteca." (P003) · "A parte gratuita eu até usaria para conferir o INCC do boleto, mas o R$ 149 só faz sentido se a obra passar dos 180 dias de tolerância, e hoje não é o caso. Pagar agora por uma indenização que só entra na entrega é adiantar dinheiro." (P004) |
| need | 15 | "Só procuro ajuda quando a obra atrasa de verdade, e hoje não atrasou. A calculadora do Banco Central já corrige o valor de graça, então não pago por isso agora." (P005) · "Só procuro ajuda quando a obra atrasa de verdade. Ainda não passou da tolerância, então pagar R$ 149 agora não faz sentido; o app de graça eu até posso cadastrar se o vizinho mandar." (P011) |
| habit | 13 | "Eu pago o boleto que chega e deixo a construtora cuidar do resto. Hoje não tenho atraso nenhum, então não ia pagar R$ 149 por algo que talvez eu nunca use." (P001) · "Eu deixo a construtora cuidar de tudo e só pago o boleto que chega. Cadastrar parcela, índice e data num app dá trabalho, e a obra ainda nem atrasou, então não tenho motivo para pagar nada agora." (P002) |
| price | 2 | "Uso a parte gratis e pronto. R$ 149 so se a obra atrasar de verdade, e ai eu primeiro tento resolver no grupo ou com advogado que cobra so se ganhar." (P025) · "A parte gratis eu usaria, mas pagar R$ 149 de uma vez por uma conta e uma carta que eu mesma mando eu nao pago. Se a entrega atrasar, prefiro um advogado que so cobra um percentual se eu ganhar." (P068) |

### Why they buy

| reason | buyers | in their words |
| --- | ---: | --- |

### What would flip a no

- Se a obra já estivesse atrasada além da tolerância e alguém de confiança, como o vizinho, me mostrasse que conseguiu receber a indenização com isso.
- A obra passar da tolerância e o grupo do prédio confirmar que alguém usou a carta e a construtora pagou.
- Pagar so quando a construtora efetivamente pagar a indenizacao, ou um valor bem menor, ou um exemplo da conta e da carta de outro cliente que eu possa conferir antes de pagar.
- A obra estourar de verdade a tolerância e eu ver que a conta e a carta batem com a Lei 13.786/2018, ou um valor menor cobrado só se a construtora pagar.
- A obra passar da tolerância e eu ver que a conta de indenização e a carta realmente valem para eu cobrar a construtora, ou um valor bem menor, tipo R$ 49.
- Ver que a conta é aceita pela Justiça ou conferida por advogado de verdade, e que o pagamento só acontece se eu decidir enviar a carta.
- Ver que a construtora já pagou a indenização com essa carta para alguém conhecido, ou o app só cobrar depois de a construtora aceitar.
- Ver que a construtora errou o INCC no meu boleto e o app me avisar com o valor exato da diferença.
- Ver quem está por trás, a conta explicada com a lei e o cálculo conferido por um advogado ou pelo meu grupo do empreendimento, e a entrega já ter passado da tolerância.
- A própria construtora ou alguém de confiança (advogado, associação de moradores) indicar o app, ou a entrega estourar a tolerância e eu já ter visto a conta funcionar para o vizinho.
- Cobrar só se a construtora pagar, ou ver no grupo um vizinho que usou a carta e recebeu.
- Se a construtora atrasasse de verdade a entrega e eu já estivesse sendo prejudicada, aí eu pensaria, desde que a carta tivesse validade e viesse de alguém de confiança.

100 buyers gave all four price answers. Run founder-pricing's van_westendorp.py on the answers folder.

## The numbers

Every number below comes from the input file. Nothing is looked up or guessed.


### Nota do CFO

- **Margem:** a R$ 179 (US$ 31,44), cada carta deixa US$ 26,85 (85%) depois da taxa da Stripe e da reserva da garantia. Na rampa do plano, a margem fica em 81% e o ano 1 fecha com US$ 2.169 de lucro operacional (US$ 1.906 depois da revisão jurídica). A R$ 149, a contribuição cai para US$ 22,33 e o ano 1 para US$ 1.763 (`cfo-149.md`).
- **Ponto de equilíbrio:** o script arredonda para "1 por dia". Com os números dele, US$ 21 de custo fixo por mês dividido por US$ 26,85 dá menos de uma carta por mês.
- **A linha que mais pesa:** a rampa. Ela é estimativa (0 a 15 cartas por mês), e o painel deu 0 de 100 compras, porque nenhum comprador simulado estava em atraso. Com volume 20% menor, o ano 1 cai para US$ 1.686, ainda positivo. O risco é o volume não existir, não a margem.
- **Caixa:** US$ 284 antes de se pagar (revisão da carta e o primeiro mês da Vercel), recuperados no 6º mês do plano.
- **Três formas de melhorar:** (1) preço R$ 179 em vez de R$ 149: +US$ 4,52 por venda e +US$ 406 no ano 1 (comparar `cfo.md` com `cfo-149.md`); (2) Pix em vez de cartão, a 1,19%: a taxa cai de US$ 1,32 para cerca de US$ 0,37 por venda, se a Stripe liberar o Pix na conta (o `market.md` registrou o Pix como "invite only"); (3) garantia com reembolso real abaixo de 10%: cada ponto a menos devolve US$ 0,31 por venda.
- **Condições do conselho sobre dinheiro (`variant-evento-carta/board.md`):** a garantia de devolução entra no plano; o teste de preço com compradores reais continua aberto.
- Isto não é orientação contábil ou tributária. Um contador confere impostos (Simples Nacional sobre a receita) e a estrutura antes de cobrar.

### One carta de indenização vendida (pagamento único)

| line | per carta de indenização vendida (pagamento único) |
| --- | ---: |
| Price | $31.44 |
| Stripe, cartão nacional (3,99% + R$ 0,39) | -$1.32 |
| Reserva da garantia de devolução (10% das vendas, estimativa) | -$3.14 |
| Taxa Stripe não devolvida no reembolso (10% das vendas) | -$0.13 |
| E-mails (Resend, plano grátis) e PDF gerado no servidor | -$0.00 |
| **Contribution** (what each carta de indenização vendida (pagamento único) leaves to pay the fixed costs) | **$26.85** (85%) |

### The margin that matters

Fixed costs: $21 a month (Vercel Pro (exigido para uso comercial e para o Cron) $20, Domínio .com.br (R$ 40 por ano) $1, Firebase Spark e Resend grátis $0).

- **Break-even: 1 carta de indenização vendida (pagamento único)s a day.** Below that you lose money every month.
- **Profit margin at your plan** (0 a day): **81%** of every sale, after every cost.

### Year 1, month by month

| month | carta de indenização vendida (pagamento único)s a day | revenue | profit | cumulative (after $263 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | $0 | -$21 | -$284 |
| 2 | 0 | $31 | $6 | -$278 |
| 3 | 0 | $63 | $33 | -$245 |
| 4 | 0 | $94 | $60 | -$185 |
| 5 | 0 | $125 | $87 | -$98 |
| 6 | 0 | $189 | $141 | $42 |
| 7 | 0 | $252 | $194 | $237 |
| 8 | 0 | $314 | $248 | $484 |
| 9 | 0 | $377 | $302 | $786 |
| 10 | 0 | $440 | $356 | $1,142 |
| 11 | 0 | $472 | $382 | $1,524 |
| 12 | 0 | $472 | $382 | $1,906 |

- **Year 1 operating profit: $2,169** on $2,830 of revenue.
- After the $263 startup spend: $1,906.
- Startup money earned back: month 6.
- Cash you need before it pays for itself: **$284**.

### What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 81% | 1 | $2,169 |
| Price -10% | 79% | 1 | $1,886 |
| Volume -20% | 80% | 1 | $1,686 |
| Unit costs +15% | 79% | 1 | $2,107 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.

## Marketing

### Posicionamento

Para quem comprou apartamento na planta e paga parcelas à construtora: o Obra na Planta confere a correção de cada parcela e, quando a tolerância de 180 dias acaba, entrega a conta da indenização do art. 43-A e a carta pronta. Não substitui advogado nem indica um.

### Primeiro público

Comprador de médio padrão (e pequeno investidor) de empreendimento lançado em 2023 ou 2024, a menos de um ano da entrega ou já dentro da tolerância (`market.md`).

### Canais, em ordem

1. Grupo de WhatsApp do prédio: um comprador manda a página do empreendimento e os outros entram.
2. Busca por problema e por comparação ("indenização atraso obra", "resíduo de INCC", "modelo de notificação construtora").
3. Comunidades de compradores de imóvel (grupos do prédio no Facebook e Telegram, fóruns de compradores). Entrar como pessoa que ajuda, sem link em toda mensagem.
4. Página do empreendimento indexável, uma por obra com dois ou mais compradores (sem nome de pessoa).

Anúncio pago está fora: ver "CAC máximo" no `seo.md`.

### O que o grupo precisa ouvir

Cada mensagem responde a uma objeção do painel: "não substitui o advogado" (52), "conta e carta com garantia de 30 dias" (37), "só paga quando a tolerância acaba" (33), "a calculadora grátis continua grátis" (15), "sem CPF, só valores e datas" (11).

## Not done yet

- Pricing: run /founder-pricing
- The offer: run /founder-offer
- Brand: run /founder-brand
- Operations: run /founder-ops
- Launch plan: run /founder-launch

_The panel is simulated buyers and the numbers are projections from your inputs. Confirm demand with real customers and costs with real quotes before you spend. Not financial, legal or tax advice._
