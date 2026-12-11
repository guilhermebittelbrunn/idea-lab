# Livro de Memórias (nome de trabalho) · Business plan

**Verdict: Profitable**

- ✓ Each presente earns $31.38 before fixed costs (81% contribution).
- ✓ Year 1 operating profit: $2,273.
- ✓ 21 of 50 simulated buyers buy (42%, the bar is 25%).

| key number | |
| --- | ---: |
| Price | $38.56 a presente |
| Profit margin at plan | 74% per presente |
| Break-even | 1 presentes a day |
| Year 1 operating profit | $2,273 |
| Startup spend | $15 |
| Cash needed before it pays for itself | $15 |
| Startup money earned back | month 2 |
| Buyer panel | 21 buy · 29 pass |

## The idea

- What it is: um presente anual em que o filho ou neto manda uma pergunta por semana ao pai ou avô, que responde por um link sem senha e sem app; a família lê cada história por e-mail e, no fim das 52 semanas, sai o livro em PDF.
- Who it is for: quem paga é o filho ou neto adulto, de 30 a 55 anos, que compra como presente (Dia das Mães, Dia dos Pais, Natal, aniversário de 70 ou 80 anos). Quem usa é o pai, a mãe ou o avô. Quem lê é a família convidada.
- What it sells, at what price: um ano de perguntas semanais, histórias por e-mail para a família e o PDF do livro. Brasil: R$ 199 a R$ 249 por ano (cerca de US$ 36 a 45), com Pix e cartão. Portugal e Espanha: € 49 por ano (cerca de US$ 53). Renovação anual e cópia extra do PDF por parente.
- Where and how: online. O comprador paga e cadastra o contador; o contador recebe a pergunta toda semana por link (WhatsApp ou e-mail) e responde digitando ou ditando pelo teclado do celular. Canal: cada história enviada a 3 a 10 parentes traz "dê um livro destes de presente"; datas de presente (Dia das Mães, Natal); grupos de genealogia e família.
- Budget and constraints: MVP de cerca de 8,5 dias sobre o core (Next.js, Stripe, Resend); sem impressão do livro, sem áudio gravado, sem app nativo. Português primeiro, espanhol depois, inglês como expansão.
- Substitutos conhecidos: áudios no WhatsApp; livros impressos de perguntas (R$ 49,90 a R$ 59,90); Storyworth (US$ 69 a 199), Remento, My Life in a Book, Memorygram; MyStories da MyHeritage (US$ 99).

## Summary

O filho ou neto dá de presente um ano de perguntas semanais ao pai ou avô, que responde por um link sem senha;
a família lê cada história por e-mail e o livro sai em PDF. A versão vigente cobra R$ 219 (US$ 38,56) só depois
da terceira resposta, com lançamento no Brasil.

**Veredito do `compile.py`: Profitable.** Cada venda deixa US$ 31,38 (R$ 178, 81%) depois da Stripe, da reserva
de reembolso e do imposto. A infra de US$ 42 por mês se paga com 1,34 vendas no mês. A rampa do ano 1 dá 88
vendas, US$ 3.413 de receita (R$ 19.386) e US$ 2.273 de lucro operacional (R$ 12.911).

**Onde o painel e o conselho concordam:** o risco é o pai parar de responder. 79 dos 100 compradores simulados
citam isso, e os três membros do conselho põem esse ponto em primeiro. O teste das três respostas tira o risco
da compra, não o da semana 12 em diante.

**Onde discordam:** o painel aceita o preço (faixa de R$ 62 a R$ 321) e 42% aceitam o teste grátis; o conselho
duvida do PDF como presente e da defesa contra o MyStories, que já fala português.

**Maior risco:** ninguém sabe quantos pais respondem três vezes. Só um piloto com famílias reais mede.

**Para começar:** US$ 15 de domínio e a infra mensal de US$ 42. O primeiro teste é um piloto de 8 a 12 semanas
com 10 a 20 famílias, medindo resposta na semana 3 e na semana 12.

**Esta semana:** recrutar as famílias do piloto, fora deste repositório.

O painel é de compradores simulados e os números são projeções. Não é conselho financeiro, jurídico nem fiscal.

## What the board said

**Voto:** 3 FUND IF, 0 PASS. Notas 5 (Offers), 4 (Monopoly), 6 (Product); média 5,0.

### Riscos que mais de um membro levantou
1. **O contador para de responder.** Os três põem isso em primeiro. Não há dado de taxa de resposta em 12 ou 52 semanas, e o comprador paga o ano adiantado.
2. **Nenhuma garantia nem prova.** Sem reembolso, sem livro de exemplo, sem depoimento.
3. **O produto entrega um PDF, não um objeto.** O presente perde o que dá peso a um presente.
4. **Sem fosso.** Pergunta, formulário e PDF; Storyworth ou MyHeritage copiam o pt-BR em semanas (Monopoly).

### Condições (checklist para as próximas etapas)
- [ ] Piloto com famílias reais, com meta de taxa de resposta definida antes (Offers, Monopoly, Product).
- [ ] Regra escrita para o contador que cala: pausa, extensão ou reembolso proporcional (os três).
- [ ] Livro de exemplo mostrado a compradores, para saber se pagam só pelo PDF (Offers, Product).
- [ ] Pré-venda ou lista com sinal numa data de presente (Offers) e conversão de leitor em comprador medida (Monopoly).
- [ ] Margem por cliente com custo real de Stripe, Pix e e-mail (Offers).
- [ ] Primeira mensagem e primeira pergunta desenhadas como núcleo do produto; remetente que o idoso reconhece (Product).
- [ ] Um diferencial além de preço e idioma que sobreviva a um pt-BR do Storyworth (Monopoly).

### Divergências
Product (6) vê o recorte do escopo e o canal embutido como pontos fortes; Monopoly (4) vê as mesmas duas coisas como cópia fácil. Offers (5) acha o preço bem posicionado e o PDF fraco como presente.

### A versão mais forte
Um presente com garantia de participação: o comprador só paga depois que o contador responde as primeiras perguntas, e a família lê cada história. Difere do pedido: o pedido cobra o ano adiantado, e os três membros apontam isso como o ponto de maior risco.

## The competition

Pesquisa de 2026-12-10, só fontes públicas. A planilha está em `competitors.csv`.

### Quem resolve hoje

| Quem | Tipo | Preço | O que faz |
| --- | --- | --- | --- |
| MyHeritage MyStories | direto | US$ 99 por ano, com livro de capa dura e frete | Pergunta semanal por e-mail, resposta por link sem senha, livro impresso, PDF grátis. A ajuda lista português (Brasil) e espanhol entre os 10 idiomas ([fonte](https://www.myheritage.com/help/pt-BR/articles/12852572-quais-idiomas-o-mystories-suporta)). |
| Storyworth | direto | US$ 59 a 199 por ano | Mesmo modelo, em inglês, com páginas em espanhol. Devolve o valor em 30 dias se nenhum livro foi impresso ([fonte](https://help.storyworth.com/en_US/getting-started/book-pricing)). |
| Weera | direto (app) | R$ 399,90 por ano, 1 pessoa | App de histórias e linha do tempo da família, na App Store do Brasil ([fonte](https://apps.apple.com/br/app/id1637494188)). |
| Remento, Memorygram | direto (inglês) | US$ 99 e US$ 123,50 (valores do pedido) | Gravação por voz e livro impresso. Não reconferidos. |
| Livros de perguntas (Fontanar, Martins Fontes) | substituto pago | R$ 49,90 a R$ 89,90 | Diário que a avó, a mãe ou o pai preenche sozinho ([Cia. das Letras](https://www.companhiadasletras.com.br/livro/9786584954809/vo-quero-ouvir-sobre-sua-vida)). |
| Áudio no WhatsApp | substituto grátis | R$ 0 | Cinco dos 20 compradores do painel já fazem isso. |

Faixa de preço do serviço pago: de R$ 399,90 (Weera) a US$ 99 (MyStories, cerca de R$ 562 a R$ 5,68 por dólar, [Brasil 61, 2026-12-07](https://brasil61.com/n/dolar-fecha-em-queda-de-0-43-e-e-cotado-a-r-5-68-bras2617580.amp)). O preço de R$ 219 do rascunho fica abaixo de todos, e a diferença é que o livro impresso não vem incluído.

### O que os clientes dizem

- **Cobrança e cancelamento** (MyHeritage como marca, não só o MyStories): reclamações no Portal da Queixa sobre renovação automática inesperada e dificuldade de reembolso ([Portal da Queixa](https://portaldaqueixa.com/brands/myheritage/about)). A página do MyStories no Trustpilot tem nota 4,7 em cerca de 56 avaliações.
- **Ritmo semanal como pressão** (Storyworth): avaliações de pessoas que ficaram para trás e se sentiram mal porque o filho pagou a assinatura, e outra de um idoso de 80 anos que nem sempre consegue responder toda semana ([Trustpilot](https://uk.trustpilot.com/review/storyworth.com?page=5)). Dois ou três relatos, tema fino.
- **Custo que aparece tarde:** cópia extra do livro, segundo o blog do próprio Storyworth.
- **Livro de perguntas que ficou em branco:** procurei avaliações que dissessem isso e não achei nenhuma. É a mesma dúvida que o painel levantou, mas sem fonte de fora.

### Lacuna

O que ninguém faz bem em português é a combinação de pergunta escrita para a vida de cada país com resposta por link e cobrança local (Pix). Só que o MyStories já cobre o pt-BR e o link sem senha, e a lacuna que sobra é o preço em reais, o Pix e o banco de perguntas local. Cada um é copiável em semanas.

### Ameaça

A MyHeritage copia sozinha: já tem a base instalada, a ajuda em pt-BR e o livro impresso. O Storyworth precisa só de preço em real e Pix.

## The buyer panel

**21 buy · 29 pass** (42% buy) out of 50 simulated buyers. Seed 4101, so the same cards can be dealt again.

These are simulated buyers, not customers. Use this to find objections and weak spots, then confirm the big ones with real people before you spend.

### By segment

| group | buyers | buy rate |
| --- | ---: | ---: |
| Profissional de renda média-alta | 20 | 50% |
| Renda alta, compra de presente sem olhar preço | 7 | 43%  (thin) |
| Classe média que dá presente com significado | 23 | 35% |

### By buying behaviour

| group | buyers | buy rate |
| --- | ---: | ---: |
| Preocupado com o tempo dos pais | 9 | 78% |
| Presenteador de data | 11 | 55% |
| Nostálgico que lê tudo | 4 | 50%  (thin) |
| Compra o livro impresso | 8 | 38% |
| Comprador cético de assinatura | 6 | 33%  (thin) |
| Resolve por áudio no WhatsApp | 7 | 14%  (thin) |
| Caçador de oferta | 5 | 0%  (thin) |

### By income

| group | buyers | buy rate |
| --- | ---: | ---: |
| $201,000 and up | 17 | 53% |
| $97,000 to $201,000 | 17 | 41% |
| under $97,000 | 16 | 31% |

### Why they pass

| reason | buyers | in their words |
| --- | ---: | --- |
| trust | 9 | "Gostei da ideia e testaria as 3 perguntas grátis, mas pagar um ano inteiro adiantado por um serviço que pode fechar me incomoda. Meu pai manda áudio, não digita, e não sei se vai ficar respondendo toda semana." (P001) · "Gosto da ideia e guardo foto de família, mas pagar um ano inteiro por algo que depende de meu pai responder toda semana me parece risco. Ele é teimoso com celular e eu conheço o fim: três respostas e para." (P014) |
| habit | 9 | "Já ganhei e já dei livro de perguntas pro meu pai e quase ninguém preencheu. R$ 219 por algo que depende dele responder toda semana, durante um ano, eu não pago." (P003) · "Eu já resolvo isso no WhatsApp: peço pros meus pais mandarem áudio contando histórias e guardo no celular, de graça. Prefiro gravar um áudio ou sentar e conversar com eles do que pagar R$ 219 por perguntas por e-mail." (P007) |
| price | 5 | "Gosto da ideia, mas R$ 219 por um PDF que eu ainda tenho que pagar para imprimir é caro. Eu esperaria uma Black Friday ou um cupom, e provavelmente esqueceria até lá." (P009) · "R$ 219 é muito mais que um livro de perguntas de R$ 50 e eu ainda ia ter que pagar a gráfica pra imprimir. A ideia é bonita e meu pai tá ficando velho, mas não é um gasto que eu faço pra Dia das Mães sem ter certeza de que ele vai responder." (P011) |
| need | 4 | "A ideia é bonita e o preço não me pesa, mas meu avô mal usa o celular e não digita. Eu ia comprar, ele não ia responder, e eu ficaria com mais uma coisa que quis fazer e não fiz." (P004) · "Prefiro sentar com meu pai e gravar um áudio, é mais rápido e eu escuto a voz dele. Não vejo ele respondendo pergunta por e-mail toda semana durante um ano." (P025) |
| convenience | 2 | "Meu pai e meu avô resolvem tudo por áudio no WhatsApp, não digitam. Se ele tem que escrever ou ditar no teclado do celular, não vai responder nem a primeira pergunta e eu fico com um presente parado." (P018) · "Gosto da ideia e o preço não me pesa, mas meu avô não digita nem mexe bem no celular. Já ganhei um livro de perguntas para ele e ficou em branco, então não vou pagar por mais uma coisa que ele não vai responder." (P040) |

### Why they buy

| reason | buyers | in their words |
| --- | ---: | --- |
| trust | 8 | "Só pago depois que meu pai responder a terceira pergunta, então o risco que mais me trava some. Para o que eu ganho, R$ 219 é pouco." (P002) · "As três primeiras perguntas são grátis e só pago se ele responder a terceira, então o risco de pagar por um livro que ninguém preenche cai bastante. Se meu pai responder, o preço não pesa para mim." (P005) |
| values | 6 | "Sempre quis gravar meu avô e nunca fiz; aqui a pergunta chega sozinha toda semana e eu só pago depois que ele responder 3 vezes, então o risco é pequeno. Para o que ganho, R$ 219 é pouco por um livro de família." (P006) · "Já guardo as fotos antigas da família e isso completa o álbum com a voz do meu pai. Como só pago depois da terceira resposta, o risco é pequeno e eu testo antes." (P016) |
| need | 4 | "Meu pai está com a saúde frágil e eu sinto que está acabando o tempo de registrar as histórias dele. R$ 219 não pesa para mim, e as 3 primeiras perguntas grátis me deixam testar sem risco." (P033) · "Penso em gravar meu avô há anos e nunca fiz, e o tempo dele está acabando. R$ 219 não pesa nada para mim, e como as 3 primeiras perguntas são grátis eu testo sem risco." (P035) |
| timing | 3 | "Eu tenho pressa de registrar as histórias do meu pai e só pagar depois que ele responder a terceira pergunta tira o risco. Se ele não responder, não gasto nada." (P008) · "Sinto que o tempo do meu pai está passando e quero as histórias dele registradas. As 3 primeiras perguntas são grátis, então testo sem risco e, se ele responder, pago." (P041) |

### What would flip a no

- Poder responder por áudio, pagar mensal ou por trimestre em vez do ano todo, e uma garantia clara de que posso baixar tudo se o serviço fechar.
- Ver gente parecida com meu pai (idoso, pouco jeito com celular) que chegou na semana 52, e pagar menos, tipo parcelado ou uns R$ 99, com o livro impresso incluso.
- Poder responder por áudio de verdade (ele fala e eu ou alguém da família ouve e transcreve), ou eu mesmo responder junto com ele pelo meu celular na mesma conta.
- Poder responder por áudio no WhatsApp, com transcrição automática, e o livro impresso incluído no preço.
- Um cupom forte ou preço de lançamento perto de R$ 120, ou o livro impresso incluído no valor.
- Preço perto de R$ 120 ou o livro impresso incluído, e ver as 3 primeiras perguntas funcionando com meu pai antes de pagar.
- Se eles pudessem responder por áudio, com a voz guardada junto do texto, e eu pudesse baixar tudo, áudios incluídos, a qualquer hora.
- Preço perto de R$ 120 ou a impressão do livro incluída no valor, para eu poder entregar um objeto de verdade no Dia dos Pais.
- Poder pagar por mês ou por trimestre, ou ver exemplo de livro pronto e avaliações de gente que fez com pai idoso e chegou ao fim.
- Reembolso proporcional durante o ano todo (não só até a semana 12), pagamento mensal ou trimestral, e garantia de que posso baixar tudo mesmo se o serviço fechar.
- Garantia clara de que posso baixar tudo e apagar tudo quando quiser, mais algum nome conhecido ou depoimento de gente real, e a impressão do livro incluída ou com preço fechado.
- Poder responder mandando áudio pelo WhatsApp, ou o link aceitar gravação de voz direto, sem ele precisar digitar nada.

Buyers say they would buy **1.0 times** in the first month on average.

50 buyers gave all four price answers. Run founder-pricing's van_westendorp.py on the answers folder.

## The numbers

- **Margem:** cada presente de R$ 219 (US$ 38,56) deixa US$ 31,38 (R$ 178) depois da taxa da Stripe, da reserva de reembolso e do imposto estimado: 81% de contribuição. No ritmo do plano, a margem de lucro fica em 74%.
- **Ponto de equilíbrio:** a infra custa US$ 42 por mês (R$ 239), então bastam 1,34 presentes por mês para cobri-la (42 ÷ 31,38). O script arredonda para "1 por dia", mas a conta por mês é essa.
- **A linha que mais pesa:** o volume. Com metade das vendas da rampa, o ano 1 cai de US$ 2.273 para US$ 885 de lucro, e continua positivo. Preço 10% menor tira US$ 341 do ano.
- **Caixa:** US$ 15 do domínio. O cartão nacional repassa em 30 dias, então o caixa do Natal chega em janeiro.
- **Três formas de melhorar a margem:** (1) Pix, se a Stripe liberar a conta: a taxa cai de US$ 1,61 para US$ 0,46 por venda (1,19%); (2) reembolso só em crédito de troca de contador, em vez de dinheiro, que zera a reserva de US$ 3,26; (3) livro impresso como extra pago, que soma receita sem mexer na infra (seção Expansão do `pricing.md`).
- **Condições do conselho:** "margem por cliente com custo real de Stripe, Pix e e-mail" está atendida (fontes em `cfo-sources.md`). "Regra para o contador que cala" está atendida pela cobrança depois da terceira resposta e pelo reembolso proporcional até a semana 12. O piloto com famílias reais continua aberto: a rampa abaixo supõe que o pai responde, e nenhum número desta página mede isso.

Receita antes de imposto; o imposto entra como custo estimado de 6% (Simples Nacional, Anexo III). Isso não é orientação contábil: um contador precisa conferir o enquadramento e o imposto antes de o dinheiro circular.

---

## Unit economics: Livro de Memórias, Brasil (presente anual cobrado depois da 3a resposta do contador; R$ 219 a R$ 5,68 por US$)

Every number below comes from the input file. Nothing is looked up or guessed.

### One presente

| line | per presente |
| --- | ---: |
| Price | $38.56 |
| Stripe, cartão nacional (3,99% + R$ 0,39 sobre R$ 219) | -$1.61 |
| Reserva de reembolso proporcional até a semana 12 (estimativa: 10% pedem, em média na semana 8, 44/52 do preço) | -$3.26 |
| Imposto sobre a receita (estimativa: Simples Nacional, Anexo III, 6%) | -$2.31 |
| **Contribution** (what each presente leaves to pay the fixed costs) | **$31.38** (81%) |

### The margin that matters

Fixed costs: $42 a month (Vercel Pro (exigida para uso comercial e para o Vercel Cron) $20, Resend Pro (o plano grátis trava em 100 e-mails por dia) $20, Firebase Blaze (foto anexada à resposta; estimativa) $2).

- **Break-even: 1 presentes a day.** Below that you lose money every month.
- **Profit margin at your plan** (0 a day): **74%** of every sale, after every cost.

### Year 1, month by month

| month | presentes a day | revenue | profit | cumulative (after $15 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | $58 | $5 | -$10 |
| 2 | 0 | $116 | $52 | $42 |
| 3 | 0 | $174 | $99 | $141 |
| 4 | 0 | $347 | $240 | $382 |
| 5 | 0 | $174 | $99 | $481 |
| 6 | 0 | $174 | $99 | $580 |
| 7 | 0 | $405 | $287 | $868 |
| 8 | 0 | $231 | $146 | $1,014 |
| 9 | 0 | $231 | $146 | $1,160 |
| 10 | 0 | $289 | $193 | $1,354 |
| 11 | 0 | $405 | $287 | $1,641 |
| 12 | 1 | $810 | $617 | $2,258 |

- **Year 1 operating profit: $2,273** on $3,413 of revenue.
- After the $15 startup spend: $2,258.
- Startup money earned back: month 2.
- Cash you need before it pays for itself: **$15**.

### What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 74% | 1 | $2,273 |
| Price -10% | 71% | 1 | $1,932 |
| Volume -20% | 72% | 1 | $1,718 |
| Unit costs +15% | 71% | 1 | $2,178 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.

## Marketing

Fonte: `market.md`, `pricing.md` e `founder/numbers.json`. Marketing do lançamento no Brasil (pt-br).

**Frase de posicionamento.** Para quem tem um pai ou avô que nunca vai sentar para escrever a própria vida:
uma pergunta por semana, que ele responde por um link no WhatsApp, e a família lê cada história. Você só paga
depois que ele responder três vezes.

**Primeiro público.** Carla, filha de 35 a 55 anos, renda média-alta, com pai ou mãe de 70 anos ou mais em outra
cidade, comprando presente de data (Dia dos Pais em agosto, Natal, aniversário de 70 ou 80 anos).

**Objeção que a mensagem responde primeiro.** "Ele não vai responder toda semana" (79 de 100 no painel). Toda
página de venda abre com o teste grátis de três respostas e não com o preço.

**Canais, do mais barato ao mais caro**
1. Busca por termos de presente e de problema, nas semanas anteriores às datas (SEO, `seo.md`).
2. Loop do leitor: cada história vai a 3 a 10 parentes com o convite "dê um livro destes". Sem conversão medida.
3. Comunidades de família e memória afetiva (Facebook e Instagram), com conteúdo, sem anúncio.
4. Indicação de quem já tem o livro: o link de convite do leitor.

**Orçamento.** Sem anúncio pago. Dinheiro só em domínio e infra; o custo de cada cliente é o tempo de quem
escreve as páginas.

**Números a vigiar:** contadores que respondem três vezes, pagamentos depois do teste, leitores que clicam em
"dê um livro destes" e viram teste.

## Not done yet

- Pricing: run /founder-pricing
- The offer: run /founder-offer
- Brand: run /founder-brand
- Operations: run /founder-ops
- Launch plan: run /founder-launch

_The panel is simulated buyers and the numbers are projections from your inputs. Confirm demand with real customers and costs with real quotes before you spend. Not financial, legal or tax advice._
