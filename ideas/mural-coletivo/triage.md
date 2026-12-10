---
etapa: triage
veredito: pivot
variante: ingles-primeiro
nota: 25
data: 2026-12-10
motivo: a ideia original (pt e es primeiro) tira 23/35, abaixo do corte de 25; a variante ingles-primeiro tira 25/35, passa no gate A e segue, com o risco de fosso e de canal.
resumo: Original em pt e es: 23/35, abaixo do corte. Pivot para o inglês (EUA, Reino Unido, Canadá, Austrália): 25/35, no corte, com o plano de equipe de US$ 149 contra US$ 299 do Kudoboard. Painel: 5 de 20 compram, 0 o plano de equipe.
---

# Triagem: Mural Coletivo

> **Etapa:** Triagem (`/triage`) · **Veredito:** pivot (`ingles-primeiro`) · 2026-12-10
>
> Original em pt e es: 23/35, abaixo do corte. Pivot para o inglês (EUA, Reino Unido, Canadá, Austrália): 25/35, no corte, com o plano de equipe de US$ 149 contra US$ 299 do Kudoboard. Painel: 5 de 20 compram, 0 o plano de equipe.
>
> **Próximo passo:** o `/market` segue com a versão em inglês e testa primeiro se o RH de empresas de 20 a 500 pessoas paga pela automação por planilha, antes de qualquer construção do plano de equipe.

## Veredito

Pivot. A ideia como foi escrita (pt e es primeiro) tira 23, porque o lançamento nesses idiomas não tem volume de demanda público nem comprador de equipe provado e o painel não tem um só comprador do plano de RH. A variante `ingles-primeiro` leva os mesmos produto e preço de equipe ao único mercado em que há demanda e preço medidos, e tira 25, no corte.

A nota da variante está exatamente no limite. Ela só sobe se o `/market` mostrar comprador de equipe; se a evidência vier contrária, a Decisão é que reprova.

## Scorecard

Nota da variante `ingles-primeiro`. A da original (23) está no [`variants.md`](variants.md).

| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 4 | Kudoboard com cerca de 1.015 avaliações na G2 (4,8) e 707 na Capterra (4,9); GroupGreeting com 1.314 na G2 (resumo de busca) ([capterra.com](https://capterra.com/p/182991/Kudoboard/), [g2.com](https://www.g2.com/products/kudoboard/reviews_and_filters), consulta em 2026-12-10). Sem volume de busca público: o Google Suggest falhou e não achei vídeo nem thread (`founder/research/demand-raw.md`). Em pt e es não achei volume nenhum, e por isso a original fica em 3. |
| Disposição a pagar | 4 | Kudoboard cobra de US$ 6,99 a 19,99 por mural e US$ 299 por ano no Business; GroupGreeting, Groupcards.io e GroupTogether cobram perto de US$ 5 por cartão ([kudoboard.com](https://www.kudoboard.com/pricing), [groupcards.io](https://groupcards.io/pricing), consulta em 2026-12-10). Reclamação com taxa que sobe com contribuidores (G2, via resumo de busca). Teste do substituto grátis: WhatsApp, Padlet grátis (3 murais) e Canva cobrem o mural; o que o produto faz a mais é a entrega com revelação só na hora e a criação automática por planilha, que o Kudoboard só tem no Enterprise. O painel mostra o limite: 5 de 20 compram o avulso e 0 o plano de equipe; 7 passam por "já faço grátis". Não é 5 porque o painel não confirma o plano. |
| Aquisição barata | 3 | Loop do produto (quem escreve vê "crie o seu"; o Kudoboard também aceita contribuição sem conta, mas a conversão não é pública), mais canais nomeados: G2 e Capterra, apps do Slack e do Teams (o Kudoboard só os tem em Pro e Enterprise) e feiras de RH (consulta em 2026-12-10). Em inglês a primeira página de "group card for coworker leaving" é Kudoboard, Thankbox, GreetPool e GroupTogether, então SEO não ajuda; em pt e es seria 4 (só Canva e listas de frases). |
| Tamanho do MVP | 3 | Mural 2 + página pública com foto 1,5 + tarefa agendada 2,5 (Vercel Cron) + três e-mails 1,5 + PDF 1,5 + importar planilha 1,5 + criação automática 2 + moderação 0,5 = 13 dias. Login, cobrança, organizações, upload e e-mail contam zero (`core-stack.md`). Só o avulso, sem planilha e criação automática, seria 9,5 dias, nota 4. |
| Encaixe no portfólio | 4 | Stack do core, inglês no core e cartão pela Stripe nos quatro países. Nenhum app do portfólio no ar atende o mercado. |
| Potencial de receita | 4 | Plano de equipe de US$ 149 por ano (uns R$ 805 a R$ 5,40 por dólar, câmbio aproximado da ideia; o `/monetize` confere), mais o avulso de US$ 7. Âncora: Kudoboard Business US$ 299 por ano; Bonusly US$ 1 a 3 por usuário por mês; Milliman US$ 139,71 por funcionário por ano de reconhecimento (fornecedor, EUA). Em pt e es o plano de R$ 590 (uns US$ 110) fica em 3, e o avulso de R$ 19 em 1 ou 2. O avulso sozinho é `ticket-baixo`. |
| Operação enxuta | 3 | Com 100 clientes: suporte de planilha com erro e erro de data (1 a 2 h por semana), entregas que caem em spam ou voltam (1 h), pedidos de remoção de dados e denúncia de recado ou foto (1 h), conferência de cobrança por e-mail. Cerca de 3 a 4 horas por semana. O moderador de cada mural é o organizador, não o produto. |
| **Total** | **25/35** | |

## Gate A

- [x] Conselho não votou "pass": 3 FUND IF na original (média 4,3); na variante, 2 FUND IF e 1 PASS (Monopoly), média 4,3. Maioria não é PASS.
- [x] Concorrente cobrando ou demanda de busca: Kudoboard (US$ 299 por ano; [kudoboard.com/pricing](https://www.kudoboard.com/pricing), 2026-12-10), GroupGreeting e Groupcards.io.
- [x] MVP cabe no core em até 3 semanas: 13 dias pela conta da `core-stack.md`. O core não tem agendador: usa o Vercel Cron, que exige o plano Pro.
- [x] Área regulada: dado pessoal de funcionário (LGPD e GDPR), mas modelo, canal e promessa não são proibidos. Veja a seção abaixo.

## Área regulada

Dados pessoais de funcionário, não área regulada de profissão. O que vale nos mercados da variante e nos de pt e es (`founder/research/regulado-raw.md`, consulta em 2026-12-10; itens marcados "não verificado" lá não foram conferidos na fonte primária):

- **Papéis:** na planilha do RH, a empresa cliente é controladora e o produto é operador (LGPD e GDPR art. 28); nas páginas públicas, nas fotos e na cobrança o produto é controlador.
- **Tipo de dado:** nome, e-mail, aniversário e admissão são dado pessoal comum. Luto e licença-maternidade não são dado de saúde em si, mas o texto do recado pode revelar saúde (GDPR art. 9).
- **E-mail a colega:** na UE o consentimento de funcionário é frágil e a base mais segura é o legítimo interesse com opt-out; nos EUA o CAN-SPAM cobre e-mail B2B e exige endereço postal e cancelamento em 10 dias úteis; no Reino Unido o equivalente é o UK GDPR com PECR, que não foi verificado.
- **Recado e foto de terceiros:** o Marco Civil art. 19 (Brasil) e o direito de imagem (Código Civil art. 20) pedem denúncia e remoção rápidas; o STF julgou o art. 19 parcialmente inconstitucional em 26/06/2025, e a tese não foi lida.
- **Não prometer:** conformidade total, anonimato ("só a pessoa vê"), ausência de moderação ou segurança de dado sensível.
- **O MVP precisa de:** aviso de privacidade, termo de uso com denúncia, acordo de operador para o plano de equipe, planilha mínima (nome, e-mail, dia e mês), opt-out do colega, exclusão real, link com token e `noindex`, e recado de luto e licença sem campo de causa.

## Conselho

Original: 3 FUND IF (Offers 4, Monopoly 3, Product 6). Variante: Offers 5 FUND IF, Monopoly 3 PASS, Product 5 FUND IF. Riscos que mais de um membro levantou: plano de equipe sem prova de comprador, fosso que o Kudoboard copia ao descer a automação de plano, loop e canal sem número, e entrega que falha em público. Mais em `founder/board.md` e `founder/variant-ingles-primeiro/board.md`.

## Concorrentes

Em inglês há quatro produtos que cobram pelo cartão de grupo, e o Kudoboard tem marca e a maior base. Em pt e es não achei produto pago de mural coletivo, mas há o Group Card Creator grátis, e Buk, Humand e Feedz já trazem calendário e mural de celebrações dentro do plano de RH. Nenhum concorrente mostrou Pix, MB Way ou OXXO. O Kudoboard tem criação em massa e automação de marco só no Enterprise (acima de 500 funcionários). Ver `founder/competitors.md`.

## Mercados

| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| EUA, Reino Unido, Canadá, Austrália | inglês | Kudoboard, GroupGreeting, Groupcards.io, GroupTogether | US$ 299 por ano (Business), US$ 5 a 20 por mural | mais de dois mil avaliadores em G2 e Capterra | [capterra.com](https://capterra.com/p/182991/Kudoboard/), 2026-12-10 |
| Brasil | português | Canva, Group Card Creator (grátis), Feedz (RH, R$ 380/mês) | R$ 380/mês no Feedz (uns US$ 70) | sem volume público; avaliações de concorrente local não achei | [b2bstack.com.br](https://www.b2bstack.com.br/produto/feedz), 2026-12-10 |
| Portugal | português | Canva | sem preço local achado; MB WAY e Multibanco só em compra única na Stripe | sem volume público | [Stripe docs](https://docs.stripe.com/payments/payment-methods/payment-method-support), 2026-12-10 |
| México, Espanha | espanhol | Canva, SendGift (ES), Buk e Humand (RH) | sem preço local achado; OXXO e Bizum limitados na Stripe | sem volume público | [moncloa.com](https://www.moncloa.com/2022/11/14/la-utilidad-de-las-tarjetas-grupales-de-sendgift-en-el-ambito-laboral-profesional-1708212/), 2026-12-10 |
| Colômbia, Argentina, Chile | espanhol | Canva | sem preço local achado; só cartão | sem volume público | `founder/research/demand-raw.md`, 2026-12-10 |

O Kudoboard e o GroupGreeting não têm interface em pt nem em es, segundo a ajuda do Kudoboard (tradução só pelo navegador). Isso abre pt e es, mas sem volume de demanda para provar o que se abre. Pix recorrente não existe na Stripe, então o plano anual no Brasil é cartão ou boleto por fatura.

## Painel rápido

5 de 20 compram o avulso (25%), e nenhum compra o plano de equipe. É teto, não previsão, e entre os que compram 3 têm "need" e 2 "convenience". O painel foi montado com compradores em reais e de língua portuguesa, então não mede a variante em inglês. Objeções mais repetidas: já faço no Padlet ou Canva sem pagar (7), não subo planilha de funcionários numa ferramenta nova (3), colegas não escrevem sem eu cobrar (5) e recado ofensivo ou foto errada em público (6). O RH quer piloto grátis antes de pagar o ano. Em `founder/panel-quick/results.md`.

## Riscos para as próximas etapas

1. **O `/market` precisa provar o comprador de equipe em inglês:** quem compra a automação, em que tamanho de empresa, e se aceita subir dado de funcionário num fornecedor novo.
2. **Fosso:** o que acumula antes de o Kudoboard descer a automação. Sem resposta, o `/decide` deve reprovar.
3. **Canal:** número do loop "crie o seu" não existe; o `/seo` mede a primeira página real em inglês.
4. **O `/monetize` decide o modelo:** o conselho (Product) prefere o avulso primeiro e a automação depois; os outros dois querem o plano de equipe como motor. Também confere o câmbio, o preço de US$ 149 e a cobrança anual por cartão.
5. **Falha de entrega em público** (spam, fuso, mural vazio): o `/screens` precisa desenhar o mural vazio e a planilha errada.
