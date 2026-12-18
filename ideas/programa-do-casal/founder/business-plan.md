# Programa dos Noivos (nome de trabalho; o dossiê se chama Programa do Casal) · Business plan

**Verdict: Not yet**

- ✓ Each casal earns $29.17 before fixed costs (85% contribution).
- ✓ Year 1 operating profit: $5,324.
- ✗ 3 of 100 simulated buyers buy (3%, the bar is 25%).

| key number | |
| --- | ---: |
| Price | $34.49 a casal |
| Profit margin at plan | 81% per casal |
| Break-even | 1 casals a day |
| Year 1 operating profit | $5,324 |
| Startup spend | $275 |
| Cash needed before it pays for itself | $275 |
| Startup money earned back | month 4 |
| Buyer panel | 3 buy · 97 pass |

## The idea

- What it is: programa web de 6 semanas para noivos, com um tema por semana (dinheiro, divisão da casa, família de cada um e festas, filhos e planos, intimidade opcional, conflitos e acordos), uma pergunta por dia respondida em separado e revelada quando os dois respondem, e uma conversa semanal de 20 minutos que termina num combinado escrito, guardado no espaço do casal.
- Who it is for: casais noivos ou com casamento marcado nos próximos 2 a 12 meses, de 25 a 40 anos, no Brasil (primeiro) e em Portugal. Quem compra é um dos noivos ou quem os presenteia (padrinho, madrinha, pais, convidado); o parceiro entra pelo convite sem pagar.
- What it sells, at what price: o programa de 6 semanas por R$ 299 por casal (US$ 52, câmbio de R$ 5,77 em 2026-12-16), compra única, pago pelo casal ou de presente por uma página pública com link (cartão ou Pix pela Stripe). Sem cotas parciais no MVP.
- Where and how: online, web responsivo, em português (espanhol depois). Chegada pelo link de presente que o casal manda aos convidados, por busca de cauda longa ("perguntas para fazer antes de casar", "conversa sobre dinheiro antes do casamento", "curso de noivos online") e por cerimonialistas e sites de casamento que indiquem. Lembretes por e-mail.
- Budget and constraints: MVP de 10 dias de construção pela conta do core. Sem app nativo, chat, IA, terapeuta, lista de tarefas, metas de dinheiro nem controle financeiro. Não é curso de noivos da Igreja e não dá certificado para a paróquia. Não se vende como terapia. Sem acesso declarado a cerimonialistas, terapeutas ou comunidade de noivos.
- Diferencial declarado: percurso fechado para quem vai casar, com resposta em separado e combinado escrito que o casal guarda, e o link de presente que chega a quem ainda não usa o produto.

## Summary

**O que é:** um programa web de 6 semanas para casais com casamento marcado. Cada um responde em separado à pergunta do
dia, as respostas aparecem quando os dois respondem, e no fim da semana o casal conversa 20 minutos e anota o que
combinou. É para quem puxa os assuntos no casal noivo, no Brasil e em Portugal.

**Veredito do plano: Not yet.** A conta fecha, mas o painel não. Os três números:

- margem por venda de US$ 29,17 (R$ 168), 85% dos R$ 199;
- ponto de equilíbrio em 1,4 casal por mês, com US$ 41 (R$ 237) de custo fixo, Vercel Pro incluída;
- ano 1 com receita de US$ 6.881 (R$ 39.703) e lucro de US$ 5.324 (R$ 30.719), no ritmo estimado de 3 a 30 casais por
  mês.

O que falha é a taxa de compra: 3 de 100 compradores simulados comprariam, abaixo da barra de 25% do `compile.py`. O
painel é simulado e a taxa é teto, então o número não prova nem derruba a demanda, mas também não a sustenta.

**Onde o painel e o conselho concordaram:** ninguém provou que um convidado compra o programa de presente (0 de 31 no
painel), e o parceiro que não responde trava o produto. Os dois pedem prova com gente real antes de construir.
**Onde divergiram:** o conselho via o link de presente como o canal; o painel o derrubou, e a Monetização o tirou do
MVP.

**Maior risco:** canal. Sem o link de presente, sobra a busca de cauda longa, com a primeira página ocupada por Forbes
Brasil e Casamentos.com.br, e cerimonialistas sem nenhum acordo. O que fazer: fechar um acordo de indicação com um
cerimonialista ou site de casamento antes de escrever código.

**Para começar:** US$ 275 (R$ 1.587) de caixa, sobretudo a revisão do conteúdo por um terapeuta. O primeiro teste é uma
página de venda com a semana 1 grátis e pagamento real a R$ 199.

**Esta semana:** levar a página da semana 1 grátis a 10 casais noivos por um cerimonialista e medir quantos parceiros
aceitam o convite.

O painel é de compradores simulados e os números são projeções; não é orientação financeira, contábil nem jurídica.

## What the board said

**Voto:** 3 investiriam com condições, 0 investiriam sem condições, 0 não investiriam. Nota média 5,0 de 10 (Ofertas 5, Monopólio 4, Produto 6).

### Riscos que mais de um membro levantou
1. **O link de presente depende de um comportamento que ninguém provou.** Ofertas, Monopólio e Produto apontam que não há prova de que um convidado compre o programa em vez de dinheiro ou de uma cota de lua de mel. Sem isso o canal que justifica os R$ 299 não abre, e sobra a venda direta ao casal, que concorre com o curso de noivos da Igreja.
2. **O parceiro que não paga pode não responder.** A revelação só acontece quando os dois respondem; Ofertas e Produto pedem a taxa de aceite do convite e um desenho para o parceiro que some.
3. **Nenhum casal usou o programa.** Os três pedem um piloto à mão antes de construir as 9,5 dias de MVP, com a ordem das semanas decidida pelo teste.
4. **Cópia fácil e sem canal próprio.** Ofertas e Monopólio: o diferencial é formato (percurso fechado e combinado escrito), o Namoridos e o CoupleZing podem somar um "modo noivos", e o dossiê não tem acesso a cerimonialista, site de casamento nem comunidade.

### Condições (lista para as próximas etapas)
- [ ] Piloto à mão com poucos casais noivos, medindo conclusão da semana 2 e aceite do convite pelo parceiro, com o limite fixado antes.
- [ ] Teste de venda do presente: página com preço e pagamento real levada a casais para repassar; sem nenhuma compra de convidado, o canal cai.
- [ ] Promessa de resultado que não vira terapia ("saem com o combinado escrito sobre dinheiro, casa, família e filhos") e garantia de reembolso.
- [ ] Um canal com nome e dono (cerimonialista, site de casamento ou celebrante) com acordo de indicação, ou volume de busca dos termos de cauda longa.
- [ ] Teste de preço: R$ 299 contra um valor maior em dois grupos.
- [ ] Desenho do que o produto faz quando um dos dois some e depois de uma resposta que gera briga; semanas pesadas (dinheiro, intimidade) fora da porta de entrada.
- [ ] Texto das perguntas e do combinado revisto por alguém com formação; dado de vida sexual com consentimento específico (LGPD art. 5º II e 11; GDPR art. 9).
- [ ] Nomear o que se acumula com o uso (perguntas validadas, rede de indicação), ou aceitar que é produto de nicho de compra única.
- [ ] Manter o MVP sem chat, IA, terapeuta e lista de tarefas, e sem cotas parciais até provar que alguém compra o programa em vez de dinheiro.

### A versão mais forte que o conselho enxerga
Um percurso fechado para quem vai casar, de preço único e com garantia, provado antes à mão com poucos casais, vendido primeiro pelo link de presente e por um parceiro de casamento, com o combinado escrito como o objeto que o casal guarda. É mais estreito que o pedido: sem assinatura anual, sem mais de um mercado no lançamento e sem as semanas pesadas na entrada.

### Divergências
- Ofertas quer a prova de venda e a garantia antes de tudo; Monopólio quer o canal com dono e o que se acumula com o uso, e aceita que seja nicho de compra única; Produto quer o fluxo do parceiro que some e o teste da ordem das semanas.
- Monopólio vê pouco fosso (voto mais baixo, 4); Produto vê mais força no objeto guardado pelo casal (voto mais alto, 6).

## The competition

Consulta em 2026-12-18. Fontes públicas, cada linha com link em `competitors.csv`. Onde diz "não encontrei", a busca não trouxe o dado.

Resumo: não encontrei nenhum programa em português com preço visível, de 6 semanas, para noivos, com resposta em separado e combinado escrito. Os que existem em português são produtos da Hotmart de enfoque religioso, sem preço na página, e apps de casal baratos que não falam em noivos.

### 1. Quem faz o quê, por mercado

#### Brasil (pt-BR)

| Nome | Tipo | Pagamento | O que é | Fala com noivos? |
| --- | --- | --- | --- | --- |
| CoupleZing | indireto | R$ 14,90/mês | app com tópico semanal; pt, es, fr, en | não, só "casais" |
| Namoridos | indireto | $ 39,00 MXN na loja do México (moeda na loja BR a confirmar) | calendário, metas, Acordo Semanal, Contrato do casal; pt e en | não |
| Nurtr | indireto | R$ 62,90/ano | app de relacionamento | não conferi |
| Couples Connect | indireto | grátis | perguntas que revelam as respostas | não conferi |
| Paired | indireto | R$ 79,90/mês; R$ 199,90 a R$ 499,90/ano | pergunta diária, revela a resposta; sem pt nem es | não |
| Casamento: Aí vou eu! (Hotmart) | direto | preço não encontrei | 10 aulas, cerca de 176 min, base bíblica, grupo de casais | sim, "prestes a se casar" |
| Estamos Noivos, e Agora? (Hotmart, e-book) | direto | preço não encontrei | 8 lições, perguntas e exercícios, enfoque bíblico | sim |
| Curso Casais Restaurados - Noivos e Namorados (Hotmart) | direto | preço não encontrei | casais jovens católicos: comunicação, conflitos, planejamento familiar natural | sim |
| Relacionamento com Propósito (Hotmart) | indireto | preço não encontrei | cristãos solteiros, namorados e noivos | sim, junto com outros |
| O Caminho Até o Altar (Hotmart) | indireto | preço não encontrei | método Billings, 2 meses de mentoria, WhatsApp | sim, foco em fertilidade |
| Fiquei noiva! E agora? (Hotmart) | indireto | preço não encontrei | planejamento do noivado e da festa | sim, mas sobre a festa |
| Casamento dos Sonhos (Hotmart) | indireto | preço não encontrei | terapia em grupo, 100+ aulas, comunidade | não, casais em crise |
| Curso de noivos da paróquia | substituto | preço não encontrei | exigido para casar na Igreja; algumas paróquias têm opção online | sim |
| Casar.com, iCasei, Zankyou, Casamentos.com.br | substituto/canal | taxa de 3,89% (Casar.com); até 3,69% (iCasei, segundo a empresa); Zankyou não encontrei | site e lista de presentes em dinheiro | sim, mas sem curso |

#### Portugal

Não encontrei curso online com preço. O Curso de Preparação para o Matrimónio (CPM) é exigido para o casamento religioso (casamentos.pt, sem valores). Achei um curso presencial do Opus Dei em Lisboa em 2019, sem preço no trecho lido. Os apps acima funcionam em pt-PT na prática, mas não conferi a loja portuguesa.

#### Espanha e México

| Nome | País | Idioma | Pagamento |
| --- | --- | --- | --- |
| Curso de preparação ao matrimônio, Universidad de Navarra | Espanha | es | € 50 por casal, presencial |
| Curso prenupcial do Registro Civil, CDMX | México | es | grátis, obrigatório, feito online no site oficial |
| Bodas.net sobre cursos online com certificado | Espanha | es | existe a opção online com certificado para o expediente; não encontrei preço |
| Ascension Press, Joy-Filled Marriage | EUA, vende em es | en, es | US$ 52,95 o conjunto de casal |

Não encontrei curso prematrimonial online privado com preço em euros ou pesos. Marriage.com dá uma faixa de US$ 50 a US$ 400 ou mais, mas é fonte americana e sem país.

#### Inglês (EUA)

| Nome | Pagamento | O que é |
| --- | --- | --- |
| Mrs & Mrs Premarital Course | US$ 99 | curso online |
| Prepare/Enrich | US$ 90 a US$ 150; com sessões de facilitador, US$ 550 a US$ 1.100 | avaliação revisada por facilitador |
| Ascension Press | US$ 52,95 | curso católico em casal |
| Lasting | US$ 11,99 a US$ 89,99 | app |

### 2. Faixa de preço

Item comparável: programa ou app para casal que se prepara para casar. Os preços mudam de natureza (mensalidade, anuidade, compra única), então a comparação é aproximada.

- Em reais com preço visível: de R$ 14,90/mês (CoupleZing, R$ 178,80 se o casal pagar 12 meses) até R$ 499,90/ano (Paired, o plano anual mais caro da loja BR). Entre os dois: Nurtr R$ 62,90/ano e Paired R$ 79,90/mês.
- Compra única para noivos: no Brasil, não encontrei nenhuma com preço visível. Os produtos da Hotmart não mostram o valor no que consegui abrir.
- Fora do Brasil, compra única por casal: € 50 (Navarra, presencial), US$ 52,95 (Ascension), US$ 99 (Mrs & Mrs), US$ 90 a US$ 150 (Prepare/Enrich). Pelo câmbio de R$ 5,77 usado no dossiê, cerca de R$ 305 (Ascension), R$ 571 (Mrs & Mrs) e até R$ 866 (Prepare/Enrich, pacote de US$ 150); o € 50 do Navarra não converti por falta de câmbio. O R$ 299 do programa fica na faixa baixa dos cursos de compra única, perto do Ascension.
- Mediana: não calculo, porque são poucos preços e de tipos diferentes.

O Namoridos aparece com $ 39,00 MXN na loja do México. A nota anterior trazia "39,00 compra" sem moeda; trate como pesos mexicanos até ver a loja brasileira.

### 3. Mapa de posição em texto

Eixo horizontal: de "serve a qualquer casal" a "feito para quem vai casar". Eixo vertical: de "ferramenta solta (app, e-book)" a "percurso guiado com começo e fim".

- Qualquer casal, ferramenta solta: Paired, CoupleZing, Namoridos, Nurtr, Couples Connect, Lasting. Cobrança recorrente, a mais barata em reais.
- Qualquer casal, percurso guiado: Casamento dos Sonhos (casais em crise).
- Para quem vai casar, ferramenta solta: Estamos Noivos, e Agora? (e-book), site de casamento (lista, checklist, e-book).
- Para quem vai casar, percurso guiado: curso da paróquia (religioso, por exigência), Casamento: Aí vou eu!, Casais Restaurados, Mrs & Mrs, Ascension, Prepare/Enrich, Navarra.

O canto "feito para quem vai casar, percurso guiado, leigo, em português, resposta em separado e combinado escrito" está vazio no que encontrei. Os vizinhos mais próximos têm enfoque religioso ou não estão em português.

### 4. O que os clientes reclamam

Amostra pequena. Os dados vêm de agregadores, não de leitura direta das lojas.

| Tema | Onde apareceu | Contagem | Fonte |
| --- | --- | --- | --- |
| Cobrança: teste grátis que vira assinatura anual, cobrança em dobro, suporte que manda cancelar pela Apple | Paired | 4 de 32 avaliações visíveis no agregador | https://justuseapp.com/en/app/1469609343/paired-relationship-couples/reviews |
| Preço e paywall: conteúdo grátis quase inútil | Paired | 4 de 32. Citação: "Practically useless without payment" | mesma página |
| Falhas técnicas: notificação, envio de nota, resultado de quiz errado, login | Paired | 4 de 32 | mesma página |
| Perguntas de múltipla escolha estreitas que não servem à situação do casal | Paired | 3 de 32 (tema fraco, menos de 5) | mesma página |
| Teste grátis que vira assinatura sem aviso, categoria de apps de casal | vários, citado sem separar por app | 19% das avaliações de 1 a 3 estrelas na análise do Unstar | https://unstar.app/blog/paired-lasting-love-nudge-evergreen-cupla-couples-apps-ranked-2026 |
| Travamentos no áudio e botão de postar que some | Lasting | 1 avaliação (tema fraco) | https://justuseapp.com/en/app/1225049619/lasting-marriage-couples/reviews |
| Taxa somada: o valor do cartão-postal físico entra no preço do presente, além dos 3,89% | Casar.com | 1 reclamação no Reclame Aqui (tema fraco; a página deu 403 e li só o resumo da busca) | https://www.reclameaqui.com.br/casar-com/cobranca-abusiva-e-propaganda-enganosa-na-lista-de-presentes-online_vgT2BrPluk6lDAJb/ |

Não encontrei avaliações de usuários do CoupleZing e do Namoridos (a loja diz que não há avaliações suficientes) nem dos produtos da Hotmart (Casamento: Aí vou eu! tem 3 avaliações, nota 5.0). A página do iCasei no Reclame Aqui deu 403. Não encontrei reclamações de Prepare/Enrich, Mrs & Mrs, Ascension nem Navarra.

Ranking do que dá para usar: (1) cobrança recorrente confusa, (2) paywall que esconde o que o casal veio buscar, (3) falhas técnicas. Os três falam de apps de assinatura, não de curso de compra única. A compra única por casal, com acesso do parceiro por convite, responde ao tema 1 e 2 sem esforço extra, mas isso é hipótese: ninguém reclamou de curso de compra única nas fontes que li.

### 5. A brecha

O que o dossiê pode ocupar, com a evidência de cada parte:

1. Percurso de noivos, leigo, em português, com preço aberto. Os cursos em português que achei são religiosos ou sem preço na página. A pessoa que não vai casar na Igreja, ou que só quer conversar de verdade, não tem produto claro.
2. Resposta em separado e revelada quando os dois respondem, dentro de um percurso fechado. Paired e Couples Connect revelam respostas, mas como app solto, sem começo e fim e sem combinado escrito. Paired não tem pt.
3. O combinado escrito semanal, guardado. O Namoridos tem Acordo Semanal e Contrato do casal, mas descreve casais em geral e a cobrança é de app.
4. Compra única por casal. Os apps cobram mensalidade ou anuidade; as reclamações de cobrança estão aí.
5. O presente por link. Casar.com e iCasei vendem lista de presentes em dinheiro com taxa de 3,69% a 3,89%; o Casar.com não menciona presente digital nem experiência, nem curso. Não encontrei nenhum concorrente que venda um programa como presente de casamento. É um canal em que os sites de casamento já têm os noivos e os convidados, e hoje não vendem isto.

O que a brecha não é: não é de preço. O R$ 299 é maior que qualquer app em reais e menor que quase todo curso de compra única fora do Brasil. O argumento tem de ser o percurso e o presente, não o preço baixo.

Limite do que sei: não vi o preço de nenhum curso em português para noivos. Se um deles custar R$ 97, o R$ 299 precisa de justificativa; se custar R$ 497, fica barato. Isso muda a posição e falta conferir abrindo cada página da Hotmart no navegador (o preço carrega por script e a leitura automática não pegou).

### 6. A ameaça

- Mais rápido a copiar: Paired ou CoupleZing lançarem um "modo noivos" com a trilha de 6 semanas. Já têm o motor de perguntas e a base de usuários; falta o tema e o idioma (no caso do Paired). É um mês de conteúdo para eles. Cobrança por mensalidade os afasta do formato de compra única, mas um pacote de 6 semanas dentro do app é simples.
- Casar.com e iCasei: têm os noivos, os convidados e a página de presente. Podem revender um curso de terceiro ou fazer um e-book como já fazem. O Casar.com já distribui e-book e planilha grátis; o programa pago seria o passo seguinte, mas não vi sinal disso.
- Criadores da Hotmart: cada um tem o conteúdo e a audiência religiosa; um deles pode tirar o enfoque bíblico e vender o mesmo curso a todos os noivos. O pior caso é um criador com audiência grande e preço baixo.
- Substituto mais forte: o curso da paróquia, que é exigido, barato ou grátis e dá o certificado. O dossiê já diz que não dá certificado, então o programa é complemento e não troca.

Quem copia mais rápido: apps de casal, por já terem o motor. Quem copia com mais efeito: os sites de casamento, por controlarem o canal de presente.

### O que não encontrei

- Preço de qualquer produto da Hotmart para noivos.
- Preço do curso de noivos da paróquia no Brasil e em Portugal, e de cursos online privados na Espanha e no México. Um artigo cita ingresso de R$ 129 para um curso de noivos, sem dizer se é por pessoa ou casal; não usei.
- Taxa do Zankyou e do Casamentos.com.br; a taxa do iCasei só por reportagem.
- Avaliações dos produtos da Hotmart, do CoupleZing e do Namoridos.
- A função "Acordo Semanal" do Namoridos fora da nota anterior.
- URLs de Nurtr e Couples Connect.
- Se os sites de casamento brasileiros vendem experiência ou presente digital: o Casar.com não menciona; nos demais não encontrei.

## The buyer panel

**3 buy · 97 pass** (3% buy) out of 100 simulated buyers. Seed 597285, so the same cards can be dealt again.

These are simulated buyers, not customers. Use this to find objections and weak spots, then confirm the big ones with real people before you spend.

### By segment

| group | buyers | buy rate |
| --- | ---: | ---: |
| Noivo ou noiva, casamento religioso com curso de noivos (Brasil, preço em R$) | 14 | 7% |
| Noivo ou noiva, casamento civil e festa (Brasil, preço em R$) | 20 | 5% |
| Noivo ou noiva em Portugal (preço em €) | 35 | 3% |
| Padrinho, madrinha, pais ou convidado que vai dar presente (Brasil, preço em R$) | 16 | 0% |
| Padrinho, madrinha, pais ou convidado que vai dar presente (Portugal, preço em €) | 15 | 0% |

### By buying behaviour

| group | buyers | buy rate |
| --- | ---: | ---: |
| Quem puxa os assuntos | 15 | 13% |
| Gasta com o casamento sem medir | 15 | 7% |
| Compara com o grátis | 20 | 0% |
| Presenteia em dinheiro | 15 | 0% |
| Só confia em igreja ou terapeuta | 15 | 0% |
| Usa o ChatGPT para tudo | 10 | 0% |
| Cético com privacidade | 10 | 0% |

### By income

| group | buyers | buy rate |
| --- | ---: | ---: |
| $53,000 and up | 36 | 6% |
| $35,000 to $53,000 | 31 | 3% |
| under $35,000 | 33 | 0% |

### Why they pass

| reason | buyers | in their words |
| --- | ---: | --- |
| trust | 44 | "Para mim preparação para casar é o curso de noivos da paróquia ou um terapeuta, não uma app. Se alguém dos noivos me pedisse, talvez desse 49 € em presente, mas por iniciativa própria não compro." (P004) · "Pra mim preparação pra casar é o curso de noivos da paróquia ou conversa com terapeuta, não um app. E com a festa pra organizar eu não tenho cabeça pra 6 semanas de perguntas todo dia." (P005) |
| habit | 18 | "R$ 299 é muito para algo que o curso de noivos da igreja já faz de graça ou quase. E eu e minha noiva já conversamos sobre isso na mesa, sem app." (P002) · "Já gastamos milhares na festa e eu até pagaria algo sério, mas isso depende de o meu parceiro responder todo dia, e ele mal responde mensagem de fornecedor. Com tanta coisa do casamento na cabeça, vira mais uma tarefa que fica pela metade." (P018) |
| price | 13 | "R$ 299 por um presente que o casal talvez nem use é muito. Presente eu dou uma panela ou uma cota da lua de mel, e o curso de noivos da igreja já cobre isso de graça ou barato." (P001) · "Eu gosto da ideia de conversar antes de casar, mas R$ 299 no meio do orçamento da festa pesa, e meu parceiro está focado em outra coisa. Dá para conversar de graça com uma lista de perguntas da internet." (P010) |
| need | 10 | "Sou eu que puxo estes assuntos, mas consigo fazer isto com uma lista de perguntas do ChatGPT e uma noite com a minha parceira. Pagar 49 euros por perguntas que posso arranjar de graça não me convence sem ver primeiro." (P003) · "R$ 299 por perguntas diárias eu não pago. Meu noivo não vai responder todo dia, e eu prefiro gastar com a festa e a lua de mel. Como presente também acho estranho, casal quer dinheiro." (P008) |
| timing | 10 | "Com a festa para organizar não tenho cabeça nem tempo para 6 semanas de perguntas todos os dias. 49 € vão para fornecedor ou lua de mel, e nós já falamos de dinheiro e casa quando discutimos o orçamento." (P011) · "Com a festa para organizar não tenho cabeça para 6 semanas de perguntas todos os dias. E perguntas para casais e o ChatGPT de graça já me dão metade disto." (P016) |
| values | 2 | "Acho que isto é basicamente perguntas que eu encontro de graça e o ChatGPT faz o mesmo. O curso de noivos da igreja já cobre estas conversas e é barato ou grátis, por isso 49 € não me convence." (P058) · "Para mim presente de casamento é dinheiro ou cota da lua de mel, estranho dar um programa. E nós já falamos destas coisas à noite no sofá, sem pagar 49 euros por isso." (P089) |

### Why they buy

| reason | buyers | in their words |
| --- | ---: | --- |
| need | 3 | "Sou eu que puxo esses assuntos e meu noivo só pensa na festa. Uma pergunta curta por dia no celular, com ele ao meu lado à noite, é mais fácil do que tentar sentar para uma conversa longa. R$ 299 perto do custo do casamento é pouco." (P051) · "R$ 299 perto do que a gente já gasta na festa é pouco, e conversar sobre dinheiro e casa antes de casar faz sentido. Se meu noivo topar, eu compro." (P057) |

### What would flip a no

- Preço de presente na faixa de R$ 80 a R$ 100, ou o casal pedir o programa e eu só dividir o valor com outros padrinhos.
- Preço bem menor, perto de R$ 80, ou um teste grátis de uma semana para ver se a conversa rende de verdade.
- Poder testar o primeiro dia ou a primeira semana de graça com o meu parceiro, e ver um exemplo real do roteiro de 20 minutos montado com as respostas.
- Ser recomendado pelo padre da paróquia ou por um terapeuta de confiança, ou ser pedido diretamente pelos noivos como presente.
- Ser recomendado pelo padre ou pelo terapeuta, ou virar presente de padrinhos que eu use depois da festa.
- Ver um exemplo real das perguntas e do roteiro, ou uma recomendação de um casal que conheço que fez e gostou.
- Ser recomendado pelo padre ou por um terapeuta, ou o meu pároco incluir isto no curso de noivos.
- Um teste grátis de uma semana que o meu noivo topasse fazer, e um preço bem mais baixo.
- Se o curso de noivos da minha paróquia ou um terapeuta de confiança recomendasse o programa.
- Preço perto de R$ 99 ou uma semana de teste grátis para ver se meu parceiro entra de verdade.
- Uma versão curta, de uma ou duas semanas, ou uma amostra grátis para ver se vale a pena; ou receber como presente de um padrinho.
- Ser recomendado pelo padre ou por um terapeuta que eu conheço, ou o curso da paróquia aceitar isto como complemento.

Buyers say they would buy **1.0 times** in the first month on average.

100 buyers gave all four price answers. Run founder-pricing's van_westendorp.py on the answers folder.

## The offer

Montada a partir das objeções do painel completo (`panel/results.md`, 100 compradores simulados) e dos números do
`cfo.md`. Sem novo painel: a oferta muda o que a página mostra e quando o casal paga, e o próximo teste que vale é com
gente real (Telas e lançamento).

### Problemas do comprador, nas palavras do painel

| # | Problema | Quantos citam | Solução | Valor (1-5) | Custo (1-5) |
| --- | --- | --- | --- | --- | --- |
| 1 | "O ChatGPT ou uma lista grátis resolve" | cerca de 56 | Exemplo real de um dia e de um roteiro de 20 minutos na página de venda | 4 | 1 |
| 2 | "O parceiro não vai responder todo dia" | cerca de 46 | Semana 1 grátis feita pelos dois antes de pagar; ritmo livre quando o casal atrasa | 5 | 2 |
| 3 | "Presente de casamento é dinheiro ou cota" | cerca de 47 | Não muda o hábito: o presente sai da oferta principal | 2 | 2 |
| 4 | Preço | cerca de 42 | R$ 199 em vez de R$ 299 (dentro da faixa aceita do painel) | 4 | 1 |
| 5 | "O curso da Igreja já cobre" | cerca de 40 | Página diz o que o programa não é: não substitui o curso e não dá certificado; vem antes, em casa | 3 | 1 |
| 6 | Falta de tempo com a festa | cerca de 39 | 5 minutos por dia; a semana pode atrasar sem perder nada | 3 | 1 |
| 7 | "Não confio num app novo com respostas íntimas" | cerca de 36 | Semana de intimidade opcional, só o casal vê, apagar tudo em um clique, quem está por trás na página | 4 | 2 |
| 8 | "Só vale se um padre ou terapeuta indicar" | cerca de 20 | Conteúdo revisado por terapeuta de casal, com nome na página | 3 | 3 (US$ 260 uma vez) |

### A oferta

- **Núcleo:** "Seis semanas para chegar ao casamento com os combinados escritos": dinheiro, casa, família, filhos,
  intimidade (opcional) e conflitos, com uma pergunta por dia respondida em separado e uma conversa guiada por semana.
- **Bônus que matam objeções:** a semana 1 grátis para os dois (objeções 1, 2 e 4); os combinados do casal guardados
  depois do programa, para reler no primeiro aniversário (objeção 1).
- **Garantia:** o direito de arrependimento de 7 dias (Brasil) e 14 dias (Portugal) já vale por lei; a oferta não
  promete mais que isso. O custo estimado está no `cfo.md` (5% das vendas).
- **Urgência:** só a que é verdadeira: a data do casamento. A página calcula "faltam N semanas" e sugere começar até 6
  semanas antes. Nada de contagem regressiva falsa.

### Equação de valor (antes e depois)

| Elemento | Antes (R$ 299, pago no começo) | Depois | O que mudou |
| --- | --- | --- | --- |
| Resultado desejado | 6 | 7 | combinados escritos como o resultado, não "perguntas" |
| Chance de dar certo | 3 | 6 | semana grátis prova que o parceiro responde |
| Tempo até o resultado | 5 | 6 | primeiro combinado no fim da semana 1, antes de pagar |
| Esforço | 4 | 6 | ritmo livre, 5 minutos por dia |

Notas de 1 a 10, por leitura das objeções; não saem de um teste.

## The numbers

### Nota do CFO (Brasil, R$ 199 por casal)

Valores em dólar, com US$ 1 = R$ 5,77 em 2026-12-16. Os números abaixo vêm da saída do `unit_economics.py`.

- **Margem:** cada casal deixa US$ 29,17 (R$ 168) depois da Stripe, do imposto estimado, dos e-mails e dos reembolsos
  estimados: 85% do preço. Com 1 casal por dia, a margem de lucro é de 81%.
- **Ponto de equilíbrio:** a infra fixa custa US$ 41 por mês, o que pede 1,4 casal por mês, ou seja, 2 vendas
  (o script arredonda para "1 por dia" porque conta em vendas diárias).
- **A linha que mais pesa:** o volume. Com 20% menos casais, o lucro do ano 1 cai de US$ 5.324 para US$ 4.161; com o preço
  10% menor, para US$ 4.636. O custo por casal quase não mexe no resultado (+15% de custo: US$ 5.165).
- **Caixa:** US$ 275 antes de se pagar (revisão do conteúdo por terapeuta e domínio), de volta no 4º mês.
- **Três jeitos de melhorar a margem:** R$ 249 em vez de R$ 199 sobe a contribuição para US$ 37,83 e o lucro do ano 1
  para US$ 7.052; Pix no lugar do cartão (1,19% contra 3,99% + R$ 0,39, só por convite da Stripe) tira cerca de
  US$ 1 por venda; e a semana de teste grátis antes do pagamento deve baixar o reembolso de arrependimento, que hoje
  está estimado em 5% das vendas.
- **Condições do conselho:** a margem por venda é positiva com a infra inteira paga só por este app, o que cumpre o
  gate C. O ritmo de vendas do ano 1 (de 3 casais no 1º mês a 30 no 12º) é estimativa, não sai do painel: o painel deu
  3% de compra a R$ 299, que é teto.
- Isto não é orientação contábil: um contador confere o regime (Simples Nacional, faixa estimada em 6%) e o imposto
  sobre venda a Portugal antes de abrir a empresa.


Every number below comes from the input file. Nothing is looked up or guessed.

### One casal

| line | per casal |
| --- | ---: |
| Price | $34.49 |
| Stripe, cartão nacional: 3,99% + R$ 0,39 (R$ 8,33) | -$1.44 |
| Simples Nacional, faixa inicial (estimativa de 6% da receita) | -$2.07 |
| E-mails do programa: cerca de 170 por casal no Resend Pro (US$ 20 por 50 mil) | -$0.07 |
| Firebase Blaze: leituras, gravações e funções agendadas de um casal (estimativa) | -$0.02 |
| Reembolso pelo direito de arrependimento de 7 dias (CDC, art. 49; estimativa: 5% das vendas) | -$1.72 |
| **Contribution** (what each casal leaves to pay the fixed costs) | **$29.17** (85%) |

### The margin that matters

Fixed costs: $41 a month (Vercel Pro (uso comercial) $20, Resend Pro (o grátis para em 100 e-mails por dia, cerca de 25 casais ativos) $20, Domínio .com (cerca de US$ 15 por ano, estimativa) $1).

- **Break-even: 1 casals a day.** Below that you lose money every month.
- **Profit margin at your plan** (1 a day): **81%** of every sale, after every cost.

### Year 1, month by month

| month | casals a day | revenue | profit | cumulative (after $275 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | $103 | $46 | -$229 |
| 2 | 0 | $155 | $90 | -$139 |
| 3 | 0 | $207 | $134 | -$5 |
| 4 | 0 | $310 | $221 | $216 |
| 5 | 0 | $414 | $309 | $525 |
| 6 | 0 | $517 | $396 | $921 |
| 7 | 1 | $621 | $484 | $1,405 |
| 8 | 1 | $724 | $571 | $1,977 |
| 9 | 1 | $828 | $659 | $2,635 |
| 10 | 1 | $931 | $746 | $3,382 |
| 11 | 1 | $1,035 | $834 | $4,216 |
| 12 | 1 | $1,035 | $834 | $5,049 |

- **Year 1 operating profit: $5,324** on $6,881 of revenue.
- After the $275 startup spend: $5,049.
- Startup money earned back: month 4.
- Cash you need before it pays for itself: **$275**.

### What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 81% | 1 | $5,324 |
| Price -10% | 78% | 1 | $4,636 |
| Volume -20% | 80% | 1 | $4,161 |
| Unit costs +15% | 78% | 1 | $5,165 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.

## Marketing

Base: `founder/panel/results.md`, `founder/competitors.md`, `founder/offer.md` e `founder/numbers.json`. Sem anúncio pago.

### Posicionamento

Recomendada: **Para quem puxa os assuntos num casal com casamento marcado, que quer conversar sobre dinheiro, casa e
família antes da festa, o Programa dos Noivos é o programa de 6 semanas em que cada um responde em separado e os dois
saem com os combinados escritos, ao contrário do curso da paróquia, do ChatGPT e das listas de perguntas, que não
guardam o que o casal decidiu.**

Alternativas descartadas: (1) "o curso de noivos que serve a quem casa só no civil", que atrai quem só quer o certificado
e briga com o curso da Igreja; (2) "o presente que o casal não consegue comprar sozinho", que o painel não sustenta (0 de 31
convidados compraram).

Evidência: os 3 compradores do painel são de "quem puxa os assuntos" (2) e de quem gasta com o casamento sem medir (1); a
objeção mais citada (cerca de 56) é o substituto grátis, e a resposta é a revelação conjunta mais o combinado guardado.

### Canais

| Canal | Por que serve | Custo | Como saber que funcionou |
| --- | --- | --- | --- |
| Busca de cauda longa em pt-br e pt-pt | Quem procura "perguntas antes de casar" já está no momento da compra | Horas de redação | Casais que começam a semana 1 vindos da busca |
| Convite do parceiro (loop do produto) | O parceiro entra sem pagar e vê o produto; vira o segundo usuário | Zero | Parceiros que respondem a semana 1 |
| Cerimonialistas e sites de casamento | Falam com o casal 2 a 12 meses antes | Horas de contato; sem aceite verificado | Links indicados que chegam ao cadastro |
| Comunidades de noivas (grupos de Facebook e Instagram, fóruns) | É onde a persona troca dicas de festa | Horas | Cadastros por origem |

Fora: anúncio pago (o CAC máximo do `seo.md` não deixa), presente por link (fora do MVP), influenciadores pagos.

### Ganchos, um por objeção do painel

1. "O ChatGPT te dá a pergunta. Ele não guarda o que vocês combinaram." (substituto grátis)
2. "Você responde sem ver a resposta dele. Só aparece quando os dois responderam." (resposta para agradar)
3. "A primeira semana é grátis e vocês fazem juntos antes de você pagar." (parceiro não responde)
4. "Cinco minutos por dia, no meio da festa. Se atrasar, a semana espera." (falta de tempo)
5. "Não substitui o curso da Igreja. Vem antes, em casa, no horário de vocês." (curso da Igreja)
6. "Quem paga o quê depois do casamento? Combinem antes da primeira briga." (dinheiro)
7. "Casamento só no civil também merece uma conversa de preparação." (quem casa no civil)
8. "Suas respostas íntimas são só do casal e você apaga tudo em um clique." (confiança)
9. "R$ 199 uma vez, menos que o buffet de uma mesa." (preço; conferir a comparação antes de publicar)
10. "Veja um dia do programa e o roteiro de 20 minutos de uma semana." (exemplo real)

### Números a acompanhar

Visitas da busca por página, cadastros, semana 1 concluída pelos dois, compra depois da semana 1 (a taxa que decide o CAC
máximo), reembolso em 7 dias.

## Not done yet

- Pricing: run /founder-pricing
- Brand: run /founder-brand
- Operations: run /founder-ops
- Launch plan: run /founder-launch

_The panel is simulated buyers and the numbers are projections from your inputs. Confirm demand with real customers and costs with real quotes before you spend. Not financial, legal or tax advice._
