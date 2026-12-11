# Mural Coletivo (nome de trabalho) · Business plan

**Verdict: Not yet**

- ✓ Each venda (mix: 75% mural avulso US$ 7, 20% pacote de 5 por US$ 25, 5% plano de equipe anual US$ 149) earns $16.84 before fixed costs (95% contribution).
- ✓ Year 1 operating profit: $2,856.
- ✗ 10 of 50 simulated buyers buy (20%, the bar is 25%).

| key number | |
| --- | ---: |
| Price | $17.70 a venda (mix: 75% mural avulso US$ 7, 20% pacote de 5 por US$ 25, 5% plano de equipe anual US$ 149) |
| Profit margin at plan | 87% per venda (mix: 75% mural avulso US$ 7, 20% pacote de 5 por US$ 25, 5% plano de equipe anual US$ 149) |
| Break-even | 1 venda (mix: 75% mural avulso US$ 7, 20% pacote de 5 por US$ 25, 5% plano de equipe anual US$ 149)s a day |
| Year 1 operating profit | $2,856 |
| Startup spend | $12 |
| Cash needed before it pays for itself | $12 |
| Startup money earned back | month 2 |
| Buyer panel | 10 buy · 40 pass |

## The idea

- What it is: mural digital em que várias pessoas deixam recado e foto para alguém (despedida, aniversário, promoção, licença, aposentadoria, luto), entregue de uma vez, numa data e hora marcadas, por e-mail com link para uma página que a pessoa guarda ou baixa em PDF. Para empresas, um plano de equipe cria sozinho o mural de aniversário e de tempo de casa de cada pessoa a partir de uma planilha.
- Who it is for: quem paga é o organizador avulso (colega, líder ou amigo que junta os recados) e o RH ou a liderança de empresas de 20 a 500 pessoas, em português (Brasil, Portugal) e espanhol (México, Espanha, Colômbia, Argentina, Chile) para lançar; inglês como expansão. Quem escreve e quem recebe não pagam.
- What it sells, at what price: grátis até 10 recados, só texto, com a marca do produto. Mural avulso com recados sem limite, fotos, PDF, tema e lembretes por cerca de R$ 19 (uns US$ 4), compra única por ocasião. Plano de equipe anual por R$ 590 (uns US$ 110) com murais sem limite e a automação de aniversários e tempos de casa. Em inglês, US$ 7 o avulso e US$ 149 o plano anual.
- Where and how: online. Canal do avulso é o loop do produto (cada mural é aberto por 10 a 50 pessoas, que veem "crie o seu" no fim da página) e busca orgânica por mensagem de despedida e cartão de despedida, em pt e es. Canal do RH: comunidades de gente e cultura no LinkedIn; a hipótese é que o organizador do avulso leve o produto ao RH. Pagamento pela Stripe (Pix, MB Way, cartão, OXXO).
- Budget and constraints: orçamento próximo de zero, app construído sobre o core do portfólio (login, cobrança, organizações, upload, e-mail), MVP em até 3 semanas. O diferencial é entrega agendada, revelação só na hora, lembrete e automação de datas; o mural em si tem substitutos grátis (WhatsApp, Canva, Padlet). Fora do MVP: vídeo, áudio, GIF, Slack, Teams, vaquinha, vale-presente, integração com sistema de RH. Dado pessoal de funcionário (nome, e-mail, dia e mês do aniversário, sem o ano) sob LGPD e GDPR.

## Summary

**O que é:** um cartão em grupo online. Quem organiza cria o mural, manda um link, cada colega escreve sem criar conta
e a pessoa homenageada recebe tudo de uma vez, na data marcada. O lançamento seria em inglês, nos EUA e no Canadá,
para quem organiza o cartão de despedida e de aniversário numa empresa de 50 a 200 pessoas sem ferramenta de
reconhecimento paga.

**Veredito do `compile.py`: Not yet.** Cada venda deixa US$ 16,84 (R$ 93) depois da Stripe e do custo de foto e
e-mail, o ponto de equilíbrio é de 2,5 vendas por mês e o ano 1 projeta US$ 2.856 (R$ 15.822) de lucro. O que falha é
o painel: 10 de 50 compradores simulados em inglês compram (20%), abaixo da barra de 25%. A barra não foi mexida.

**Onde o painel e o conselho concordam:** o mural avulso tem comprador e o plano de equipe não. No painel, 1 de 50
pagaria os US$ 149 por ano; 38 de 50 passam porque já fazem o cartão de graça no Slack, no Google Slides ou no Padlet.
O conselho (2 investiriam com condições, 1 não investiria) pediu prova de compra do RH antes de construir.

**Onde discordam:** o conselho de Ofertas quer o plano de equipe como motor da receita; o de Produto quer o avulso
primeiro e a automação depois. Os números do `cfo.md` dão razão ao segundo no volume e ao primeiro na receita: sem
plano de equipe, o ano 1 cai para US$ 721 (R$ 3.994).

**Maior risco:** a automação de aniversários, que era o diferencial do plano de equipe, já existe em apps do Slack
(HuddleCard, BirthdayBot) e no Gusto (`seo.md`). Sem ela, o produto disputa o avulso com Kudoboard e GroupGreeting
pelo preço.

**O que precisaria para começar:** US$ 12 de caixa (o domínio) e US$ 42 por mês de infra. Antes disso, um sinal real
de que People Ops paga o plano de equipe: dez inscrições numa lista de espera ou uma pré-venda paga.

**A coisa a fazer nesta semana:** nenhuma construção. Se a ideia voltar, o primeiro passo é conseguir esse sinal de
compra do plano de equipe com RH de verdade.

O painel é de compradores simulados e os números são projeções; clientes reais e cotações reais confirmam. Não é
orientação financeira, jurídica nem fiscal.

## What the board said

**Voto:** 3 FUND IF, nenhum PASS. Notas 4 (Offers), 3 (Monopoly) e 6 (Product), média 4,3.

### Riscos que mais de um membro levantou (primeiro)

1. **O plano de equipe é hipótese, e é ele que paga a conta.** Os três dizem que a ponte organizador → RH não tem evidência e que a venda de R$ 590 por ano tem comprador, ciclo e exigência de confiança diferentes do avulso de R$ 19 (Offers 2, Monopoly 3, Product 2).
2. **Sem fosso.** WhatsApp, Canva e Padlet são grátis, e a entrega agendada, o lembrete e a automação de datas se copiam em semanas. Nada acumula antes do primeiro uso (Offers 1, Monopoly 1).
3. **O avulso é barato e episódico.** Compra única de uns US$ 4, sem motivo para voltar (Offers 1, Monopoly 2).
4. **Entrega que falha em público.** E-mail agendado que cai em spam, horário errado, mural vazio ou recado ofensivo numa despedida ou num luto não se refaz (Product 3).
5. **O loop "crie o seu" é suposição.** Nenhum número de conversão (Offers, Monopoly).

### Condições, juntas

- [ ] Prova de pagamento antes de construir o plano de equipe: organizadores que pagam o avulso, ou RH em piloto pago (Offers, Monopoly, Product).
- [ ] Um começo estreito: uma ocasião com prazo duro (despedida) em um país (Offers, Monopoly).
- [ ] Medir a conversão do loop e do organizador para o RH com a primeira turma (Monopoly).
- [ ] Escrever e testar o fluxo de quem escreve: menos de um minuto, sem conta (Product).
- [ ] Testar entregas reais em Gmail, Outlook e provedores locais, com plano para falha (Product).
- [ ] Garantia no avulso e explicação clara de dados e LGPD/GDPR (Offers).
- [ ] Lançar o avulso primeiro e tratar o plano de equipe como segunda etapa (Product).
- [ ] Nomear um ativo que acumula: lista de datas, histórico de murais (Monopoly).

### Onde discordam

O Product (6) acha a experiência concreta e viável; o Monopoly (3) não vê vantagem durável. O Product quer o avulso primeiro; Offers e Monopoly querem o plano de equipe como motor de retenção. O `/market` precisa resolver essa disputa com o painel completo.

### A versão mais forte que o conselho vê

Um mural de despedida e de aniversário que chega no dia certo, vendido a quem organiza e em seguida ao RH que quer o ritual sem ter de lembrar. O que sustenta o negócio é a automação por planilha, não o mural, e só vale depois de provar que o RH paga.

## The competition

Consulta em 2026-12-10. Dados brutos em `research/competitors-raw.md` e `research/demand-raw.md`. G2, Capterra e Trustpilot devolveram 403 na leitura direta; notas e contagens vêm de resumos de busca. Preços vêm de snapshots e divergem entre fontes. "Não achei" é ausência na busca, não prova de que não existe.

### Quem resolve hoje

| Concorrente | Tipo | Preço do item comparável | Mercado e idioma | Avaliações |
| --- | --- | --- | --- | --- |
| Kudoboard | direto | US$ 6,99 a 19,99 por mural; Business US$ 299/ano (até 50); Pro US$ 449/ano | EUA, inglês; tradução só pelo navegador | ~1.015 G2 (4,8), ~707 Capterra (4,9) |
| GroupGreeting | direto | US$ 4,99 por cartão; planos de US$ 42 a 299/ano | EUA, inglês | 1.314 G2 (resumo de busca), 19 Capterra |
| Groupcards.io, GroupTogether | direto | US$ 4,99 e AUD 5,50 por cartão, com agendamento | inglês | sem dado |
| Group Card Creator | direto | grátis, sem cadastro | pt e es | sem dado |
| SendGift | direto | não verificado | es (Espanha) | sem dado |
| Padlet, Canva, WhatsApp | substitutos | grátis; Padlet grátis tem 3 murais | global, pt e es | Padlet ~338 G2 |
| Buk, Humand | indireto (RH) | preço não achado | es, América Latina | sem dado |
| Feedz | indireto (RH) | a partir de R$ 380/mês (agregador) | pt, Brasil | sem dado |
| Bonusly | indireto (RH) | US$ 1 a 3 por usuário/mês | inglês | sem dado |

Faixa do avulso: de grátis a US$ 19,99; mediana dos cartões pagos perto de US$ 5 a 7. Faixa do plano de equipe: US$ 299 a 449 por ano (Kudoboard), contra os R$ 590 (US$ 110) propostos.

### Quem cobra e em que mercado

Só há produto pago de mural de grupo em inglês. Em pt e es a primeira página é Canva e listas de frases (Pensador, Crehana). Dois pontos que a ideia original não tinha: o Group Card Creator já oferece cartão de grupo grátis sem cadastro em pt e es (o preço de qualquer plano dele não foi verificado), e Groupcards.io e GroupTogether já têm agendamento por preço de cartão avulso. O lançamento em pt e es não é um mercado sem ninguém; é um mercado sem concorrente pago conhecido, com um grátis por perto.

Meios de pagamento: nenhum concorrente mostrou Pix, MB Way ou OXXO.

### Reclamações

- Kudoboard: taxas que sobem com o número de contribuidores e com vale-presente, poucos modelos de fundo; valor pelo dinheiro 4,5 é a menor subnota (G2 e Software Advice, via resumo de busca).
- GroupGreeting: preço por cartão, impossibilidade de enviar a mais de uma pessoa, personalização demorada (G2, via resumo de busca).
- Tema fino: cada uma tem poucas citações e nenhuma foi lida direto na página de avaliações.

### O vazio

Nenhum concorrente coberto mostrou, juntos: criação automática do mural a partir de uma lista de datas, entrega a uma pessoa, revelação só na hora e PDF para guardar. O Kudoboard tem criação em massa e automação de marco só no Enterprise (acima de 500 funcionários). Entre 20 e 500 pessoas o vazio existe nos dados achados.

### Quem copia mais rápido

O Kudoboard, que já tem o recurso no plano mais alto e só precisaria descê-lo, traduzir e aceitar Pix. Depois Buk e Humand, que já têm o calendário de aniversários e a base de clientes. Isso é inferência, sem fonte direta.

## The buyer panel

**10 buy · 40 pass** (20% buy) out of 50 simulated buyers. Seed 687816, so the same cards can be dealt again.

These are simulated buyers, not customers. Use this to find objections and weak spots, then confirm the big ones with real people before you spend.

### By segment

| group | buyers | buy rate |
| --- | ---: | ---: |
| HR director, head of people or small company owner who controls the tool budget | 12 | 25% |
| Coworker or team lead who organizes the card | 20 | 20% |
| HR, People Ops or office coordinator at a 20 to 500 person company | 18 | 17% |

### By buying behaviour

| group | buyers | buy rate |
| --- | ---: | ---: |
| Culture first | 5 | 80%  (thin) |
| Last-minute organizer | 8 | 50% |
| Spreadsheet calendar keeper | 8 | 12% |
| Free tools first | 10 | 10% |
| Already pays for a recognition tool | 5 | 0%  (thin) |
| Quitter | 5 | 0%  (thin) |
| Privacy skeptic | 2 | 0%  (thin) |
| Procurement wary | 7 | 0%  (thin) |

### By income

| group | buyers | buy rate |
| --- | ---: | ---: |
| $109,000 and up | 17 | 24% |
| $79,000 to $109,000 | 18 | 22% |
| under $79,000 | 15 | 13% |

### Why they pass

| reason | buyers | in their words |
| --- | ---: | --- |
| habit | 23 | "We already have Bonusly and the HRIS celebrations, so a new tool for the same job needs a clear reason. The free board with 10 text notes covers a small farewell, and I would not pay $7 for a card the team fills in anyway." (P001) · "I already run birthdays and farewells from a sheet and a Slack channel, and a Slack thread or a Padlet gets a group card done for free. Paying per occasion for something my team does without thinking about it doesn't make sense to me." (P002) |
| trust | 10 | "I'm the one who would be on the hook if a note went out wrong. A link where anyone on the team writes anything, with a photo, and it all lands in one email to the person leaving is a risk I'd have to babysit, and I don't have time to babysit it." (P007) · "The card idea is fine, but I'd be uploading our employees' birthdays and emails to a site I've never heard of, and the team plan needs budget approval from my boss for $149 a year. I'd try the free board at the next farewell and see whether people actually write." (P009) |
| price | 5 | "Em um mês normal eu não pagaria os US$ 149 por ano. Um cartão de aniversário ou de despedida me custa dez minutos e nenhum dinheiro, e eu já tenho o hábito de fazer isso no grupo do RH. A parte de planilha que automatiza as datas me interessa, mas não o bastante para pagar por ela agora." (P003) · "I already have Bonusly and the HRIS sends a birthday reminder, so the value is mostly a nicer page. A group card takes me ten minutes in a shared doc, and I would not pay $149 a year to automate something that is already close to free for me." (P018) |
| need | 2 | "My HRIS and recognition tool already cover birthdays and anniversaries, so I don't see a gap for a group card tool. Any new vendor means a security review and budget approval, and I won't start that for a feature I can mostly get elsewhere." (P016) · "I organize the cards already and the company's HRIS or recognition tool handles birthdays and anniversaries. Another link to send around and another account to explain is more work, and I would probably let the occasion pass like I usually do." (P047) |

### Why they buy

| reason | buyers | in their words |
| --- | ---: | --- |
| convenience | 6 | "Once a year I end up running a farewell card the same afternoon someone gives notice. The free board covers a small team, but the $7 board is what I'd pay for when it's a big send-off with photos, and the reminder is the part that saves me from chasing people on Slack." (P010) · "I already run a birthday and anniversary sheet and send a generic message by hand, so a link that collects notes and delivers them on the right day would save me the chasing. For a farewell I would pay $7 to not be the one stuck collecting cards." (P019) |
| values | 2 | "Somebody on the team is leaving and I hate that the card ends up with three people signing it while everyone else forgets. For seven dollars I would rather pay than chase people for messages, so I would try a full board for the next farewell, but only after the free board shows that the link actually gets used." (P012) · "I organize the cards anyway, and a $7 full board with photos and a PDF to keep is a small cost to make someone's last day feel seen. I would start with the free board to see whether people write at all." (P050) |
| trust | 1 | "The next time someone leaves, I'll probably pay the $7 once because I'm already the one scrambling and it's cheaper than a gift card. I won't move the team to a new tool until I've seen it work on a real farewell." (P026) |
| need | 1 | "Someone leaves about every month or two and I end up chasing people for their messages. A link that anyone can use with no account, plus a reminder of who is missing, would save me that chasing, and US$ 7 for a farewell is small enough that I would not argue about it. I would start with the free board to see if people actually write." (P033) |

### What would flip a no

- If the team plan replaced the chasing, with the birthdays and start dates loaded once and the boards and invitations going out on their own, I would look at the $149 plan seriously.
- If the people I'm asked to send cards for would actually write a note with the same link, and the automated HR list removed the work of remembering dates, I'd test the Team plan on one year of birthdays.
- Ver em teste, com minha própria planilha de funcionários, que o convite sai sozinho na data certa e que ninguém precisa lembrar de nada, sem eu ter que cuidar de nada.
- If the reminders actually got people to write and I had a farewell coming up that the free board could not cover.
- If HR already sends me the birthdays and start dates and the board is created on its own, without me having to remember anything, so I don't have to chase people for notes.
- If our HR or People Ops lead already pays for it and it replaces the spreadsheet, the team plan would be worth a look.
- Moderation before delivery, with me approving the whole board before it goes out, plus a way to show it to the team first.
- If our current tool could not do photos or a card for someone leaving, and IT had already approved the vendor, I would pay the $7 for one occasion.
- A written data processing statement with a deletion date, plus a trial of the team plan on one real month of birthdays that shows people actually write.
- If the company's HR tool didn't handle farewells and I had to nag people for messages every time, paying once for a clean collection page with photos and a PDF might make sense.
- Every note and photo is held for my approval before the email goes out, with a clear record of who wrote what.
- A real farewell on the free board where most of the team writes without me nudging them, with the reminder doing the work. Then the Team plan's birthday automation at US$ 149 a year would look worth it.

Buyers say they would buy **1.0 times** in the first month on average.

50 buyers gave all four price answers. Run founder-pricing's van_westendorp.py on the answers folder.

## The offer

Montada a partir das objeções do painel em inglês (`panel/results.md`, 50 compradores) e do custo por venda do
`cfo.md`. O reteste com o painel rápido não rodou nesta etapa: o painel completo acabou de rodar no `/market`, e um
segundo painel simulado sobre a mesma oferta mediria o modelo de linguagem, não o comprador. A prova que falta é com
gente de verdade (veja "Pré-venda" no fim).

### Obstáculos do comprador, nas palavras do painel

| Momento | Obstáculo | Quantos no painel |
| --- | --- | ---: |
| Antes | Já faço de graça no Slack, Google Slides, Padlet ou Canva | 38 |
| Antes | Não subo nome, e-mail e aniversário de funcionário num fornecedor novo | 12 |
| Antes | A empresa já tem Bonusly ou HRIS com celebrações | 13 |
| Antes | Kudoboard e GroupGreeting são os nomes conhecidos | 8 |
| Antes | US$ 149 por ano precisa de aprovação da chefia | 5 |
| Durante | Os colegas não escrevem se eu não cobrar um por um | 7 |
| Durante | Um recado ofensivo ou uma foto errada sai em público, e a culpa é minha | 3 |
| Depois | Será que a entrega sai na hora certa e não cai no spam? | citado nas condições de "o que faria virar sim" |

### O que entra, e o que cada coisa responde

| Item | Responde a | Valor (1–5) | Custo (1–5) | Entra? |
| --- | --- | ---: | ---: | --- |
| Mural grátis de até 10 recados em texto | "Quero ver se o time escreve antes de pagar" (12 compradores) | 5 | 1 | Sim, plano Grátis |
| Lembrete só para quem ainda não escreveu | "Os colegas não escrevem sem cobrança" | 5 | 1 | Sim, no pago |
| Aprovar o mural inteiro antes da entrega | "Recado ofensivo em público" | 4 | 1 | Sim, em todos |
| Convidado escreve sem criar conta | "Mais uma conta para explicar" | 4 | 1 | Sim, em todos |
| Fotos, PDF para guardar, tema | O que separa o pago do grátis | 4 | 1 | Sim, no pago |
| Planilha mínima (nome, e-mail, dia e mês) e exclusão depois da entrega | "Não subo dado de funcionário" | 5 | 2 | Sim, no plano de equipe |
| Texto de tratamento de dados com prazo de exclusão | Mesma objeção; nove compradores mudariam de ideia com ele | 4 | 1 | Sim, na página de preços |
| Teste do plano de equipe com um mês de aniversários | "Quero ver funcionar com a minha planilha" | 4 | 2 | Sim, 30 dias sem cartão |
| Integração com Slack e Teams | Kudoboard só dá em Pro e Enterprise | 3 | 4 | Não: expansão |
| Vídeo e GIF | Pedido do rascunho | 2 | 5 | Não: fora do MVP |

### A oferta

- **Núcleo:** "Todo mundo assina, na hora certa, sem você cobrar ninguém." Um link que o time preenche, lembrete para
  quem falta e a entrega no dia e na hora marcados.
- **Bônus que matam objeção:** aprovação antes da entrega (o organizador vê tudo antes), escrever sem conta e o PDF
  para guardar.
- **Garantia:** se a entrega não sair na hora marcada por falha do produto, o mural volta como crédito. A garantia
  cobre falha do produto, não um time que não escreveu. Como volta em crédito e não em estorno, o custo é o de mais
  um mural (US$ 0,05 de foto e e-mail no `numbers.json`), sem taxa da Stripe.
- **Urgência:** nenhuma inventada. A ocasião já traz a data.
- **Nome da oferta:** Mural completo (avulso), Pacote de 5 e Plano de equipe.

### Equação de valor (antes, só o mural; depois, com a oferta)

| Elemento | Antes | Depois | O que mudou |
| --- | ---: | ---: | --- |
| Resultado que o comprador quer | 6 | 7 | Entrega na hora, com PDF |
| Chance de dar certo | 4 | 6 | Lembrete e aprovação antes da entrega |
| Tempo até o resultado | 6 | 7 | Mural criado em um minuto |
| Esforço | 4 | 7 | Ninguém cobra ninguém; no plano de equipe, ninguém lembra da data |

### Pré-venda

Antes de construir a criação automática por planilha, a página de preços mostra o plano de equipe com lista de
espera e pré-venda a US$ 149. Se em 60 dias de murais avulsos no ar ninguém entrar na lista, o plano de equipe sai
do MVP e a nota de Receita cai na Decisão.

## The numbers

Every number below comes from the input file. Nothing is looked up or guessed.


### Nota do CFO

- **Margem:** cada venda do mix (preço médio de US$ 17,70) deixa US$ 16,84 depois da Stripe e do custo de foto e e-mail. Com uma venda por dia, a margem de lucro é 87%.
- **O que mais mexe no resultado:** o volume, não o preço. Com 30% do volume do plano, o ano 1 ainda fecha com US$ 504 de lucro; com o preço 10% menor, US$ 2.502. O segundo fator é o mix: se ninguém comprar pacote nem plano de equipe e tudo for mural avulso de US$ 7, o ano 1 cai de US$ 2.856 para US$ 721 com o mesmo volume.
- **Caixa:** US$ 12 (o domínio). O custo fixo de US$ 42 por mês se paga com três vendas no mês.
- **Três jeitos de melhorar a margem:** (1) começar no Resend grátis e só subir para o Pro quando passar de 100 e-mails por dia, o que tira US$ 20 do custo fixo; (2) empurrar o pacote de 5 murais, que sobe o preço médio por venda; (3) cobrar o plano de equipe anual à vista, que já é o desenho, para pagar a taxa fixa da Stripe uma vez por ano.
- **Condições do conselho:** a margem positiva com a infra do portfólio está atendida. O comprador do plano de equipe continua sem prova (1 de 50 no painel em inglês), e é esse número que decide se o ano 1 fica perto de US$ 2.856 ou de US$ 721.

Não é orientação contábil nem fiscal: um contador confere imposto sobre venda nos EUA e no Canadá antes de a cobrança ir ao ar.

### One venda (mix: 75% mural avulso US$ 7, 20% pacote de 5 por US$ 25, 5% plano de equipe anual US$ 149)

| line | per venda (mix: 75% mural avulso US$ 7, 20% pacote de 5 por US$ 25, 5% plano de equipe anual US$ 149) |
| --- | ---: |
| Price | $17.70 |
| Stripe, cartão nos EUA (2,9% + US$ 0,30 ponderado pelo mix) | -$0.81 |
| Armazenamento de fotos e envio de e-mails por venda (estimativa) | -$0.05 |
| **Contribution** (what each venda (mix: 75% mural avulso US$ 7, 20% pacote de 5 por US$ 25, 5% plano de equipe anual US$ 149) leaves to pay the fixed costs) | **$16.84** (95%) |

### The margin that matters

Fixed costs: $42 a month (Vercel Pro $20, Resend Pro (o grátis trava em 100 e-mails por dia) $20, Firebase Blaze, Storage acima de 5 GB (estimativa) $1, Domínio .com, rateado por mês (estimativa) $1).

- **Break-even: 1 venda (mix: 75% mural avulso US$ 7, 20% pacote de 5 por US$ 25, 5% plano de equipe anual US$ 149)s a day.** Below that you lose money every month.
- **Profit margin at your plan** (1 a day): **87%** of every sale, after every cost.

### Year 1, month by month

| month | venda (mix: 75% mural avulso US$ 7, 20% pacote de 5 por US$ 25, 5% plano de equipe anual US$ 149)s a day | revenue | profit | cumulative (after $12 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | $53 | $9 | -$3 |
| 2 | 0 | $80 | $34 | $30 |
| 3 | 0 | $106 | $59 | $89 |
| 4 | 0 | $159 | $110 | $199 |
| 5 | 0 | $212 | $160 | $359 |
| 6 | 0 | $266 | $211 | $570 |
| 7 | 1 | $319 | $261 | $831 |
| 8 | 1 | $372 | $312 | $1,142 |
| 9 | 1 | $425 | $362 | $1,504 |
| 10 | 1 | $478 | $413 | $1,917 |
| 11 | 1 | $531 | $463 | $2,380 |
| 12 | 1 | $531 | $463 | $2,844 |

- **Year 1 operating profit: $2,856** on $3,531 of revenue.
- After the $12 startup spend: $2,844.
- Startup money earned back: month 2.
- Cash you need before it pays for itself: **$12**.

### What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 87% | 1 | $2,856 |
| Price -10% | 86% | 1 | $2,502 |
| Volume -20% | 85% | 1 | $2,184 |
| Unit costs +15% | 87% | 1 | $2,830 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.

## Marketing

Plano de aquisição sem anúncio pago, para o lançamento nos EUA e no Canadá, em inglês. Base: `founder/panel/results.md`,
`founder/competitors.md`, `founder/offer.md`, `pricing.md` e `founder/numbers.json`. Painel simulado é pesquisa, não
depoimento: nenhuma frase dele vai para anúncio ou página.

### Posicionamento

Três versões, no molde da skill:

1. Para quem organiza o cartão de despedida numa empresa de 50 a 200 pessoas, que cobra os colegas um por um e monta tudo
   num Google Slides, o Mural Coletivo é o cartão em grupo que cada pessoa assina no próprio link e que chega inteiro, na
   hora marcada, ao contrário do Kudoboard, que cobra por mural e esconde a automação no plano Enterprise.
2. Para o People Ops de uma empresa híbrida que mantém uma planilha de aniversários, é o cartão de aniversário que se
   cria sozinho uma semana antes, ao contrário de um aviso genérico no Slack.
3. Para o colega que vai organizar a despedida amanhã, é um link que se manda no grupo e que dispensa cobrar um por um.

**Recomendada: a 3 para o avulso e a 1 como frase de página.** O painel em inglês compra mais entre quem organiza de última
hora (8 compradores, 50%) e entre quem põe a cultura em primeiro (5, 80%, amostra pequena). A 2 depende do plano de equipe,
que teve 1 comprador em 50, e por isso só entra como pré-venda.

### Canais

| Canal | Por que serve a este comprador | Custo | Como saber que funcionou |
| --- | --- | --- | --- |
| Loop do mural ("Make your own" no fim da página de recado) | Cada mural é aberto por 10 a 50 pessoas, e quem recebe vira o próximo organizador | Zero de caixa | Murais novos criados por quem chegou por uma página de recado |
| Páginas de busca de cauda longa e de comparação | Quem pesquisa "group card for coworker leaving" já tem a dor e está perto de pagar | Tempo de escrita | Visitas de busca e murais criados a partir delas |
| Diretórios G2 e Capterra | Quem compara ferramentas de cartão de grupo olha os dois; Kudoboard tem mais de mil avaliações lá | Zero de caixa (listagem gratuita) | Avaliações próprias e visitas vindas do diretório |
| Loja de apps do Slack | Dana, a persona, vive no Slack; os apps de aniversário que existem lá (HuddleCard, BirthdayBot) mostram que a loja traz esse comprador | Tempo de integração, fora do MVP | Instalações |

O que não entra agora: anúncio pago (o CAC máximo do avulso, abaixo, é pequeno demais), feiras de RH (sem lista confirmada), cold
e-mail para RH (a objeção de dado de funcionário pesa mais com estranho) e Product Hunt (traz curiosos, não organizadores).

### Calendário de 30 dias

Datas relativas ao dia do lançamento (D). O dia de lançamento só existe depois da Decisão e da graduação.

| Dia | O que sai | Canal |
| --- | --- | --- |
| D−14 a D−8 | Publicar as páginas de despedida e de "what to write" com a copy do `seo.md`; página de preço com lista de espera da equipe | Site |
| D−7 | Texto de tratamento de dados e prazo de exclusão no ar (responde à objeção mais citada do plano de equipe) | Site |
| D−3 | Listagem no G2 e no Capterra com captura de tela do mural | Diretórios |
| D | Lançamento do plano grátis e do avulso de US$ 7 | Site |
| D+1 a D+7 | Mural de demonstração real (despedida fictícia da própria equipe) com link público, para o visitante testar sem conta | Site, loop |
| D+7 | Primeira página de comparação ("Kudoboard alternative") | Site |
| D+14 | Resposta a quem usou o grátis: e-mail com a pergunta "o time escreveu?" e o caminho para o avulso | E-mail |
| D+16 | Pré-venda do plano de equipe: número de inscrições na lista versus a meta de dez ou uma venda paga | Site |

Quando não houver novidade: um mural de exemplo novo por semana (aposentadoria, licença, promoção) como página indexável.

### Dez ganchos

Cada um responde a uma objeção do painel (contagem em `market.md`).

1. "Stop chasing coworkers one by one." (colegas não escrevem sem cobrança)
2. "One link. Everyone signs without an account." (fricção do convidado)
3. "It arrives all at once, on the day you pick." (entrega agendada, que o grátis do Slack não faz)
4. "Free for up to 10 notes. Try it before you pay." (12 compradores pediram teste grátis)
5. "No photos stuck in a Google Slides." (o que o organizador faz hoje)
6. "$7 a board. No $299 plan." (preço contra o Kudoboard Business)
7. "The reminder goes only to people who haven't written yet." (lembrete direcionado)
8. "You delete any note before the person sees it." (recado ofensivo)
9. "We keep a name, an email and a birthday day and month. We delete it after delivery." (dado de funcionário)
10. "Last-minute leaving party? Make the card tonight." (quem organiza de última hora)

### Orçamento e CAC máximo

Sem anúncio pago, o caixa de aquisição do lançamento é zero. O teto abaixo serve para julgar canal pago que apareça depois.

| | Avulso | Equipe anual |
| --- | ---: | ---: |
| Preço | US$ 7 | US$ 149 |
| Custo variável (Stripe 2,9% + US$ 0,30, mais US$ 0,05 de e-mail e foto) | US$ 0,55 | US$ 4,67 |
| Contribuição por venda | US$ 6,45 | US$ 144,33 |
| Contribuição no 1º ano | US$ 12,90 (dois murais, como no `pricing.md`) | US$ 144,33 |
| CAC máximo (um terço da contribuição do 1º ano) | US$ 4 | US$ 48 |

Contribuição média da venda no modelo misto: US$ 16,84 (`founder/cfo.md`). O um terço é uma regra minha, porque o app
tem custo fixo de US$ 42 por mês e nenhuma retenção medida. Os US$ 149 não têm comprador provado, então o teto da equipe é
teórico até a pré-venda mostrar um.

### Três números por semana

| Número | Nível que pede mudança |
| --- | --- |
| Murais criados por visitante de busca ou de diretório | Menos de 1 em 20 |
| Murais grátis que passam de 10 recados e viram compra | Menos de 1 em 10 (o painel deu 20%, teto) |
| Murais novos criados por quem chegou pelo "Make your own" | Zero em duas semanas: o loop não existe |

## Not done yet

- Pricing: run /founder-pricing
- Brand: run /founder-brand
- Operations: run /founder-ops
- Launch plan: run /founder-launch

_The panel is simulated buyers and the numbers are projections from your inputs. Confirm demand with real customers and costs with real quotes before you spend. Not financial, legal or tax advice._
