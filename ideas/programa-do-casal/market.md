---
etapa: market
veredito: continue
data: 2026-12-18
resumo: "Aprovada: nicho é quem puxa os assuntos do casal noivo; lançamento no Brasil e em Portugal. No painel de 100 compradores simulados, 3 compram e 0 dos 31 convidados. O preço de R$ 299 passa do limite aceito (R$ 249 no Brasil, € 49 em Portugal)."
---

# Mercado: Programa do Casal (versão para noivos)

> **Etapa:** Mercado (`/market`) · **Resultado:** Aprovada · 2026-12-18
>
> Aprovada: o nicho é quem puxa os assuntos do casal noivo; lançamento no Brasil e em Portugal. No painel de 100
> compradores simulados, 3 compram e 0 dos 31 convidados. O preço de R$ 299 passa do limite aceito (R$ 249 no Brasil,
> € 49 em Portugal).
>
> **Próximo passo:** a Monetização testa R$ 199 a R$ 249 (Brasil) e € 39 a € 49 (Portugal) e decide se o presente por link
> fica no MVP ou vira recurso secundário, já que nenhum dos 31 convidados do painel comprou.

Esta etapa não dá nota: o scorecard é da Triagem (25 de 35, mínimo 25) e a Decisão o revisa. O painel de 100 compradores
simula pessoas com um modelo de linguagem; a taxa de compra é teto, não previsão (política, seção 2). O que vale como
evidência são as objeções que se repetem e o que o painel diz do preço.

## Nicho

O menor grupo com o problema forte e alcançável sem anúncio pago: **a pessoa que puxa os assuntos num casal com
casamento marcado**, em geral a que também organiza a festa. Os 3 compradores do painel (de 100) são dessa linha: 2 são
"quem puxa os assuntos" (de 15 no painel, 13%) e 1 "gasta com o casamento sem medir" (de 15, 7%). Dois dos três estão nas faixas de renda mais
altas do painel, e dois são noivos de casamento no civil ou com curso da Igreja no Brasil. Nenhum dos 20
compradores que "comparam com o grátis", dos 15 que "só confiam em igreja ou terapeuta", dos 15 que "presenteiam em dinheiro",
dos 10 que "usam o ChatGPT para tudo" e dos 10 "céticos com privacidade" comprou.

Onde o nicho se reúne, pelo que a pesquisa achou: sites de casamento e listas de presente (iCasei, Casar.com, Casamentos.com.br),
busca por "perguntas antes de casar" e "conversa sobre dinheiro antes do casamento" (primeira página ocupada por Forbes Brasil,
Montepio e Casamentos.com.br) e o curso de noivos da paróquia. Detalhe em `research/mercados-2026-12-18.md`.

## Persona

**Camila, 31 anos, noiva, casamento no civil com festa daqui a 8 meses, em São Paulo.** Organiza fornecedores e lista de
convidados; o noivo está focado na festa. Já gastou milhares e paga algo que "prepare o casal" se parecer sério. Quer conversar
sobre quem paga o quê depois do casamento e sobre morar com a família de cada um, e acha difícil sentar para uma conversa longa.
**Gatilho de compra:** ver um exemplo real do roteiro e poder testar a primeira semana com o noivo antes de pagar.
**Quem aprova:** ela mesma decide a compra; o noivo só entra pelo convite, sem pagar. Se o noivo não topar responder, ela não
compra (o risco que mais aparece no painel).

## Objeções

Contagem sobre os 100 compradores, por leitura do texto de objeção e do motivo; um comprador pode somar mais de uma. As cinco
mais repetidas:

| Objeção | Quantos no painel | Resposta do produto |
| --- | --- | --- |
| O ChatGPT ou uma lista de perguntas grátis resolve | cerca de 56 | O programa faz o que eles não fazem: cada um responde sem ver o outro, a revelação só vem quando os dois respondem e o combinado fica guardado. Precisa de exemplo real do roteiro na página de venda, que 28 pediram |
| Presente de casamento é dinheiro ou cota de lua de mel | cerca de 47 | Não resolve. Todos os 31 convidados do painel passaram; o produto não muda o hábito. O presente por link vira recurso secundário até haver compra real (ver "O que o painel completo mudou") |
| O parceiro não vai responder todo dia | cerca de 46 | Semana de teste que o parceiro faz antes de o casal pagar, e ritmo livre quando o casal atrasa. Precisa do desenho da semana perdida antes de construir |
| O curso de noivos da Igreja já cobre | cerca de 40 | O programa não substitui e não dá certificado; vem antes, em casa e no horário do casal, e serve a quem casa só no civil. Para o público "só confia em igreja ou terapeuta" (0 de 15 compram) a resposta é fraca |
| Não confio num app novo com respostas íntimas | cerca de 36 | Consentimento específico para a semana de intimidade, só o casal vê, apagar tudo em autoatendimento, quem está por trás na página de venda. Já era condição do MVP na Triagem |

Outras duas pesam: preço (cerca de 42 citam, 13 dão como motivo principal) e falta de tempo com a festa (cerca de 39 citam).
O que mais virava o "não" em "talvez", nas respostas de "o que mudaria minha resposta": uma semana grátis (cerca de 53), o
casal pedir o programa de presente (cerca de 31), exemplo real do roteiro (cerca de 28), preço menor (cerca de 25), privacidade
clara (cerca de 22) e indicação de padre ou terapeuta (cerca de 20).

## Mercados

Papel: lançamento, expansão (com a ordem) ou fora (com o motivo). Preço de referência e meios de pagamento em
`research/mercados-2026-12-18.md`. Câmbio: US$ 1 = R$ 5,77 e € 1 = R$ 6,15 em 2026-12-16.

| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Pagamento | Papel | Por que | Fonte |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Brasil | pt-br | Cursos de noivos da Hotmart (religiosos, sem preço na página) e da paróquia; CoupleZing, Namoridos, Nurtr (apps de casal) | Aceito no painel: R$ 59 a R$ 249 (US$ 10 a 43), ponto ideal R$ 80, "caro demais" na mediana em R$ 299; apps de R$ 14,90 por mês a R$ 499,90 por ano | Cartão em reais pela Stripe; Pix só por convite da Stripe para empresa no Brasil | **Lançamento (principal)** | 948.925 casamentos civis em 2024, 26 vezes o volume de Portugal; 2 dos 3 compradores do painel; nenhum programa para noivos, com resposta em separado, com preço visível | [IBDFAM](https://ibdfam.org.br/noticias/divorcios-caem-e-casamentos-sobem-em-2024-aponta-ibge); painel em `founder/panel/` |
| Portugal | pt-pt | Curso de Preparação para o Matrimónio da Igreja (2 dias, sem valor na página); nenhum app de noivos achado | Aceito no painel: € 15 a € 49 (US$ 16 a 53), ponto ideal € 15, "caro demais" na mediana em € 60; a oferta de € 49 fica no limite | Cartão e MB Way pela Stripe | **Lançamento (segundo)** | Mesmo idioma e mesmo conteúdo, sem custo extra de produção; 37.714 casamentos em 2025, o maior número em 15 anos; nenhum concorrente achado; 1 dos 3 compradores do painel | [RTP, INE](https://www.rtp.pt/noticias/pais/portugal-registou-quebra-de-casamentos-em-2024-ine_n1651216); [Stripe MB Way](https://docs.stripe.com/payments/mb-way) |
| Espanha | es | Curso presencial da Universidad de Navarra; Ascension Press em espanhol | € 50 por casal no presencial (US$ 54); US$ 52,95 na Ascension | Cartão pela Stripe; Bizum não conferido | **Expansão, 1º** | 175.364 casamentos em 2024, 4,8 vezes Portugal; o preço de referência cabe no de lançamento. Exige traduzir 42 exercícios e 6 roteiros, e o painel não cobriu o mercado | [INE Espanha](https://www.ine.es/dyngs/Prensa/es/MNP2024.htm) |
| México | es | Curso prenupcial oficial e gratuito do Registro Civil da Cidade do México | grátis | SPEI e CoDi, não conferidos | **Fora** | O curso obrigatório e grátis tira a razão de pagar por um equivalente; o presente por link e os sites de casamento são do Brasil | [Posta](https://www.posta.com.mx/cdmx/como-tramitar-la-constancia-del-curso-prenupcial-en-cdmx/vl2116884) |
| EUA, Reino Unido, Canadá, Austrália | en | Mrs & Mrs (US$ 99), Prepare/Enrich (US$ 90 a 150), Ascension Press (US$ 52,95), Lasting (US$ 11,99 a 89,99) | US$ 53 a 150 por casal | Cartão | **Fora** | O inglês já tem curso de noivos com avaliação e preço de US$ 99; o programa não chega com diferencial de idioma | `founder/competitors.md` |
| Colômbia, Argentina, Chile | es | não pesquisados | não pesquisado | não pesquisado | **Fora (por ora)** | Sem sinal de demanda nem de canal; entram só depois de a Espanha provar o espanhol | |

Não houve empate no lançamento: Portugal vem com o mesmo idioma e o mesmo conteúdo do Brasil e custa quase nada para abrir; a
Espanha custaria tradução e um mercado sem painel. Por isso não há pergunta de mercado para o board.

## O que o painel completo mudou em relação à triagem

- **Compra:** 3 de 100 comprariam (3%), contra 0 de 20 na Triagem. É teto, não previsão. Brasil: 2 de 50; Portugal: 1 de 50.
- **Preço, Brasil (50 compradores):** a faixa aceita vai de R$ 59 a R$ 249, o ponto ideal é R$ 80 e o de indiferença R$ 130.
  A mediana de "começa a ficar caro" é R$ 194,50 e a de "caro demais" é R$ 299; 31 dos 50 dão R$ 299 ou menos como "caro demais".
  A Triagem tinha lido "caro demais" em R$ 250 com 17 respostas em reais; com 50 a mediana sobe, mas o preço de R$ 299
  continua no teto. Fica acima do limite de R$ 249.
- **Preço, Portugal (50 compradores):** faixa aceita de € 15 a € 49, ponto ideal € 15, indiferença € 29; mediana de
  "começa a ficar caro" € 39 e de "caro demais" € 60. A oferta de € 49 está no limite: 12 de 50 dizem que é caro demais.
- **Potencial de receita:** R$ 249 são US$ 43 e € 39 são US$ 42, os dois ainda na faixa da nota 3 (US$ 30 a 80). R$ 149 (US$ 26)
  derrubaria a nota para 2 e a nota total para 24, como a Triagem avisou. O `/monetize` testa o meio.
- **Presente por link:** nenhum dos 31 convidados do painel comprou (16 no Brasil, 15 em Portugal), e cerca de 47 compradores
  dizem que presente de casamento é dinheiro ou cota. A Triagem deu Aquisição 4 pela estrutura do loop, sem conversão provada, e
  avisou que sem prova do convidado a nota cairia para 3 e o total para 24. O painel não prova isso, e a política não deixa a
  taxa dele definir nota; mas também não sustenta o 4. **Esta é a nota mais fraca do dossiê**: o `/decide` precisa tratá-la como
  não provada. Sobra um canal nomeado (busca de cauda longa, sites de casamento) que sustenta o 3.
- **Confiança:** é o motivo principal de 44 dos 97 que não compram, e vem sobretudo de "só confio em igreja ou terapeuta" e de
  quem tem medo de guardar resposta íntima num app novo. Confirma o que a Triagem listou; não é item novo.
- **O que não mudou:** substituto grátis (ChatGPT, listas, curso da Igreja) continua sendo a objeção mais repetida, e o ativo
  que sobra contra a cópia é o combinado guardado do casal.

## Perguntas em aberto

Nenhuma para quem acompanha o board. Ficam para as próximas etapas: se o presente por link entra no MVP ou vira recurso
secundário (Monetização), o preço entre R$ 199 e R$ 249 e entre € 39 e € 49 (Monetização), se a conta Stripe do Brasil
terá Pix (Decisão) e qual semana de teste grátis o parceiro faz antes de o casal pagar (Telas).
