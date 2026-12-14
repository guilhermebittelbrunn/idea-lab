# Recepção por QR (nome de trabalho) · Business plan

**Verdict: Not yet**

- ✓ Each sede-mês earns $28.29 before fixed costs (89% contribution).
- ✓ Year 1 operating profit: $2,988.
- ✗ 21 of 100 simulated buyers buy (21%, the bar is 25%).

| key number | |
| --- | ---: |
| Price | $31.61 a sede-mês |
| Profit margin at plan | 85% per sede-mês |
| Break-even | 2 sede-mêss a day |
| Year 1 operating profit | $2,988 |
| Startup spend | $412 |
| Cash needed before it pays for itself | $425 |
| Startup money earned back | month 6 |
| Buyer panel | 21 buy · 79 pass |

## The idea

- What it is: web app where a visitor scans a fixed QR code at the entrance, fills in their data and signs the company's confidentiality or safety terms on their own phone; the host is emailed and the company sees who is in the building right now.
- Who it is for: small and mid-size companies (10 to 200 employees, one or a few sites): offices, light industry, coworkings. The buyer is the office or facilities manager. Visitors need no account and no app.
- What it sells, at what price: monthly subscription per site, US$ 25 per month (about R$ 143), US$ 300 in the first year. Competitors charge US$ 30 to US$ 131 per site per month.
- Where and how: online, Spanish first (Spain, Mexico), then Portuguese (Brazil, Portugal), then English. Channels: the visitor's copy of the signed terms carries the product footer, long-tail search ("libro de visitas digital", "registro de visitas RGPD"), coworkings, Capterra/GetApp listings. No tablet or hardware.
- Budget and constraints: solo build on a ready web stack (accounts, billing, emails, 3 languages). MVP in about 5 days: entry form with host email alert, signed terms with timestamp and email copy, pre-registration link, who-is-inside list with exit, retention period with auto delete. No badge printing, kiosk, turnstile integration, Slack/Teams/WhatsApp or photo.
- Substitutes: paper notebook, Google Forms, free plans of InstaCheckin, Kisi Basic, VisitUs Reception.

## Summary

A Visiporta é o registro de visitas pelo celular para escritórios e coworkings de 10 a 50 pessoas na Espanha e no
Brasil. O visitante lê um QR, assina o termo e o aviso de dados no próprio aparelho, o anfitrião recebe um e-mail, a
recepção vê quem está no prédio e os registros se apagam no prazo que a empresa define.

**Veredito do plano: Not yet.** Dois números passam e um não:

- Cada sede paga deixa US$ 28,29 por mês (89%) na Espanha, a € 29, e US$ 24,30 (93%) no Brasil, a R$ 149.
- O ponto de equilíbrio é de 2 sedes pagantes, contra US$ 41 de custo fixo por mês (Vercel Pro incluída).
- O ano 1 na Espanha fecha com US$ 2.988 de lucro operacional sobre US$ 3.888 de receita (R$ 17.061 e R$ 22.200, a
  US$ 1 = R$ 5,71).
- Falha: 21 dos 100 compradores simulados comprariam, abaixo da barra de 25% do `compile.py`.

**Onde o painel e o conselho concordam:** quem compra é quem já foi cobrado pelo DPO, pelo jurídico ou por uma
auditoria, e decide sozinho no cartão. Quem está contente com o caderno, o Google Forms ou um plano grátis não
compra (1 de 22, 0 de 15 e 0 de 8). **Onde discordam:** o conselho duvida que haja fosso (Monopoly, 3 de 10); o
painel mostra que o obstáculo é o hábito e a confiança nos dados, e não o preço.

**O maior risco:** a taxa de compra simulada fica abaixo da barra e o painel é um teto, não uma previsão. A resposta
é a pré-venda que o conselho pede: página com € 25 contra € 29 e R$ 129 contra R$ 149, oferecida a DPOs e
consultorias de RGPD e LGPD, antes de construir além do MVP.

**Para começar:** US$ 425 de caixa, quase tudo a revisão jurídica do contrato de operador de dados (DPA) e dos
termos.

**O que fazer nesta semana:** pôr a página de pré-venda em espanhol no ar com o teste de 30 dias e falar com cinco
DPOs externos na Espanha.

O painel é de compradores simulados e os números são projeções; clientes e orçamentos reais confirmam. Não é
aconselhamento financeiro, jurídico ou fiscal.

## What the board said

**Voto:** 0 investiriam sem condições, 2 investiriam com condições (Offers 4/10, Product 6/10), 1 não investiria (Monopoly 3/10). Média 4,3 de 10.

### Riscos que mais de um membro levantou
1. **O concorrente grátis ou barato é a comparação real.** Offers e Monopoly dizem que o preço de US$ 25 disputa com planos grátis e que qualquer concorrente move o termo assinado para baixo em um trimestre.
2. **Canal sem prova.** Offers e Monopoly notam que o rodapé na cópia do termo chega ao visitante, e quem compra é o gerente administrativo.
3. **Falta definir o que é "a" coisa que o produto faz bem.** Offers e Product querem o termo assinado com registro de dados pessoais como o foco, e não "livro de visitas digital".

### Condições (para o /market e o /monetize testarem primeiro)
- [ ] Um comprador e um país estreitos em que o produto vence os planos grátis, com evidência de compradores.
- [ ] Prova de pagamento antes de construir além do MVP (pré-venda, piloto pago ou carta de intenção).
- [ ] Garantia: cancelamento sem fidelidade e exportação dos dados.
- [ ] Testar preço acima de US$ 25 com o segmento estreito.
- [ ] Definir como o visitante marca a saída (link na cópia por e-mail ou saída automática) antes da lista de presentes; sem saída confiável, cortar a lista do MVP.
- [ ] Roteiro dos primeiros dez minutos do comprador (QR pronto para imprimir, modelo de termo por idioma, guarda padrão, teste de leitura).
- [ ] Termos e texto de guarda como modelos revisados para os mercados de lançamento, dizendo o que o produto não certifica.
- [ ] Caminho para os 100 primeiros clientes com custo por cliente medido em teste real.
- [ ] Algo que fique mais difícil de copiar com o uso (histórico de visitas e termos, biblioteca de modelos regulatórios atualizada).

### Discordâncias
Monopoly reprova porque a ideia não tem fosso e o mercado já está ocupado. Offers e Product aceitam a falta de fosso se o termo assinado e o registro de dados virarem a razão da compra. Product é o único a ver o fluxo do visitante como ponto forte.

### A melhor versão que o conselho enxerga
Uma ferramenta de registro de visitas com prova de ciência do aviso de dados e do termo de segurança, vendida a indústrias leves e escritórios que passam por auditoria, em um país com a regra de dados mais clara (Espanha ou Brasil), e não um livro de visitas genérico.

## The competition

Consulta de 2026-12-11. Preços de agregadores (Capterra, GetApp, G2) divergem entre páginas; o que tem número de fonte oficial está marcado na CSV. Os números de avaliações vêm das listagens de Capterra.

### Quem faz o mesmo
| Produto | Preço de referência | O que tem | Mercado |
| --- | --- | --- | --- |
| SwipedOn | US$ 55/mês (R$ 314) e mais | QR ou tablet, aviso ao anfitrião; 4,7 em 305 avaliações | global, inglês |
| Envoy | a partir de US$ 131/mês (R$ 748) | NDA, empresa média e grande; 4,8 em 428 avaliações | global, inglês |
| Vizito | € 29,95 por sede (≈ US$ 31) | QR no celular do visitante e assinatura de termo; sem português | Europa |
| Villo | US$ 15 a US$ 20 por mês | QR, NDA, aviso ao anfitrião; 30 dias de teste | global |
| InstaCheckin | grátis; pago de US$ 49 por sede | NDA e pré-registro só no pago | global |
| VisitUs Reception | grátis; termo no pago (A$ 99) | entradas ilimitadas, aviso por e-mail e SMS | global |
| Kisi | grátis; termo no Pro (US$ 199) | QR sem hardware | global |
| SignInSafe | de US$ 1 (listagem) | QR web, sem app; NDA não confirmado | global |
| Lobbipad | de € 41 | pré-registro, crachá | Europa |

Faixa do que cobra a mesma coisa com termo: de US$ 15 (Villo) a US$ 131 (Envoy), com mediana perto de US$ 49. O US$ 25 da ideia fica abaixo da mediana, mas **acima de Villo e SignInSafe**, e a afirmação do rascunho de que o preço por sede é menor que o de entrada de todos os concorrentes não vale.

### Substitutos
Caderno, Google Forms e planos grátis (InstaCheckin, Kisi Basic, VisitUs). Nenhum dos três planos grátis inclui o termo assinado (Capterra, G2 e Kisi, 2026-12-11). Nexudus inclui check-in de visitante na assinatura de coworking, o que fecha esse canal para coworkings que já o usam.

### Mapa
Eixo preço × foco no termo local: Envoy e SwipedOn caros e genéricos em inglês; Vizito no meio, com termo mas sem português; Villo e SignInSafe baratos e globais; planos grátis sem termo. Ninguém se posiciona em "termo pronto no formato RGPD e LGPD em espanhol e português".

### Reclamações (poucas, fonte fraca)
SwipedOn: cobrança extra por recurso em várias sedes ([GetApp](https://www.getapp.com/operations-management-software/a/swipedon/)). Eptura Visitor: custo alto e taxa por recurso ([G2](https://www.g2.com/products/eptura-visitor/reviews)). Não achei reclamações sobre falta de espanhol ou português, e Vizito e Capterra España mostram que há oferta em espanhol.

### O vazio
Existe, e é estreito: modelo de termo e aviso de dados prontos nos formatos do RGPD e da LGPD, sem tablet, a US$ 25. Vizito é o mais parecido e fica a US$ 31 sem português. Villo cobre a combinação QR e NDA mais barato, em inglês.

### Quem copia mais rápido
Vizito (já tem QR, termo e espanhol) e Villo. InstaCheckin pode descer o termo para o plano grátis quando quiser.

## The buyer panel

**21 buy · 79 pass** (21% buy) out of 100 simulated buyers. Seed 101804, so the same cards can be dealt again.

These are simulated buyers, not customers. Use this to find objections and weak spots, then confirm the big ones with real people before you spend.

### By segment

| group | buyers | buy rate |
| --- | ---: | ---: |
| Escritório ou coworking pequeno no Brasil (10 a 50 pessoas) | 28 | 25% |
| Escritório ou coworking pequeno na Espanha (10 a 50 pessoas) | 28 | 25% |
| Empresa média de escritório na Espanha (50 a 200 pessoas) | 22 | 18% |
| Empresa média de escritório no Brasil (50 a 200 pessoas) | 22 | 14% |

### By buying behaviour

| group | buyers | buy rate |
| --- | ---: | ---: |
| Compra rápido pelo cartão | 10 | 80% |
| Preocupado com dados pessoais | 18 | 44% |
| Compara três ferramentas | 15 | 27% |
| Caderno na portaria e satisfeito | 22 | 5% |
| Precisa de aprovação de TI ou diretoria | 12 | 0% |
| Já usa plano grátis de outra ferramenta | 8 | 0% |
| Google Forms ou planilha | 15 | 0% |

### By income

| group | buyers | buy rate |
| --- | ---: | ---: |
| under $30,000 | 30 | 27% |
| $39,000 and up | 35 | 23% |
| $30,000 to $39,000 | 35 | 14% |

### Why they pass

| reason | buyers | in their words |
| --- | ---: | --- |
| habit | 46 | "O caderno resolve há anos e ninguém reclamou. Só mudo se o jurídico ou a auditoria apertar de verdade, e hoje não apertou." (P001) · "O caderno funciona há anos e ninguém reclamou. Eu preciso de crachá impresso e de ligação com a catraca, e isso aqui não faz nenhum dos dois, então não troco." (P009) |
| trust | 26 | "Me piden que ponga los datos de todos mis visitantes en manos de una empresa que no conozco, y si el DPO o una auditoría me preguntan, yo soy la que responde. Con una hoja de registro y una carpeta me arreglo, aunque sea menos elegante." (P002) · "El precio no es el problema, 24 euros me los aprueban sin pensar. Pero no puedo contratar software nuevo sin que TI y la dirección lo vean, y con datos de visitantes quiero saber dónde se guardan antes de proponerlo." (P003) |
| price | 5 | "Ya hay planes gratis de otros que registran la visita y avisan al anfitrión, así que pagar 24 euros al mes por lo mismo me cuesta justificarlo. Me gusta el QR sin tablet, pero no lo bastante para pagar si lo gratis me cubre." (P022) · "O problema da lista de evacuação é real aqui, mas o plano grátis do concorrente já registra e avisa o anfitrião. Vou comparar com outras duas ferramentas antes de pagar R$ 143 por mês por algo que o grátis quase resolve." (P037) |
| need | 2 | "Nuestra entrada funciona con pegatina de visitante y el torno, y esto ni imprime ni se conecta. Además no puedo contratar software nuevo sin que TI o dirección lo aprueben, así que no lo compro yo sola esta semana." (P008) · "A lista de quem está no prédio resolve a dor do simulado, mas eu não consigo contratar software sozinha: preciso de TI e diretoria. Sem crachá e sem integração com a catraca, parece só metade do que a recepção precisa." (P047) |

### Why they buy

| reason | buyers | in their words |
| --- | ---: | --- |
| need | 20 | "El DPO ya me ha pedido el registro de visitas y ahora es un cuaderno en recepción. Por 24 euros al mes, con cancelación libre, lo pruebo un mes antes de que vuelva a haber una auditoría." (P004) · "Con la auditoría pidiéndome el registro de visitantes del último año, 24 euros al mes con tarjeta lo pruebo sin pedir permiso a nadie, y cancelo si no me convence. Hoy lo llevo en un cuaderno y no me sirve para nada cuando me lo piden." (P012) |
| convenience | 1 | "Veinticuatro euros en la tarjeta y cancelo cuando quiera, no tengo que pedir aprobación a nadie. Me quita la libreta de papel y la lista de evacuación la tengo a mano; lo pruebo un mes." (P024) |

### What would flip a no

- Um parecer ou aval do jurídico dizendo que a assinatura na tela vale como prova, mais um mês de teste grátis para ver se os visitantes usam.
- Um DPA assinado, servidores na UE comprovados, empresa identificável com endereço e CNPJ/CIF, e um teste grátis de 30 dias para mostrar ao DPO antes de pagar.
- Una opción de respaldo para quien no puede usar el móvil (que recepción lo rellene por el visitante), datos alojados en la UE con contrato de encargado del tratamiento listo para pasar a TI, y un mes de prueba gratis.
- Un informe o dictamen legal que confirme que la firma electrónica vale como prueba según el RGPD y la normativa española, más una ficha de seguridad que TI pueda aprobar, y una prueba gratuita de 30 días.
- Um parecer ou carta de um escritório de advocacia dizendo que o termo assinado no celular vale como prova, mais um mês de teste grátis e avaliações de empresas do meu porte.
- Um teste grátis de verdade com meus visitantes, mais um contrato de tratamento de dados que o jurídico aprove, ou ver que a ferramenta grátis que uso não tem exclusão automática nem a lista para evacuação.
- Que TI y dirección lo aprueben tras una prueba gratuita, con un contrato de encargado de tratamiento RGPD claro, y que el registro exportado sirva para la auditoría sin trabajo manual.
- Se imprimisse crachá e integrasse com a catraca, ou se o jurídico exigisse registro digital com assinatura do termo.
- Que la auditoría o el departamento jurídico me exigiera un registro con firma y borrado automático conforme al RGPD, y que pudiera probarlo gratis un mes.
- Un contrato de encargado de tratamiento (DPA) firmado, servidores en la UE, una empresa con nombre y dirección reales, y una prueba gratuita para enseñársela al DPO.
- Contrato de operador de dados com cláusulas da LGPD, servidor no Brasil, um teste grátis de 30 dias e um cliente parecido com o meu que já passou por auditoria usando o registro.
- Que TI o el juridico me pidan ellos mismos una herramienta asi tras la auditoria, y que el proveedor me de un contrato de tratamiento de datos RGPD con servidores en la UE.

Buyers say they would buy **1.0 times** in the first month on average.

100 buyers gave all four price answers. Run founder-pricing's van_westendorp.py on the answers folder.

## The offer

Base: objeções do painel de 100 compradores (`panel/results.md`) e as condições do conselho (`board.md`).

### Problemas do comprador, do medo à rotina

| Problema (nas palavras do painel) | Solução | Valor (1-5) | Custo (1-5) |
| --- | --- | ---: | ---: |
| "Não sei se a assinatura no celular vale como prova" | Registro com data, hora e o texto exato do termo mostrado, exportável em PDF; sem promessa de validade jurídica | 4 | 1 |
| "Dados com uma empresa que não conheço" | Modelo de DPA (contrato de operador / encargado) pronto para assinar, página de onde os dados ficam, empresa identificada | 5 | 2 |
| "Quero testar com meus visitantes antes" | 30 dias de teste sem cartão | 5 | 1 |
| "Visitante idoso ou sem internet não preenche" | A recepção preenche pelo visitante no mesmo registro | 4 | 1 |
| "O caderno expõe nomes" / "o RGPD pede apagar" | Prazo de guarda configurável com exclusão automática | 4 | 2 |
| "A auditoria pediu o registro do último ano" | Exportação por período em CSV e PDF | 4 | 1 |
| "Simulado de evacuação sem lista" | Lista de quem está dentro, no celular, com saída marcada | 5 | 2 |
| "Preciso de crachá e catraca" | Fora do MVP; não é o público | 2 | 5 |
| "TI e diretoria precisam aprovar" | Ficha de segurança de uma página; o público é quem decide sozinho | 2 | 1 |
| "Não quero ficar preso" | Mensal, cancela no portal da Stripe | 4 | 1 |

### A oferta

- **Núcleo:** "Recepção sem caderno": o visitante entra pelo QR, o anfitrião é avisado, o termo fica assinado e a lista de quem está no prédio fica no celular.
- **Bônus 1:** termos prontos em espanhol e português (confidencialidade, regras de segurança e aviso de dados no formato do RGPD e da LGPD), revisados por advogado antes do lançamento.
- **Bônus 2:** modelo de DPA e ficha de segurança para mandar ao DPO, ao jurídico ou à TI.
- **Bônus 3:** preenchimento pela recepção e exportação para auditoria.
- **Garantia:** 30 dias de teste sem cartão e cancelamento a qualquer momento. Não há devolução de mês pago; com o teste, ela custaria mais suporte do que evita.
- **Urgência:** nenhuma inventada. Os 20 primeiros clientes de cada país podem receber o preço de lançamento travado por 12 meses, se o `/brand` e o `/screens` mantiverem isso; não há contagem regressiva.

### Equação de valor (1 a 10, antes e depois)

| Elemento | Antes (produto só) | Depois (oferta) | O que move |
| --- | ---: | ---: | --- |
| Resultado desejado | 6 | 7 | lista de evacuação e exportação para auditoria |
| Probabilidade percebida | 4 | 7 | DPA, termos revisados, teste com os próprios visitantes |
| Tempo até o resultado | 7 | 8 | termos prontos, sem tablet |
| Esforço e sacrifício | 6 | 8 | sem cartão no teste, recepção preenche pelo visitante |

### Reteste

Não rodei o painel rápido de novo nesta etapa. As três objeções que mais viram votos (teste grátis, aval sobre a assinatura e DPA com servidor no país) estão na oferta, mas o aval jurídico não: o produto só pode dizer o que registra. O reteste fica para depois da revisão jurídica, com o texto real do DPA.

## The numbers

### Nota do CFO

Unidade: uma sede paga por um mês. O script mede volume "por dia"; aqui `days_per_month` é 1, então onde o relatório diz "a day" leia "sedes pagantes no mês".

- **Margem:** cada sede deixa US$ 28,29 por mês (89%) depois da Stripe, do Resend e do Firebase. Com o plano de 30 sedes, a margem é de 85% depois dos custos fixos.
- **Ponto de equilíbrio:** 2 sedes pagantes cobrem os US$ 41 fixos (Vercel Pro, Resend Pro e domínio).
- **Linha a vigiar:** a rampa de clientes. Com volume 20% menor, o lucro do ano 1 cai de US$ 2.988 para US$ 2.292; com preço 10% menor, para US$ 2.599. Os custos por venda quase não pesam: +15% neles tira só US$ 62 do ano.
- **Caixa:** US$ 425 antes de se pagar, quase tudo a revisão jurídica do DPA e dos termos. Volta no mês 6.
- **Três formas de melhorar:** (1) cobrar por uma conta da Stripe na UE em vez da brasileira tira cerca de US$ 2 de taxa por sede (o custo estimado de cartão cai de US$ 2,60 para cerca de US$ 0,75); (2) o plano anual adianta 10 meses de caixa por cliente; (3) cada sede a mais no ano 1 soma cerca de US$ 28 por mês restante; preço em € 25 (US$ 27,25) baixa o lucro do ano para US$ 2.451.
- **Condição do conselho sobre dinheiro** (`board.md`: prova de pagamento antes de construir além do MVP): não cumprida ainda. Nada aqui é venda; é a pré-venda ou o piloto pago que fecha essa condição.

Brasil em `cfo-br.md`: R$ 149 (US$ 26,09), US$ 24,30 por sede (93%), equilíbrio em 2 sedes, ano 1 de US$ 1.525 com a rampa mais lenta.

Os números são simulações com custos públicos e estimativas marcadas; um contador deve conferir estrutura, impostos (IVA na Espanha, ISS e PIS/COFINS no Brasil) e a conta da Stripe antes de qualquer cobrança.


Every number below comes from the input file. Nothing is looked up or guessed.

### One sede-mês

| line | per sede-mês |
| --- | ---: |
| Price | $31.61 |
| Stripe, cartão europeu cobrado de conta brasileira (estimativa: 3,99% + 2% internacional + 2% conversão + R$ 0,39) | -$2.60 |
| Stripe Billing (0,7% do valor cobrado) | -$0.22 |
| Resend, ~440 e-mails por sede e mês a US$ 0,90 por mil | -$0.40 |
| Firebase Blaze, leituras, gravações e assinaturas guardadas (estimativa) | -$0.10 |
| **Contribution** (what each sede-mês leaves to pay the fixed costs) | **$28.29** (89%) |

### The margin that matters

Fixed costs: $41 a month (Vercel Pro $20, Resend Pro (50 mil e-mails) $20, Domínio .com (US$ 12 por ano) $1).

- **Break-even: 2 sede-mêss a day.** Below that you lose money every month.
- **Profit margin at your plan** (30 a day): **85%** of every sale, after every cost.

### Year 1, month by month

| month | sede-mêss a day | revenue | profit | cumulative (after $412 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 1 | $32 | -$13 | -$425 |
| 2 | 2 | $63 | $16 | -$409 |
| 3 | 3 | $95 | $44 | -$365 |
| 4 | 5 | $158 | $100 | -$265 |
| 5 | 7 | $221 | $157 | -$108 |
| 6 | 9 | $284 | $214 | $106 |
| 7 | 11 | $348 | $270 | $376 |
| 8 | 13 | $411 | $327 | $703 |
| 9 | 15 | $474 | $383 | $1,086 |
| 10 | 17 | $537 | $440 | $1,526 |
| 11 | 19 | $601 | $497 | $2,023 |
| 12 | 21 | $664 | $553 | $2,576 |

- **Year 1 operating profit: $2,988** on $3,888 of revenue.
- After the $412 startup spend: $2,576.
- Startup money earned back: month 6.
- Cash you need before it pays for itself: **$425**.

### What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 85% | 2 | $2,988 |
| Price -10% | 84% | 2 | $2,599 |
| Volume -20% | 84% | 2 | $2,292 |
| Unit costs +15% | 84% | 2 | $2,926 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.

## Marketing

Nome de trabalho. Base: `founder/panel/results.md`, `founder/competitors.md`, `founder/offer.md`, `pricing.md` e `founder/numbers.json`. Os compradores do painel são simulados; nada aqui é depoimento.

### Posicionamento

Para a responsável administrativa de um escritório de 10 a 50 pessoas que já ouviu do DPO ou da auditoria "para que serve o caderno de visitas?", o produto é o registro de visitantes por QR que traz o termo e o aviso de dados prontos no formato do RGPD e da LGPD, apaga os registros no prazo e não pede tablet, ao contrário de SwipedOn e Envoy, que cobram mais e vêm em inglês, e do Vizito, que não apaga registros e não tem português.

Versões testadas:

1. **Conformidade (recomendada):** "Registro de visitas que o seu DPO aceita." Apoio no painel: 8 de 18 compradores preocupados com dados compraram, e 28 pedem DPA, contrato ou servidor no país.
2. **Evacuação:** "Saiba quem está no prédio agora." Apoio: os 4 compradores da triagem citam evacuação e auditoria. Serve de segunda frase, não de abertura, porque a dor só aparece depois do simulado.
3. **Preço:** "Registro de visitas por € 29." Descartada: Villo cobra US$ 15 a US$ 20 e o padrão `so-preco` já reprovou ideias.

### Primeiro público

Escritório ou coworking de 10 a 50 pessoas, Espanha e Brasil, que decide sozinho no cartão (8 de 10 compraram). Quem tem caderno e está satisfeito (1 de 22), quem usa Forms (0 de 15) e quem precisa de TI (0 de 12) não entra.

### Canais

| Canal | Por que serve | Custo | Como saber que funcionou |
| --- | --- | --- | --- |
| Busca de cauda longa de conformidade (guia e modelo de termo, em es e pt) | O comprador pesquisa depois da pergunta do DPO; a primeira página tem fornecedores e blogs genéricos | Horas de escrita | Cadastros de teste vindos de páginas de guia |
| DPOs externos, consultorias de RGPD e LGPD, contabilidades | São quem faz a pergunta que dispara a compra | Horas de contato, sem comissão no MVP | Testes abertos por indicação |
| Diretórios (Capterra, GetApp, em es e pt) | Listagem grátis; o comprador compara preço ali | Horas | Testes com origem no diretório |
| Rodapé do e-mail de cópia do termo | Chega a visitantes que trabalham em administrativo | Zero | Cliques no rodapé |

Fora do começo: anúncio pago (CAC máximo abaixo) e coworking como parceiro de revenda (o painel não o separou do escritório pequeno).

### Campanha de 30 dias

Sem site nem produto no ar, o calendário vira checklist ligado à data de lançamento (L).

- **L-14 a L-8:** guia "Registro de visitas e RGPD" em espanhol e "Controle de visitantes e LGPD" em português, com um modelo de termo para baixar (sem produto, só o texto). Pedir a um advogado de cada país que revise.
- **L-7 a L-1:** listar o produto no Capterra e no GetApp; escrever a 20 DPOs ou consultorias por país, oferecendo o modelo de DPA para eles revisarem.
- **L a L+7:** abrir o teste de 30 dias sem cartão; mandar o guia a quem pediu o modelo.
- **L+8 a L+16:** publicar a página de comparação com o Vizito e a de "caderno de visitas e RGPD"; medir testes abertos e convertidos.
- **Sem novidade:** publicar um erro comum de folha de visitas por semana, tirado de resoluções públicas da AEPD e da ANPD.

Dez ganchos, cada um com a objeção que responde:

1. "Seu caderno mostra o nome de todo visitante ao próximo." (dados expostos)
2. "O DPO perguntou para que serve a folha de visitas?" (gatilho de compra)
3. "Simulado de evacuação sem lista de quem estava lá." (evacuação)
4. "Apaga sozinho depois de X meses." (Vizito não apaga)
5. "Termo no idioma do visitante, com data e hora." (assinatura)
6. "A recepção preenche por quem não tem celular." (visitante idoso)
7. "Modelo de DPA incluso, dados na UE ou no Brasil." (confiança)
8. "30 dias grátis, sem cartão." (teste)
9. "Sem tablet na recepção." (hardware)
10. "Cancela quando quiser." (cartão e hábito)

Oferta de lançamento: a de `pricing.md` (30 dias de teste e anual com dois meses de desconto). Sem prazo inventado.

### Orçamento e CAC máximo

Orçamento em dinheiro: zero além da revisão jurídica (US$ 400, já em `numbers.json`). O gasto é tempo.

O custo máximo por cliente sai da margem por sede e mês do `founder/cfo.md` e do `founder/cfo-br.md`, com a regra de recuperar o gasto em até 3 meses de margem (regra desta etapa, sem fonte externa; a retenção real é desconhecida):

- Espanha: US$ 28,29 × 3 = **US$ 85**.
- Brasil: US$ 24,30 × 3 = **US$ 73**.

### Três números por semana

| Número | Nível que pede mudança |
| --- | --- |
| Testes abertos por semana vindos de busca e indicação | zero por 3 semanas seguidas |
| Testes que viram pago | abaixo de 15% (o painel simulado deu 21%, teto, não previsão) |
| Horas gastas por cliente pago | acima do equivalente a US$ 85 (Espanha) ou US$ 73 (Brasil) |

## Not done yet

- Pricing: run /founder-pricing
- Brand: run /founder-brand
- Operations: run /founder-ops
- Launch plan: run /founder-launch

_The panel is simulated buyers and the numbers are projections from your inputs. Confirm demand with real customers and costs with real quotes before you spend. Not financial, legal or tax advice._
