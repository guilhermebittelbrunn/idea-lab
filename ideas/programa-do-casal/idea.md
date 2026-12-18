---
id: programa-do-casal
title: Programa do Casal
status: proposed
etapa: idea
veredito: continue
data: 2026-12-18
resumo: "Aprovada: programa de 6 semanas para noivos, em português primeiro, a R$ 299 por casal, pago pelo casal ou dado de presente por um link. Versão lapidada da ideia de casais a R$ 199 por ano, que reprovou com 23 de 35."
---

# Programa do Casal

> **Etapa:** Rascunhos (`/idea`, versão lapidada) · **Resultado:** Aprovada · 2026-12-18
>
> Programa de 6 semanas para noivos, em português primeiro, a R$ 299 por casal, pago pelo casal ou dado de presente
> por um link. Versão lapidada da ideia de casais a R$ 199 por ano, que reprovou com 23 de 35.
>
> **Próximo passo:** a Triagem roda de novo, inteira, sobre esta versão e confere se noivos pagam por conversa guiada
> além do curso da Igreja e da festa, e se quem recebe o link de presente compra.

Versão lapidada de `noivos-presente-enxuto` (rodada 1 em `refine.md`). A ideia original, um programa de 8 semanas
para qualquer casal por assinatura anual, está no histórico do git e na triagem anterior.

Para casais noivos ou com casamento marcado: um programa web de 6 semanas, um tema por semana, com uma pergunta por
dia respondida em separado e revelada quando os dois respondem, e uma conversa de 20 minutos no fim da semana que
termina num combinado escrito. O casal compra, ou manda um link para padrinhos e convidados darem de presente.

"Programa do Casal" é nome de trabalho (a versão dos noivos chama "Programa dos Noivos" nas páginas de venda). O nome
visível sai do `/brand` e precisa funcionar em português e em espanhol.

## Problema

Quem vai se casar planeja a festa e quase não conversa sobre o que vem depois: dinheiro, divisão da casa, a família
de cada um, filhos. Essas conversas costumam aparecer na primeira briga. O curso de noivos da Igreja Católica é
exigido para o casamento religioso e cobre parte do tema, em encontros presenciais ou online com datas fixas
([Casamentos.com.br](https://www.casamentos.com.br/artigos/o-curso-de-noivos-e-mesmo-obrigatorio--c5393), 2019;
[Vida e Família](https://vidaefamilia.org.br/itinerario-vivencial-para-o-sacramento-do-matrimonio), consulta em
2026-12-18). Quem casa só no civil, ou é de outra religião, não tem nenhuma etapa parecida. O Brasil registrou 948.925
casamentos civis em 2024, com dezembro como mês de pico, 103,5 mil
([IBGE via IBDFAM](https://ibdfam.org.br/noticias/divorcios-caem-e-casamentos-sobem-em-2024-aponta-ibge), consulta em
2026-12-18).

## Público

Casais noivos, de 25 a 40 anos, com casamento marcado nos próximos 2 a 12 meses, no Brasil e em Portugal. Quem compra é
um dos noivos ou quem os presenteia (padrinho, madrinha, pais, convidado). O parceiro entra pelo convite sem pagar.

O público tem uma leitura só. Casal em crise aguda, com violência ou à beira da separação, não é público: o app diz isso
na entrada e indica procurar um profissional.

## Mercados-alvo

- **Português (Brasil primeiro, depois Portugal):** a ideia começa aqui. Há 948.925 casamentos civis por ano e o curso
  de noivos como etapa conhecida. O Paired não fala português; Namoridos (pt, en) e CoupleZing (pt, es) são apps de
  casais em geral, sem versão para quem se casa. Pagamento por cartão e Pix pela Stripe.
- **Espanhol (Espanha e México), depois:** há cursos prematrimoniais pagos (a Universidad de Navarra cobra € 50 por
  casal no presencial; o curso de matrimonio da Ascension Press custa US$ 52,95), mas a página de presente e o canal de
  cerimonialistas são do Brasil, e não achei sinal de busca em espanhol. Entra depois do sinal de pagamento no Brasil.
- **Inglês: fora.** Marriage.com, Prepare/Enrich, Mrs & Mrs e a lista Joy já atendem quem lê inglês.

## Solução

O menor produto que resolve, em web responsivo (o core não tem app nativo):

1. **Casal pareado.** Quem compra cria o espaço do casal e convida o parceiro por e-mail; o parceiro entra sem pagar.
   Usa as organizações do core, com dois membros.
2. **Programa de 6 semanas.** Um tema por semana: dinheiro, divisão da casa, família de cada um e festas, filhos e
   planos, intimidade (opcional, com consentimento específico), e conflitos e acordos. Uma pergunta ou exercício curto
   por dia.
3. **Resposta em separado, revelada junto.** Cada um responde sem ver a resposta do outro; as duas aparecem quando os
   dois responderam.
4. **Conversa da semana e combinado.** No fim da semana, um roteiro de 20 minutos montado com as respostas dos dois, e
   um campo para registrar o que combinaram. Os combinados ficam guardados no espaço do casal.
5. **Lembrete por e-mail** quando a pergunta do dia sai e quando o parceiro já respondeu.
6. **Página pública de presente.** O casal gera um link; quem recebe vê o programa, paga R$ 299 de uma vez por cartão ou
   Pix e deixa uma mensagem; o programa libera para o casal. Sem cotas parciais no MVP.

Fica de fora do MVP: lista de tarefas da casa e metas de dinheiro, cotas parciais (vários convidados dividindo), app
nativo e push, chat, IA que comenta as respostas, terapeuta, controle financeiro e qualquer promessa de terapia. Não
substitui o curso de noivos da Igreja e não dá certificado para a paróquia.

Conta do tamanho pela [`core-stack.md`](../../.claude/core-stack.md): casal pareado pelas organizações do core (0) +
programa, semanas e dia a dia como recurso de domínio com conteúdo agendado (2) + resposta em separado e revelação como
regra com estado (2) + conversa da semana e combinados (1,5) + lembrete agendado (2,5) + página pública de presente, com
compra avulsa da Stripe e a entrega do programa ao casal (2) = 10 dias, nota 4 em Tamanho do MVP, no limite: um dia a
mais leva a nota para 3. Escrever 42 exercícios e 6 roteiros não é código e
fica fora da conta, mas pesa no prazo.

## Por que agora

- **Noivos já compram preparação.** O curso Mrs & Mrs custa US$ 99 para os dois
  ([Payhip](https://payhip.com/MrsAndMrs), consulta em 2026-12-18); a avaliação Prepare/Enrich sai a US$ 90 sozinha e a
  US$ 150 com sessão ([Paperbell](https://app.paperbell.com/checkout/packages/203043), consulta em 2026-12-18); a lista
  de presentes Joy vende sessões de aconselhamento pré-marital como presente
  ([Joy](https://withjoy.com/blog/ours-couples-therapy/), consulta em 2026-12-18).
- **Em português a lacuna é a falta de programa para quem casa.** Os cursos de noivos que aparecem na busca são da
  Igreja ou vendidos na Hotmart, de forma que não pedem resposta dos dois nem registram combinado
  ([Casais Restaurados](https://hotmart.com/pt-br/marketplace/produtos/curso-casais-restaurados-noivos-e-namorados/G104550160M),
  consulta em 2026-12-18; sem preço nas páginas lidas).
- **Presente em dinheiro por cota é padrão em casamento.** Os sites de casamento oferecem cotas de lua de mel e taxa de
  cerca de 3,6% ([Nubank](https://blog.nubank.com.br/lista-de-casamento-como-criar/), consulta em 2026-12-18); a média
  de presente de casamento é R$ 346 ([Isto É Dinheiro](https://istoedinheiro.com.br/pratos-aspirador-kit-fondue-ranking-mostra-presentes-de-casamento-mais-comuns-e-valor-medio)).

## Diferencial

- **Contra o curso de noivos da Igreja:** não substitui; vem antes, em casa, no horário do casal, e para quem não casa
  na igreja.
- **Contra cursos em vídeo (Hotmart):** o curso explica; o programa faz os dois responderem em separado e anotarem o
  que decidiram.
- **Contra os apps de pergunta e o ChatGPT:** pergunta solta, sem sequência nem combinado guardado. O Namoridos já tem
  "Acordo Semanal" e "Contrato do casal" para casais em geral; o programa é um percurso fechado para quem vai casar, com
  o dia do casamento como data de chegada.
- **Contra a lista de presentes:** o convidado dá algo que o casal não consegue comprar sozinho com a mesma conversa
  guiada. É hipótese; o `/market` testa.

## Primeiros clientes

- **Loop do produto:** o casal manda o link de presente a padrinhos e convidados, que são gente nova, veem o produto e
  pagam. O link é o canal.
- **Busca de cauda longa:** "perguntas para fazer antes de casar", "conversa sobre dinheiro antes do casamento",
  "curso de noivos online". O `/seo` confere quem ocupa a primeira página.
- **Cerimonialistas e sites de casamento:** parceiros que indicam o link. Sem aceite verificado.

## Vantagem de quem faz

Nenhuma informada no pedido: sem acesso declarado a cerimonialistas, terapeutas de casal ou comunidade de noivos. Um
terapeuta de casal que revise o conteúdo e um cerimonialista parceiro seriam a vantagem mais útil.

## Quem já cobra

| Produto | Preço | Onde não atua | Fonte (consulta em 2026-12-18) |
| --- | --- | --- | --- |
| Mrs & Mrs Premarital Course | US$ 99 por casal | inglês, sem português | [Payhip](https://payhip.com/MrsAndMrs) |
| Prepare/Enrich (facilitadores) | US$ 90 a US$ 150, com ou sem sessão | inglês, precisa de facilitador | [Paperbell](https://app.paperbell.com/checkout/packages/203043) |
| Curso de matrimonio (Ascension Press) | US$ 52,95 | inglês e espanhol, católico | [Ascension Press](https://ascensionpress.com/es/products/joy-filled-marriage-couples-set-online-course) |
| Cursos de noivos na Hotmart | preço não aparece nas páginas lidas | curso em vídeo, sem resposta dos dois nem registro | [Casais Restaurados](https://hotmart.com/pt-br/marketplace/produtos/curso-casais-restaurados-noivos-e-namorados/G104550160M) |
| Paired | R$ 199,90 a R$ 499,90 por ano | português e espanhol | [App Store Brasil](https://apps.apple.com/br/app/id1469609343?l=pt-br) |
| Namoridos | 39,00 por compra (moeda não rotulada) | não é para quem vai casar | [App Store México](https://apps.apple.com/mx/app/namoridos/id6450684626) |

**Grátis:** o curso de noivos da paróquia, o ChatGPT, listas de perguntas prematrimoniais (Marriage.com tem mais de
cem) e os jogos de pergunta para casais em português e espanhol.

## Monetização hipotética

Compra única de R$ 299 por casal (US$ 52, câmbio de R$ 5,77 em 2026-12-16,
[Brasil 61](https://brasil61.com/n/preco-do-dolar-fecha-em-r-5-77-e-euro-encerra-a-r-6-15-bras2617642)), pelo casal ou
de presente por link. Fica abaixo da média de R$ 346 por presente de casamento. Depois das 6 semanas, o casal pode
seguir para o Programa do Casal (R$ 199 por ano), mas isso não existe no MVP e não conta na nota. Na régua da política,
US$ 52 por casal no primeiro ano é nota 3 em Potencial de receita. É hipótese; o `/monetize` valida e testa R$ 199 a R$
399.

## Avisos das lições

- **`substituto-gratis`:** o curso da paróquia, o ChatGPT e as listas grátis. A Triagem precisa de prova de que o casal
  paga pelo combinado registrado e pelo percurso, e não só pela pergunta.
- **`copia-facil`:** Namoridos e CoupleZing podem somar um programa para noivos com pouco trabalho. O ativo que sobra é
  a lista de combinados do casal.
- **`confianca`:** a semana de intimidade guarda respostas sobre vida sexual, dado sensível pela LGPD (art. 5º, II) e
  pelo GDPR (art. 9º). Consentimento específico, só o casal vê, apagamento fácil, e a semana é opcional.
- **`area-regulada`:** o produto não pode se vender como terapia nem prometer salvar a relação.
- **`mercado-cheio`:** conferir se algum app em português já vende programa para noivos.

## Perguntas em aberto

Nenhuma para quem acompanha o board. Ficam para a Triagem: se noivos pagam por conversa guiada além do curso da Igreja;
se o convidado compra o programa em vez de dinheiro; e se um cerimonialista ou terapeuta indicaria.
