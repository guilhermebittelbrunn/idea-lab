# Lista de presentes de casamento com Pix direto, sem taxa · Business plan

**Verdict: Not yet**

- ✓ Each casal earns $15.84 before fixed costs (91% contribution).
- ✓ Year 1 operating profit: $4,827.
- ✗ 19 of 100 simulated buyers buy (19%, the bar is 25%).

| key number | |
| --- | ---: |
| Price | $17.37 a casal |
| Profit margin at plan | 89% per casal |
| Break-even | 1 casals a day |
| Year 1 operating profit | $4,827 |
| Startup spend | $60 |
| Cash needed before it pays for itself | $60 |
| Startup money earned back | month 2 |
| Buyer panel | 19 buy · 81 pass |

## The idea

- What it is: site de casamento com lista de presentes simbólicos em que cada presente é um Pix direto na conta dos noivos (QR Code e Pix copia e cola estáticos com o valor preenchido), sem taxa por presente e sem prazo de saque. O dinheiro não passa pelo produto.
- Who it is for: casais no Brasil que vão casar nos próximos 12 meses, cerimônia de porte pequeno a médio, que querem receber presentes em dinheiro. Quem paga é o casal; o convidado escolhe e paga o presente sem pagar nada ao produto.
- What it sells, at what price: site do casal (nome, data, local, história, fotos) em endereço do produto, lista de presentes com valor, foto e cotas, recado do convidado, painel para o casal marcar os Pix recebidos e ver quem deu o quê, e RSVP simples. R$ 99 uma vez, válido até 3 meses após o casamento. Fica de fora: lista vinculada a lojas, cartão, convite impresso, domínio próprio.
- Where and how: online, Brasil, português. Aquisição por SEO ("lista de presentes de casamento", "Pix de casamento") e pelo próprio site, que os convidados veem (podem ser noivos no futuro). Hoje o casal usa iCasei (taxa até 3,69%), Casar.com e Lejour (3,89%), Quero de Casamento (Magalu, grátis) ou põe a chave Pix no convite.
- Budget and constraints: MVP em até 3 semanas sobre o core (web, Stripe para cobrar o casal, CRUD, página pública). Sem intermediar dinheiro, sem licença de pagamento. Confirmação do Pix é manual pelo casal.

## Summary

**Veredito do plano: Not yet.** Os números de unidade fecham, mas só 19 de 100 compradores simulados compram, abaixo
da barra de 25% do `compile.py`. O que precisa mudar é a prova de que casais pagam: uma pré-venda real
(`founder-launch`) com prova social, que é a objeção que mais derrubou compras no painel.

O Cotamor é um site de casamento com lista de presentes em que cada presente é um Pix direto na chave do casal,
gerado como BR Code estático. Quem paga é o casal brasileiro de planilha que compara a taxa dos sites de lista:
R$ 99 (US$ 17,37) uma vez, contra 3% a 3,89% de cada presente na iCasei, Casar.com e Lejour.

### Os três números

- **Margem por venda:** US$ 15,84 (R$ 90,25), 91%, depois de Stripe, imposto e armazenamento.
- **Ponto de equilíbrio:** 1,4 casal por mês; o custo fixo de US$ 21,46 (R$ 122) é quase todo a Vercel Pro.
- **Ano 1:** US$ 4.827 (R$ 27,5 mil) de lucro operacional, numa rampa de 3 a 60 casais por mês que ainda é
  estimativa.

### Onde painel e conselho concordam

O conselho deu 3 FUND IF, média 4,7 de 10, e o painel completo comprou 19%. Os dois apontam os mesmos riscos: a
diferença contra o grátis é só de preço, a marca é nova (35 das 81 recusas citam confiança) e a baixa de cada Pix
é manual. O painel acrescenta o que o conselho não viu: o grupo "Planilha e pesquisa" compra 50%, e é nele que o
produto se sustenta.

### Maior risco

Volume. O canal é SEO de cauda longa e o rodapé "feito com Cotamor", nenhum dos dois provado. A resposta é a
oferta de abertura (50 casais publicam de graça em troca de depoimento) e a pré-venda antes de construir.

### Para começar

US$ 60 (R$ 340): domínio e um teste de pré-venda com anúncio pequeno.

### O que fazer esta semana

Publicar uma página de pré-venda a R$ 99 contra R$ 129 e falar com cinco a dez casais do nicho de planilha.

O painel é de compradores simulados e os números são projeções; clientes reais e cotações reais é que os
confirmam. Não é orientação financeira, jurídica nem fiscal.

## What the board said

**Voto:** 3 FUND IF, 0 PASS. Nota média 4,7/10 (Offers 5, Monopoly 3, Product 6).

### Riscos levantados por mais de um membro
- **Só preço.** A diferença para o grátis (Quero de Casamento, chave Pix no convite) e para o plano básico do iCasei é a ausência de taxa. Sem outro motivo para pagar R$ 99, vira commodity (Offers, Monopoly).
- **Cópia fácil.** Página pública, CRUD e QR Code estático: o iCasei ou o Magalu zeram a taxa em semanas (Monopoly) e o casal não vê prova social (Offers).
- **Baixa manual do Pix.** O casal confere o extrato e marca cada presente; se esquece, o painel mente (Offers, Product).

### Condições (checklist para as próximas etapas)
- [ ] Pré-venda ou lista de espera a R$ 99 com casais reais antes do build completo (Offers, Monopoly).
- [ ] Mostrar a economia em reais contra a taxa dos concorrentes, com calculadora (Offers).
- [ ] Um diferencial além do preço: fluxo de baixa do Pix claro e tema de site bonito (Offers, Product).
- [ ] Definir o fluxo "Pix recebido" antes de codar: convidado avisa, casal confirma com um toque (Product).
- [ ] Cortar RSVP se atrasar o acabamento do site e da lista (Product).
- [ ] Deixar o casal ver o site pronto antes de pagar (Product).
- [ ] Garantia de reembolso se a lista não receber presente (Offers).
- [ ] Nicho inicial estreito e canal além do SEO geral; CAC bem abaixo de R$ 99 (Monopoly).

### A versão mais forte que o conselho vê
Um produto pequeno de portfólio, não uma empresa com fosso: site bonito, lista e painel de agradecimento, com a conta da economia na cara, a baixa do Pix em um toque e o casal vendo tudo pronto antes de pagar. Isso é mais estreito que o "site completo de casamento" do pitch.

## The competition

Consultado em 2026-12-08. Tudo de fonte pública; onde o preço veio de comparador ou cupom, está dito. A tabela completa está em `competitors.csv`.

### Quem cobra e quanto
| Quem | Cobra | Fonte |
| --- | --- | --- |
| iCasei | até 3,69% por presente; Basic grátis; Classic e Black pagos (cupons citam 6x R$ 13,32 e 6x R$ 24,98, não confirmados no site) | [App Store](https://apps.apple.com/app/id555672320), [cupons](https://thiagorodrigo.com.br/cupom-desconto-icasei/) |
| Casar.com | 3,89% por presente; a taxa efetiva passou de 20% num caso, com "pagamento facilitado" e "cartões inclusos" ligados | [Reclame Aqui](https://www.reclameaqui.com.br/empresa/casar-com/lista-reclamacoes/) |
| Lejour | 3,89% por presente; saque no Pix em 3 dias úteis, cartão em até 15; ativo 90 dias após o casamento | [Fast Shop](https://site.fastshop.com.br/lista-de-casamento), [Casamentos.com.br](https://www.casamentos.com.br/artigos/celebre-o-amor-e-simplifique-a-lista-de-casamento-com-a-lejour--c11364) |
| Festeggiare | 3%, repassável ao convidado; saque grátis; Pix liberado após compensação | [central de ajuda](https://intercom.help/festeggiare/pt-BR/articles/8755004-como-funciona-taxas-e-forma-de-pagamento) |
| Zankyou | 3,75% segundo comparador, tabela truncada | [my-best](https://br.my-best.com/20640) |

### Quem não cobra, e o que isso custa ao casal
- **Quero de Casamento (Magalu):** grátis, mas a lista vira crédito no cartão do Magalu, com validade de 12 meses; sacar ou usar fora da loja pode ter taxa ([Magalu](https://www.magazineluiza.com.br/blog-da-lu/c/af/dfes/lista-de-presente-de-casamento/8506/), [Reclame Aqui](https://www.reclameaqui.com.br/magazine-luiza-loja-online/lista-de-casamento-quero-de-casamento_IeKHItjovrJ-gsbf/)).
- **Araujo:** sem taxa, mas o presente vira saldo na loja ([Araujo](https://araujo.com.br/blog/lista-de-presentes-por-que-criar/)).
- **Chave Pix no convite:** grátis (pessoa física não paga tarifa de Pix), mas sem lista, sem foto e sem controle de quem deu o quê ([Nubank](https://blog.nubank.com.br/lista-de-casamento-como-criar/)).
- **WithJoy:** lista em dinheiro sem taxa da plataforma, voltado a Portugal ([WithJoy](https://withjoy.com/cash-fund-registry/?l=pt-PT)).

Não achei site brasileiro com Pix direto na conta do casal, sem taxa e com cobrança única. A busca "lista de presentes casamento Pix sem taxa" só trouxe páginas de pagamento avulsas do Asaas (gateway) e guias que mandam pôr a chave no convite.

### Do que os clientes reclamam
- **Taxa efetiva maior que a anunciada** (Casar.com): [valor recebido diferente do exibido](https://www.reclameaqui.com.br/casar-com/empresa-cobra-taxas-abusivas-e-editado-pelo-reclame-aqui-clientes-prejudicando-o-valor-de-presentes_rw4XxeW-Z9B6DyTz/), [cobrança abusiva](https://www.reclameaqui.com.br/casar-com/cobranca-abusiva-e-propaganda-enganosa-na-lista-de-presentes-online_vgT2BrPluk6lDAJb/).
- **Cartão impresso descontado do presente do convidado** (iCasei): [reclamação](https://www.reclameaqui.com.br/i-casei/icasei-cobranca-indevida-por-cartoes-impressos-e-solicitacao-de-liberacao-de-saldo_0uyfFdco1DVUyw3_/). Confirma a queixa do card.
- **Demora para liberar o saldo** (iCasei): [reclamação de 2026](https://www.reclameaqui.com.br/i-casei/demora-na-liberacao-de-creditos-de-presentes-e-altas-taxas-em-site-de-casamento_4abhK6gOzwFlYjsr/). Confirma a segunda queixa do card.
- Os dois líderes têm boa reputação no atendimento (iCasei RA1000, nota 9,3; Casar.com "Ótimo", 8,5): a reclamação se concentra na lista, não no suporte.

### A brecha
O espaço vazio é "lista com Pix direto, sem taxa, cobrança única". Os dois substitutos que ocupam esse espaço são grátis: a chave no convite e o Quero de Casamento. O produto só ganha do primeiro por ter lista e painel, e do segundo por pagar em dinheiro de verdade. Contra o plano Basic do iCasei, a conta só fecha a partir de cerca de R$ 2.700 em presentes (R$ 99 ÷ 3,69%).

## The buyer panel

**19 buy · 81 pass** (19% buy) out of 100 simulated buyers. Seed 225481, so the same cards can be dealt again.

These are simulated buyers, not customers. Use this to find objections and weak spots, then confirm the big ones with real people before you spend.

### By segment

| group | buyers | buy rate |
| --- | ---: | ---: |
| Casal de renda alta, casamento grande | 20 | 25% |
| Casal de renda média, casamento de porte médio | 45 | 18% |
| Casal de renda média-baixa, casamento enxuto | 35 | 17% |

### By buying behaviour

| group | buyers | buy rate |
| --- | ---: | ---: |
| Planilha e pesquisa | 20 | 50% |
| Segue a assessora | 15 | 27% |
| Quer tudo num lugar só | 15 | 27% |
| Resolve no Pix do convite | 20 | 5% |
| Desconfia de site novo | 15 | 0% |
| Quer o grátis | 15 | 0% |

### By income

| group | buyers | buy rate |
| --- | ---: | ---: |
| $12,000 and up | 40 | 25% |
| under $7,000 | 31 | 19% |
| $7,000 to $12,000 | 29 | 10% |

### Why they pass

| reason | buyers | in their words |
| --- | ---: | --- |
| trust | 35 | "Não conheço essa marca e nunca vi um casal usando. Pedir para a família entrar num site que eu não conheço, para dar Pix, é um risco que eu não quero assumir por R$ 99." (P003) · "Não conheço essa marca e nunca vi um casal usando. Pago R$ 99 para confiar que o dinheiro dos convidados vai chegar até nós, e ainda tenho que conferir cada Pix no meu banco. Para quem faz a conta em reais, uma chave Pix e uma planilha resolvem de graça." (P006) |
| price | 29 | "R$ 99 só se paga se a lista for grande. A minha é pequena, e não sei se a economia de taxa compensa o valor. Antes de pagar, quero entender quanto eu realmente economizo." (P004) · "Eu faço a conta antes de qualquer coisa. Sem taxa por presente é bom, mas R$ 99 fixos só compensam se a gente receber muitos presentes; com uma lista de 30 ou 40 itens, uma plataforma que cobra 5% por presente sairia mais barato. Não consigo ver o ganho sem números concretos." (P012) |
| habit | 11 | "A gente já resolve isso com a chave Pix no convite ou no grupo do WhatsApp e funciona. Pagar R$ 99 para ter um site que eu nem sei se os convidados vão usar não me parece necessário." (P001) · "Já tenho um jeito grátis e funciona: a chave Pix no convite ou no grupo do WhatsApp. Não vejo motivo para pagar R$ 99 por um site só para receber o mesmo Pix." (P002) |
| need | 4 | "Eu consigo fazer isso de graça: é só mandar minha chave Pix no convite do casamento. Pagar R$ 99 para ter um site só para isso não me convence, ainda mais porque eu ainda ia ter que conferir cada Pix no extrato e marcar um por um." (P007) · "A gente já resolve com a chave Pix no convite ou no grupo do WhatsApp, e nossos convidados pagam sem problema. Pagar R$ 99 para montar um site e uma lista não me parece necessário para receber os presentes em dinheiro." (P015) |
| convenience | 2 | "Pra mim já resolve botar a chave Pix no convite ou no grupo do WhatsApp, de graça. Pagar R$ 99 por um site para fazer o que eu já faço não faz sentido pra gente, ainda mais com o orçamento apertado do casamento." (P022) · "A gente já tem o Quero de Casamento no plano grátis, com site, convite e lista. Esse aqui cobre só site e lista de presentes, e eu quero tudo num lugar só, incluindo fornecedores, e ele não tem isso." (P056) |

### Why they buy

| reason | buyers | in their words |
| --- | ---: | --- |
| price | 11 | "Comparo a taxa de cada site antes de escolher, e aqui o dinheiro vai direto para a nossa conta e sem taxa por presente. R$ 99 uma vez, até 3 meses depois do casamento, cabe no orçamento e eu consigo fazer a conta em reais." (P005) · "R$ 99 uma vez e sem taxa por presente é muito menos do que a lista do site de casamento cobra. Compro, mas só se ficar claro que o dinheiro cai direto na minha conta." (P009) |
| convenience | 6 | "A gente vai casar e não quer ficar cobrando presente de cada convidado nem pedindo conta de Pix pelo WhatsApp. Se tem site, lista e RSVP num lugar só, pago os R$ 99 sem pensar muito, desde que eu veja o site montado antes." (P026) · "A gente já tem a planilha de convidados e de gastos, e ela está espalhada. Se o site reúne convite, lista, RSVP e os presentes em Pix num lugar só, eu pago os R$ 99 uma vez e paro de correr atrás de tudo." (P034) |
| need | 2 | "Quero o dinheiro do presente direto na conta e não ficar com panela repetida. Se o site for simples de montar e eu puder ver antes de pagar, R$ 99 uma vez me parece aceitável pelo que resolve." (P038) · "A gente já tá montando a planilha de convidados e de gastos, e cada presente em dinheiro que cai direto na conta ajuda a pagar o casamento. Pagar R$ 99 uma vez e não ter taxa por presente faz sentido comparado ao que a lista de loja cobra." (P083) |

### What would flip a no

- Ver um casamento de conhecido em que os convidados pagaram pelo site de verdade e o painel mostrou quem deu o quê sem trabalho extra.
- Se a lista com cotas e a confirmação de presença fizessem falta de verdade, e o grátis não desse conta disso.
- A cerimonialista ou o buffet indicarem a marca e eu ver um casal real que já recebeu os Pix por ali.
- Ter uma versão grátis até certo número de presentes, ou a certeza de que a lista vai passar de 100 presentes.
- Ver casais reais que já receberam presentes por essa lista, com depoimentos e tempo de mercado, e poder testar o site antes de pagar.
- Se a cerimonialista do meu buffet indicasse e já viesse com confirmação automática dos Pix, sem eu ter que marcar nada na mão.
- Ver depoimentos de casais reais que receberam o dinheiro pela plataforma, com a empresa identificada, e poder publicar um site de teste sem pagar.
- Ver avaliações de casais que já usaram de verdade, com CNPJ e atendimento identificados, e poder testar o site antes de pagar.
- Ver outros casais de verdade que já usaram e receberam os Pix sem problema, de preferência de uma marca que eu já conheça.
- Uma simulação com o valor real da nossa lista mostrando que economizamos mais do que os R$ 99 em relação a uma plataforma com taxa por presente.
- Ver avaliações de casais reais que já receberam Pix por esse site e comprovar que o dinheiro cai direto na minha conta, com a empresa identificada.
- Ver avaliações independentes de casais que usaram, com CNPJ visível e um exemplo de site publicado antes de pagar.

Buyers say they would buy **1.0 times** in the first month on average.

100 buyers gave all four price answers. Run founder-pricing's van_westendorp.py on the answers folder.

## The numbers

Every number below comes from the input file. Nothing is looked up or guessed.

### Nota do CFO

Valores em dólar, convertidos a R$ 5,70 (câmbio de 2026-12-04, fonte em `cfo-sources.md`); o preço cobrado do casal é R$ 99, pagamento único, plano único. Reais entre parênteses.

- **Margem:** cada casal deixa US$ 15,84 (R$ 90,25), 91% do preço, depois de Stripe, imposto e armazenamento. No plano de 2 casais por dia, a margem de lucro é de 89%.
- **Ponto de equilíbrio:** o script arredonda para 1 casal por dia. Em casais por mês, o custo fixo de US$ 21,46 (R$ 122) dividido pela contribuição de US$ 15,84 dá 1,4 casal por mês. Quase todo o custo fixo é a Vercel Pro.
- **A linha a vigiar:** o volume, que depende de SEO de cauda longa e de confiança numa marca nova. Com metade do volume (`--volume 0.5`), o lucro operacional do ano 1 cai de US$ 4.827 (R$ 27.514) para US$ 2.285 (R$ 13.023). Preço -10% custa US$ 557 no ano; custos +15% custam US$ 74.
- **Caixa:** US$ 60 (R$ 340) antes de se pagar (domínio e um teste de pré-venda), recuperados no mês 2. O tempo de construção não entra como caixa.
- **Três jeitos de melhorar a margem:**
  1. Empurrar o Pix no checkout da Stripe: só Pix, a taxa cai de US$ 0,48 para US$ 0,21 por casal.
  2. Vender o upgrade depois do MVP (convite digital, site por mais tempo), que fica na Expansão do `pricing.md`.
  3. Dividir a Vercel Pro com o segundo app do portfólio, quando houver.
- **Condições de dinheiro do conselho (`board.md`):** a margem por venda é positiva e o CAC pode ir até cerca de US$ 15,80 (R$ 90) sem prejuízo por venda. A pré-venda a R$ 99 com casais reais ainda não foi feita.

Não é orientação contábil: um contador deve conferir o enquadramento no Simples, a alíquota e a emissão de nota antes de cobrar.

### One casal

| line | per casal |
| --- | ---: |
| Price | $17.37 |
| Stripe, mistura 50% Pix (1,19%) e 50% cartão nacional (3,99% + R$ 0,39): R$ 2,76 | -$0.48 |
| Imposto, Simples Nacional anexo III, alíquota inicial de 6% (estimativa): R$ 5,94 | -$1.04 |
| Armazenamento das fotos do casal no Firebase Storage (estimativa): R$ 0,05 | -$0.01 |
| **Contribution** (what each casal leaves to pay the fixed costs) | **$15.84** (91%) |

### The margin that matters

Fixed costs: $21 a month (Vercel Pro $20, Domínio .com.br, R$ 40 por ano (estimativa) $1, Firebase Blaze, uso de MVP, R$ 5 por mês (estimativa) $1, Resend, plano grátis (3.000 e-mails por mês) $0).

- **Break-even: 1 casals a day.** Below that you lose money every month.
- **Profit margin at your plan** (2 a day): **89%** of every sale, after every cost.

### Year 1, month by month

| month | casals a day | revenue | profit | cumulative (after $60 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | $52 | $26 | -$34 |
| 2 | 0 | $104 | $74 | $40 |
| 3 | 0 | $156 | $121 | $161 |
| 4 | 0 | $208 | $169 | $330 |
| 5 | 0 | $261 | $216 | $546 |
| 6 | 1 | $365 | $311 | $857 |
| 7 | 1 | $469 | $406 | $1,263 |
| 8 | 1 | $573 | $501 | $1,765 |
| 9 | 1 | $677 | $596 | $2,361 |
| 10 | 2 | $782 | $691 | $3,052 |
| 11 | 2 | $886 | $786 | $3,839 |
| 12 | 2 | $1,042 | $929 | $4,767 |

- **Year 1 operating profit: $4,827** on $5,576 of revenue.
- After the $60 startup spend: $4,767.
- Startup money earned back: month 2.
- Cash you need before it pays for itself: **$60**.

### What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 89% | 1 | $4,827 |
| Price -10% | 88% | 1 | $4,270 |
| Volume -20% | 89% | 1 | $3,810 |
| Unit costs +15% | 88% | 1 | $4,753 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.

## Marketing

Feito em 2026-12-09 a partir de `founder/panel/results.md`, `founder/competitors.md`, `pricing.md` e `founder/numbers.json`. Painel é pesquisa simulada: não vira depoimento.

### Posicionamento

Para o casal de planilha que compara a taxa dos sites de lista antes de contratar (10 de 20 compram na triagem, contra 19 de 100 no painel completo), que não quer pagar 3% a 3,89% sobre cada presente, o produto é o site de casamento com lista em que o Pix cai direto na chave dos noivos e o casal paga R$ 99 uma vez, ao contrário do iCasei, da Casar.com e da Lejour, que ficam com uma parte de cada presente.

Versões:
1. **A conta:** "Seus convidados dão R$ 10 mil. O site fica com R$ 99, não com R$ 389." Apoia-se no grupo "Planilha e pesquisa". Recomendada.
2. **O controle:** "A lista que a chave Pix no convite não tem: quem deu o quê, com foto e recado." Fala com o grupo "Resolve no Pix do convite" (compra 5%).
3. **A confiança:** "O dinheiro cai na sua conta. Nós nunca tocamos nele." Responde à objeção principal (35 recusas por falta de confiança), mas sozinha não diferencia.

A versão 1 abre a home. A 3 vira a faixa de prova logo abaixo.

### Canais

| Canal | Por que serve | Custo | Como saber que funcionou |
| --- | --- | --- | --- |
| SEO de cauda longa em pt-br | O casal pesquisa "lista de presentes sem taxa" e "Pix de casamento"; os termos centrais estão com blogs grandes, a cauda não tem site brasileiro de Pix direto | tempo de escrita | páginas de comparação indexadas e visitas à calculadora |
| Link do site do casal visto pelos convidados | O convidado abre o site, vê o rodapé "feito com <marca>" e pode casar depois | zero | cliques no rodapé |
| Comunidades de noivas (grupos de Facebook e Instagram, Pinterest) | Lá o casal compara taxa e pede avaliação de site | tempo | cadastros vindos de cada origem |

Fora do começo:
- **Anúncio pago em escala:** o CAC máximo é de R$ 90 e a taxa de compra do painel é 19%. Só vale um teste pequeno de pré-venda (R$ 300, já nos custos iniciais do `numbers.json`).
- **Indicação por assessora e buffet:** 3 compradores do painel pedem, mas nenhum "segue a assessora" comprou. Entra como teste na fase 2, sem plano.

### Primeiros 30 dias (lançamento em D)

- D-14: publicar o site de exemplo (casal fictício, marcado como exemplo) e a página da calculadora.
- D-7: publicar as três páginas de comparação (iCasei, Casar.com, Lejour).
- D a D+16: oferta de abertura, os 50 primeiros casais publicam de graça em troca de depoimento com o site no ar, até 2027-03-31. Depoimento só de casal real.
- Toda semana: um texto de cauda longa e uma resposta útil em um grupo de noivas, sem link na primeira mensagem.

### Dez ganchos

1. "Taxa de 3,89% sobre R$ 10 mil: R$ 389. A nossa é R$ 99, uma vez." (conta)
2. "Chave Pix no convite não diz quem deu o quê." (controle)
3. "O dinheiro cai na sua conta, não na nossa." (confiança)
4. "Monte o site inteiro de graça. Pague só para publicar." (pagar antes de saber)
5. "Sua tia não usa Pix? Mostramos o passo a passo no site." (convidado mais velho)
6. "O grátis do Magalu vira crédito na loja. O seu vira Pix." (substituto grátis)
7. "Presente marcado como dado com um toque." (baixa)
8. "Cartão impresso descontado do presente? Aqui não existe." (queixa do iCasei)
9. "Do R$ 2.700 em diante, a taxa dos outros passa de R$ 99." (empate com o Basic)
10. "Garantia de 7 dias depois de pagar." (confiança)

### Orçamento e CAC máximo

Ver `seo.md`, seção "CAC máximo". Três números por semana: visitas à calculadora, sites criados (montados de graça) e sites publicados (pagos). Mudar algo se menos de 10% dos sites criados chegarem à publicação em quatro semanas.

## Not done yet

- Pricing: run /founder-pricing
- The offer: run /founder-offer
- Brand: run /founder-brand
- Operations: run /founder-ops
- Launch plan: run /founder-launch

_The panel is simulated buyers and the numbers are projections from your inputs. Confirm demand with real customers and costs with real quotes before you spend. Not financial, legal or tax advice._
