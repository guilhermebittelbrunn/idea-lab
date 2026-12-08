---
etapa: market
veredito: continue
data: 2026-12-08
---

# Mercado: Racha Casa

O mercado não derrubou nenhum critério novo do scorecard, então o veredito segue `continue`. A triagem já tinha ficado em 24 de 35 e foi liberada por quem arrastou o card; esta etapa não muda essa nota. O que mudou é o tamanho do risco: o painel completo de 100 compradores simulados deu 0 compras, e a leitura disso está em "O que o painel completo mudou em relação à triagem".

## Nicho

Quem organiza as contas de uma casa dividida no Brasil: república ou apartamento com 3 a 6 pessoas, onde uma pessoa monta a conta todo mês e cobra o resto no grupo do WhatsApp. É o menor grupo com o problema forte que dá para alcançar sem anúncio, porque o convite por link leva o produto ao resto da casa.

Casal que mora junto fica de fora do nicho de lançamento. No painel, os 20 casais passaram pelos mesmos motivos dos outros (hábito, "somos só dois", Pix resolvido numa conversa), e com duas pessoas o link do organizador não alcança ninguém novo. O MVP continua aceitando casal, mas a mensagem, a landing e o canal falam com quem divide casa com três ou mais.

Evidência do tamanho: o Brasil tinha 79,3 milhões de domicílios particulares permanentes em 2025, com média de 2,7 moradores, e os alugados cresceram mais de 50% desde 2016 ([IBGE, domicílios alugados](https://agenciadenoticias.ibge.gov.br/pt/agencia-noticias/46449-domicilios-alugados-cresceram-mais-de-50-desde-2016.html?lang=pt-BR), consulta em 2026-12-08). Não achei número público de pessoas de 18 a 34 anos que dividem casa com não parentes; o IBGE não separa essa categoria nas páginas que li. O nicho continua sem tamanho medido.

## Persona

**Bruna, 24 anos**, analista júnior, divide um apartamento alugado com três pessoas.

- **Quem é:** fez a primeira planilha da casa quando o grupo se formou, e desde então é quem lança aluguel, internet e luz e manda o total no grupo. Paga tudo por Pix, no celular.
- **Gatilho de compra:** a conta de luz vem diferente, um morador viaja e pede para não pagar o mercado, e alguém atrasa o aluguel pela terceira vez. É o dia em que ela tem de refazer a conta e cobrar de novo.
- **Quem aprova:** ela mesma, desde que o plano não saia só do bolso dela. O painel repete isso: "se o plano fosse rachado entre a casa" aparece como condição em 15 das 100 respostas de "o que me faria mudar de ideia".
- **O que ela quer do produto:** parar de cobrar. O problema que ela descreve não é o cálculo, é o pagamento em dia.

## Objeções

Contagem sobre as 100 respostas do painel completo, por tema na objeção ou no motivo (uma resposta pode contar em mais de um tema):

| Objeção | Quantos no painel | Resposta do produto |
| --- | --- | --- |
| O app não confirma quem pagou, então eu continuo cobrando | 62 | Não responde hoje. Pelo gate A, confirmar o Pix sozinho exige PSP e fica fora do core. O que o produto pode dar é "marcar como pago" manual na página de cada morador, que é a variante `cobranca-fechada` da triagem. O `/monetize` testa se isso sustenta cobrança. |
| O Tricount já faz de graça, e a planilha e o WhatsApp funcionam | 82 citam grátis ou Tricount; 73, planilha ou WhatsApp | Não responde. O diferencial é o Pix copia e cola pronto por morador e o rateio refeito sozinho todo mês; nada disso é difícil de copiar. |
| Meus colegas não vão entrar em mais um app | 32 | Responde: o morador abre um link e vê o valor e o Pix, sem cadastro nem instalação. A tela de cada morador precisa funcionar sem conta. |
| Não pago assinatura por algo que a casa usa uma vez por mês | 33 | Responde em parte: grupo grátis com tudo do mês corrente, e o plano só para quem quer histórico e lembrete. O preço aceito é baixo (ver abaixo). |
| Não quero pôr chave Pix e renda num app que não conheço | 16 | Responde: rateio igual ou por porcentagem sem informar renda, renda visível só ao organizador, política de privacidade, e chave Pix só de quem recebe. |

## Países e idiomas de lançamento

| País | Idioma | Por que | Fonte |
| --- | --- | --- | --- |
| Brasil | pt-br | O diferencial é o Pix copia e cola estático (BR Code, padrão público do Banco Central). O grupo que se reúne no WhatsApp e já usa Pix para quase tudo é o público da persona. O core tem pt-br, e a Stripe cobra em reais. | [Mercado Pago, guia de república](https://www.mercadopago.com.br/blog/dividir-contas-republica-sem-brigas) e [Canaltech](https://canaltech.com.br/apps/4-apps-para-dividir-contas-de-casa-que-voce-precisa-conhecer/), consultas em 2026-12-08 |

Um país só no início. Os outros candidatos que comparei:

- **Portugal:** já testado na triagem como variante `portugal` (17 de 35). Sem Pix, o produto compete com o "Dividir Conta" do MB Way e com o Tricount, que são grátis ([`variants.md`](variants.md)). Idioma pt-PT e acerto por MB Way ficam fora do core.
- **México (es):** o core tem espanhol, mas o único diferencial real do produto é o Pix, e aqui não há equivalente que eu tenha achado integrado a um app de rateio. O mercado já tem Splitwise, Splid e Tricount como as opções citadas em guias, e o BBVA México oferece "Grupo de gastos" no próprio app, grátis, convidando por telefone mesmo sem conta no banco ([BBVA](https://www.bbva.com/es/salud-financiera/como-compartir-los-gastos-en-grupo-con-las-mejores-aplicaciones-del-mercado/) e [Xataka Móvil](https://www.xatakamovil.com/aplicaciones/apps-compartir-gastos-dividir-cuenta), consultas em 2026-12-08). Não achei dado de preço ou de reclamação que mostre disposição a pagar lá.
- **EUA (en):** é o mercado de origem do Splitwise, e o Venmo Groups já registra despesas compartilhadas e liquida no próprio app, para até 30 pessoas ([thedroidguy](https://thedroidguy.com/split-bills-apps-1295620), consulta em 2026-12-08). Sem diferencial de pagamento, concorre de frente com o líder.

Não houve empate: o Brasil é o único candidato onde o diferencial existe, então não há pergunta de países. Idioma de lançamento: pt-br. Não recomendo um segundo país antes de uma venda no Brasil.

## O que o painel completo mudou em relação à triagem

- **Resultado:** 0 compras em 100 compradores simulados (seed 233957), contra 0 em 20 na triagem. Por segmento, 0% nos três (40 jovens adultos, 40 estudantes, 20 casais). É um teto: modelos de linguagem tendem a concordar, e mesmo assim ninguém comprou. O painel não define nota, mas a falta de um único comprador pesa contra a Disposição a pagar.
- **Motivos para não comprar:** hábito 66, necessidade 14, confiança 10, preço 10. Quase todos dizem que usariam o plano grátis; o que recusam é pagar R$ 6,90.
- **A objeção dominante é a mesma da triagem, só que maior:** "o app não confirma quem pagou" aparece em 62 das 100 respostas, contra 10 de 20 na triagem. Nas respostas de "o que me faria mudar de ideia", 56 pedem confirmação ou visibilidade de quem pagou, 26 pedem lembrete e 17 pedem que o colega só abra um link, sem cadastro.
- **Preço (Van Westendorp, mediana das respostas):** barato demais R$ 1, pechincha R$ 2, começa a ficar caro R$ 5, caro demais R$ 9. O plano de R$ 6,90 fica entre "caro" e "caro demais". O cálculo completo é do `/monetize`.
- **O que a persona ganhou:** o comprador de verdade é quem cobra, não quem calcula, e o produto precisa tratar o pagamento em dia, não só o rateio.

Nada disso é demanda medida. Quem decide se há compra é uma pré-venda ou uma landing com preço, e o `/monetize` e o `/seo` não substituem isso.

## Perguntas em aberto

- Um plano que só marca "pago" à mão e manda a cobrança por link do WhatsApp convence alguém a pagar mais que R$ 5 por mês? É o teste da variante `cobranca-fechada`, e é a primeira coisa a validar no `/monetize`.
- O organizador paga sozinho ou a casa divide o plano? 15 respostas pedem que outro morador pague, e a escolha muda o preço aceitável e a tela de cobrança.
- Quantas pessoas de 18 a 34 anos dividem casa com não parentes no Brasil. Sem esse número, o tamanho do nicho segue em aberto; o Censo 2022 (microdados) ou a PNAD Contínua podem responder.
