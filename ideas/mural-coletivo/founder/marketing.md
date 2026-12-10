# Marketing: Mural Coletivo (nome de trabalho)

Plano de aquisição sem anúncio pago, para o lançamento nos EUA e no Canadá, em inglês. Base: `founder/panel/results.md`,
`founder/competitors.md`, `founder/offer.md`, `pricing.md` e `founder/numbers.json`. Painel simulado é pesquisa, não
depoimento: nenhuma frase dele vai para anúncio ou página.

## Posicionamento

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

## Canais

| Canal | Por que serve a este comprador | Custo | Como saber que funcionou |
| --- | --- | --- | --- |
| Loop do mural ("Make your own" no fim da página de recado) | Cada mural é aberto por 10 a 50 pessoas, e quem recebe vira o próximo organizador | Zero de caixa | Murais novos criados por quem chegou por uma página de recado |
| Páginas de busca de cauda longa e de comparação | Quem pesquisa "group card for coworker leaving" já tem a dor e está perto de pagar | Tempo de escrita | Visitas de busca e murais criados a partir delas |
| Diretórios G2 e Capterra | Quem compara ferramentas de cartão de grupo olha os dois; Kudoboard tem mais de mil avaliações lá | Zero de caixa (listagem gratuita) | Avaliações próprias e visitas vindas do diretório |
| Loja de apps do Slack | Dana, a persona, vive no Slack; os apps de aniversário que existem lá (HuddleCard, BirthdayBot) mostram que a loja traz esse comprador | Tempo de integração, fora do MVP | Instalações |

O que não entra agora: anúncio pago (o CAC máximo do avulso, abaixo, é pequeno demais), feiras de RH (sem lista confirmada), cold
e-mail para RH (a objeção de dado de funcionário pesa mais com estranho) e Product Hunt (traz curiosos, não organizadores).

## Calendário de 30 dias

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

## Dez ganchos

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

## Orçamento e CAC máximo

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

## Três números por semana

| Número | Nível que pede mudança |
| --- | --- |
| Murais criados por visitante de busca ou de diretório | Menos de 1 em 20 |
| Murais grátis que passam de 10 recados e viram compra | Menos de 1 em 10 (o painel deu 20%, teto) |
| Murais novos criados por quem chegou pelo "Make your own" | Zero em duas semanas: o loop não existe |
