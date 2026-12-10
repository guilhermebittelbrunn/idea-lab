---
etapa: market
veredito: continue
data: 2026-12-10
resumo: Lança só no Brasil (pt-br, R$ 219, dentro da faixa aceitável de R$ 62 a 321); a Espanha vem depois, com preço de teste de € 35 a 39. No painel completo, 21 de 50 brasileiros e 10 de 50 espanhóis aceitam o teste grátis, e 79 de 100 duvidam que o pai responda toda semana.
---

# Mercado: Livro de Memórias

> **Etapa:** Mercado (`/market`) · **Resultado:** Aprovada com ajuste · 2026-12-10
>
> Lança só no Brasil (pt-br, R$ 219, dentro da faixa aceitável de R$ 62 a 321); a Espanha vem depois, com preço de teste de € 35 a 39. No painel completo, 21 de 50 brasileiros e 10 de 50 espanhóis aceitam o teste grátis, e 79 de 100 duvidam que o pai responda toda semana.
>
> **Próximo passo:** o `/monetize` calibra o teste grátis de 3 respostas, o reembolso proporcional e o preço da Espanha. Ele também confere se a Stripe libera o Pix para a conta do fork, porque a documentação marca o Pix como "invite only" no Brasil.

O trabalho é sobre a versão vigente da ideia: a variante `teste-3-respostas`, escolhida no board em 2026-12-10. O comprador cadastra o contador sem pagar, as três primeiras perguntas são grátis e a cobrança só abre depois da terceira resposta. O reembolso é proporcional até a semana 12, e o PDF sai a qualquer momento.

## Nicho

O menor grupo com o problema forte e alcançável sem anúncio pago: **filhos e filhas de 35 a 55 anos, de renda média-alta, com um pai ou uma mãe de 70 anos ou mais que usa WhatsApp e mora em outra cidade**, comprando um presente de data (Dia dos Pais em agosto, Natal, aniversário de 70 ou 80 anos).

- No Brasil, 32,1 milhões de pessoas têm 60 anos ou mais, 56% a mais que em 2010 ([IBGE, Censo 2022](https://www.ibge.gov.br/novo-portal-destaques/38244-ibge-divulga-hoje-em-1-de-novembro-o-texto-censo-demografico-2022-populacao-por-idade-e-sexo-pessoas-de-60-anos-ou-mais-de-idade.html), consultado em 2026-12-10). Não achei número de quantos filhos adultos compram presente desse tipo; o tamanho do nicho fica sem número.
- O painel mostra onde o interesse se concentra. No Brasil, quem sente que o tempo dos pais está acabando compra em 78% dos casos (7 de 9), e quem compra por data, em 55% (6 de 11). Quem já resolve com áudio no WhatsApp compra em 14% (1 de 7), e o caçador de oferta, em 0% (0 de 5).
- Por renda, a compra sobe de 31% (abaixo de US$ 97 mil por ano) para 53% (acima de US$ 201 mil). O nicho é o filho que não pesa R$ 219.

Cuidado com o número: "compra" aqui quer dizer "aceita o teste grátis e paga se o pai responder três vezes". Ele mede disposição de começar, não de pagar. O painel de 20 compradores da triagem, com o ano pago adiantado, deu 2 de 20 (10%); com o teste grátis deu 21 de 50 (42%). A diferença vem do risco que o teste tira, mas o modelo de linguagem tende a concordar, então 42% é teto. A taxa que decide é a de contadores que respondem três vezes, e nenhum painel mede isso.

## Persona

**Carla, 43 anos, analista sênior em São Paulo.** O pai, viúvo, tem 76 anos e mora em Londrina. Ele manda áudio no WhatsApp todo domingo e nunca digitou um parágrafo. Carla guardou as fotos antigas da família num álbum digital e já comprou um livro de perguntas para ele, que parou na página 4. Em agosto ela procura o presente do Dia dos Pais.

- **Gatilho de compra:** o pai teve um susto de saúde, ou ele vai fazer 75 anos, ou o Dia dos Pais está a três semanas.
- **Quem aprova:** ela mesma. Consulta os irmãos, que viram os leitores convidados. Quem paga e quem lê são pessoas diferentes do contador, e é o contador quem decide se o produto funciona.
- **O que a faz pagar:** a cobrança só depois de ele responder três vezes. O medo dela não é o preço, é o pai parar na terceira semana.

## Objeções

Contei por palavra-chave as respostas de "objeção principal" dos 100 compradores dos dois painéis (Brasil e Espanha). A contagem é aproximada, e um comprador pode citar mais de uma.

| Objeção | Quantos no painel | Resposta do produto |
| --- | ---: | --- |
| O pai ou avô não vai responder toda semana, ou larga cedo | 79 de 100 (40 no Brasil, 39 na Espanha) | Responde em parte: a cobrança só abre depois da terceira resposta e há reembolso proporcional até a semana 12. Não responde o caso de o contador parar depois da semana 12. Lembrete e pergunta fácil são o que o produto pode fazer; a taxa real só o piloto mede. |
| O livro sai só em PDF, sem impressão | 27 de 100 (15 e 12); 29 pedem impressão incluída para mudar de ideia | Não responde no MVP: a impressão está fora. O `/monetize` calcula o custo de impressão em reais para decidir se vale um extra pago. |
| O pai só manda áudio, não digita nem dita | 25 de 100 (16 e 9); 31 pedem resposta por áudio para mudar de ideia | Responde em parte: o ditado do teclado vale no MVP, mas áudio com transcrição é o pedido mais repetido e o rascunho o deixou de fora. Vai para as Telas e a Decisão como o primeiro candidato a entrar. |
| O serviço fecha e as histórias somem | 21 de 100 (15 e 6); 21 pedem baixar tudo a qualquer hora | Responde: o PDF sai a qualquer momento e a exportação fica no MVP. |
| R$ 219 (ou € 49) é caro perto de um livro de perguntas de R$ 50 (ou € 15) | 12 de 100 citam preço como motivo de recusa (5 e 7) | Responde com o preço em faixa aceitável no Brasil (R$ 62 a 321), mas não na Espanha, onde € 49 passa do ponto de indiferença (€ 35). |

Outra objeção, com 9 menções (4 e 5): deixar as histórias da família numa empresa que não conhece. Ela vira o consentimento do contador e o apagar tudo, que a triagem já pôs no MVP.

Os cinco primeiros motivos de recusa por código, nos dois painéis juntos (69 recusas entre os 100 compradores): confiança 29 (9 e 20), hábito 17 (9 e 8), preço 12 (5 e 7), necessidade 8 (4 e 4), conveniência 3 (2 e 1).

## Mercados

| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Pagamento | Papel | Por que | Fonte |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Brasil | pt-br | MyStories (ajuda e perguntas em pt-BR), Weera, livros de perguntas | MyStories US$ 99 (R$ 562 a R$ 5,68); Weera R$ 399,90 (US$ 70); livros R$ 49,90 a R$ 89,90 (US$ 9 a 16) | Cartão pela Stripe. O Pix aceita só pagamento único em BRL e está "invite only" para conta no Brasil; confirmar no `/monetize` | **Lançamento** | Painel de 50: 21 compram (42%). Faixa aceitável R$ 62 a 321; R$ 219 fica entre o ponto de indiferença (R$ 151) e o teto (R$ 321). 32,1 milhões de pessoas com 60 anos ou mais. Idioma do core, preço em reais, concorrente já em pt-BR mas a R$ 562 | [MyHeritage](https://www.myheritage.com/help/pt-BR/articles/12852242-quanto-custa-o-mystories-e-o-que-esta-incluso-na-assinatura), [Stripe Pix](https://docs.stripe.com/payments/pix/accept-a-payment?payment-ui=checkout), [IBGE](https://www.ibge.gov.br/novo-portal-destaques/38244-ibge-divulga-hoje-em-1-de-novembro-o-texto-censo-demografico-2022-populacao-por-idade-e-sexo-pessoas-de-60-anos-ou-mais-de-idade.html) |
| Espanha | es | MyStories (espanhol na lista de idiomas), Storyworth (página em es, cobra em dólar), Memorygram, livros de perguntas | Storyworth US$ 59 a 199; livro "Abuelo, ¿me cuentas tu historia?" € 15,90; o preço em dólar do € 49 do rascunho não tem cotação do euro com fonte | Cartão. O Bizum sai pela Stripe, com itens em EUR (a documentação que achei é a "edge"; conferir se já é geral) | **Expansão 1** | Painel de 50: 10 compram (20%), e só 4% (1 de 23) na classe média. Faixa aceitável € 15 a 65; € 49 está acima do ponto de indiferença (€ 35). 10,18 milhões de pessoas com 65 anos ou mais. Entra com preço de teste de € 35 a 39 e banco de perguntas escrito para a Espanha | [Stripe Bizum](https://edge-docs.stripe.com/payments/bizum/accept-a-payment), [Polifemo](https://www.polifemo.com/libros/abuelo-me-cuentas-tu-historia-para-ti-abuelo-edicion-especial/314651/), [Storyworth es](https://welcome.storyworth.com/es/1), [Alicante Plaza, a partir do INE](https://alicanteplaza.es/alicanteplaza/espana/espana-supera-por-primera-vez-los-10-millones-de-habitantes-mayores-de-65-anos-el-207-de-la-poblacion) |
| México | es | Os mesmos de língua espanhola; concorrente local não pesquisado | Sem preço de referência com fonte | OXXO pede itens em MXN e conta com sede no México, o que a conta do fork provavelmente não tem; cartão como padrão | **Expansão 2** | Mesmo texto em es do core, banco de perguntas próprio. Sem painel, sem tamanho de nicho e sem concorrente local: entra depois da Espanha mostrar o que o es rende | [Stripe OXXO](https://docs.stripe.com/payments/oxxo/accept-a-payment) |
| Portugal | pt-PT | Livros de perguntas; a ajuda do MyStories lista só português do Brasil | Livro para mães € 17,75 | Cartão e MB Way pela Stripe, em euros (conferido na triagem) | **Expansão 3** | O idioma é lacuna real, mas pt-PT não é idioma do core (só pt-br, en e es), o que pesa no Tamanho do MVP. Entra quando houver venda no Brasil que justifique a localização | [Continente](https://www.continente.pt/produto/avos-contem-me-como-foi-varios-autores-8637880.html), [MyHeritage](https://www.myheritage.com/help/pt-BR/articles/12852572-quais-idiomas-o-mystories-suporta) |
| EUA, Reino Unido, Canadá, Austrália | en | Storyworth, MyStories, Remento, My Life in a Book | US$ 59 a 199 | Cartão | **Fora** | Mercado cheio, com dezenas de milhares de avaliações no Storyworth e sem diferencial hoje. Não entra no horizonte desta versão | [Trustpilot](https://uk.trustpilot.com/review/storyworth.com?page=5) |

**Por que não há empate no lançamento:** a política manda decidir por demanda, concorrência, preço em dólar e canal, sem preferência pelo Brasil. O Brasil leva nos quatro: 42% contra 20% no painel, preço dentro da faixa aceitável contra preço acima do ponto de indiferença, e o mesmo concorrente (MyStories) cobrando US$ 99 nos dois. Na Espanha o painel pede um preço entre € 25 e € 39. Com € 49 caindo no meio da faixa "cara", a Espanha não é par do Brasil no lançamento. Fica como a primeira expansão, e a pergunta de mercado não vem.

**Onde o público já se reúne:** não achei um grupo de Facebook de genealogia no Brasil com tamanho confirmado; as comunidades em português que a busca devolveu foram a do [FamilySearch](https://community.familysearch.org/pt/group/155-pesquisa-genealogica) e o fórum do Geneanet, sem número de membros. As buscas de "presente para avó" e "presente para mãe" no Dia das Mães (segundo domingo de maio) devolvem listas de blogs comerciais e o livro de perguntas da Companhia das Letras ([Cia. das Letras](https://www.companhiadasletras.com.br/9786584954823-mae--quero-ouvir-sobre-sua-vida/p), 2026-12-10); a medição de resultados fracos é do `/seo`. O loop do produto (história enviada a 3 a 10 parentes, com "dê um livro destes") continua sem conversão medida.

**Idioma:** o problema se busca em português no Brasil e em espanhol na Espanha. Os dois são idiomas do core. O banco de perguntas é escrito por país, e a Espanha leva perguntas próprias, não a tradução das brasileiras.

## O que o painel completo mudou em relação à triagem

- **Compra:** de 2 em 20 (10%) para 21 em 50 no Brasil (42%). A mudança vem do teste grátis, não de público novo: 8 dos 21 compradores citam a confiança ("só pago depois que ele responder") como motivo.
- **Preço:** o painel brasileiro aceita de R$ 62 a R$ 321, com ponto de indiferença em R$ 151. R$ 219 fica dentro, na metade cara da faixa. O piso de R$ 62 e a mediana de "pechincha" em R$ 120 mostram que o comprador ainda mede o preço pelo livro de R$ 50, não pelo MyStories a R$ 562.
- **Espanha:** o painel espanhol aceita de € 15 a € 65, com indiferença em € 35. O preço de € 49 do rascunho é alto para esse público; uma faixa de € 35 a 39 fica no meio.
- **O que sobe de importância:** resposta por áudio. Era "fora do MVP" no rascunho, e é o pedido que mais vira o "não" em 31 dos 100 compradores. O PDF sem impressão é o segundo (29 de 100).
- **O que continua sem resposta:** quantos contadores respondem três vezes. É o número que define se o teste grátis vira receita, e a triagem já o listou como o risco central.

## Perguntas em aberto

Nenhuma para quem acompanha o board. O lançamento no Brasil é decisão pelos números acima, não empate. Para as próximas etapas:

- `/monetize`: confirmar o Pix para a conta do fork, o custo de impressão em reais, o preço da Espanha (€ 35 a 39) e se o reembolso proporcional até a semana 12 fecha a conta.
- `/screens` e `/decide`: pesar a entrada de resposta por áudio com transcrição no MVP, contra os 31 compradores que a pedem.
- LGPD: o consentimento do contador (triagem) já vale para o Brasil; o GDPR da Espanha fica para a expansão, com fonte.
