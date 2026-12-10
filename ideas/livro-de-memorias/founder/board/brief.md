# Livro de Memórias (nome de trabalho)

- What it is: um presente anual em que o filho ou neto manda uma pergunta por semana ao pai ou avô, que responde por um link sem senha e sem app; a família lê cada história por e-mail e, no fim das 52 semanas, sai o livro em PDF.
- Who it is for: quem paga é o filho ou neto adulto, de 30 a 55 anos, que compra como presente (Dia das Mães, Dia dos Pais, Natal, aniversário de 70 ou 80 anos). Quem usa é o pai, a mãe ou o avô. Quem lê é a família convidada.
- What it sells, at what price: um ano de perguntas semanais, histórias por e-mail para a família e o PDF do livro. Brasil: R$ 199 a R$ 249 por ano (cerca de US$ 36 a 45), com Pix e cartão. Portugal e Espanha: € 49 por ano (cerca de US$ 53). Renovação anual e cópia extra do PDF por parente.
- Where and how: online. O comprador paga e cadastra o contador; o contador recebe a pergunta toda semana por link (WhatsApp ou e-mail) e responde digitando ou ditando pelo teclado do celular. Canal: cada história enviada a 3 a 10 parentes traz "dê um livro destes de presente"; datas de presente (Dia das Mães, Natal); grupos de genealogia e família.
- Budget and constraints: MVP de cerca de 8,5 dias sobre o core (Next.js, Stripe, Resend); sem impressão do livro, sem áudio gravado, sem app nativo. Português primeiro, espanhol depois, inglês como expansão.
- Substitutos conhecidos: áudios no WhatsApp; livros impressos de perguntas (R$ 49,90 a R$ 59,90); Storyworth (US$ 69 a 199), Remento, My Life in a Book, Memorygram; MyStories da MyHeritage (US$ 99).

## Contexto adicional
- Pedido original: Storyworth cobra US$ 69 a 199 por ano e tem cerca de 65 mil avaliações no Trustpilot (nota 4,7); reclamações sobre edição, qualidade de foto e custos que aparecem tarde. Remento US$ 99, My Life in a Book US$ 79, Memorygram US$ 123,50 (edição em espanhol). MyHeritage MyStories US$ 99 por ano, com livro impresso e frete incluídos; ajuda em pt-BR.
- Livros impressos de perguntas no Brasil: "Vó, quero ouvir sobre sua vida" (R$ 59,90) e "Pai, quero ouvir sobre sua vida" (R$ 49,90).
- Dados de uso: 80,3% dos brasileiros com 60+ têm celular próprio; 87% dos idosos conectados usam app de mensagens (TIC Domicílios 2023-2024); idosos de baixa escolaridade têm dificuldade para digitar e baixar app.
- Operação: o comprador cadastra o contador e os leitores; o produto manda a pergunta, o lembrete e o e-mail da história sozinho. Cobrança única anual pela Stripe (Pix e cartão). O produto não tem equipe de conteúdo: o banco de perguntas é escrito uma vez por mercado.
- Risco já levantado: o produto depende de o idoso responder toda semana; se ele parar, o comprador tem um ano pago sem livro. Ainda não há dado de taxa de resposta.
