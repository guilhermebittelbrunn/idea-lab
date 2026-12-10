# Racha Casa (nome de trabalho) · Business plan

**Verdict: Not yet**

- ✓ Each casa pagante no mes earns $1.59 before fixed costs (91% contribution).
- ✓ Year 1 operating profit: $54.
- ✗ 0 of 100 simulated buyers buy (0%, the bar is 25%).

| key number | |
| --- | ---: |
| Price | $1.74 a casa pagante no mes |
| Profit margin at plan | 54% per casa pagante no mes |
| Break-even | 13 casa pagante no mess a day |
| Year 1 operating profit | $54 |
| Startup spend | $7 |
| Cash needed before it pays for itself | $65 |
| Startup money earned back | month 11 |
| Buyer panel | 0 buy · 100 pass |

## The idea

- What it is: app web em português para quem divide a casa: lança as contas fixas uma vez, o rateio se refaz todo mês e cada morador recebe o quanto deve com um Pix copia e cola pronto.
- Who it is for: dois públicos desde o início. Repúblicas e apartamentos divididos (estudantes e jovens adultos, 3 a 6 pessoas, rateio igual ou por quarto) e casais que moram juntos (2 pessoas, divisão proporcional à renda). Quem cria o grupo é quem faz as contas.
- What it sells, at what price: grátis para um grupo, com todos os recursos do mês corrente e lançamentos ilimitados. Plano da casa por volta de R$ 6,90 por mês, pago por um morador, com histórico completo, mais de um grupo, exportação e lembrete automático de cobrança.
- Where and how: online, no Brasil, em português. Grupo da casa com convite por link; contas fixas recorrentes e variáveis; rateio igual, por porcentagem ou proporcional à renda, com exceção por morador; fechamento do mês com o menor número de transferências; Pix copia e cola estático (BR Code) com a chave de quem recebe. Cada pessoa paga por fora, no app do banco. O produto não move dinheiro nem confirma o Pix. Primeiros clientes: quem cria o grupo e convida os outros moradores por link (o convite leva o produto a quem ainda não usa). Diferencial frente ao Splitwise: o Splitwise só registra e limita despesas novas por dia no plano grátis; aqui o Pix já sai pronto e não há limite.
- Budget and constraints: informado no dossiê: nada de serviço pago no idea-lab; stack do core (web responsivo, sem app nativo); MVP em até 3 semanas.

## Summary

**Ainda não (Not yet).** As contas fecham no papel, mas nenhum comprador simulado comprou: 0 de 100 no painel completo, contra um mínimo de 25%. O que precisa mudar é a prova de que alguém paga, e quem traz essa prova é uma pré-venda real (`founder-launch`), não outra rodada de painel.

### O que é

Um app web para quem divide casa no Brasil: o organizador lança as contas fixas uma vez, o rateio se refaz todo mês e cada morador recebe, por link, quanto deve e um Pix copia e cola pronto. O comprador é quem organiza uma casa de 3 a 6 pessoas e cansou de cobrar os outros.

### Os números

Plano Casa a R$ 9,90 (US$ 1,74) por mês, rachado no próprio rateio. Câmbio de R$ 5,68 por dólar ([`cfo-sources.md`](cfo-sources.md)).

- **Margem por casa pagante:** US$ 1,59 (R$ 9,05) por mês, 91%, depois da Stripe.
- **Ponto de equilíbrio:** 13 casas pagantes por mês, com custo fixo de US$ 21 (R$ 117), quase todo a Vercel Pro.
- **Ano 1:** lucro operacional de US$ 54 (R$ 307) sobre US$ 329 (R$ 1.871) de receita, numa rampa estimada de 1 a 32 casas. Com 20% menos casas, prejuízo de US$ 6 (R$ 35).

### Onde o painel e o conselho concordam

O conselho votou três "fund if" (média 4,7 de 10) e o painel recusou em bloco, mas pelos mesmos motivos: o Tricount é grátis e sem limite, a planilha e o WhatsApp já resolvem, e o app não confirma quem pagou (62 de 100 respostas). Discordam no peso: o conselho vê um produto simples que pode funcionar com um canal barato; o painel não vê razão para pagar.

### O maior risco

Ninguém pagar por um rateio que o grátis já faz. O plano Casa vende "marcar quem pagou" e o lembrete, mas a marcação é manual e o lembrete é uma mensagem de WhatsApp que o organizador já manda hoje.

### Para começar

US$ 65 (R$ 371) de caixa até o app se pagar, quase todo a Vercel Pro dos primeiros cinco meses.

### O que fazer esta semana

Uma landing com o plano Casa a R$ 9,90 e um botão de assinar com pré-venda, divulgada em grupos de república. Sem nenhuma casa pagando ali, a ideia não vira código.

Painel de compradores simulados e números projetados: clientes e orçamentos reais confirmam ou derrubam tudo isto. Não é aconselhamento financeiro, jurídico ou fiscal.

## What the board said

### Voto
3 FUND IF, 0 PASS, 0 FUND. Média 4,7 de 10 (Offers 4, Monopoly 4, Product 6).

### Riscos que mais de um membro levantou
1. **O Tricount é grátis, sem limite de despesas, e o Pix copia e cola é fácil de copiar** (Offers, Monopoly, Product). O diferencial é incremental, e nada impede um concorrente de ligar o Pix num release.
2. **O produto termina fora do app** (Offers, Monopoly, Product). Sem confirmação do Pix, o organizador continua cobrando no WhatsApp, que é a dor principal, e o grupo troca de app com uma mensagem.
3. **Dois públicos num MVP só** (Offers, Monopoly, Product). República e casal têm motivos diferentes para pagar, e o dossiê admite que no casal o plano pago pesa menos.
4. **O plano pago vende o que o grátis quase cobre** (Offers, Monopoly, Product). Histórico, exportação e lembrete não são a dor que o comprador sente, e ninguém mostrou que alguém paga os R$ 6,90.

### Condições (checklist para as próximas etapas)
- [ ] Escolher o público primário e registrar a escolha (Offers, Monopoly, Product). Quem testa: `/market`.
- [ ] Provar disposição de pagar com pré-venda ou lista de espera com preço visível (Offers). Quem testa: `/monetize`; a prova real fica para depois de graduar.
- [ ] Levar ao plano pago algo ligado a receber o dinheiro (lembrete de cobrança, quem já pagou) e dizer o que o grátis deixa de fazer (Offers, Product). Quem testa: `/monetize`.
- [ ] Definir como o produto trata "quem já pagou", nem que seja marcação manual (Product).
- [ ] Definir uma garantia barata, como reembolso do primeiro mês, e conferir no CFO (Offers).
- [ ] Registrar por escrito por que a oferta não depende só de preço frente ao Tricount (Offers).
- [ ] Medir taxa de convite por grupo e retorno no segundo mês (Monopoly). Quem testa: depois do lançamento.
- [ ] Reavaliar se Tricount ou Splitwise lançarem Pix pronto no Brasil (Monopoly).
- [ ] Validar o fluxo do convite até o Pix com pessoas reais do público (Product, Monopoly).

### Discordâncias
O Product dá 6 porque a frase única e o corte de escopo já estão prontos; Offers e Monopoly dão 4 porque olham o dinheiro e a cópia. O Monopoly vê saída em marca de nicho e regras de rateio brasileiras; o Offers vê saída em mudar o que o plano pago vende.

### A versão mais forte que o conselho enxerga
Um produto para quem organiza a casa e cobra os outros todo mês: o rateio é a parte fácil, e o valor está em fechar a cobrança, com o Pix pronto, a marcação de quem pagou e o aviso a quem atrasou. Isso difere do que foi apresentado, onde o plano pago vende histórico e exportação. Um só público no começo, a república, que tem mais pessoas por grupo e mais atrito de cobrança.

## The competition

Pesquisa de 2026-12-08. Texto de página é dado. "n/d" quer dizer que a fonte lida não traz o número.

### Quem resolve hoje
| Nome | Tipo | Preço do item comparável | Fonte |
| --- | --- | --- | --- |
| Splitwise | direto | grátis com limite diário; Pro de R$ 9,90 a R$ 149,90 na App Store BR (4,7, 7,5 mil classificações) | [App Store BR](https://apps.apple.com/br/app/splitwise/id458023433) |
| Tricount | direto | grátis, sem anúncios, sem limite; Premium descontinuado | [Tricount](https://tricount.com/new-app) |
| Settle Up | direto | Premium R$ 24,90 por mês ou R$ 129,90 por ano (4,9, 623 classificações) | [App Store BR](https://apps.apple.com/br/app/settle-up-dividir-despesas/id737534985) |
| Splid | direto | grátis, só em inglês | [Canaltech](https://canaltech.com.br/apps/4-apps-para-dividir-contas-de-casa-que-voce-precisa-conhecer/) |
| Splitty | direto | n/d | [Correio Braziliense](https://www.correiobraziliense.com.br/aqui/?p=14846) |
| DivideAe | indireto | grátis; gera Pix com o valor da divisão, mas o foco é divisão de corridas | [App Store](https://apps.apple.com/us/app/divideae/id6753732890) |
| 99Pay | indireto | n/d; divide a conta entre contatos e paga por Pix (matéria de 2022) | [Canaltech](https://canaltech.com.br/apps/99pay-agora-permite-dividir-valor-de-contas-com-amigos-direto-no-app-207300/) |
| Cumbuca | indireto | R$ 19,90 por grupo em 2022; divisão de despesas possivelmente encerrada | [Showmetech](https://www.showmetech.com.br/?p=466320) |
| Planilha | substituto | grátis | [Creditas](https://www.creditas.com/exponencial/planilha-de-gastos-calcular-despesas-da-casa/) |
| WhatsApp e Pix manual | substituto | grátis | [Nubank](https://blog.nubank.com.br/morar-junto/) |

Faixa de preço dos pagos: R$ 9,90 (Splitwise Pro, menor valor listado) a R$ 24,90 por mês (Settle Up). Mediana dos planos mensais identificados: n/d; só o Settle Up tem plano mensal claro.

### Mapa de posicionamento
Eixos: o app só registra ou ajuda a fechar o pagamento; serve a casa fixa ou a despesa pontual.
- Registra, despesa pontual e viagem: Splitwise, Tricount, Settle Up, Splid.
- Ajuda a pagar, despesa pontual: DivideAe (corridas), 99Pay (contatos).
- Registra, casa fixa: ninguém se apresenta assim; os apps listam "aluguel e contas fixas" como uso possível ([Correio Braziliense](https://www.correiobraziliense.com.br/aqui/?p=14846)).
- Ajuda a pagar, casa fixa e recorrente: vazio nas fontes lidas.

### Reclamações
Poucas fontes, todas finas (menos de três avaliações lidas por tema):
1. **Limite diário do plano grátis do Splitwise.** Uma avaliação de 2023 na App Store BR diz que o grátis "não permite que sejam incluídas mais que duas despesas por dia"; o guia da [Finny](https://getfinny.app/blog/splitwise-pricing-2026) (concorrente do segmento) fala em três a cinco e diz que o Splitwise nunca publicou o número. O mesmo guia diz que, numa casa estável com três ou quatro despesas por semana, a maioria nem percebe o limite.
2. **Preço do Pro.** Uma avaliação no Trustpilot chama o preço de "extorsivo" (resultado de busca, não li a página).
3. **Só registra.** O pagamento vai por fora, pelo Pix ([IONOS](https://www.ionos.com/pt-br/digitalguide/marketing-online/analise-web/melhores-apps-para-dividir-contas/)); um guia de rateio diz que o Splitwise exige manutenção manual.
Procurei Reclame Aqui e fóruns e não achei nada: sem fonte pública para isso.

### A brecha
Pix pronto num rateio de casa fixa, com contas recorrentes, fica sem dono nas fontes lidas. O DivideAe prova que gerar o Pix a partir do rateio é possível e acabou de aparecer (versões desde dezembro de 2025), só que para corridas. A brecha existe, é estreita e se fecha com uma atualização de qualquer concorrente.

### Ameaça
O Tricount, que já é grátis e sem limite, é quem copia mais rápido: a base instalada é dele e o BR Code estático é público e curto de gerar. O DivideAe, se ampliar de corridas para contas de casa.

## The buyer panel

**0 buy · 100 pass** (0% buy) out of 100 simulated buyers. Seed 233957, so the same cards can be dealt again.

These are simulated buyers, not customers. Use this to find objections and weak spots, then confirm the big ones with real people before you spend.

### By segment

| group | buyers | buy rate |
| --- | ---: | ---: |
| Jovem adulto dividindo apartamento | 40 | 0% |
| Casal que mora junto | 20 | 0% |
| Estudante em república | 40 | 0% |

### By buying behaviour

| group | buyers | buy rate |
| --- | ---: | ---: |
| Cobra no grupo | 15 | 0% |
| Só usa app grátis | 15 | 0% |
| Evita atrito | 10 | 0% |
| Paga na última hora | 20 | 0% |
| Fã de planilha | 15 | 0% |
| Quem faz a conta todo mês | 25 | 0% |

### By income

| group | buyers | buy rate |
| --- | ---: | ---: |
| $3,000 to $7,000 | 43 | 0% |
| $7,000 and up | 39 | 0% |
| under $3,000 | 18 | 0% |

### Why they pass

| reason | buyers | in their words |
| --- | ---: | --- |
| habit | 66 | "Eu já cobro todo mundo no grupo do WhatsApp e funciona. Meus colegas não vão entrar em mais um app só pra ver quanto devem, e eu não vou pagar pra ter lembrete se já mando mensagem de graça." (P001) · "Eu só uso app grátis e já uso Tricount nas viagens, então não pago assinatura de nada. A versão grátis até serve pra testar, mas pagar R$ 6,90 pra dividir conta de casal eu não pago." (P002) |
| need | 14 | "Na república a gente já resolve no grupo do WhatsApp e eu só pago quando me cobram. O app grátis eu até testava, mas pagar R$ 6,90 não faz sentido pra mim." (P005) · "Somos só eu e minha companheira, a gente divide aluguel e luz pelo Pix e resolve numa conversa. Pagar mensalidade por isso não faz sentido, o grátis já cobriria e eu nem precisaria dele." (P008) |
| trust | 10 | "O Pix copia e cola é legal, mas se o app não confirma quem pagou eu continuo cobrando no grupo, então não resolvo meu problema de verdade. Pagar R$ 6,90 por lembrete eu ainda ia ter que conferir no banco." (P004) · "Já faço a conta numa planilha e mando no grupo, e funciona. Não vou pagar R$ 6,90 por mês por isso, e o grátis eu só testaria se não pedisse Pix nem renda." (P010) |
| price | 10 | "Eu uso de graça, mas não pago assinatura por uma coisa que a casa usa uma vez por mês. Com R$ 3.000 por ano, R$ 6,90 todo mês pesa, e quem ia me pagar a minha parte do plano ainda é o mesmo que esquece o aluguel." (P007) · "Usaria o grátis na hora, porque cobrar no grupo é problema meu e o Pix pronto ajuda. Mas pagar assinatura por uma coisa que a gente usa uma vez por mês, com renda de 3 mil por ano, não rola." (P022) |

### Why they buy

| reason | buyers | in their words |
| --- | ---: | --- |

### What would flip a no

- Mandar o valor e o Pix direto pro grupo do WhatsApp, sem ninguém precisar entrar em nada, e mostrar quem já pagou.
- Se confirmasse sozinho quem pagou, sem eu ter que cobrar ninguém, e mesmo assim eu não pagaria mais que uns R$ 3.
- Se o lembrete de cobrança estivesse no grátis, ou se o app mostrasse quem já pagou sem eu precisar conferir um por um.
- Mostrar quem já pagou de forma automática, sem eu precisar conferir extrato.
- Se o app mostrasse quem já pagou e avisasse sozinho quem está devendo, sem eu precisar cobrar.
- Confirmar o pagamento automaticamente e avisar quem esqueceu, sem ninguém precisar instalar ou criar conta.
- O lembrete automático de cobrança no plano grátis, ou o app confirmar quem pagou.
- Se o app mostrasse quem já pagou, sem eu precisar conferir no banco.
- Os outros da república já usarem e me mandarem o link, sem eu precisar cadastrar nada sensível.
- Se o grátis cobrisse tudo que eu preciso e o pago fosse só para quem tem muita gente na casa, eu continuaria no grátis sem problema.
- Se o lembrete automático e a confirmação de quem pagou viessem no grátis, eu usaria sempre. Pagar, só se fosse bem baixo ou pago por pessoa só nos meses que eu precisar.
- Se o app confirmasse sozinho quem já pagou e mandasse a cobrança pelo WhatsApp, e o plano pago continuasse sendo o colega que paga.

100 buyers gave all four price answers. Run founder-pricing's van_westendorp.py on the answers folder.

## The numbers

Leitura do relatório abaixo. Os valores estão em dólar, convertidos de reais a R$ 5,68 por dólar (fechamento de 7 de dezembro de 2026); os reais vão entre parênteses aqui na nota. A unidade é uma casa pagante num mês e o arquivo usa `days_per_month: 1`, então onde o relatório diz "a day", leia "por mês". Mercado: Brasil, o único de lançamento.

- **A margem:** cada casa pagante deixa US$ 1,59 (R$ 9,05) dos US$ 1,74 (R$ 9,90), 91%, depois da taxa da Stripe. Com 32 casas pagantes no mês 12, a margem depois da infra é de 54%.
- **O câmbio piorou a conta.** A Vercel Pro custa US$ 20; a R$ 5,68 ela pesa R$ 114 por mês, contra R$ 100 na rodada anterior (R$ 5,01). O ponto de equilíbrio subiu de 12 para 13 casas e o ano 1 caiu de R$ 467 para US$ 54 (R$ 307).
- **A linha que manda:** o volume. Com 20% menos casas (`--volume 0.8`), o ano 1 vira prejuízo de US$ 6 (R$ 35); com metade, prejuízo de US$ 97 (R$ 548). A rampa é estimativa: o painel completo teve 0 compradores em 100.
- **Caixa:** US$ 65 (R$ 371) antes de se pagar, quase tudo a Vercel Pro dos primeiros cinco meses. O investimento volta no mês 11.
- **Três jeitos de melhorar a margem:** preço de R$ 12,90 (`--price 2.271`) leva o ano 1 a US$ 154 (R$ 873) e o equilíbrio a 10 casas, mas cada morador de uma casa de quatro pagaria R$ 3,23, acima da "pechincha" do painel; dividir a Vercel Pro com um segundo app do portfólio corta o custo fixo pela metade; vender a casa fora do Brasil a US$ 3,99 ou 2,99 € mais que dobra a receita por casa, mas sem o diferencial do Pix (ver `pricing.md`).
- **Condições do conselho sobre dinheiro:** a triagem pediu que a cobrança sustentasse margem com a infra do portfólio. Sustenta com 13 casas pagantes; o que não está provado é que 13 casas paguem.

Não é parecer contábil nem fiscal: um contador confere a estrutura (MEI ou ME), o imposto sobre a receita e a emissão de nota antes de cobrar.

---

## Unit economics: Racha Casa: plano da casa, R$ 9,90 por mes, em US$ a R$ 5,68, rachado no rateio

Every number below comes from the input file. Nothing is looked up or guessed.

### One casa pagante no mes

| line | per casa pagante no mes |
| --- | ---: |
| Price | $1.74 |
| Stripe cartao nacional (3,99% + R$ 0,39) | -$0.14 |
| Stripe Billing (0,7%) | -$0.01 |
| **Contribution** (what each casa pagante no mes leaves to pay the fixed costs) | **$1.59** (91%) |

### The margin that matters

Fixed costs: $21 a month (Vercel Pro (US$ 20) $20, Dominio .com.br (R$ 40 por ano / 12) $1, Firebase Spark $0, Resend gratis (3.000 e-mails/mes) $0).

- **Break-even: 13 casa pagante no mess a day.** Below that you lose money every month.
- **Profit margin at your plan** (32 a day): **54%** of every sale, after every cost.

### Year 1, month by month

| month | casa pagante no mess a day | revenue | profit | cumulative (after $7 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 1 | $2 | -$19 | -$26 |
| 2 | 3 | $5 | -$16 | -$42 |
| 3 | 5 | $9 | -$13 | -$54 |
| 4 | 8 | $14 | -$8 | -$62 |
| 5 | 11 | $19 | -$3 | -$65 |
| 6 | 14 | $24 | $2 | -$64 |
| 7 | 17 | $30 | $6 | -$57 |
| 8 | 20 | $35 | $11 | -$46 |
| 9 | 23 | $40 | $16 | -$30 |
| 10 | 26 | $45 | $21 | -$9 |
| 11 | 29 | $51 | $26 | $17 |
| 12 | 32 | $56 | $30 | $47 |

- **Year 1 operating profit: $54** on $329 of revenue.
- After the $7 startup spend: $47.
- Startup money earned back: month 11.
- Cash you need before it pays for itself: **$65**.

### What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 54% | 13 | $54 |
| Price -10% | 49% | 15 | $21 |
| Volume -20% | 45% | 13 | -$6 |
| Unit costs +15% | 53% | 14 | $50 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.

## Marketing

Resumo do que o [`seo.md`](../seo.md) detalha. Sem anúncio pago, porque o plano não tem verba e o CAC máximo é de R$ 27 por casa pagante.

### Posicionamento

Para quem organiza as contas de uma casa dividida com três ou mais pessoas e cansou de refazer o rateio e cobrar no grupo, o Racha Casa é o app que refaz o rateio todo mês e manda a cada morador o valor e o Pix copia e cola prontos, ao contrário do Tricount e da planilha, que calculam e deixam a cobrança com você.

Evidência: a objeção "o app não confirma quem pagou, então eu continuo cobrando" aparece em 62 das 100 respostas do painel completo; 56 pedem ver quem já pagou e 26 pedem lembrete ([`market.md`](../market.md)). O produto não confirma o Pix, então a mensagem trata da cobrança mais fácil, não de pagamento confirmado.

### Primeiro público

Quem monta a conta da casa em república ou apartamento com 3 a 6 pessoas (persona Bruna, 24). Casal fica fora da mensagem de lançamento.

### Canais

1. Link da casa enviado ao grupo de WhatsApp, com a página do morador sem cadastro (loop do produto).
2. Busca de cauda longa, por oito páginas e uma calculadora.
3. Comunidades de república e moradia estudantil, com ajuda e calculadora, sem link de venda.

Não faremos: anúncio pago, influenciador, loja de apps.

### Números

- CAC máximo: R$ 27 por casa pagante (3 meses de margem de R$ 9,05).
- Semanais: grupos criados, parcela vinda da página de um morador, casas pagantes por 100 grupos criados (abaixo de 2 depois de 200 grupos, a hipótese de preço está errada).

O calendário de 30 dias de lançamento e os dez ganchos não foram escritos: dependem do nome da `/brand` e de o produto existir.

## Not done yet

- Pricing: run /founder-pricing
- The offer: run /founder-offer
- Brand: run /founder-brand
- Operations: run /founder-ops
- Launch plan: run /founder-launch

_The panel is simulated buyers and the numbers are projections from your inputs. Confirm demand with real customers and costs with real quotes before you spend. Not financial, legal or tax advice._
