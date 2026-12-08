---
etapa: brand
veredito: continue
data: 2026-12-08
---

# Marca: Racha Casa

A marca não mexe no scorecard, então o veredito segue `continue`. A triagem fechou em 24 de 35 e foi liberada por quem arrastou o card; o risco aberto continua sendo a falta de comprador (0 compras em 100 no painel completo, [`market.md`](market.md)), não o nome.

## Nome

Gerei 24 nomes em português, entre descritivos ("Racha Casa", "Divide Lar", "Rateio Casa"), de resultado ("Tudo Acertado", "Casa Quite") e curtos ("Rateia", "Rachei", "Racha"). Primeiro filtro: `.com` e `.com.br` livres. Ficaram dez: rachacasa, rateiacasa, casaconta, acertacasa, dividelar, contaacerto, tudoacertado, dividecasa, rateiocasa e casaquite. Cortei os que ficam perto de um concorrente do [`founder/competitors.md`](founder/competitors.md) (Divide Lar e Divide Casa lembram o DivideAe), o que tem perfil ocupado com o mesmo nome (Casa Conta) e os que soam fracos em voz alta (Conta Acerto, Rateia Casa, Rateio Casa). Os quatro abaixo passaram.

| Nome | Marca (INPI) | Domínio | Perfis | Confusão | Resultado |
| --- | --- | --- | --- | --- | --- |
| **Racha Casa** | Sem pedido para "RACHA CASA" (busca exata e por radical). "RACHA" só traz marcas sem relação: Racha Cuca, Vai ou Racha, Racha Panela | `rachacasa.com` e `rachacasa.com.br` livres | `@rachacasa` ocupado no Instagram (conta pessoal) e no X; `@rachacasaapp` livre nos dois; LinkedIn `rachacasa` livre | Existe um app iOS "Racha a Conta", de conta de restaurante, fora do `competitors.md`. "Rachar a conta" é expressão comum, então não vira exclusividade | Passa, com o handle `@rachacasaapp` |
| **Acerta Casa** | Sem pedido para "ACERTA CASA". O mais próximo é "ACERTA! CASA DO CRÉDITO", classe 36, pedido indeferido | `acertacasa.com` e `.com.br` livres | `@acertacasa` livre no Instagram e no X; LinkedIn livre | Nenhum app com esse nome nas buscas | Passa |
| **Casa Quite** | Sem pedido para "CASA QUITE" nem marca relevante com "QUITE" | `casaquite.com` e `.com.br` livres | `@casaquite` ocupado no Instagram (conta sem nome); `@casaquiteapp` livre no Instagram e no X; LinkedIn livre | Nenhum app com esse nome | Passa, com o handle `@casaquiteapp` |
| **Tudo Acertado** | Sem pedido para "TUDO ACERTADO" | `tudoacertado.com` e `.com.br` livres | `@tudoacertado` livre no Instagram e no X; LinkedIn livre | Nenhum app com esse nome | Passa na checagem, mas promete o que o produto não faz (abaixo) |

**Como chequei (2026-12-08).** Marca: busca de marcas do INPI (pePI), exata e por radical, sem filtro de classe; olhei as classes 9, 35, 36 e 42 no resultado. Não consultei registro fora do Brasil porque o lançamento é só no Brasil ([`market.md`](market.md)). A busca pública não substitui o parecer de quem trabalha com marcas, e nada foi registrado. Domínio: RDAP da Verisign (`.com`) e do Registro.br (`.com.br`); "livre" quer dizer que o registro respondeu "não encontrado", sem nenhum registro feito (política, seção 4). Instagram: título da página pública do perfil, que traz o nome da conta quando ela existe. X: o endpoint público de disponibilidade de nome de usuário. LinkedIn: página de empresa. Não deu para checar TikTok, que devolve a mesma página com ou sem conta.

**Recomendado: Racha Casa.** É o único dos quatro que diz o que o produto faz na primeira leitura, com a palavra que o público usa ("rachar as contas da casa"), e isso ajuda nas buscas de cauda longa do [`seo.md`](seo.md) e na página do morador, que chega pelo WhatsApp de alguém que não conhece o app. Já é o nome de trabalho de todo o dossiê, então posicionamento, páginas e comparativos não mudam. O custo é o handle: `@rachacasa` está ocupado, e o perfil fica `@rachacasaapp`. A segunda opção é Acerta Casa, que tem todos os perfis exatos livres. Casa Quite brinca com "quite", mas a palavra soa formal para quem tem 24 anos. Tudo Acertado ficou por último porque sugere que o pagamento foi confirmado, e a triagem proíbe essa promessa: o produto gera o Pix, não confirma que ele caiu.

**Escolhido: Racha Casa** (board, 2026-12-08), com o perfil `@rachacasaapp` no Instagram e no X e `rachacasa` no LinkedIn. Na resposta veio uma pergunta: como o nome fica na versão em inglês e em espanhol. A resposta está na seção seguinte.

### Inglês e espanhol

O lançamento é só no Brasil e em pt-br ([`market.md`](market.md)), mas o core entrega a interface em pt-br, en e es desde o primeiro dia ([`.claude/core-stack.md`](../../.claude/core-stack.md)). Então o fork já nasce com as três línguas, mesmo sem vender fora.

**O nome não se traduz.** "Racha Casa" é nome próprio e fica igual nos três idiomas, como Nubank ou Mercado Pago. O que muda por idioma é o texto em volta: a tagline, a descrição da loja e a interface, que vão para as chaves de tradução do `@repo/internationalization`. Traduzir a marca ("Split House", "Divide Casa") criaria três marcas para registrar, três handles e três domínios, e "Divide Casa" ainda esbarra no DivideAe, que já cortei acima.

**Como o nome soa lá fora:**

- **Espanhol:** "casa" é igual. "Racha" existe, mas quer dizer sequência ou rajada ("buena racha" é maré de sorte), não dividir; o verbo "rachar" não existe com esse sentido. Quem fala espanhol lê o nome sem entender o que o produto faz, mas sem nada negativo. Por isso o nome sempre aparece com uma frase descritiva ao lado.
- **Inglês:** nenhuma das duas palavras tem sentido. O nome vira uma marca opaca e precisa da frase descritiva ainda mais.

**Frase descritiva por idioma**, para usar junto do nome na loja, no `<title>` e na prévia do link:

| Idioma | Tagline | Descritor curto |
| --- | --- | --- |
| pt-br | Cada um com a sua parte. E o Pix pronto. | Divida as contas da casa |
| es | Cada quien con su parte. Y el pago listo. | Divide los gastos de la casa |
| en | Everyone pays their share. Payment ready. | Split household bills |

Em espanhol e inglês a tagline troca "Pix" por "pago"/"payment": o Pix só existe no Brasil, e prometer Pix a quem não tem não faz sentido. Fora do Brasil o produto perde o diferencial, que é o motivo de o `market.md` não recomendar um segundo país.

**Se um dia houver segundo país:** `rachacasa.com` já serve de domínio global, e a busca do INPI só cobre o Brasil. Antes de investir lá, falta buscar a marca no registro local (IMPI no México, EUIPO na União Europeia, USPTO nos Estados Unidos) e decidir com dados se um nome local converte melhor que "Racha Casa" com descritor. Até lá, a recomendação é uma marca só.

Voz e aparência valem para os três idiomas sem mudança.

## Voz

Quem lê é a Bruna, que faz a conta e cobra no grupo. A voz é a de um colega de casa organizado que resolve sem sermão.

| Traço | Faça | Não faça |
| --- | --- | --- |
| Direta | Número e prazo na primeira linha: "Sua parte em dezembro: R$ 412,30." | Abrir com "Olá! Que bom ter você aqui" antes do valor |
| Leve | Usar o jeito de falar da casa: "racha", "acertar", "quem viajou não paga o mercado" | Piada com quem deve ou tom de cobrança de banco |
| Justa | Mostrar a conta por trás de cada valor e dizer como ela foi feita | Culpar alguém ("Você está atrasado") ou prometer que o Pix foi confirmado |

Antes e depois, com a segunda linha do [`founder/pitch.md`](founder/pitch.md):

- Antes: "Cada morador recebe o quanto deve com um Pix copia e cola pronto, sem limite de lançamentos."
- Depois: "Todo mês, cada um recebe a parte dele e o Pix pronto pra pagar. Lança quanto quiser."

## Promessa e tagline

**Promessa:** todo mês, cada morador recebe o valor certo da parte dele e um Pix pronto, sem você refazer a conta.

Taglines:

1. **Cada um com a sua parte. E o Pix pronto.** (escolhida: diz o rateio e o diferencial em sete palavras, sem prometer confirmação)
2. A conta da casa, rachada todo mês.
3. Lança uma vez, racha todo mês.

## Aparência

**Direção:** casa, não banco. O nicho tem verde e azul-petróleo de sobra (Splitwise é verde, Tricount é azul, a marca do Pix é verde-água) e fala como app de finanças. Aqui o tom é de cozinha de república: terracota quente, amarelo de destaque, fundo creme, números grandes. Estilo `friendly`.

**Cores**, com contraste medido pela fórmula do WCAG 2.1:

| Papel | Hex | Uso | Contraste |
| --- | --- | --- | --- |
| Primária (terracota) | `#B54A2A` | botões, links, valor principal | branco sobre ela: 5,28:1 (AA); ela sobre o fundo creme: 5,12:1 (AA) |
| Destaque (amarelo) | `#F2B544` | selo "pago", realce do saldo, fundo de chamada | texto `#1F1A17` sobre ela: 9,41:1 (AAA). Não usar como cor de texto sobre fundo claro |
| Texto | `#1F1A17` | texto corrido | sobre o fundo creme: 16,72:1 |
| Fundo | `#FFFBF5` | fundo claro | — |
| Fundo escuro | `#1A1614` | tema escuro | texto `#F5EFE8`: 15,74:1; destaque: 9,81:1; primária clareada `#E07A55` para links: 6,06:1 |

**Fonte:** Plus Jakarta Sans (Google Fonts, licença OFL), da mesma família em títulos e texto. Ela tem algarismos tabulares, o que mantém os valores alinhados nas tabelas de rateio.

**Raio:** `lg`. Cantos arredondados combinam com o tom leve e funcionam bem nos cartões de cada morador.

**Logo (brief, sem conceito gerado):** uma casa simples dividida ao meio por uma linha diagonal, como um "racha" que separa as partes, em terracota. Tem de ler a 32 px como ícone de app e na pré-visualização do link no WhatsApp. Evitar losango ou qualquer forma que lembre o símbolo do Pix, cifrão e moeda.

**Referências:** a clareza de valores do Nubank e do app do Mercado Pago (número grande, uma ação por tela), o calor de cores de apps de receita e de casa. Nada copiado de concorrente direto.

**Primeiros pontos de contato:**

1. Página inicial: "Cada um com a sua parte. E o Pix pronto." e um exemplo de rateio de quatro pessoas com os valores.
2. Página do morador (vem pelo WhatsApp): nome da casa, valor dele em destaque, botão "Copiar Pix" e a conta aberta logo abaixo.
3. Mensagem de cobrança pronta: "Oi! Sua parte das contas de dezembro deu R$ 412,30. O Pix tá aqui: <link>".
4. Primeiro post: "Quem viajou metade do mês paga o mercado?" com a resposta da calculadora.
5. Resposta à primeira reclamação: reconhece, explica a conta e diz o que muda, sem jargão.

## Perguntas em aberto

- Marca fora do Brasil (IMPI, EUIPO, USPTO) não foi buscada, porque o lançamento é só no Brasil. Busque antes de abrir qualquer país novo.
- Antes de registrar qualquer coisa, quem for registrar deve confirmar a marca nas classes 9 e 42 com um especialista.
