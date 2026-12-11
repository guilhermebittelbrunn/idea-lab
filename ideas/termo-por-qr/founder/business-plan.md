# Termo por QR (nome de trabalho) · Business plan

**Verdict: Not yet**

- ✓ Each client-month earns $5.75 before fixed costs (94% contribution).
- ✓ Year 1 operating profit: $746.
- ✗ 0 of 50 simulated buyers buy (0%, the bar is 25%).

| key number | |
| --- | ---: |
| Price | $6.15 a client-month |
| Profit margin at plan | 87% per client-month |
| Break-even | 7 client-months a day |
| Year 1 operating profit | $746 |
| Startup spend | $20 |
| Cash needed before it pays for itself | $88 |
| Startup money earned back | month 7 |
| Buyer panel | 0 buy · 50 pass |

## The idea

- What it is: app web em que o estúdio de tatuagem, piercing ou micropigmentação monta a ficha de consentimento e de saúde uma vez, cola um QR no balcão, e cada cliente a preenche e assina no próprio celular; o menor assina com o responsável; cada ficha guarda data, hora, IP e a versão do texto aceita, e o estúdio busca e exporta o arquivo do cliente quando a vigilância sanitária pede.
- Who it is for: dono de estúdio de tatuagem, piercing ou micropigmentação, ou tatuador que trabalha sozinho (97% dos estúdios abertos em 2022 eram MEI), com 30 a 300 clientes por mês. O cliente assina sem pagar e sem conta.
- What it sells, at what price: assinatura mensal por estúdio, cerca de R$ 49 por mês no Brasil (cerca de US$ 109 por ano); de US$ 19 a US$ 29 por mês em espanhol e inglês. Um plano por número de tatuadores fica para testar.
- Where and how: online, no Brasil primeiro, em português; espanhol (Espanha) e inglês como expansão; cobrança pela Stripe. Canal: associações de tatuadores (Tattoo do Bem, ATPB), convenções, a lista de documentos da vigilância sanitária, termos de cauda longa ("termo de consentimento tatuagem", "ficha de anamnese tatuagem"). Substitutos: papel, Google Forms, Jotform, e CRMs de estúdio (Tattoogenda, DUBHCORE; no inglês InkDesk, Tattoo Studio Pro, TatTool, Vagaro).
- Budget and constraints: MVP de 8 dias sobre o core (Next.js, Stripe, Firebase), sem tarefa agendada. Fora do MVP: agenda e CRM, livro de registro autenticado, certificado ICP-Brasil. Dados de saúde e de menores (LGPD arts. 5º e 14). O produto não promete proteção contra processo nem que a ficha digital substitui o livro que a vigilância exigir. Não está provado que o fiscal aceita a ficha digital (a Lei RJ 7.970/2018 fala em livro de papel autenticado).

## Summary

**Ainda não (Not yet).** O que precisa mudar: ninguém comprou no painel completo (0 de 50 compradores no Brasil, a barra é 25%), e a objeção que trava a compra é se a vigilância sanitária aceita a ficha digital. Nenhuma skill resolve isso. Só uma resposta escrita de uma vigilância e uma conversa com donos de estúdio de verdade.

Inkfirma (nome de trabalho Termo por QR) é a ficha de consentimento e de saúde que o cliente de um estúdio de tatuagem, piercing ou micropigmentação preenche e assina no próprio celular por um QR no balcão. O estúdio guarda e acha a ficha de cada cliente quando o fiscal pede. O comprador é o dono de estúdio com 2 a 6 profissionais, no Brasil.

Os três números, de `cfo.md`, com US$ 1 = R$ 5,6934 (PTAX de 04/12/2026):

- margem por cliente-mês de US$ 5,75 (R$ 32,74), 94% do preço médio de R$ 35;
- equilíbrio com 7 clientes pagantes, com US$ 40 por mês de custo fixo (Vercel Pro e Resend Pro);
- ano 1 com receita de US$ 1.310 (R$ 7.458) e lucro operacional de US$ 746 (R$ 4.247), de 1 a 40 clientes.

A conta fecha com poucos clientes. O que falta é a prova de que alguém paga.

**Onde o painel e o conselho concordam.** O risco é o mesmo: a Lei RJ 7.970/2018 fala em livro autenticado, e o dono teme que o app vire trabalho dobrado em cima do papel. No painel, 83 de 100 compradores citam essa dúvida e 99 de 100 dizem que só mudariam de ideia com a aceitação por escrito. **Onde discordam.** O conselho via o preço de R$ 49 como o problema menor; o painel o pôs no "caro demais", e o preço caiu para R$ 29 (Solo) e R$ 39 (Estúdio).

**Maior risco e o que fazer.** A vigilância exigir o papel. Antes de qualquer código, pedir por escrito à vigilância do Rio ou de São Paulo se a ficha assinada no celular, com PDF por cliente, atende à exigência.

**Para começar.** Caixa de US$ 88 (R$ 501) até o mês 7. O primeiro teste: dez donos de estúdio com equipe, numa capital com norma lida, com a oferta de 30 dias de teste.

**Nesta semana:** mandar a pergunta escrita à vigilância de uma capital.

Painel e conselho são simulados por modelo de linguagem, e os números são projeções. Não é orientação financeira, jurídica nem fiscal.

## What the board said

### Voto

2 "fund if" e 1 "pass". Nota média 4,3 (Offers 4, Monopoly 3, Product 6). Ninguém disse "fund" sem condição.

### Riscos que mais de um membro levantou

1. **O fiscal pode não aceitar a ficha digital.** Os três citam o mesmo ponto: a Lei RJ 7.970/2018 fala em livro autenticado, sem meio eletrônico, e o brief admite que a aceitação não está provada. Se o fiscal pede o livro, o produto vira trabalho duplicado em cima do papel.
2. **Pouca prova de dor e de pagamento.** Nenhuma reclamação de dono sobre o formulário grátis, nenhuma multa vista, 97% MEI e 0 de 20 compradores na versão anterior. Offers e Product pedem conversas com donos reais; Monopoly pede o mesmo para reabrir.
3. **Um CRM de estúdio já traz o termo.** InkDesk, Tattoo Studio Pro, TatTool e Vagaro cobram de US$ 23,99 a US$ 49 com agenda e termo digital. Offers e Monopoly veem o termo sozinho a R$ 49 como item contra pacote, e a cópia como questão de uma sprint.

### Condições (lista para as próximas etapas)

- [ ] Resposta por escrito de pelo menos uma vigilância (Rio ou São Paulo) sobre aceitar a ficha digital no lugar do papel ou do livro.
- [ ] De 10 donos de estúdio entrevistados, pelo menos 3 pagando ou reservando o preço.
- [ ] Um canal nomeado com custo por estúdio estimado.
- [ ] Uma frase que um dono repita sobre "por que não o CRM ou o Google Forms".
- [ ] Fluxo do menor desenhado de ponta a ponta, incluindo o responsável fora do balcão.
- [ ] Preço testado: R$ 49 contra uma faixa menor para o solo e um plano maior para estúdio com vários tatuadores; se o solo só paga abaixo de R$ 30, a conta não fecha.
- [ ] Uma garantia honesta (reembolso se o PDF for recusado, sem prometer isenção de culpa).
- [ ] Espanhol e inglês fora do MVP até o português provar a cobrança.

### Divergências

Product vê o corte de escopo e a versão presa ao texto como craft real (nota 6). Monopoly vê tudo como cópia fácil e sem fosso (nota 3, único "pass"). Offers fica no meio, preso à pergunta de "o fiscal aceita".

### A versão mais forte que o conselho enxerga

Uma ficha de consentimento sustentada por uma resposta escrita de uma vigilância sanitária, vendida em português a estúdios do Rio ou de São Paulo por um canal que já alcança (associação ou fornecedor), com a promessa honesta de "organização e arquivo", não de "conformidade". O que muda em relação ao pitch: a ideia deixa de depender do texto da lei e passa a depender de uma resposta que ainda não existe.

## The competition

Consultas de 2026-12-11. Preços vêm de listagens de terceiros (Capterra, GetApp, Vagaro) e podem estar desatualizados; a tabela completa, com link, está em [`competitors.csv`](competitors.csv). Não li avaliações de clientes: não achei reclamação pública sobre ficha de consentimento nestes produtos.

### Quem resolve hoje

| Tipo | Quem | Preço | Mercado |
| --- | --- | --- | --- |
| Substituto | Papel e prancheta | 0 | todos |
| Substituto | Google Forms, Tally, Jotform | 0 (Jotform grátis trava em 10 documentos assinados por mês) | todos |
| Substituto | Fichas prontas no Hotmart | pagamento único | Brasil |
| Direto | InkDesk | a partir de US$ 35 por mês | inglês |
| Direto | Tattoo Studio Pro | de US$ 29 a US$ 239 por mês | inglês |
| Direto | TatTool | a partir de US$ 49 por mês | inglês |
| Indireto | Vagaro | a partir de US$ 23,99 por mês | inglês |
| Direto | Clic2Sign, Tattoo Studio System | €29 e €20 por mês | Espanha |
| Direto | Tattoogenda, DUBHCORE | não achado | Brasil |

Faixa de preço dos softwares com termo digital incluído: de US$ 23,99 a US$ 49 por mês; mediana perto de US$ 35.

### Mapa de posicionamento

Dois eixos: o quanto o produto faz além da ficha (agenda, CRM, pagamento) e o quanto cobra por mês.

- Muito além da ficha e US$ 30 a US$ 50: InkDesk, TatTool, Vagaro, Tattoo Studio Pro.
- Só ficha e grátis: papel, Google Forms, Jotform (até 10 por mês).
- Só ficha e R$ 49 (cerca de US$ 9 por mês): o Termo por QR, sozinho nessa célula, e a célula pode estar vazia por falta de comprador.

### O que os clientes reclamam

Nada achado. Não encontrei queixa de tatuador ou dono de estúdio sobre ficha em papel nem sobre o formulário grátis; é um buraco da pesquisa, não prova de satisfação.

### A lacuna

Em português não achei produto pago de ficha de consentimento para estúdio com preço aberto; o que aparece são modelos para baixar e CRMs sem preço publicado. O que o CRM em inglês não faz: idioma, preço em reais e a ficha como produto principal. A lacuna é real, mas é de idioma e de preço, não de função, e não mostra que o dono paga.

### A ameaça

Quem copia mais rápido: um CRM de estúdio brasileiro (Tattoogenda, DUBHCORE) que adicione a ficha por QR, ou o InkDesk com tela traduzida. O arquivo de fichas que se acumula no produto é o único freio, e a exportação em PDF o enfraquece.

### Mercados

Os produtos de estúdio com termo incluído estão em inglês e na Espanha; no Brasil só achei CRMs sem preço. Nenhum dos que li atua em português com ficha da vigilância sanitária brasileira.

## The buyer panel

**0 buy · 50 pass** (0% buy) out of 50 simulated buyers. Seed 20261211, so the same cards can be dealt again.

These are simulated buyers, not customers. Use this to find objections and weak spots, then confirm the big ones with real people before you spend.

### By segment

| group | buyers | buy rate |
| --- | ---: | ---: |
| Tatuador solo, MEI, trabalha sozinho ou aluga cadeira | 23 | 0% |
| Dono de estúdio de tatuagem com 2 a 6 tatuadores | 17 | 0% |
| Perfurador de piercing ou micropigmentadora, em estúdio próprio ou alugado | 10 | 0% |

### By buying behaviour

| group | buyers | buy rate |
| --- | ---: | ---: |
| Nunca foi fiscalizado e deixa para depois | 9 | 0% |
| Usa Google Forms ou um formulário grátis | 7 | 0%  (thin) |
| Desconfiado de app novo com dado de cliente | 4 | 0%  (thin) |
| Usa ficha em papel | 13 | 0% |
| Segue o que a vigilância ou a associação mandar | 5 | 0%  (thin) |
| Conta cada real do MEI | 6 | 0%  (thin) |
| Já usa agenda ou CRM com ficha | 6 | 0%  (thin) |

### By income

| group | buyers | buy rate |
| --- | ---: | ---: |
| under $5,000 | 12 | 0% |
| $5,000 to $8,000 | 17 | 0% |
| $8,000 and up | 21 | 0% |

### Why they pass

| reason | buyers | in their words |
| --- | ---: | --- |
| trust | 16 | "Meu sistema de agenda já tem ficha digital, e não passo ficha de cliente, com dado de saúde e de menor, para um app que eu não conheço. Antes de pagar qualquer coisa eu precisaria ver de onde vem esse servidor e quem responde pelos dados." (P003) · "Eu nao passo dado de saude e de menor para um app que eu nao conheco. Com R$ 49 por mês, e com o meu faturamento de MEI, eu ainda ficaria sem saber se a vigilancia da minha cidade aceita ficha digital." (P009) |
| need | 15 | "Nunca fui fiscalizada e nunca vi fiscal aparecer no estúdio, então ficha digital não resolve nada que me incomode hoje. Já tenho a agenda com a ficha, e pagar R$ 49 por mês para ter outra coisa no balcão não faz sentido pra mim." (P001) · "Nunca fui fiscalizado e sempre deixo a ficha para depois. Se eu nem sei se a vigilância vai cobrar, pagar R$ 49 por mês por uma coisa que talvez não preciso ainda me parece dinheiro jogado fora." (P007) |
| habit | 13 | "Já tenho um formulário grátis no Google Forms que faz o que eu preciso para a anamnese. Pagar R$ 49 por mês por algo que já resolvo de graça não faz sentido para quem trabalha sozinho e ganha pouco." (P002) · "Minha ficha em papel já funciona e o cliente assina na prancheta. Pagar R$ 49 por mês para mudar o balcão inteiro, sem saber se a vigilância da minha cidade aceita ficha digital, não faz sentido para mim agora." (P004) |
| price | 6 | "Ficha em papel e Google Forms grátis já resolvem, e nunca tive problema com isso. R$ 49 todo mês é dinheiro que sai do meu bolso para guardar fichas que ninguém abre; não vejo o que eu ganho de volta." (P006) · "R$ 49 por mês é muito para quem tatua sozinho e é MEI. Minha ficha em papel já funciona, não me custa nada, e eu pago imposto e contador sem sobrar folga para mais uma mensalidade." (P013) |

### Why they buy

| reason | buyers | in their words |
| --- | ---: | --- |

### What would flip a no

- Uma lista da minha prefeitura dizendo que a vigilância aceita essa ficha no lugar do livro, e um preço bem menor.
- Se a vigilância da minha cidade confirmar por escrito que aceita a ficha digital e tiver um período de teste grátis para eu ver se compensa.
- A vigilância da minha cidade aceitar a ficha por escrito e a empresa mostrar, em contrato, onde os dados ficam e quem responde por eles.
- A vigilância sanitária da minha cidade dizer por escrito que aceita a ficha digital desse jeito.
- A vigilância da minha cidade passar a exigir ou aceitar por escrito a ficha digital com esse tipo de registro.
- A vigilância da minha cidade aceitar a ficha digital por escrito, e eu tiver um problema com cliente que a ficha de papel não resolveu.
- Se a vigilância da minha cidade aceitar a ficha digital por escrito e isso me dispensar do papel.
- A vigilância da minha cidade confirmar por escrito que aceita essa ficha, e a minha agenda atual não guardar o PDF de cada cliente com data e IP.
- Ver por escrito que a vigilancia da minha cidade aceita a ficha digital e que a empresa segue a LGPD como operadora, com os dados guardados no Brasil.
- A vigilância da minha cidade confirmar por escrito que aceita ficha digital desse jeito, e o app mostrar um contrato de tratamento de dados que eu consiga ler.
- A vigilância da minha cidade aceitar a ficha digital no lugar da de papel, e eu ver que o cliente assina sem fricção no balcão.
- Uma confirmação por escrito da vigilância sanitária da minha cidade de que aceita ficha digital com assinatura no celular.

50 buyers gave all four price answers. Run founder-pricing's van_westendorp.py on the answers folder.

## The numbers

### Nota do CFO (Brasil, lançamento)

Os números abaixo saem do `numbers.json`. A unidade é um cliente pagante num mês; como `days_per_month` vale 1, onde
o relatório diz "a day" leia "por mês". O preço é a média de 60% no plano Estúdio (R$ 39) e 40% no Solo (R$ 29),
R$ 35 ou US$ 6,15.

- **Margem:** cada cliente-mês deixa US$ 5,75 (94%) depois da Stripe e do Firebase. Com 100 estúdios pagando, a
  margem é de 87%.
- **O que mais pesa:** o ritmo de entrada de clientes. Com metade do ritmo previsto (`--volume 0.5`), o ano 1 cai
  de US$ 746 para US$ 133 e o dinheiro inicial só volta no mês 11. O preço pesa menos: com 10% a menos, o ano 1
  fica em US$ 615.
- **Caixa:** US$ 88 antes de se pagar (US$ 139 com metade do ritmo). O equilíbrio é de 7 clientes pagantes.
- **Três jeitos de melhorar a margem:** (1) todo cliente no plano Estúdio (US$ 6,85): ano 1 de US$ 895, mais
  US$ 149; (2) trocar o Resend Pro pelo plano grátis enquanto a cópia ao cliente cabe em 3.000 e-mails: menos
  US$ 20 por mês de custo fixo, equilíbrio em 4 clientes; (3) plano anual com dois meses de desconto, que
  antecipa o caixa sem mudar a margem.
- **Condições do conselho (`board.md`):** a de preço foi testada: o Solo fecha a R$ 29 (todo cliente no Solo, ano 1
  de US$ 520, dinheiro de volta no mês 8), então "se o solo só paga abaixo de R$ 30, a conta não fecha" não se
  confirma com estes custos. A de 3 em 10 donos pagando ou reservando segue aberta; ela não sai de conta.

Isto não é aconselhamento financeiro, contábil ou fiscal. Um contador deve conferir o regime (MEI ou Simples), o
imposto sobre a receita e a taxa da Stripe antes de qualquer dinheiro entrar.

## Unit economics: Termo por QR, Brasil (lançamento). Valores em US$; câmbio PTAX de 04/12/2026, US$ 1 = R$ 5,6934

Every number below comes from the input file. Nothing is looked up or guessed.

### One client-month

| line | per client-month |
| --- | ---: |
| Price | $6.15 |
| Stripe, cartão nacional: 3,99% + R$ 0,50 sobre R$ 35 (R$ 1,90) | -$0.33 |
| Stripe Billing: 0,7% sobre R$ 35 (R$ 0,25) | -$0.04 |
| Firebase Blaze: Firestore e Storage de ~120 fichas em PDF por mês (estimativa) | -$0.02 |
| **Contribution** (what each client-month leaves to pay the fixed costs) | **$5.75** (94%) |

### The margin that matters

Fixed costs: $40 a month (Vercel Pro (uso comercial) $20, Resend Pro (cópia da ficha ao cliente passa do limite grátis de 3.000 e-mails) $20).

- **Break-even: 7 client-months a day.** Below that you lose money every month.
- **Profit margin at your plan** (100 a day): **87%** of every sale, after every cost.

### Year 1, month by month

| month | client-months a day | revenue | profit | cumulative (after $20 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 1 | $6 | -$34 | -$54 |
| 2 | 3 | $18 | -$23 | -$77 |
| 3 | 5 | $31 | -$11 | -$88 |
| 4 | 8 | $49 | $6 | -$82 |
| 5 | 11 | $68 | $23 | -$59 |
| 6 | 14 | $86 | $41 | -$18 |
| 7 | 18 | $111 | $64 | $45 |
| 8 | 22 | $135 | $87 | $132 |
| 9 | 26 | $160 | $110 | $241 |
| 10 | 30 | $184 | $133 | $374 |
| 11 | 35 | $215 | $161 | $535 |
| 12 | 40 | $246 | $190 | $726 |

- **Year 1 operating profit: $746** on $1,310 of revenue.
- After the $20 startup spend: $726.
- Startup money earned back: month 7.
- Cash you need before it pays for itself: **$88**.

### What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 87% | 7 | $746 |
| Price -10% | 86% | 8 | $615 |
| Volume -20% | 85% | 7 | $500 |
| Unit costs +15% | 86% | 8 | $733 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.

## Marketing

Plano de aquisição sem anúncio pago, feito sobre o painel completo (`panel/results.md`), os concorrentes
(`competitors.md`), os planos de `pricing.md` e os números de `numbers.json`. Nenhum dado aqui vem de cliente real:
o produto não está no ar e o painel é simulado.

### Posicionamento

Para o dono de estúdio com equipe de 2 a 6 profissionais, que guarda a ficha de cada cliente em papel e precisa
achá-la quando a vigilância pede, o Termo por QR é a ficha de consentimento assinada no celular que fica
arquivada por cliente, com o texto exato que ele leu, ao contrário do papel e do Google Forms, que não provam qual
versão foi aceita.

Três versões consideradas:

1. **Arquivo para o fiscal** (recomendada): "A ficha de cada cliente, achada em segundos quando o fiscal pedir."
   Apoio: a exigência da vigilância é o gatilho de compra do único comprador do painel rápido e a objeção que
   99 de 100 compradores do painel completo repetem.
2. **Fim da prancheta:** "O QR no balcão tira a prancheta." Apoio: só 8 de 100 compradores objetam ao QR, mas
   ninguém citou a prancheta como dor.
3. **Menor de idade sem erro:** "A autorização do responsável no mesmo registro." Apoio: 22 de 100 citam o
   responsável ausente. Serve de página própria, não de promessa principal.

Limite de texto: nenhuma frase diz que a vigilância aceita a ficha digital nem que o produto protege de processo
(política, seção 8). A promessa é guardar e achar.

### Canais

| Canal | Por que serve a este comprador | Custo | Como saber que funcionou |
| --- | --- | --- | --- |
| Busca de cauda longa por tipo de documento | O dono procura "termo de consentimento tatuagem" quando o alvará vence; a primeira página é de modelos de formulário, sem produto de estúdio | Horas de escrita | Páginas de modelo na primeira página em 3 meses; cadastros vindos delas |
| Modelo gratuito com selo e QR de demonstração | O dono baixa o modelo, vê o produto no mesmo lugar | Horas de escrita | Taxa de modelo baixado que abre o teste |
| Instagram do estúdio (conteúdo de bastidor da ficha) | O dono de estúdio vive no Instagram; é por onde o cliente chega a ele | Tempo | Mensagens diretas pedindo o teste |
| Associações e convenções (Tattoo do Bem, Associação dos Tatuadores e Perfuradores do Brasil) | Concentram donos num lugar; sem número de membros achado | Contato a frio por e-mail | Respostas e indicações |
| Loop do produto: rodapé "feito com Termo por QR" na página da ficha | Cada cliente do estúdio vê a página; alguns são tatuadores | Zero | Cadastros com origem na página |

Fora por enquanto: anúncio pago (o CAC máximo é pequeno e o painel não mostrou compra), influenciador, TikTok.

### Calendário de 30 dias

Lançamento = dia 0, depois de a Telas e a Decisão aprovarem. Antes disso, nada vai ao ar.

| Dia | Canal | O que sai |
| --- | --- | --- |
| -14 a -8 | Site | Páginas de modelo (termo de tatuagem, anamnese, piercing menor) no ar, sem produto vendido |
| -7 | Instagram | Post: o que a vigilância de uma cidade pede na ficha, com a fonte |
| -3 | E-mail | Contato a duas associações com o modelo gratuito |
| 0 | Site e Instagram | Abre o teste de 30 dias dos planos Solo e Estúdio |
| 3 | Instagram | Vídeo curto: a ficha do menor com o responsável por link |
| 7 | Instagram | Post de bastidor: a placa do QR impressa no balcão |
| 10 | E-mail | Segundo contato às associações, com a página de comparação com o Google Forms |
| 14 | Site | Guia: documentos do alvará sanitário por estado |
| 21 | Instagram | Post: busca da ficha de um cliente em segundos |
| 30 | Interno | Conta de cadastros, testes e pagantes por canal |

### Dez ganchos

1. "A vigilância pediu a ficha de um cliente de 2 anos atrás. Você acha em quanto tempo?" (objeção: arquivo)
2. "O menor assina com o responsável sem o responsável estar no estúdio." (responsável ausente, 22 de 100)
3. "Qual texto o cliente leu? A ficha de papel não diz." (versão do texto)
4. "O Google Forms coleta o aceite. Ele guarda a versão do texto, o IP e o PDF por cliente?" (substituto grátis, 43 de 100)
5. "Placa do QR para imprimir, pronta em PDF." (cliente não escaneia, 8 de 100: modo tablet junto)
6. "Seu cliente não precisa de app nem de conta." (fricção)
7. "Dado de saúde separado e opcional na ficha." (LGPD, 23 de 100)
8. "A ficha em PDF para imprimir, caso a sua vigilância exija papel." (83 de 100 duvidam da aceitação digital)
9. "Solo R$ 29. Estúdio R$ 39. 30 dias sem cobrança." (preço)
10. "Saia quando quiser: exporte tudo." (confiança em dado)

### Orçamento

Zero em mídia paga. O custo é o tempo de escrita das páginas e do contato com as associações.

### CAC máximo

Em `seo.md`, seção "CAC máximo".

### Três números por semana

| Número | Nível que pede mudança |
| --- | --- |
| Visitas às páginas de modelo | Zero nas semanas 4 a 8 depois de indexar: revisar título e intenção |
| Teste aberto por modelo baixado | Abaixo de 5%: trocar a chamada do modelo |
| Teste que vira pagante | Abaixo de 10%: o problema é o produto ou a confiança, não o canal |

Os níveis são chute de partida, sem benchmark de fonte pública; ajustam-se com a primeira semana de dados reais.

## Not done yet

- Pricing: run /founder-pricing
- The offer: run /founder-offer
- Brand: run /founder-brand
- Operations: run /founder-ops
- Launch plan: run /founder-launch

_The panel is simulated buyers and the numbers are projections from your inputs. Confirm demand with real customers and costs with real quotes before you spend. Not financial, legal or tax advice._
