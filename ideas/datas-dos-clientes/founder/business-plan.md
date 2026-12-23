# Datas dos Clientes (nome de trabalho) · Business plan

**Verdict: Not yet**

- ✓ Each client-month earns $7.37 before fixed costs (87% contribution).
- ✓ Year 1 operating profit: $707.
- ✗ 2 of 50 simulated buyers buy (4%, the bar is 25%).

| key number | |
| --- | ---: |
| Price | $8.49 a client-month |
| Profit margin at plan | 71% per client-month |
| Break-even | 6 client-months a day |
| Year 1 operating profit | $707 |
| Startup spend | $15 |
| Cash needed before it pays for itself | $91 |
| Startup money earned back | month 7 |
| Buyer panel | 2 buy · 48 pass |

## The idea

- What it is: um serviço web que avisa sozinho o segurado de um corretor de seguros, 60, 30 e 7 dias antes do vencimento da apólice, com o logo do corretor e uma página por link sem login, e guarda o registro de cada aviso (data, hora, se o link foi aberto). O corretor também ganha a lista do dia, com um botão `wa.me` por segurado e a mensagem pronta, para mandar do próprio WhatsApp. Avisa também o aniversário do segurado.
- Who it is for: corretor de seguros pessoa física, autônomo, com 100 a 500 apólices ativas, sem sistema de gestão ou com um que só lista vencimentos. Quem paga é o corretor; quem recebe o aviso é o segurado.
- What it sells, at what price: assinatura de R$ 49 por mês (US$ 8,49) até 500 apólices; US$ 102 no primeiro ano. Cancela quando quiser.
- Where and how: online, em português do Brasil. Aquisição por comunidades e canais de corretores (grupo de WhatsApp do CQCS, sindicatos como o Sincor) e busca de cauda longa ("planilha de vencimento de apólice"). Entrega por e-mail e painel web; o corretor importa a planilha uma vez.
- Budget and constraints: MVP de 8,5 dias sobre o next-boilerplate (Next.js, Firebase, Stripe, Resend), sem anúncio pago, sem WhatsApp por API, sem integração com seguradora. Quem fundou não tem acesso a corretores.
- Concorrência já levantada: substitutos grátis são o Brevo (e-mail automático até 2.000 contatos) e o Agendor grátis (contatos e tarefas; e-mail com modelo só no Pro, R$ 59 por usuário). Sistemas de corretor: Segfy Gestão R$ 187/mês, Agger ONE R$ 198 por licença, SeguroLink R$ 105,76. Planilha com alerta e WhatsApp à mão. A Lei 14.430/22 inclui entre as atribuições do corretor a assistência ao segurado na renovação, com possível dever de indenizar por omissão.

## Summary

**Ainda não (Not yet).** O que precisa mudar é a compra: 2 dos 50 corretores simulados no Brasil comprariam (4%, com barra de 25%). A etapa que muda isso é o Mercado (`founder-consumer`), com corretores reais no lugar dos simulados.

O Constaviso avisa o segurado por e-mail 60, 30 e 7 dias antes de a apólice vencer e registra cada aviso. É para o corretor de seguros autônomo que controla os vencimentos na planilha e fala com o segurado pelo WhatsApp.

- **Números:** cada corretor deixa US$ 7,37 (R$ 42,52) por mês, 87% do preço. Seis pagantes cobrem os US$ 40 fixos. O ano 1 dá US$ 707 (R$ 4.079) de lucro operacional, se a rampa chegar a 30 pagantes.
- **Onde painel e conselho concordam:** o registro interessa, mas ninguém sabe se ele vale como prova.
- **Onde discordam:** o Offers quer testar R$ 79 a R$ 99; o painel acha caro demais acima de R$ 59.
- **Maior risco:** o corretor não pagar por um e-mail quando o segurado responde no WhatsApp. O teste é pedir pagamento adiantado a três corretores antes de construir.
- **Para começar:** US$ 91 (R$ 525) de caixa, sem contar o tempo de desenvolvimento.
- **Nesta semana:** conversar com 10 corretores que usam planilha e pedir pré-pagamento a quem se interessar.

O painel é de compradores simulados e os números são projeções; clientes e orçamentos reais precisam confirmá-los. Isto não é aconselhamento financeiro, jurídico ou tributário.

## What the board said

**Voto:** 3 investiriam com condições, nenhum não investiria. Média 4,3 de 10 (Offers 4, Monopoly 4, Product 5). Na versão anterior eram 2 com condições e 1 não.

### Riscos que mais de um membro levantou
1. **O registro como prova é uma suposição.** Nenhuma fonte diz que e-mail aberto vale como prova de assistência na renovação. Sem parecer, a promessa central é argumento de venda (os três).
2. **Sem acesso nem corretor pagante.** Quem fundou não chega aos corretores; o número de pagantes hoje é zero (Offers e Monopoly).
3. **Vantagem que se copia em semanas.** Segfy, Agger e Agendor já têm a base de apólices; o Brevo e o Agendor grátis cobrem o aviso (Offers e Monopoly).

### Condições (checklist)
- [ ] 10 corretores em conversa real e 3 com pré-pedido pago antes de construir (Offers, Monopoly, Product).
- [ ] Parecer curto de advogado ou entidade do setor sobre o valor do registro, ou deixar de vender como "prova" (os três).
- [ ] Cortar o aniversário do MVP e ficar com o aviso de renovação com registro (Product).
- [ ] Decidir o canal principal, e-mail ou WhatsApp, com corretores reais (Product).
- [ ] Provar a importação com 3 a 5 planilhas reais, sem ajuste manual (Product).
- [ ] Remetente e domínio autenticados, com teste de entrega em caixas reais (Product).
- [ ] Testar preço de R$ 79 a R$ 99 e uma garantia explícita (Offers).
- [ ] Parceiro de distribuição (Sincor, líder de grupo do CQCS) e teto de custo por cliente (Monopoly, Offers).
- [ ] Definir o que impede a cópia: histórico de avisos que o corretor perde ao sair (Monopoly).

### Onde discordam
O Offers acha o preço baixo e quer testar R$ 79 a R$ 99; o painel coloca R$ 49 já perto do "caro". O Product vê o foco como a melhoria principal; o Monopoly acha que o foco estreito não cria defesa. Nenhum acha o mercado pequeno demais.

### A versão mais forte
Só o aviso de renovação, com registro, importado uma vez da planilha, vendido como "aviso com comprovante" e não como "prova", para o corretor autônomo, depois de 3 pré-pedidos reais. É esta versão, sem o aniversário.

## The competition

Consultas em 2026-12-20. Detalhes e fontes em `competitors.csv`.

### Quem cobra pelo mesmo problema
- **Sistemas de gestão de corretora:** Segfy Gestão a R$ 187/mês (1 usuário), Agger ONE a R$ 198 por licença, SeguroLink a partir de R$ 105,76 com contrato de 12 meses ([Hackceleration](https://hackceleration.com/pt/labs/funcionalidades/sistema-gestao-corretora-seguros)). Cuidam de vencimento dentro de um sistema completo; o Segfy é o que se apresenta para corretor autônomo.
- **CRM:** Agendor, grátis até 3 usuários (contatos, tarefas e funil) e Pro a R$ 59 por usuário, onde entra o e-mail com modelo ([Agendor](https://agendor.com.br/planos-precos)). A página dele para corretoras diz que dispara automações de e-mail e WhatsApp a partir da data de renovação ([Agendor](https://www.agendor.com.br/clientes/sistema-crm-corretoras-seguros)).
- **WhatsApp por API:** blogs de SocialHub, AiSensy e Aurora Inbox vendem régua de aviso 30, 15 e 7 ou 60, 30 e 15 dias antes; pacotes de WhatsApp custam de R$ 305/mês ([RD Station](https://www.rdstation.com/marketing/mensagem-de-whatsapp/)). Caro para autônomo.

### O que resolve de graça
Brevo grátis (e-mail automático até 2.000 contatos, 300 por dia), Agendor grátis, planilha com alerta de vencimento ([Hashtag](https://www.hashtagtreinamentos.com/alerta-de-vencimento-no-excel)) e o WhatsApp à mão. 15 dos 20 compradores simulados já usam um deles.

### Do que reclamam
Não achei reclamação sobre preço ou complexidade dos sistemas com fonte. A Quiver tem nota 2,67 e 27 reclamações no Reclame Aqui, sem detalhe do motivo ([Reclame Aqui](https://www.reclameaqui.com.br/compare/quiver/)), o que não prova nada sobre o aviso de renovação. Marcar como tema fino.

### A lacuna
Nenhum concorrente que achei vende só o aviso de renovação com registro do que foi enviado. Os sistemas cobram de 2 a 4 vezes o preço proposto e trazem gestão que o autônomo talvez não queira. A lacuna existe, mas o painel mostra que quem está nela já usa planilha, Brevo ou WhatsApp e não vê o registro como prova.

### A ameaça
Segfy, Agger e Agendor guardam a base de apólices e podem pôr um registro de avisos num release. Copiável em semanas.

## The buyer panel

**2 buy · 48 pass** (4% buy) out of 50 simulated buyers. Seed 11, so the same cards can be dealt again.

These are simulated buyers, not customers. Use this to find objections and weak spots, then confirm the big ones with real people before you spend.

### By segment

| group | buyers | buy rate |
| --- | ---: | ---: |
| Corretor autônomo de seguros de saúde e vida com carteira recorrente | 15 | 7% |
| Corretor autônomo de seguros (auto, residencial, vida) sem sistema de gestão | 23 | 4% |
| Corretor autônomo que já usa um sistema de gestão ou CRM | 12 | 0% |

### By buying behaviour

| group | buyers | buy rate |
| --- | ---: | ---: |
| Preocupado com responsabilidade | 5 | 40%  (thin) |
| Controla vencimentos em planilha ou agenda | 13 | 0% |
| Segue indicação de colega | 7 | 0%  (thin) |
| Já usa sistema de gestão | 10 | 0% |
| Evita mensalidade | 7 | 0%  (thin) |
| Usa ferramenta grátis | 8 | 0% |

### By income

| group | buyers | buy rate |
| --- | ---: | ---: |
| $136,000 to $171,000 | 18 | 11% |
| $171,000 and up | 17 | 0% |
| under $136,000 | 15 | 0% |

### Why they pass

| reason | buyers | in their words |
| --- | ---: | --- |
| habit | 31 | "Minha planilha já funciona e eu mando o aviso no WhatsApp à mão. Pagar R$ 49 por mês para mandar e-mail que meu segurado não lê não resolve o que me falta." (P001) · "Já controlo os vencimentos na planilha e aviso no WhatsApp, é rápido. Pagar R$ 49 por mês para mandar e-mail que meu segurado nem lê não me convence." (P002) |
| price | 8 | "R$ 49 por mês é caro para uma coisa que eu resolvo em minutos por semana com planilha e WhatsApp. O registro do aviso me interessa por causa da responsabilidade, mas não o bastante para pagar todo mês sem ter visto funcionar." (P009) · "R$ 49 por mês é caro para uma coisa que eu resolvo em minutos por semana com a minha agenda e o WhatsApp. Já tem grátis e eu não vou pagar por mais um sistema só para avisar renovação." (P012) |
| trust | 7 | "Já uso CRM e monto meus avisos de graça com Brevo e Google Agenda. Não vou entregar a lista dos meus segurados, com telefone e e-mail, para uma marca que não conheço por causa de LGPD." (P015) · "Eu teria que subir a lista inteira dos meus segurados numa marca que não conheço, e isso é LGPD na minha cara. Hoje eu monto o aviso de graça com Brevo e Google Agenda, então não tenho pressa em pagar." (P019) |
| need | 2 | "Já pago meu sistema de gestão, que lista os vencimentos, e aviso no WhatsApp rapidinho. Pagar mais R$ 49 por uma coisa que já resolvo não faz sentido." (P005) · "Meu segurado responde no WhatsApp e não abre e-mail, então o aviso por e-mail não resolve o meu problema. Mensalidade só se pagar sozinha, e eu consigo gerar a lista de vencimentos na planilha que já tenho." (P018) |

### Why they buy

| reason | buyers | in their words |
| --- | ---: | --- |
| need | 1 | "Meu sistema só lista vencimento, não prova que eu avisei. Se um segurado reclamar que ninguém falou da renovação, ter data, hora e abertura do link me protege, e R$ 49 é pouco perto do risco." (P024) |
| trust | 1 | "Me preocupa ser responsabilizado por esquecer uma renovação, e o registro com data, hora e abertura do link é uma prova que eu não tenho hoje. Por R$ 49 por mês, é barato como seguro contra um processo." (P033) |

### What would flip a no

- O aviso sair direto no WhatsApp do segurado, sem eu clicar, e por uns R$ 29 por mês.
- Se algum colega do grupo de corretores me dissesse que usa e que renovou mais apólices por causa disso, eu testava um mês grátis.
- Provar que um segurado que recebeu o aviso renovou comigo mais do que antes, ou um teste grátis em que eu veja o registro funcionando com a minha própria planilha.
- Se isso viesse dentro do sistema que eu já uso, ou se o aviso saísse direto por WhatsApp sem eu precisar clicar, e o registro servisse de prova se o cliente reclamar.
- Se integrasse direto com o meu sistema de gestão, sem eu subir planilha, e o aviso automático fosse incluído sem custo extra.
- Ver outro corretor que eu conheço usando há meses, com política de dados clara, e um teste grátis com poucas apólices.
- Se o aviso saisse direto pelo WhatsApp do segurado, em meu nome, com o registro de entrega e leitura.
- Se fosse grátis ou uns R$ 15 por mês, ou se o registro de que avisei me salvasse numa reclamação de verdade.
- Um teste grátis de uns 60 dias com as minhas apólices e um preço perto de R$ 25, ou alguém me mostrar que o registro vale como prova numa reclamação.
- Um colega do grupo de corretores me mostrar que recuperou renovações com isso, e um teste grátis de um mês com a minha planilha.
- Se o aviso saísse direto pelo WhatsApp do segurado, em vez de e-mail, e outros corretores do grupo estivessem usando e recomendando.
- Se outros corretores do meu grupo de WhatsApp usassem e indicassem, e se o aviso saísse pelo WhatsApp em vez de e-mail.

Buyers say they would buy **1.0 times** in the first month on average.

50 buyers gave all four price answers. Run founder-pricing's van_westendorp.py on the answers folder.

## The numbers

Every number below comes from the input file. Nothing is looked up or guessed.

### Nota do CFO

Leitura: a unidade é um cliente pagante num mês. O script conta volume "por dia"; aqui `days_per_month` é 1, então "a day" na tabela quer dizer **clientes pagantes no mês**.

- **Margem:** cada corretor a R$ 49 (US$ 8,49) deixa US$ 7,37 depois de Stripe, imposto e envio, 87% do preço. Com 30 pagantes no mês 12, a margem depois dos custos fixos é 71%.
- **Ponto de equilíbrio:** 6 corretores pagantes cobrem os US$ 40 fixos (Vercel Pro e Resend Pro).
- **O que mais mexe no resultado:** a rampa de clientes. Volume 20% menor tira US$ 238 do lucro do ano 1; preço 10% menor tira US$ 137. A rampa supõe 30 pagantes em 12 meses, sem canal testado: com 4% de compra no painel, são uns 750 corretores alcançados.
- **Caixa:** US$ 91 antes de se pagar, recuperado no mês 7.
- **Três formas de melhorar a margem**, rodadas no script: plano anual pago à vista (uma taxa de cartão por ano no lugar de doze, e menos cancelamento); preço de R$ 79 (US$ 13,69), que o Offers do conselho pediu para testar, leva o lucro do ano 1 a US$ 1.544, mas fica acima do "caro demais" do painel (R$ 59); começar no plano grátis do Resend (3 mil e-mails por mês, 100 por dia) até uns 25 corretores, o que tira US$ 20 do fixo nos primeiros meses.
- **Condições do conselho:** o Offers pediu testar R$ 79 a R$ 99 e uma garantia. O painel não sustenta R$ 79; a garantia entra como teste grátis de 30 dias.

Os testes de preço com `--price` mantêm os custos variáveis em valor fixo; a taxa da Stripe e o imposto, que são percentuais, mudam um pouco com o preço. Imposto e enquadramento precisam ser conferidos por um contador antes de cobrar.

### One client-month

| line | per client-month |
| --- | ---: |
| Price | $8.49 |
| Stripe, cartão nacional 3,99% + R$ 0,39 sobre R$ 49 | -$0.41 |
| Stripe Billing 0,7% do volume de assinaturas | -$0.06 |
| Imposto Simples Nacional, estimativa de 6% da receita | -$0.51 |
| Resend, ~100 e-mails por corretor por mês acima da franquia (US$ 0,90 por mil) | -$0.09 |
| Firebase Blaze (Firestore e logo no Storage), estimativa | -$0.05 |
| **Contribution** (what each client-month leaves to pay the fixed costs) | **$7.37** (87%) |

### The margin that matters

Fixed costs: $40 a month (Vercel Pro (uso comercial e Cron) $20, Resend Pro (50 mil e-mails, sem limite diário) $20).

- **Break-even: 6 client-months a day.** Below that you lose money every month.
- **Profit margin at your plan** (30 a day): **71%** of every sale, after every cost.

### Year 1, month by month

| month | client-months a day | revenue | profit | cumulative (after $15 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | $0 | -$40 | -$55 |
| 2 | 2 | $17 | -$25 | -$80 |
| 3 | 4 | $34 | -$11 | -$91 |
| 4 | 6 | $51 | $4 | -$87 |
| 5 | 8 | $68 | $19 | -$68 |
| 6 | 11 | $93 | $41 | -$27 |
| 7 | 14 | $119 | $63 | $37 |
| 8 | 17 | $144 | $85 | $122 |
| 9 | 20 | $170 | $107 | $229 |
| 10 | 23 | $195 | $130 | $359 |
| 11 | 26 | $221 | $152 | $510 |
| 12 | 30 | $255 | $181 | $692 |

- **Year 1 operating profit: $707** on $1,367 of revenue.
- After the $15 startup spend: $692.
- Startup money earned back: month 7.
- Cash you need before it pays for itself: **$91**.

### What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 71% | 6 | $707 |
| Price -10% | 68% | 7 | $570 |
| Volume -20% | 67% | 6 | $469 |
| Unit costs +15% | 69% | 6 | $680 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.

## Marketing

Base: painel de 50 corretores do Brasil (`panel/results.md`), `competitors.md` e `numbers.json`. Sem anúncio pago. Consultas na web em 2026-12-22.

### Posicionamento

**Recomendado:**

> Para o corretor de seguros autônomo que controla vencimentos na planilha, Datas dos Clientes é o aviso de renovação que registra o que foi enviado, sem trocar a planilha por um sistema de gestão inteiro.

Sustentação: os dois compradores do painel (P024 e P033) compraram pelo registro; 31 dos 48 que não compraram citam o hábito da planilha e do WhatsApp; nenhum dos 12 com sistema de gestão compraria.

Outras duas versões testáveis:

1. "Saiba quem vence hoje e mande o aviso do seu WhatsApp em um toque." Ataca o hábito, mas promete o que a planilha com alerta quase faz.
2. "Nunca mais perca uma renovação." Genérica: o Agendor já diz "Nenhuma apólice vence sem o Agendor te avisar antes" ([Agendor](https://www.agendor.com.br/clientes/sistema-crm-corretoras-seguros), 2026-12-22).

Sem parecer, nenhuma peça diz que o registro serve de prova ou protege de multa.

### Primeiro público

Corretor pessoa física, 100 a 500 apólices, sem sistema de gestão, preocupado em responder por uma renovação esquecida (2 de 5 compraram; amostra pequena).

### Canais

| Canal | Por que | Custo | Como saber se funcionou |
| --- | --- | --- | --- |
| Conversa direta com corretores, um a um | Não há prova de pagamento; é o caminho para os 3 primeiros pilotos | Tempo | 3 pilotos com a própria planilha |
| Grupo Bom Dia Seguro (CQCS) | Mais de 4 mil profissionais em 2019; entra quem é cadastrado no CQCS e pede pelo Fale Conosco ([CQCS](https://cqcs.com.br/noticia/corretores-podem-participar-de-grupo-exclusivo-sobre-seguros-no-whatsapp/)) | Tempo. As regras do grupo não são públicas: perguntar antes se pode divulgar | Cadastros vindos do link do grupo |
| Busca de cauda longa | Termos do corretor têm página de fornecedor e notícia, sem um modelo pronto | Tempo; domínio | Impressões e cadastros por página |

Não entra agora: anúncio pago; Balcão de Negócios do Sincor-SP, que é para co-corretagem entre corretores e especialistas ([CQCS](https://cqcs.com.br/noticia/sincor-sp-apresenta-novidade-ao-mercado-para-ampliar-as-vendas-dos-corretores/), 2026-02-26) e não foi aberto a fornecedor de software; redes sociais próprias, sem audiência.

### Campanha de 30 dias (D = lançamento)

| Dia | Canal | O que sai |
| --- | --- | --- |
| D-14 | Conversa direta | Convite a 20 corretores: "me mostra como você controla vencimentos hoje" |
| D-10 | Site | Página da planilha de vencimentos com modelo para baixar |
| D-7 | Site | Página das mensagens de renovação prontas |
| D-5 | CQCS | Pedido de entrada no grupo e pergunta sobre as regras de divulgação |
| D-3 | Conversa direta | Piloto para quem respondeu: subir a planilha e ver a lista do dia |
| D | Grupos que permitirem | Gancho 1 e link do teste de 30 dias |
| D+3 | Site | Página sobre o que a lei pede na renovação |
| D+5 | Grupos | Modelo de planilha, sem venda |
| D+8 | Conversa direta | Retorno aos pilotos: o aviso foi aberto? o segurado respondeu? |
| D+10 | Grupos | Gancho 2 |
| D+13 | Site | Comparação com planilha e com o Agendor |
| D+16 | Conversa direta | Pedir a cada piloto a indicação de um colega |

Sem novidade para postar: contar o que um piloto pediu e o que mudou, com autorização e sem nome.

### Dez ganchos

| # | Gancho | Objeção que responde |
| --- | --- | --- |
| 1 | Sua planilha mostra quem vence. Ela mostra quem você já avisou? | Planilha basta |
| 2 | O aviso sai do seu WhatsApp, com a mensagem já escrita. | Segurado não abre e-mail |
| 3 | Teste 30 dias com as suas apólices. | Quero ver antes |
| 4 | Suba a planilha que você já usa. | Trabalho de cadastrar |
| 5 | 60, 30 e 7 dias antes, sem montar automação. | Faço no Brevo |
| 6 | Só renovação e aniversário. Sem aprender um sistema de corretora. | Sistema é demais |
| 7 | Data, hora e abertura de cada aviso, em um arquivo que você exporta. | Para que o registro |
| 8 | R$ 49 por mês, sem contrato anual obrigatório. | Preço |
| 9 | Apólice nova? Cadastre só ela. | Subir a planilha de novo |
| 10 | Seus segurados podem se descadastrar e pedir exclusão. | LGPD |

### Orçamento e números

- **Verba de mídia:** zero. Domínio, US$ 15 no primeiro ano (`numbers.json`).
- **CAC máximo:** US$ 44 (R$ 255) no mensal e US$ 37 (R$ 214) no anual, seis meses de margem (`cfo.md`, `cfo-anual.md`). Conta em `../seo.md`.
- **Oferta de lançamento:** 30 dias grátis no mensal (`../pricing.md`); sem prazo para acabar.
- **Três números por semana:** corretores contatados (mudar se menos de 10); cadastros com planilha importada (mudar se menos de 2); testes que viraram pagantes no dia 31 (mudar a oferta se menos de 1 em 4). São limites de trabalho, sem referência externa.

## Not done yet

- Pricing: run /founder-pricing
- The offer: run /founder-offer
- Brand: run /founder-brand
- Operations: run /founder-ops
- Launch plan: run /founder-launch

_The panel is simulated buyers and the numbers are projections from your inputs. Confirm demand with real customers and costs with real quotes before you spend. Not financial, legal or tax advice._
