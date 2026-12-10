---
etapa: market
veredito: continue
data: 2026-12-10
resumo: O nicho é o comprador de médio padrão com obra perto da tolerância, e o lançamento é só o Brasil. No painel de 100 compradores, 0 compram no primeiro mês (o painel não está em atraso, então é um teto, não uma previsão). 52 citam o advogado que cobra só no êxito.
---

# Mercado: Obra na Planta (variante evento-carta)

> **Etapa:** Mercado (`/market`) · **Veredito:** continue (segue a variante `evento-carta` da triagem) · 2026-12-10
>
> O nicho é o comprador de médio padrão com obra perto da tolerância, e o lançamento é só o Brasil. No painel de 100 compradores, 0 compram no primeiro mês (o painel não está em atraso, então é um teto, não uma previsão). 52 citam o advogado que cobra só no êxito.
>
> **Próximo passo:** o `/monetize` decide o preço (R$ 149 contra R$ 199, garantia de devolução, cobrança só se a construtora pagar) e o modelo de cobrança, porque a objeção que mais pesa no painel é pagar sem garantia.

## Nicho

O menor grupo que tem o problema forte e dá para alcançar sem anúncio pago: **comprador pessoa física de médio padrão (e o pequeno investidor) que paga parcelas direto à construtora e está a menos de um ano da data de entrega, ou já dentro dos 180 dias de tolerância**. É um empreendimento por vez, e o alvo são os prédios lançados em 2023 e 2024.

Por que médio padrão e não o MCMV:

- No painel, o médio padrão tolera o preço: a mediana de "caro, mas ainda compraria" é R$ 149, e só 9 de 45 acham R$ 149 ou menos "caro demais". No MCMV faixas 3 e 4 a mediana é R$ 99, e 21 de 40 acham R$ 149 ou menos "caro demais". O investidor pequeno fica como o médio padrão (1 de 15).
- O dinheiro em jogo cresce com o valor já pago. A indenização do art. 43-A é 1% ao mês do valor pago, então o mesmo R$ 149 pesa menos num contrato maior.
- O MCMV financiado tem outro problema, a taxa de evolução de obra da Caixa, que o triage deixou fora do MVP. Fica como segundo recurso, não como público de entrada.

Limite desta escolha: o painel deu 0% em todos os segmentos, então a diferença é de tolerância de preço, não de intenção de compra. Fica como hipótese até haver prédio atrasado de verdade.

Tamanho do nicho: não achei número público de quantos compradores estão com obra atrasada. O que existe é indireto. As queixas por atraso no Procon da capital paulista foram 785 em 2024, 1.194 em 2025 e 1.296 até 12 de outubro de 2026 ([Registro de Imóveis do Brasil, com dados do Estadão](https://www.registrodeimoveis.org.br/distratos-imobiliarios-alcancam-maior-patamar-desde-2020), consulta em 2026-12-10). Os distratos foram 21% das vendas brutas de médio e alto padrão no primeiro semestre de 2026, o maior nível desde 2020 (Abrainc, na mesma fonte). Sem um número de compradores, o `/decide` não deve contar com um volume.

## Persona

**Rafael, 34 anos, analista de sistemas em São Paulo, casado.** Comprou em 2023 um apartamento de dois quartos de R$ 420 mil num lançamento de médio padrão, com entrada e parcelas mensais corrigidas pelo INCC direto à construtora. Já pagou cerca de R$ 75 mil. A entrega contratual é daqui a nove meses, e a obra parece atrasada: o grupo de WhatsApp dos compradores, com uns 200 membros, voltou a falar do assunto.

- **Gatilho de compra:** o grupo avisa que a tolerância de 180 dias começou a correr, ou a construtora manda um aditivo de prazo. É aí que ele quer saber quanto vale o atraso.
- **Quem aprova:** ele mesmo e a esposa, na mesma conversa. Não há comitê. O desconto de confiança vem do grupo: ele só paga depois de ver um vizinho dizer que a conta bateu.
- **O que ele faz hoje:** abre uma calculadora de INCC, pergunta no grupo e, se a coisa piora, procura um advogado que cobra só se ganhar.

A persona é uma síntese dos perfis do painel, não uma pessoa entrevistada.

## Objeções

As cinco que mais se repetem. Os números são do painel de 100 compradores simulados (seed 948010). Onde digo "citam", é contagem de palavra-chave nas respostas escritas, aproximada; "motivo" é o código que cada comprador deu para não comprar.

| Objeção | Quantos no painel | Resposta do produto |
| --- | ---: | --- |
| Prefiro advogado que cobra só se ganhar | 52 citam o advogado | O produto não compete com o advogado: faz a conta e a carta antes de a causa existir. Não indica advogado (captação vedada pela OAB). Dizer isso claro na página; a carta pode ser o primeiro passo para quem decide procurar um. |
| Não sei se a conta bate com o contrato nem se a carta tem peso com a construtora | 37 (motivo: confiança) | Só se resolve com prova: um caso real ou a garantia de devolução. O `/monetize` testa a garantia. Mostrar a fórmula e o artigo da lei na tela. Não promete resultado. |
| Pagar agora é adiantar dinheiro: a obra não atrasou e a indenização só vem na entrega | 33 (motivo: momento) | É a razão de a cobrança ser só no atraso. O painel pergunta a quem não está atrasado, então este número mede quantos ainda não precisam, não quantos recusariam no atraso. |
| A calculadora grátis do Banco Central já corrige o valor, e a obra pode entregar no prazo | 15 (motivo: necessidade) | O acompanhamento é grátis, então o comprador não perde nada por ficar. O que a calculadora não faz é guardar as parcelas, avisar o fim da tolerância e entregar a conta da indenização. |
| Não quero dar dados do contrato a um app que não conheço | 11 citam os dados | Sem CPF e sem o contrato em arquivo, só valores e datas. A página do prédio não mostra nome. Dizer quem está por trás. |

Outro sinal do painel: 32 pedem prova no grupo do prédio (vizinho que usou e recebeu), e 4 pedem para pagar só se a construtora pagar. A cobrança por êxito é uma saída que o `/monetize` precisa ponderar, porque o risco da carta que falha fica com o produto.

## Mercados

Resultado da pesquisa de 2026-12-10, por mercado. Só o Brasil tem a conta objetiva (INCC, art. 43-A) que o produto automatiza. Nos outros, o que o produto entregaria é prazo e carta, e a indenização depende do que o contrato diz.

| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Pagamento | Papel | Por que | Fonte |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Brasil | pt-br | Calculadoras grátis (Banco Central, MySide, Partnr), apps das construtoras e advogados. Nenhum app pago de acompanhamento achado | R$ 149 uma vez (cerca de US$ 27 a R$ 5,50 por dólar, câmbio do rascunho); no painel, a mediana de "caro, mas compraria" é R$ 119 | Cartão e boleto pela Stripe. O Pix aparece como "invite only" para empresa no Brasil, então não conte com ele no lançamento | **Lançamento** | Única regra de indenização objetiva (1% ao mês do valor pago, pro rata die, na entrega). Atrasos subindo no Procon-SP e lançamentos de 2023 e 2024 chegando à data | [Planalto](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13786.htm), [PAYMENTS.md do core](../../core/docs/PAYMENTS.md), Registro de Imóveis do Brasil (acima) |
| México | es | Nenhum app de cálculo de multa por atraso achado | Sem referência | Stripe cobra no México com cartão e OXXO (voucher em dinheiro, sem estorno, liquidação em até 4 dias úteis). O SPEI não foi confirmado na documentação da Stripe | **Expansão, 1º** | Mais de 480 queixas ao Profeco contra imobiliárias em Jalisco desde 2024. A NOM-247 exige pena convencional por atraso no contrato, então a conta vem da cláusula que o comprador digita, e não de uma regra fixa. Falta provar demanda | [N+](https://www.nmas.com.mx/jalisco/seguridad/profeco-suma-mas-de-480-quejas-contra-inmobiliarias-en-jalisco-desde-2024/), [Stripe OXXO](https://docs.stripe.com/payments/oxxo.md), [Profeco/NOM-247](https://tandacasa.com/blog/comprar-casa-nueva-a-desarrolladora-nom-247-2026) |
| Espanha | es | Nenhum app achado. A OCU publica um modelo de reclamação grátis, que é o substituto direto da carta | Sem referência | A Bizum na Stripe não foi verificada | **Expansão, 2º** | O comprador reclama só o dano que provar (aluguel, guarda-móveis, mudança), sem fórmula fixa, e a OCU já dá a carta de graça. Mais fraco que o México. A garantia dos adiantamentos saiu da Ley 57/1968 para a LOE; o rascunho citava a Lei 20/2015 e a busca de hoje não a confirma como a norma da garantia | [DSCA](https://www.dsca.gob.es/ca/consumo/preguntas-frecuentes/compre-vivienda-plano-me-dijeron-que-estaria-lista-fecha-determinada), [OCU](https://www.ocu.org/vivienda-y-energia/comprar-vender-alquilar/modelos/reclamacion-por-retraso-en-la-entrega-de-vivienda458534) |
| Portugal | pt | Nenhum achado nesta rodada | Sem referência | n/d | **Fora** | Sem índice de reajuste e sem indenização mensal legal. A compensação é a cláusula penal do contrato ou o sinal em dobro, que a jurisprudência aplica caso a caso. Sem conta objetiva para automatizar. A fonte é um artigo e acórdãos, não o texto da lei | [Idealista PT](https://www.idealista.pt/news/node/70626) |
| EUA, Reino Unido, Canadá, Austrália | en | Não pesquisados a fundo | Sem referência | n/d | **Fora** | A busca devolveu casos de Dubai, que está fora dos mercados-alvo, e nada sobre os países de língua inglesa. O depósito fica em escrow regulado e não achei reajuste das parcelas. Hipótese do rascunho, não conferida com fonte | [Khaleej Times](https://www.khaleejtimes.com/uae/legal/off-plan-property-dubai-real-estate-legal-rights) |

Por que um só país no lançamento: o limite é de dois, mas o segundo candidato (México) não tem concorrente conferido, preço de referência nem regra de cálculo fixa. Lançar nele agora seria apostar sem dado. Fica como primeira expansão, quando o Brasil provar que alguém paga.

Duas coisas que o triage e o rascunho precisam corrigir:

- A faixa 3 do MCMV passou a R$ 9.600 de renda e R$ 400 mil de imóvel, e a faixa 4 a R$ 13 mil e R$ 600 mil, desde 22 de abril de 2026 (MySide, Agência Gov; os resultados da busca ainda mostram os valores antigos em alguns sites). O rascunho cita R$ 8.600 a R$ 12 mil.
- Uma decisão do TJSP noticiada pelo Conjur em 21 de abril de 2026 trata de devolução integral quando o atraso passa de 180 dias e o comprador quer sair. Só li o início da notícia. É a segunda saída da lei (resolver o contrato) e o `/screens` precisa mostrá-la sem decidir pelo comprador.

## O que o painel completo mudou em relação à triagem

- **A triagem media a assinatura (0 de 20). Este painel mede a variante `evento-carta` (0 de 100).** O resultado é o mesmo, mas a leitura é outra: o comprador do painel não está em atraso, então "não compro agora" é esperado. Os 33 de "momento" dizem que a obra ainda não atrasou. O painel não consegue medir o que o comprador faria no dia em que a tolerância acaba. Esse teste precisa de prédio atrasado real, e o `/decide` deve ver isso como risco aberto, não como número.
- **Nova objeção dominante:** o advogado no êxito (52 citam), que a triagem tratou só como substituto. Ele muda a conversa de preço: o comprador compara R$ 149 com "pago só se ganhar".
- **Preço:** a mediana de "caro, mas ainda compraria" é R$ 119, e 47 de 100 aceitam R$ 149 ou mais como "caro, mas ainda compraria". 69 só chamam "caro demais" acima de R$ 149. O teto não está em R$ 149. A diferença entre segmentos (médio padrão R$ 149, MCMV R$ 99) sustenta tirar o MCMV do lançamento.
- **A hipótese de R$ 179 a R$ 199 (nota de Receita 3)** tem apoio no médio padrão (mediana de "caro demais" R$ 299), não no MCMV. O `/monetize` decide.
- **Limite do método:** compradores simulados concordam demais e erram a conversão real. Os 0% são um teto. Não os apresente como achado de cliente.

## Perguntas em aberto

Nenhuma para a pessoa responder: o lançamento é só o Brasil, sem empate. Para as etapas seguintes:

1. Existe prédio atrasado, com grupo aberto a um link? É o que decide Aquisição e Disposição a pagar, e nenhum painel simula isso.
2. O `/monetize` testa a garantia de devolução e a cobrança por êxito, e se a carta funciona ou vira só um PDF.
3. O México só entra se alguém achar concorrente, preço e a regra de pena convencional da NOM-247 com fonte primária.
