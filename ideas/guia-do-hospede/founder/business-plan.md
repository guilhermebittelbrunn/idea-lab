# Guia do Hóspede (nome de trabalho) · Business plan

**Verdict: Not yet**

- ✓ Each client-month earns $7.36 before fixed costs (94% contribution).
- ✓ Year 1 operating profit: $1,389.
- ✗ 2 of 50 simulated buyers buy (4%, the bar is 25%).

| key number | |
| --- | ---: |
| Price | $7.80 a client-month |
| Profit margin at plan | 88% per client-month |
| Break-even | 3 client-months a day |
| Year 1 operating profit | $1,389 |
| Startup spend | $12 |
| Cash needed before it pays for itself | $18 |
| Startup money earned back | month 3 |
| Buyer panel | 2 buy · 48 pass |

## The idea

- What it is: guia digital da casa por link, mais um pré-check-in por reserva que monta a lista de hóspedes para a portaria do condomínio (mensagem para `wa.me` e página para imprimir).
- Who it is for: anfitrião pessoa física ou pequeno gestor com 1 a 20 imóveis de temporada (Airbnb, Booking), sem PMS completo, no Brasil, em apartamento em prédio com portaria. Duas faixas: 1 a 3 imóveis e 4 a 20 imóveis.
- What it sells, at what price: assinatura por imóvel, por cartão. Grátis: 1 imóvel com guia da casa e rodapé da marca. De 1 a 3 imóveis: R$ 19 por imóvel por mês (cerca de US$ 3,60) com pré-check-in, lista da portaria, código da porta e Wi-Fi liberados só no dia e sem rodapé. De 4 a 20 imóveis: R$ 15 por imóvel por mês.
- Where and how: online. Canal: o link do guia que cada hóspede recebe (rodapé "feito com <nome>"), o porteiro e o síndico que recebem a lista padronizada, grupos de anfitriões e de coanfitriões no Facebook e no WhatsApp, e SEO de cauda longa ("modelo de lista de hóspedes para condomínio"). O hóspede usa o link sem conta; o anfitrião cria o imóvel e as reservas à mão.
- Budget and constraints: MVP de cerca de 9,5 dias no core (editor do guia, página pública, pré-check-in com upload, lista da portaria por prédio, liberação do código no dia, apagamento por botão e por expiração no acesso). Sem tradução por IA, sem PDF, sem apagamento agendado, sem integração com Airbnb, Booking ou PMS, sem envio automático ao SES.Hospedajes, ao SIBA ou à FNRH. Espanha e Portugal ficam fora do lançamento. Sem vantagem declarada de acesso a nicho.

## Summary

**Verdict: Not yet.** O que precisa mudar é a prova de venda: só 2 dos 50 compradores simulados no Brasil comprariam (4%, com mínimo de 25%). Nenhuma skill resolve isso. Falta mostrar a lista a porteiros e anfitriões reais.

O Anfilista (nome de trabalho anterior: Guia do Hóspede) é um link em que o hóspede de temporada preenche nome, documento e placa, e que devolve ao anfitrião a lista da portaria no formato do prédio, pronta para o WhatsApp. É para quem aluga de 2 a 20 apartamentos em prédio com portaria no Brasil e não usa um sistema de gestão.

A seção "The idea" do plano traz a versão que a Triagem avaliou, com preço por imóvel e foto do documento. A versão atual cobra por faixa (R$ 19 até 1 imóvel, R$ 39 até 3, R$ 99 até 10, R$ 179 até 20) e não pede foto. Preço, oferta e marca estão em `pricing.md` e `brand.md`, na pasta da ideia, por isso aparecem no fim do plano como não feitos.

**Os três números** (plano de R$ 39, com R$ 5,00 por dólar; "a day" nas tabelas quer dizer clientes pagantes no mês):

- margem: US$ 7,36 (R$ 36,80) por cliente por mês, 94% do preço;
- equilíbrio: 3 clientes pagantes cobrem os US$ 21 (R$ 105) de infra por mês;
- ano 1: lucro de US$ 1.389 (R$ 6.945), se a base for de 2 a 40 clientes em 12 meses. Essa rampa é estimativa, sem fonte.

**Onde painel e conselho concordam:** a lista da portaria é a única diferença, e falta prova de que o porteiro a aceita (45 de 50 compradores citam isso). **Onde discordam:** dois conselheiros investiriam com condições e um não investiria, com média 4 de 10. No painel, só donos de 2 ou 3 imóveis compraram.

**Maior risco:** o anfitrião continuar no WhatsApp e no Google Forms, que são grátis (29 das 48 recusas). A resposta é testar a lista e o preço antes de escrever código.

**Para começar:** US$ 18 (R$ 90) de caixa pela conta do CFO, sem contar o tempo de construção e os impostos.

**Nesta semana:** mostrar a lista impressa a três porteiros ou síndicos e pedir a cinco anfitriões de 2 ou 3 imóveis um compromisso de pagar R$ 39 por mês.

## What the board said

**Voto: 2 investiriam com condições, 1 não investiria. Nota média: 4 de 10** (Offers 4, Monopoly 3, Product 5).
Maioria de "investiria com condições", então o gate A não reprova pelo conselho.

### Riscos que mais de um levantou
- **Cunha fácil de copiar.** O guia da casa é grátis e o pré-check-in já é vendido no Brasil por R$ 39 a R$ 99. A lista
  da portaria é a única diferença (Offers e Monopoly).
- **Mercado sem tamanho.** Nenhum dado de quantos anfitriões alugam em prédio com portaria, e a exigência vem do
  regimento de cada prédio, não de lei (Offers e Monopoly).
- **Substitutos grátis fortes.** Forms com WhatsApp, o plano grátis do Hostfully e o Painel do Condomínio do Airbnb
  (Offers, Monopoly e Product).
- **Prova do porteiro e do compromisso de pagamento antes de construir** (Offers e Product).

### Condições dos votos "investiria com condições"
- Aceite de um porteiro ou síndico real para o formato da lista.
- Anfitriões com compromisso de pagamento (lista de espera com preço) antes de construir.
- Desenho do caminho do hóspede que não preenche o pré-check-in.
- Posicionar o produto em torno da lista da portaria, não do guia.
- Garantia de devolução se a portaria recusar a lista (Offers).

Memos em `founder/board/`.

## The competition

Fatos só de páginas públicas, consulta em 2026-12-17. Onde a tabela diz "n/d", a página não mostrou o dado (notas, avaliações e preços de alguns planos não apareceram). Não encontrei avaliações de lojas ou Reclame Aqui nesta rodada; a busca não retornou essas páginas.

### Tabela (de quem compete mais direto para quem compete menos)
| Concorrente | Tipo | Preço do item comparável | O que vende | Atua no Brasil em pt? |
| --- | --- | --- | --- | --- |
| Hostfully Guidebooks | direto | grátis para 1 guia; Profissional por guia (valor não achado) | guia digital com QR, tradução para mais de 16 idiomas | sim, página em pt-BR ([preços](https://www.hostfully.com/pt-br/precos/guias-digitais/)) |
| Touch Stay | direto | US$ 99 por ano por imóvel; US$ 12,50 no mensal | guia digital | em inglês ([preços](https://touchstay.com/pricing-page?hsLang=en)) |
| Smoobu | direto (dentro do PMS) | plano do PMS (valor não confirmado) | guia do hóspede em pt | sim ([Smoobu](https://www.smoobu.com/pt/guia-hospede)) |
| Guest Guidebook (Wix) | direto | grátis; US$ 4,99 e US$ 9,99 por mês | guia com QR | em inglês ([Wix](https://pt.wix.com/app-market/digital-shijil-apps-guest-guidebook)) |
| HotelGestão | direto (sistema brasileiro de entrada) | R$ 99 por mês até 3 imóveis (R$ 85 no anual); R$ 249 até 10 imóveis | pré-check-in, Pix no WhatsApp, envio de código e Wi-Fi 48 horas antes (plano Gestor) | sim; a página não menciona portaria nem condomínio ([HotelGestão](https://hotelgestao.com.br/sistema-para-aluguel-por-temporada)) |
| Hospeda | direto (sistema brasileiro de entrada) | R$ 39,90 por mês até 3 imóveis (resumo da busca, página não lida por inteiro) | check-in digital com documento e selfie, guia digital, fechadura e acesso facial (descrição da página) | sim ([Hospeda](https://brenonaraujo.github.io/hospeda-app/)) |
| Hospedei | direto (sistema brasileiro de entrada) | R$ 39 por mês, 1 imóvel (resumo da busca) | guia digital completo do hóspede | sim ([Hospedei](https://www.jahospedei.com.br/)) |
| Igoove | indireto | sem preço público; o condomínio contrata | pré-cadastro do hóspede por link e conferência na portaria | sim ([Igoove](https://igoove.com/solucoes)) |
| Chekin | indireto | € 3,95 por imóvel por mês no anual, mínimo de 3 unidades no básico | pré-check-in e registro legal | tem página do Brasil com FNRH automático ([Brasil](https://chekin.com/en/legal-compliance/brazil/)); a página de preços lista Espanha, Itália, Grécia e Portugal ([preço](https://chekin.com/pt/preco/)) |
| Stays | indireto | PMS (valor n/d) | check-in remoto e integração com a Igoove | sim ([Stays e Igoove](https://stays.net/blog/integracao-igoove-e-stays/)) |
| Check-in Scan | indireto | grátis para baixar | leitura de documento, Espanha | sem página em pt ([App Store](https://apps.apple.com/es/app/check-in-scan/id1349699274)) |
| FNRH Digital | substituto | grátis | cadastro, reserva e pré-check-in para meios de hospedagem | sim, mas só para quem entra na regra ([Serpro](https://www.serpro.gov.br/menu/noticias/noticias-2026/ficha-digital-de-hospedes-e-obrigatoria-mas-adesao-ainda-alcanca-cerca-de-20-do-setor)) |
| Google Forms ou Jotform + WhatsApp | substituto | grátis | formulário próprio e mensagem à portaria | sim ([exemplo de prédio](https://www.jotform.com/form/240556155808662)) |
| Guia e Painel do Condomínio (Airbnb) | substituto | grátis | guia e painel do síndico em mais de 50 condomínios | sim ([Airbnb](https://news.airbnb.com/br/pagina-especial-reune-informacoes-essenciais-para-a-comunidade-condominial)) |

**Faixa de preço do guia pago** (preços que apareceram): de US$ 4,99 (Wix) a US$ 12,50 por mês (Touch Stay mensal); mediana cerca de US$ 8. Pré-check-in: € 3,95 por mês (Chekin, Europa). Entre os brasileiros, de R$ 39 a R$ 99 por mês por até 3 imóveis (R$ 13 a R$ 33 por imóvel, com mais funções). A R$ 19 por imóvel (R$ 15 a partir do quarto) a ideia fica abaixo da mediana dos guias e perto do preço por imóvel dos sistemas brasileiros.

**Rodada da lapidação (2026-12-17):** a busca anterior não tinha achado os sistemas brasileiros de entrada. Hospeda e Hospedei foram lidos só pelo resumo da busca e pela descrição da página, que carrega o conteúdo por script. Não há avaliação nem reclamação de cliente para nenhum deles.

### Mapa de posicionamento (texto)
Eixos: **foco em portaria brasileira** (baixo a alto) e **custo para o anfitrião pequeno** (grátis a caro).
- Guia do Airbnb, Forms mais WhatsApp: grátis, foco em portaria "feito à mão".
- Hostfully grátis, Touch Stay, Wix: guia, sem portaria.
- Chekin: registro legal, caro para quem tem 1 imóvel (mínimo de 3 unidades no básico).
- Stays mais Igoove: portaria integrada, mas só com PMS e com o condomínio contratando.
- Guia do Hóspede: guia mais lista da portaria, preço baixo. É o único ponto nesse canto, e ele está vazio por falta de prova de demanda, não necessariamente por oportunidade.

### Reclamações dos clientes
Não consegui avaliações de clientes dessas ferramentas na busca desta rodada (sem páginas de avaliação indexadas). Tema de reclamação confirmado em fonte: nenhum. Evidência indireta: há prédio que coloca no próprio formulário que o hóspede sem cadastro não entra, o que mostra o atrito, mas não é reclamação de cliente.

### A brecha
Nenhuma ferramenta encontrada monta a lista da portaria brasileira por reserva para o anfitrião pequeno. A brecha é real na pesquisa, mas fina: o substituto (Forms mais WhatsApp) é gratuito e conhecido, o Chekin já entrou no Brasil com FNRH e pode adicionar uma lista de portaria, e o Airbnb está fazendo o Painel do Condomínio, que dá ao síndico parte dos dados sem o anfitrião.

### A ameaça
Quem copia mais rápido: Hospeda, Hospedei e HotelGestão, que já têm pré-check-in e guia para o anfitrião pequeno no Brasil, e o Chekin (já tem formulário de hóspede, página do Brasil e base) e Hostfully (já tem guia em pt e QR). Qualquer um acrescenta uma lista de portaria em semanas. O Airbnb pode ampliar o painel do síndico e esvaziar a necessidade da lista.

## The buyer panel

**2 buy · 48 pass** (4% buy) out of 50 simulated buyers. Seed 4101, so the same cards can be dealt again.

These are simulated buyers, not customers. Use this to find objections and weak spots, then confirm the big ones with real people before you spend.

### By segment

| group | buyers | buy rate |
| --- | ---: | ---: |
| Dono de 2 ou 3 imóveis | 15 | 13% |
| Dono de 1 imóvel (renda extra) | 20 | 0% |
| Pequeno gestor de 4 a 20 imóveis | 15 | 0% |

### By buying behaviour

| group | buyers | buy rate |
| --- | ---: | ---: |
| Perfeccionista com avaliação | 8 | 12% |
| Resolve tudo no WhatsApp | 12 | 8% |
| Aluga poucas vezes por mês | 7 | 0%  (thin) |
| Sensível a preço | 10 | 0% |
| Desconfia de pedir documento | 5 | 0%  (thin) |
| Já usa Google Forms ou planilha | 8 | 0% |

### By income

| group | buyers | buy rate |
| --- | ---: | ---: |
| $109,000 to $188,000 | 16 | 12% |
| under $109,000 | 16 | 0% |
| $188,000 and up | 18 | 0% |

### Why they pass

| reason | buyers | in their words |
| --- | ---: | --- |
| habit | 29 | "Eu já mando a lista da portaria pelo WhatsApp e o porteiro aceita. Com 4 a 20 imóveis, uso a planilha e o grupo dos anfitriões, e não vejo motivo para pagar por um link que faz o mesmo trabalho." (P002) · "Já resolvo tudo no WhatsApp e no Google Forms, de graça. Peço os dados, copio para o porteiro e está feito; não vejo o que um link novo resolve que eu já não resolva." (P004) |
| trust | 14 | "Eu não vou pagar para pedir documento de hóspede por um site que eu não conheço. Se o hóspede desconfiar, quem leva a culpa sou eu, e a nota cai." (P001) · "Já pago um sistema de gestão com check-in digital e guia, então esse link só me daria mais uma tela para cuidar. Além disso, pedir nome, documento e placa por link me deixa com medo de LGPD e de hóspede reclamando." (P006) |
| price | 5 | "Tenho 1 imóvel e a parte que me economiza tempo, a lista para a portaria, já vem paga. Não vou pagar R$ 19 por mês por isso antes de ver se o Airbnb ou o meu sistema não resolvem de graça." (P003) · "Eu aluguei poucas vezes por mês, então R$ 19 por imóvel todo mês pesa mais do que o problema que resolve. A portaria me incomoda, mas não o suficiente para pagar fixo; o guia grátis já cobre o básico." (P023) |

### Why they buy

| reason | buyers | in their words |
| --- | ---: | --- |
| need | 2 | "Já tive a portaria me ligando porque faltava um nome na lista, e isso queima a nota do anúncio. Pagar R$ 19 por imóvel por mês é pouco perto de uma avaliação ruim, então eu testaria num imóvel." (P024) · "A portaria já me ligou por causa de um nome que faltava na lista, e isso me irrita. Se a lista chega pronta no formato do prédio sem eu precisar pedir nada no WhatsApp, pago, desde que seja pouco por imóvel." (P026) |

### What would flip a no

- Ver que o formulário já foi usado por outros anfitriões do meu tipo e que a portaria aceita a lista sem reclamar.
- Se o porteiro do meu prédio aceitar a lista gerada direto, sem eu ter que redigitar, e se eu pagar só pelos imóveis que estiverem alugados no mês.
- Se a lista da portaria saísse no WhatsApp sem eu precisar digitar nada e eu pudesse testar um mês sem pagar.
- Se a portaria passasse a exigir o formato do sistema e eu deixasse de ser chamado por nome faltando na lista.
- Provar que a lista chega certa na portaria sem eu ter que conferir nada, e que isso me poupa tempo de verdade em mais de um imóvel.
- Ver o que a plataforma faz com os dados (onde guarda, quem acessa, prazo de exclusão) escrito de forma clara, e a lista saindo direto no formato da portaria sem eu precisar digitar nada.
- Ver uma lista pronta funcionando num prédio parecido com o meu, com hóspedes preenchendo em poucos minutos sem reclamar.
- Se a lista saísse pronta no formato da portaria sem eu precisar mexer em nada.
- Ver por escrito, antes de pagar, onde os documentos ficam, quem acessa e quando são apagados, e o síndico aceitar a lista do jeito que vem.
- O porteiro ou o síndico confirmar por escrito que aceita a lista pronta, depois de um teste num imóvel meu.
- Se a portaria exigir um formato que o meu formulário não consegue gerar, e a lista pronta evitar que eu seja chamado de novo.
- Testar a lista no meu prédio, com o porteiro aceitando o formato, antes de pagar qualquer coisa.

Buyers say they would buy **1.0 times** in the first month on average.

50 buyers gave all four price answers. Run founder-pricing's van_westendorp.py on the answers folder.

## The numbers

Every number below comes from the input file. Nothing is looked up or guessed.

### Nota do CFO

Leitura: a unidade é o cliente-mês (`days_per_month: 1`), então onde a tabela diz "a day" leia "clientes pagantes no
mês". Valores em dólar, com R$ 5,00 por dólar (Suno, cotação de 2026-10-07; o dossiê usava R$ 5,30 sem fonte).

- **Margem:** cada cliente do plano Anfitrião (R$ 39, US$ 7,80) deixa US$ 7,36 por mês (94%) depois da Stripe e do
  Firebase. Com 40 clientes no mês 12, a margem é de 88%.
- **Equilíbrio:** 3 clientes pagantes cobrem a infra fixa de US$ 21 por mês. Se todos ficassem no plano Essencial
  (R$ 19, US$ 3,80), seriam 7 (`--price 3.80`).
- **A linha que mais pesa:** a rampa de clientes. Com 20% menos clientes, o lucro do ano cai de US$ 1.389 para
  US$ 1.061; com preço 10% menor, para US$ 1.215. A infra quase não mexe no resultado (custos +15%: US$ 1.375).
- **Caixa:** US$ 18 antes de se pagar, no mês 3. O custo real é o tempo de construção, que não entra aqui.
- **Três jeitos de melhorar:** (1) mais clientes no plano Anfitrião que no Essencial: cada troca soma US$ 3,80 por
  mês; (2) plano anual com dois meses de desconto, que corta 11 tarifas fixas da Stripe por cliente (R$ 4,29 por
  ano) e segura o cliente; (3) plano Gestor, em que um cliente vale US$ 19,80 por mês com o mesmo custo de infra.
- **Condições do conselho:** as de dinheiro não se aplicam (nenhum voto pediu margem); as três condições do
  `board.md` são de prova (porteiro aceitar, lista de espera com preço, hóspede que não preenche) e continuam abertas.
- A rampa (2 clientes no mês 1, 40 no mês 12) é estimativa: o painel teve 4% de compra, só no grupo de 2 ou 3
  imóveis, e o canal é grupo de anfitriões e rodapé, sem anúncio. Um contador deve conferir impostos (Simples
  Nacional) antes de cobrar; a conta aqui é antes de imposto.

### One client-month

| line | per client-month |
| --- | ---: |
| Price | $7.80 |
| Stripe, cartão nacional: 3,99% + R$ 0,39 sobre R$ 39 (R$ 1,95) | -$0.39 |
| Firebase Blaze: Firestore e Storage por cliente, estimativa (documento só quando o prédio exige, apagado depois da estadia) | -$0.05 |
| **Contribution** (what each client-month leaves to pay the fixed costs) | **$7.36** (94%) |

### The margin that matters

Fixed costs: $21 a month (Vercel Pro (uso comercial) $20, Domínio .com, US$ 12 por ano rateado (estimativa) $1, Resend, plano grátis (3.000 e-mails por mês, 100 por dia) $0).

- **Break-even: 3 client-months a day.** Below that you lose money every month.
- **Profit margin at your plan** (40 a day): **88%** of every sale, after every cost.

### Year 1, month by month

| month | client-months a day | revenue | profit | cumulative (after $12 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 2 | $16 | -$6 | -$18 |
| 2 | 4 | $31 | $8 | -$10 |
| 3 | 6 | $47 | $23 | $13 |
| 4 | 9 | $70 | $45 | $59 |
| 5 | 12 | $94 | $67 | $126 |
| 6 | 15 | $117 | $89 | $215 |
| 7 | 19 | $148 | $119 | $334 |
| 8 | 23 | $179 | $148 | $482 |
| 9 | 27 | $211 | $178 | $660 |
| 10 | 31 | $242 | $207 | $867 |
| 11 | 35 | $273 | $237 | $1,104 |
| 12 | 40 | $312 | $273 | $1,377 |

- **Year 1 operating profit: $1,389** on $1,739 of revenue.
- After the $12 startup spend: $1,377.
- Startup money earned back: month 3.
- Cash you need before it pays for itself: **$18**.

### What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 88% | 3 | $1,389 |
| Price -10% | 86% | 4 | $1,215 |
| Volume -20% | 86% | 3 | $1,061 |
| Unit costs +15% | 87% | 3 | $1,375 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.

## Marketing

Base: `panel/results.md` (50 compradores simulados no Brasil), `competitors.md`, `numbers.json` e o `pricing.md`.
Não há orçamento de anúncio: o plano é só orgânico.

### Posicionamento

Para o dono de 2 ou 3 apartamentos de temporada em prédio com portaria, que já levou uma ligação do porteiro por
causa de um nome faltando na lista, o produto é a lista da portaria que sai pronta no formato do prédio, a partir de
um link que o hóspede preenche, ao contrário de copiar dado por dado do chat ou abrir a planilha do Google Forms.

Três versões consideradas:

1. **Lista da portaria pronta** (recomendada). Fala do gatilho que fez os dois compradores do painel dizerem sim, e é o
   que Forms, WhatsApp e os sistemas de R$ 39 a R$ 99 não entregam. O conselho também pediu posicionar em torno da
   lista, não do guia.
2. **Guia da casa com código liberado só no dia.** Verdadeiro, mas o Hostfully já diz o mesmo (Wi-Fi e código só para
   quem fez o check-in) e é grátis. Fica como argumento de apoio.
3. **Dados do hóspede que somem depois da estadia.** Responde à objeção mais citada (22 de 50), mas é defesa, não
   motivo de compra. Vai numa página própria, não na chamada.

### Canais (dois ou três para começar)

| Canal | Por que serve a este comprador | Custo | Como saber se funcionou |
| --- | --- | --- | --- |
| Rodapé do guia grátis, aberto por cada hóspede | O hóspede de um anfitrião recebe o link; o rodapé chega a outros anfitriões e a quem já se hospedou | zero | cliques no rodapé e cadastros vindos dele |
| Página grátis que gera a lista da portaria sem conta | Responde à busca de cauda longa e mostra o produto antes do cadastro | uma página do MVP | uso da página e quantos viram cadastro |
| Clubes e grupos de anfitriões no Facebook e no WhatsApp | O Airbnb mantém clubes regionais no Brasil, com entrada por perguntas; é onde "como mando a lista ao porteiro" aparece como dúvida | tempo de uma pessoa | respostas úteis por semana e cadastros por grupo |

Fora do plano, e por quê: anúncio pago (o CAC máximo abaixo é baixo para o plano de R$ 19), venda a síndicos e
administradoras (muda o comprador e pede reunião; fica na Expansão), e Instagram e TikTok (o comprador não busca
solução ali).

### Mensagens que respondem às objeções do painel

| Objeção (quantos de 50) | Mensagem |
| --- | --- |
| Documento num site que não conheço (22) | "O link vem de você, pede só nome, documento e placa, e apaga depois da estadia. Veja onde ficam os dados." |
| Hóspede não preenche (22) | "Reenvie o link com um toque; você vê quem falta." |
| Porteiro não aceita o formato (20) | "Modelo de mensagem para apresentar a lista ao síndico. O formato é o do seu prédio." |
| Já faço no WhatsApp e no Forms (29 como recusa) | "Sem planilha, sem copiar: a lista sai pronta e o código só aparece no dia." |
| Aluga pouco, mensalidade pesa (7) | "30 dias grátis e 1 imóvel grátis para o guia." |

### Números para acompanhar

- visitas na página da lista e cadastros por visita;
- cadastros por origem (rodapé, página, grupo);
- cadastros que ativam o teste de 30 dias com cartão, e quantos seguem pagando no dia 31;
- lista enviada à portaria por reserva, e quantas voltaram com recusa do porteiro.

## Not done yet

- Pricing: run /founder-pricing
- The offer: run /founder-offer
- Brand: run /founder-brand
- Operations: run /founder-ops
- Launch plan: run /founder-launch

_The panel is simulated buyers and the numbers are projections from your inputs. Confirm demand with real customers and costs with real quotes before you spend. Not financial, legal or tax advice._
