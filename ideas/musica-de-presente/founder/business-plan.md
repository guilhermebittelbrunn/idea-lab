# Música de Presente (nome de trabalho) · Business plan

**Verdict: Profitable**

- ✓ Each música vendida earns $3.81 before fixed costs (54% contribution).
- ✓ Year 1 operating profit: $2,247.
- ✓ 26 of 100 simulated buyers buy (26%, the bar is 25%).

| key number | |
| --- | ---: |
| Price | $7.02 a música vendida |
| Profit margin at plan | 52% per música vendida |
| Break-even | 1 música vendidas a day |
| Year 1 operating profit | $2,247 |
| Startup spend | $48 |
| Cash needed before it pays for itself | $48 |
| Startup money earned back | month 3 |
| Buyer panel | 26 buy · 74 pass |

## The idea

- What it is: web app where the gift giver tells the story of the person who will receive the gift (names, nicknames, how they met, inside jokes, the date) and gets a personalized song in Portuguese, Spanish or English, delivered inside a gift page opened by link or QR.
- Who it is for: people aged 20 to 45 buying a personal gift for a partner, mother, father, friend or a wedding. The giver pays; the receiver only opens the page, no account.
- What it sells, at what price: one song per purchase. US$ 4.99 lyrics plus 30-second preview; US$ 19.99 full song with two versions; US$ 29.99 full song plus gift page (photos, synced lyrics, QR). Extras at checkout (extra style US$ 4.99, instrumental US$ 2.99, scheduled delivery US$ 1.99, other language US$ 4.99). Yearly "date calendar" US$ 19.99 with three songs.
- Where and how: online, three languages (pt, es, en). Guided interview writes the lyrics, buyer edits them, a licensed commercial music model generates two versions, the gift page opens by link or QR with delivery scheduled for the date. The page ends with a discreet invitation for the receiver to create a song for someone else (product loop). Long-tail search per language and short social content with the receiver's reaction before peak dates (Valentine's, Mother's Day, Christmas).
- Budget and constraints: no ad budget stated; MVP must fit the existing Next.js/Stripe core; only licensed models, no "in the voice of" a real artist; the buyer's data must not train models. Known paid competitors: Songfinch (human, US$ 179+), CustomSong and FlowSong (US$ 24.99), GiftSong (US$ 17.99+), musicmake.ai (US$ 9.99 AI), Innovario (R$ 89, Brazil). Free substitute: Suno free plan plus ChatGPT for lyrics.

## Summary

O SingMyLove transforma a história de quem vai receber o presente numa canção: o comprador responde uma entrevista
curta, revisa a letra, ouve uma prévia de 30 segundos com o nome certo e paga para receber duas versões completas
numa página do presente, aberta por link ou QR. O público de entrada é o filho ou a filha adulta que presenteia a mãe
ou o pai, no Brasil (R$ 39,90) e nos EUA (US$ 19,99).

**Veredito do `compile.py`: Profitable.** Os três números por trás dele:

- **Margem por venda:** US$ 3,81 no Brasil (54%) e US$ 15,60 nos EUA (78%), já com a geração das prévias de quem não
  compra, a garantia de refazer ou devolver e a taxa da Stripe.
- **Equilíbrio:** cerca de 7 músicas por mês no Brasil e 2 nos EUA, com US$ 28 de custo fixo (Vercel Pro incluída).
- **Ano 1:** lucro operacional de US$ 2.247 sobre US$ 4.760 no Brasil e de US$ 9.539 sobre US$ 12.654 nos EUA, numa
  rampa estimada.

**Onde o painel e o conselho concordaram:** a trava é confiança num site novo, não preço (40 das 74 recusas do painel
completo), e o que fecha a venda é ouvir uma prévia com a própria história (55 de 100). O conselho pediu garantia
escrita de refazer ou devolver e licença comercial do modelo confirmada; as duas estão no plano. **Onde
discordaram:** o conselho viu o mercado de geradores como commodity (um voto "não investiria"), enquanto o painel
comprou em 26 de 100 casos quando viu preço local, prévia e garantia.

**Maior risco:** a receita por cliente no ano fica perto de US$ 23 nos EUA e US$ 8 no Brasil, porque ninguém mostrou
que o comprador volta. A resposta é o pacote de 3 músicas oferecido logo depois da primeira compra: com 15% dos
clientes dos EUA comprando, a média chega a cerca de US$ 29. O lançamento mede isso antes de qualquer gasto.

**Para começar:** US$ 48 de caixa (músicas de exemplo e testes de pronúncia) e US$ 28 por mês de infra. O primeiro
teste é a prévia grátis em português e em inglês, com 20 músicas de exemplo publicadas.

**Esta semana:** gerar as mesmas três histórias na API da ElevenLabs, no CustomSong e no Suno grátis e comparar a letra e a
pronúncia dos nomes. É o teste que falta para a diferença contra o substituto grátis deixar de ser hipótese.

Os compradores são simulados e os números são projeções; clientes reais e cotações reais confirmam ou derrubam
tudo isso. Não é orientação financeira, jurídica nem tributária.

## What the board said

**Votos:** 2 investiriam com condições (Offers 5, Product 6) e 1 não investiria (Monopoly 3). Média 4,7.

### Riscos que mais de um membro levantou
1. **Sem alcance:** quem propõe não tem nicho, canal nem base de clientes, e não há verba de anúncio. Busca de
   cauda longa e vídeos de reação são plano, não prova; o loop do convite é hipótese (os três).
2. **Posição de commodity:** a IA de música é de terceiros, e CustomSong, FlowSong, GiftSong e musicmake.ai já
   vendem o mesmo por US$ 9,99 a US$ 24,99, alguns com página, QR e espanhol. O Suno com ChatGPT é o substituto
   (Offers e Monopoly).
3. **Qualidade na primeira audição:** letra genérica ou nome com pronúncia errada envergonha quem presenteia, e a
   prévia de 30 segundos é o único teste antes de pagar (Offers e Product).

### Condições (do que o `/market` e o `/monetize` testam primeiro)
- [ ] Um primeiro segmento nomeado e um canal com custo por primeira venda medido (Offers, Monopoly).
- [ ] Garantia escrita: refazer ou devolver se a música não servir à história, e entrega até a data escolhida; o
      custo entra na conta (Offers, Product).
- [ ] Uma frase de diferença para os concorrentes pagos que seja sobre o resultado, não sobre preço (Offers).
- [ ] Preço oficial do modelo de música e termos de licença comercial confirmados (Offers, Monopoly).
- [ ] Lançar com um caminho só: música completa mais página em um ou dois idiomas, prévia como entrada; calendário
      e a maioria dos extras ficam para depois (Product).
- [ ] Teste cego com pelo menos 20 músicas com nomes e histórias reais em pt, es e en, com o critério de
      aprovação escrito antes (Product).

### Divergência
Monopoly não investiria: sem fosso e sem mercado pequeno dominado. Offers e Product veem uma oferta de baixo
esforço com resultado emocional claro, e condicionam tudo a prova de qualidade e de alcance.

### A versão mais forte que o conselho enxerga
Uma canção em português (ou espanhol) para uma ocasião e um segmento onde quem faz tenha canal real, entregue em
minutos com garantia de refazer, em que a página de presente com entrega agendada é a experiência, e a letra e a
pronúncia nativas são a diferença. Isso é mais estreito que o pedido, que cobre três idiomas e todas as
ocasiões ao mesmo tempo.

## The competition

Consulta em 2026-12-11. Fontes na coluna `url` do `competitors.csv`. As páginas do SimilarLabs são
agregadores de terceiros, não o site do concorrente; o preço de cada um precisa ser conferido na página oficial.

### Quem atua

| Concorrente | Tipo | Preço da música | Idioma e mercado |
| --- | --- | --- | --- |
| Songfinch | direto, compositor humano | US$ 179 a US$ 300 | inglês |
| Songifted | direto, IA | US$ 49 (3 por US$ 99) | inglês |
| CustomSong | direto, IA | US$ 24,99, com página e QR | inglês, com páginas em pt e es |
| FlowSong | direto, IA | US$ 24,99; US$ 299 por 100 | só inglês |
| GiftSong | direto, IA | a partir de US$ 17,99 | inglês, com página em es |
| musicmake.ai | direto, IA e humano | US$ 9,99 (IA) e US$ 99 (humano) | inglês, com páginas em pt e es |
| Innovario | direto, Brasil | R$ 89 | português |
| Músicos em diretórios | indireto | R$ 750 a R$ 2.500 (casamento) | português |
| Suno grátis + ChatGPT | substituto | grátis, sem download | todos |

Faixa de preço da música por IA: menor US$ 9,99, mediana US$ 24,99, maior US$ 49.

### Mapa de posição
- **Preço (baixo a alto) e esforço do comprador (alto a baixo):** Suno grátis no canto "barato, muito esforço";
  musicmake.ai, GiftSong, CustomSong e FlowSong no meio ("US$ 10 a US$ 25, entrevista guiada"); Songifted com
  mais controle da letra; Songfinch e músicos de casamento no canto "caro, nenhum esforço".
- **Idioma:** todos nasceram em inglês. Português e espanhol aparecem em páginas traduzidas (CustomSong,
  musicmake.ai, GiftSong), mas as páginas não dizem que a letra é escrita no idioma, e a FlowSong é só inglês.
  A busca em português não achou serviço brasileiro de canção por IA com preço público além da Innovario.

### Reclamações
- Songfinch: preço de US$ 250 a US$ 300 e formulário limitado, nas avaliações da primeira página do
  [Trustpilot](https://uk.trustpilot.com/review/songfinch.com?page=4); 4,5 de 5 em 23.606 avaliações. Há
  também um cliente que relata ter comprado uma segunda música para outra pessoa (sinal de recompra, uma
  avaliação, não tendência).
- Dos geradores por IA, não achei avaliações de clientes lidas por esta triagem: o que o painel e o conselho
  repetem (pronúncia de nome, letra genérica) fica sem fonte pública própria.

### A brecha
Letra e pronúncia em português e espanhol que soem naturais, com preço e meio de pagamento locais. É hipótese:
nenhuma das páginas dos concorrentes diz o contrário, e eu não gerei músicas de teste neles. O "presente
pronto" (página, QR) já existe no CustomSong. Se a brecha existir, é de qualidade de letra em pt e es.

### Quem copia mais rápido
CustomSong e musicmake.ai, que já têm páginas em português e espanhol e só precisam de uma letra melhor ou de
um preço local.

## The buyer panel

**26 buy · 74 pass** (26% buy) out of 100 simulated buyers. Seed 4242, so the same cards can be dealt again.

These are simulated buyers, not customers. Use this to find objections and weak spots, then confirm the big ones with real people before you spend.

### By segment

| group | buyers | buy rate |
| --- | ---: | ---: |
| EUA amigo ou colega, aniversário e casamento (22-40) | 12 | 50% |
| BR filho adulto presenteando pai ou mãe (28-45) | 15 | 47% |
| EUA renda alta (30-45) | 5 | 40%  (thin) |
| EUA filho adulto presenteando pai ou mãe (28-45) | 15 | 27% |
| BR renda alta (30-45) | 5 | 20%  (thin) |
| BR casal jovem (20-30) | 18 | 17% |
| BR amigo ou colega, aniversário e casamento (22-40) | 12 | 17% |
| EUA casal jovem (20-30) | 18 | 6% |

### By buying behaviour

| group | buyers | buy rate |
| --- | ---: | ---: |
| Compra por emoção | 10 | 70% |
| Procura presente diferente | 20 | 45% |
| Deixa para a véspera da data | 20 | 40% |
| Presenteia só em datas grandes | 10 | 10% |
| Desconfia de site novo | 10 | 10% |
| Compara preço | 15 | 0% |
| Usa IA grátis por conta própria | 15 | 0% |

### By income

| group | buyers | buy rate |
| --- | ---: | ---: |
| $49,000 and up | 34 | 32% |
| under $15,000 | 33 | 24% |
| $15,000 to $49,000 | 33 | 21% |

### Why they pass

| reason | buyers | in their words |
| --- | ---: | --- |
| trust | 40 | "Eu até acho a ideia bonitinha, mas pagar R$ 39,90 num site que eu nunca vi, sem saber se a música chega antes do aniversário, é arriscado. Prefiro gastar R$ 30 num presente que eu sei que vai chegar." (P009) · "I'd want to hear the preview first, but I don't know this site, and I'd need to be sure the song arrives before the date. I'd rather send a voice note from my phone, which is free and I know it works." (P011) |
| price | 20 | "Eu consigo fazer uma música de graça no Suno com o ChatGPT escrevendo a letra. Já mando áudio e vídeo de felicitações e não pago por isso. Pagar 19,99 dólares por algo que eu faço numa tarde não fecha a conta." (P002) · "I can already make a custom song for free with Suno and ChatGPT, so paying $19.99 or $24.99 feels like paying for something I could do myself. I compare prices before I buy anything and this doesn't look cheaper than that." (P003) |
| habit | 4 | "Eu já testei o Suno e o ChatGPT e sei fazer uma música sozinha, de graça ou quase. Pagar R$ 39,90 por algo que eu mesma consigo fazer me parece dinheiro mal gasto." (P018) · "I already make songs with Suno for free, so paying $19.99 for something I could make myself in an afternoon doesn't make sense to me. The personal part is what I'd want to pay for, and this doesn't convince me it's better than what I'd write and produce myself." (P029) |
| values | 4 | "A song made by AI for my dad's birthday feels like I outsourced the thinking. He would notice the difference, and I'd feel like I skipped the part that makes a gift matter. I also compare prices, and I don't see why a new service should get $19.99 from me when I can't compare it against anything." (P031) · "Eu deixo pra véspera, então a ideia de uma música pronta me atrai. Mas dar uma canção feita por IA com a minha história parece presente sem esforço, e quem recebe percebe isso na hora." (P047) |
| quality | 4 | "Eu já testei ChatGPT e Suno e sei que dá para fazer uma música sozinho em uns minutos. Pagar R$ 39,90 por uma canção que pode sair genérica, com a história do meu pai ou da minha mãe no meio, não me convence." (P087) · "A ideia de uma música com a nossa história é bonita, mas música feita por IA pode parecer presente sem esforço. Não quero que a pessoa sinta que eu fiz o mínimo num dia que é importante." (P088) |
| need | 2 | "Eu mesmo faço no Suno com o ChatGPT de graça, então não vejo por que pagar R$ 39,90 por algo que consigo montar sozinho. Presente pessoal também me dá medo de ficar genérico." (P033) · "Eu já sei que dá para fazer uma música no Suno com o ChatGPT de graça. Pagar R$ 39,90 por algo que eu consigo montar sozinha, num fim de semana, não faz sentido para o meu orçamento." (P092) |

### Why they buy

| reason | buyers | in their words |
| --- | ---: | --- |
| values | 12 | "Odeio dar o presente de sempre, e uma música com o nome e a história da pessoa parece algo que ela guardaria. Compraria uma vez, para uma data específica, se a prévia soasse bem." (P010) · "Compro por emoção: se a prévia de 30 segundos me pegar, pago na hora sem comparar. Já mando áudio e vídeo de parabéns no WhatsApp, então um presente com a história da pessoa faz sentido para mim, mas só se a música for boa de verdade." (P012) |
| convenience | 5 | "I forget gifts until the last few days, and a song with my dad's name in it, ready in minutes, is exactly the kind of thing I'd grab. I'd pay for one, probably the full song with the gift page, since a link I can schedule for his birthday is what makes it feel finished." (P008) · "Eu deixo tudo para a véspera e quero algo pronto na hora. Uma música com a história do casal, com prévia antes de pagar, resolve isso melhor que uma caixa de chocolate. Eu compraria uma vez, não todo mês." (P041) |
| trust | 4 | "Gosto da ideia de uma música feita com a história da pessoa, mas a minha primeira reação é desconfiança: não sei se o site é confiável nem se vou receber a tempo. Só compro se a prévia de 30 segundos me convencer e o prazo de entrega estiver claro." (P001) · "I hate giving the same gift every year, and a song with the person's name and our story in it is the kind of thing people film for TikTok. The preview before paying and the redo-or-refund promise make it feel less like a gamble." (P058) |
| timing | 2 | "I always forget gifts until the last few days, and a song I can get in minutes that is about the person's own story is the kind of thing that makes a birthday feel personal. I would pay the $24.99 version with the gift page, but only for someone I really care about." (P027) · "I always remember the date two or three days before, so a song I can get in minutes is the only way I'd pull off something personal. I'd try the $4.99 lyrics first, and only pay for the full song if the preview sounds like them." (P052) |
| quality | 1 | "I hate giving the same gift every year, and a song with the real names and our inside jokes would be different. I would only pay for the full song if the preview sounds good and the names are right." (P004) |
| need | 1 | "Estou procurando um presente que não seja o de sempre para o aniversário do meu marido. Uma música com a nossa história, em português, me parece diferente, e R$ 39,90 cabe no orçamento se a prévia for boa." (P038) |
| other | 1 | "I hate giving the same gift every year, and a song with our inside jokes would stand out. I would pay for one occasion, not as a regular habit." (P082) |

### What would flip a no

- Ouvir uma música inteira feita com a história de outra pessoa e perceber que ficou bem melhor do que eu conseguiria fazer sozinho no Suno.
- A preview that sounds clearly better than my Suno version, plus a gift page good enough that my sister would notice the difference.
- Uma prévia de 30 segundos já com o nome, um apelido e uma piada interna do casal, e que me fizesse sentir que foi feita para mim.
- Ver uma prévia que soe claramente melhor do que o que eu consigo gerar sozinho, com os nomes e as piadas internas da minha família do jeito certo.
- Ouvir uma prévia completa com a história de alguém parecida com a minha e ver que a letra usa detalhes reais, não frases de modelo.
- Ver a música de alguém conhecido ou uma avaliação de gente real que recebeu no prazo, com a entrega garantida antes da data.
- Reviews from real couples who got the song on time, plus a clear delivery date before I pay.
- Ouvir o preview de 30 segundos e achar que a voz e a letra soam como a pessoa e a nossa história, e ver um vídeo de alguém recebendo o presente e chorando.
- A cheaper price, around $10 for the full song, or a preview that clearly shows the lyrics are personal and well written.
- Ver avaliações reais de outras pessoas que receberam a música e acharam boa, com a prévia de 30 segundos convencendo de verdade.
- Ouvir a prévia com o nome certo e um detalhe nosso, soando bem, e ter garantia de refazer antes da data.
- Ouvir a prévia de 30 segundos e perceber que a música soa claramente melhor e mais pessoal do que eu conseguiria fazer no Suno, com os nomes certos.

Buyers say they would buy **1.0 times** in the first month on average.

100 buyers gave all four price answers. Run founder-pricing's van_westendorp.py on the answers folder.

## The offer

Feita a partir das objeções dos 100 compradores simulados (`panel/results.md`), do conselho (`board.md`) e dos custos
de `numbers.json`. Valores em dólar; os do Brasil, em reais ao lado.

### Obstáculos do comprador

Antes de comprar:

1. Não conheço o site (40 das 74 recusas).
2. Não sei se a música chega antes da data.
3. Não sei se a letra vai soar pessoal ou genérica.
4. Não sei se o nome vai sair pronunciado direito.
5. Faço de graça no Suno com o ChatGPT.
6. Música feita por IA parece presente sem esforço.
7. Medo de mandar fotos e histórias da família.
8. US$ 19,99 é caro para uma música que se ouve poucas vezes (sobretudo nos EUA).
9. Não tenho como comparar com nada antes de pagar.

Durante:

10. Não sei escrever a história do jeito certo.
11. Não sei qual estilo musical escolher.
12. A espera da geração.

Depois:

13. E se ficar ruim?
14. Como entrego no dia, sem ser só um arquivo no WhatsApp?
15. A pessoa vai conseguir abrir sem criar conta?
16. Meus dados ficam guardados para sempre?

### Soluções, com valor e custo

| Obstáculo | Solução | Valor (1-5) | Custo (1-5) | Fica? |
| --- | --- | ---: | ---: | --- |
| 1, 9 | Músicas de exemplo reais na landing, com a história ao lado | 5 | 1 | sim |
| 2, 12 | Prazo escrito: pronta em minutos; o comprador ouve antes de enviar | 5 | 1 | sim |
| 3, 4 | Prévia grátis de 30 segundos com o nome e uma lembrança, antes de pagar | 5 | 2 | sim |
| 4 | Campo "como se fala" em cada nome | 4 | 1 | sim |
| 10 | Entrevista guiada em passos curtos, com exemplos | 4 | 1 | sim |
| 11 | Três estilos sugeridos pela ocasião | 3 | 1 | sim |
| 13 | Refazer uma vez ou devolver em 7 dias | 5 | 2 | sim |
| 14, 15 | Página do presente com a letra, fotos e QR, aberta sem conta | 5 | 2 | sim |
| 16, 7 | Botão para apagar fotos e histórias depois da entrega; nada usado para treinar modelo | 4 | 1 | sim |
| 6 | Letra editável: o comprador assina o que escreveu | 3 | 1 | sim |
| 5 | Comparação lado a lado com uma música feita no Suno grátis, na landing | 4 | 1 | depois do teste cego |
| 8 | Pacote de 3 músicas a US$ 15 cada, depois da primeira compra | 3 | 1 | sim, como oferta pós-compra |
| 14 | Entrega agendada para a data | 4 | 4 | fora do MVP (a Triagem contou 2,5 dias) |
| 14 | Letra sincronizada com a música | 3 | 3 | fora do MVP |

### A oferta

- **O centro:** uma música com a história de quem recebe, em português, inglês ou espanhol, pronta em minutos,
  em duas versões, dentro de uma página do presente que se abre por link ou QR. US$ 19,99 nos EUA, R$ 39,90 no
  Brasil.
- **Bônus que respondem a uma objeção cada:**
  - prévia grátis com o nome e uma lembrança (letra genérica, nome errado);
  - página do presente com QR, aberta sem conta (entregar como presente, não como arquivo);
  - apagar tudo com um clique depois da entrega (medo de mandar fotos e histórias).
- **Garantia:** refazer uma vez ou devolver o dinheiro em 7 dias. Custo na conta do CFO: refazer em 15% das vendas
  (US$ 0,14 por venda) e devolver em 5% (US$ 0,35 no Brasil, US$ 1,00 nos EUA). A margem segue positiva nos dois
  mercados.
- **Urgência verdadeira:** a data. A landing mostra quanto falta para o Dia das Mães, o Dia dos Pais e o Natal de
  cada país; nada de contador falso.
- **Nome da oferta:** "Música de presente, pronta hoje".

### Equação de valor, antes e depois

| Elemento | Antes (rascunho) | Depois | O que move |
| --- | ---: | ---: | --- |
| Resultado sonhado | 7 | 8 | página do presente com QR |
| Chance de dar certo, na percepção | 4 | 7 | prévia grátis, músicas de exemplo, garantia |
| Tempo até o resultado | 8 | 8 | já era minutos |
| Esforço | 6 | 8 | entrevista guiada, estilos sugeridos |

### Novo teste com compradores

Não rodou de novo. O painel completo do `/market` já viu prévia, garantia de reembolso, preço local e Pix no texto
e deu 26 de 100. As duas objeções que mais pesam (site desconhecido e "faço de graça") só caem com músicas de
exemplo reais e com o teste cego contra o Suno e o CustomSong, que precisam existir antes de um painel novo valer
alguma coisa.

## The numbers

### Nota do CFO

- **Margem:** cada música vendida a R$ 39,90 (US$ 7,02) deixa US$ 3,81 (54%) depois dos custos dela. Com 5 vendas
  por dia, a margem de lucro fica em 52%. O equilíbrio é de cerca de 7 músicas por mês (US$ 28 de custo fixo dividido
  por US$ 3,81); a tabela arredonda para 1 por dia.
- **A linha a vigiar:** as prévias de quem não compra. Cada prévia gera uma versão inteira (US$ 0,45), e a conta
  supõe 3 prévias sem compra para cada venda. Com 9 prévias sem compra por venda (10% de conversão), a contribuição
  cai para cerca de US$ 1,11. O preço vem logo atrás: a R$ 29,90 (US$ 5,26) a contribuição cai para US$ 2,05; a
  R$ 49,90 (US$ 8,79), sobe para US$ 5,58 (o script muda só o preço, sem recalcular a taxa da Stripe e a devolução).
- **Caixa:** US$ 48 antes de pagar a si mesmo (músicas de exemplo e testes de pronúncia), recuperados no mês 3.
- **Três jeitos de subir a margem:** (1) gerar a prévia com 30 a 45 segundos em vez da versão inteira, o que tira
  cerca de US$ 1 por venda; (2) limitar a duas prévias grátis por e-mail; (3) subir para R$ 49,90, ainda abaixo da
  mediana de "caro, mas compraria" do painel brasileiro, e acima disso só com prova de qualidade.
- **Condições do conselho sobre dinheiro** (`board.md`): licença comercial e preço do modelo conferidos na página
  da ElevenLabs (US$ 0,15 por minuto; uso comercial a partir do Starter, US$ 6 por mês). A garantia de refazer ou
  devolver está na conta (US$ 0,49 por venda). Imposto sobre a venda no Brasil não está incluído: um contador
  confere a estrutura antes de cobrar.

Every number below comes from the input file. Nothing is looked up or guessed.

### One música vendida

| line | per música vendida |
| --- | ---: |
| Price | $7.02 |
| Duas versões de 3 min na API de música (6 min x US$ 0,15) | -$0.90 |
| Prévias de quem não compra (3 por venda, 3 min x US$ 0,15) | -$1.35 |
| Letra por modelo de linguagem (estimativa, 5 rascunhos) | -$0.10 |
| Stripe cartão nacional (3,99% + R$ 0,39 = R$ 1,98) | -$0.35 |
| Garantia: refazer em 15% das vendas (US$ 0,90 x 0,15) | -$0.14 |
| Garantia: devolver em 5% das vendas | -$0.35 |
| Armazenamento de áudio e fotos e e-mails (estimativa) | -$0.02 |
| **Contribution** (what each música vendida leaves to pay the fixed costs) | **$3.81** (54%) |

### The margin that matters

Fixed costs: $28 a month (Vercel Pro $20, ElevenLabs Starter (licença comercial da API) $6, Firebase Blaze (Storage, estimativa) $1, Resend grátis (3.000 e-mails por mês) $0, Domínio (estimativa, US$ 12 por ano) $1).

- **Break-even: 1 música vendidas a day.** Below that you lose money every month.
- **Profit margin at your plan** (5 a day): **52%** of every sale, after every cost.

### Year 1, month by month

| month | música vendidas a day | revenue | profit | cumulative (after $48 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | $63 | $6 | -$42 |
| 2 | 0 | $105 | $29 | -$13 |
| 3 | 1 | $168 | $63 | $51 |
| 4 | 1 | $211 | $86 | $137 |
| 5 | 3 | $632 | $315 | $452 |
| 6 | 2 | $316 | $143 | $596 |
| 7 | 2 | $316 | $143 | $739 |
| 8 | 2 | $421 | $201 | $940 |
| 9 | 2 | $421 | $201 | $1,140 |
| 10 | 2 | $526 | $258 | $1,398 |
| 11 | 3 | $632 | $315 | $1,713 |
| 12 | 4 | $948 | $486 | $2,199 |

- **Year 1 operating profit: $2,247** on $4,760 of revenue.
- After the $48 startup spend: $2,199.
- Startup money earned back: month 3.
- Cash you need before it pays for itself: **$48**.

### What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 52% | 1 | $2,247 |
| Price -10% | 46% | 1 | $1,771 |
| Volume -20% | 51% | 1 | $1,731 |
| Unit costs +15% | 45% | 1 | $1,921 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.

## Marketing

Plano de aquisição sem anúncio pago, com base no painel completo (`founder/panel/results.md`), nos concorrentes
(`founder/competitors.md`) e nos números (`founder/numbers.json`, `founder/numbers-us.json`). Os canais e o
calendário são hipóteses a medir; nenhuma conversão aqui tem fonte.

### Posicionamento

Para o filho ou a filha adulta que quer dar à mãe ou ao pai um presente que emocione e não sabe o que dar de novo,
a Música de Presente é a canção que sai da história da família (você conta, revisa a letra e ouve uma prévia com o
nome certo antes de pagar), ao contrário do gerador que pede prompt e entrega um arquivo solto.

Versões testadas:

1. **Prévia primeiro:** "Ouça a música da sua mãe antes de pagar." Responde à objeção mais forte do painel: 55 de 100
   compradores dizem que comprariam com uma prévia com a história certa.
2. **Sem prompt:** "Você conta a história, a gente escreve a letra." Responde a "faço de graça no Suno" (17 de 100).
3. **Pronta para abrir:** "A música chega numa página para mandar por link." Diferença menor, porque o CustomSong
   já tem página e QR.

**Recomendada: a 1.** A trava principal do painel é confiança (40 de 74 recusas), e a prévia com a história é a única
resposta que o comprador consegue conferir sozinho.

### Canais

| Canal | Por que serve | Custo | Como saber se funcionou |
| --- | --- | --- | --- |
| Busca de cauda longa por data e parente (pt, en) | A Camila procura "presente diferente" uma semana antes da data | tempo de escrita | páginas indexadas e cliques no Search Console |
| Vídeo da reação de quem recebe (TikTok, Reels, Shorts) | É o conteúdo que o próprio presente gera | tempo, mais o consentimento de quem aparece | vídeos com mais de 10 mil views e pedidos vindos do link na bio |
| Convite na página do presente | Cada presente abre para pelo menos uma pessoa que ainda não usa | zero | porcentagem de páginas abertas que viram prévia iniciada |
| Comunidades de presentes e de mães (grupos de Facebook, subreddits de presentes, Reddit r/GiftIdeas) | Quem pergunta "o que dar à minha mãe" já está com o problema | tempo | cliques por postagem; sem divulgação paga |

Não faremos: anúncio pago (política, seção 1: só com anúncio vale 1), influenciador pago e diretório de casamento
no primeiro corte, porque o nicho é mãe e pai, não casamento.

### Calendário dos primeiros 30 dias

Âncora: Dia das Mães no Brasil, 2º domingo de maio, e Dia das Mães nos EUA, na mesma data. Lançamento sugerido em
meados de abril de 2027.

| Dia | Ação |
| --- | --- |
| L-14 a L-8 | 20 músicas de exemplo em pt e en (US$ 18); páginas de problema e de comparação no ar |
| L-7 | Landing com a prévia grátis; política de privacidade e prazo escritos |
| L-1 | Post de bastidor: "fiz uma música com a história da minha mãe" |
| L a L+7 | 5 vídeos curtos de reação (convidados reais, com consentimento) |
| L+8 a L+16 | Respostas úteis em comunidades; ajuste do que o Search Console mostra |

### Dez ganchos

1. "Minha mãe chorou antes do segundo verso." (vídeo, reação)
2. "Ouça a música da sua mãe antes de pagar." (landing)
3. "Você não escreve prompt nenhum." (resposta ao Suno)
4. "Nome certo na primeira vez: você diz como se fala." (resposta à pronúncia)
5. "Pronta em minutos. Agendada para o dia." (prazo)
6. "Apague tudo depois da entrega." (privacidade)
7. "R$ 39,90. Uma música que só a sua família entende." (Brasil)
8. "Songfinch cobra US$ 179. A sua família não precisa disso." (EUA)
9. "Não deu certo? Refazemos ou devolvemos em 7 dias." (garantia)
10. "O presente que você manda por link na véspera." (urgência)

### Números a observar

Prévias iniciadas por visita, prévia para compra, convites abertos que viram prévia, pacote de 3 depois da primeira
música (meta: 15%) e pedidos de reembolso (meta: 5%).

## Not done yet

- Pricing: run /founder-pricing
- Brand: run /founder-brand
- Operations: run /founder-ops
- Launch plan: run /founder-launch

_The panel is simulated buyers and the numbers are projections from your inputs. Confirm demand with real customers and costs with real quotes before you spend. Not financial, legal or tax advice._
