---
etapa: triage
veredito: continue
nota: 25
data: 2026-12-18
resumo: "Aprovada: nota 25 de 35 (mínimo 25), a versão lapidada para noivos. Passa no piso: Tamanho do MVP em 10 dias fecha a nota 4, e 0 dos 20 compradores simulados comprariam a R$ 299, com a mediana de caro demais em R$ 250."
---

# Triagem: Programa do Casal (versão para noivos)

> **Etapa:** Triagem (`/triage`) · **Resultado:** Aprovada · 2026-12-18
>
> Aprovada: nota 25 de 35 (mínimo 25), a versão lapidada para noivos. Passa no piso: Tamanho do MVP em 10 dias fecha a
> nota 4, e 0 dos 20 compradores simulados comprariam a R$ 299, com a mediana de caro demais em R$ 250.
>
> **Próximo passo:** o `/market` roda o painel completo e testa o preço (R$ 149 a R$ 299) e se alguém compra o
> programa de presente, antes de qualquer construção.

## Resultado
**Aprovada: nota 25 de 35 (mínimo 25).** Esta é a triagem da versão lapidada (programa de 6 semanas para noivos,
R$ 299 por casal, pago pelo casal ou de presente por link); a original, para qualquer casal a R$ 199 por ano, tinha
ficado em 23. A ideia passa no piso, sem folga: um dia a mais de construção derruba o Tamanho do MVP para 3 e a nota
para 24. A checagem da Triagem passou nos quatro itens. O ponto mais fraco não entra na nota: nenhum dos 20 compradores
simulados comprou, e o preço de R$ 299 fica acima do que eles dizem aceitar.

Câmbio: US$ 1 = R$ 5,77 e € 1 = R$ 6,15 em 2026-12-16 ([Brasil 61](https://brasil61.com/n/preco-do-dolar-fecha-em-r-5-77-e-euro-encerra-a-r-6-15-bras2617642)).

## Notas por critério
| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 4 | Sinais indiretos de três tipos. Volume: 948.925 casamentos civis em 2024, com dezembro em 103,5 mil ([IBGE via IBDFAM](https://ibdfam.org.br/noticias/divorcios-caem-e-casamentos-sobem-em-2024-aponta-ibge)). Obrigação: o curso de noivos é exigido para casar na Igreja Católica ([Casamentos.com.br](https://www.casamentos.com.br/artigos/o-curso-de-noivos-e-mesmo-obrigatorio--c5393)); a obrigação é do curso, não deste produto. Tutoriais: listas de perguntas antes de casar na Forbes Brasil e no Casamentos.com.br ([Forbes Brasil](https://forbes.com.br/forbes-money/2024/03/6-perguntas-financeiras-que-voce-deve-fazer-ao-seu-parceiro-antes-de-casar/), [Casamentos.com.br](https://www.casamentos.com.br/artigos/perguntas-para-fazer-antes-do-casamento--c6232), consulta em 2026-12-18). Não achei volume de busca nem produto para noivos em português com centenas de avaliações: "Casamento: Aí vou eu!" tem 3. É o 4 mais frágil da tabela | Volume de busca com fonte (Search Console de uma página de teste), ou um curso de noivos em português com centenas de avaliações |
| Disposição a pagar | 3 | Concorrente cobra: Mrs & Mrs US$ 99 por casal ([Payhip](https://payhip.com/MrsAndMrs)), Prepare/Enrich US$ 90 a US$ 150 ([Paperbell](https://app.paperbell.com/checkout/packages/203043)), Ascension Press US$ 52,95 ([Ascension Press](https://ascensionpress.com/es/products/joy-filled-marriage-couples-set-online-course)); em português cobram Paired (R$ 199,90 a R$ 499,90 por ano) e CoupleZing (R$ 14,90 por mês), para casais em geral. Os cursos de noivos da Hotmart não mostram preço. Teste do substituto grátis: o ChatGPT, as listas das revistas e o curso da paróquia saem de graça; o programa faz o que eles não fazem (os dois respondem em separado, a revelação só vem quando os dois respondem, e o combinado fica guardado), mas o Namoridos já tem "Acordo Semanal" e "Contrato do casal". No painel, a mediana de "começa a ficar caro" é R$ 150 e a de "caro demais" é R$ 250; R$ 299 passa das duas | Preço de um curso de noivos em português; ou pré-venda com cobrança real; ou preço de R$ 149 aceito pelo painel completo |
| Aquisição barata | 4 | Loop do produto: o casal manda o link de presente, e quem recebe é gente nova que vê o produto e paga. É a estrutura do loop, sem conversão provada: não achei site de casamento que venda programa como presente, o The Knot só aceita presente digital se o casal pediu ([The Knot](https://www.theknot.com/content/digital-wedding-gifts)), e no painel 3 dos 5 convidados disseram que dão dinheiro ou cota de lua de mel. A primeira página dos termos de cauda longa é ocupada por Forbes, Montepio e Casamentos.com.br, então o SEO não é fraco | Um convidado que pague pelo link de presente numa página de teste; ou cerimonialista, celebrante ou site de casamento com acordo de indicação |
| Tamanho do MVP | 4 | Casal pareado pelas organizações do core (0) + programa, semanas e dia a dia (2) + resposta em separado e revelação (2) + conversa da semana e combinado (1,5) + lembrete agendado (2,5) + página pública de presente com compra avulsa e entrega ao casal (2) = 10 dias, nota 4, no limite. Fora da conta: 42 exercícios e 6 roteiros em português | Só chega a 5 com menos de 5 dias, e isso exige tirar a página de presente (8 dias, ainda 4) e simplificar o lembrete |
| Encaixe no portfólio | 4 | Stack do core, pt-br e es no core, cartão e Pix pela Stripe. Nenhum app do portfólio no ar atende o mercado | Nota máxima enquanto o portfólio não tem app no ar |
| Potencial de receita | 3 | Melhor mercado com demanda e canal com fonte: Brasil, R$ 299 por casal = US$ 52, compra única. Fica abaixo da média de R$ 346 por presente de casamento ([Isto É Dinheiro](https://istoedinheiro.com.br/pratos-aspirador-kit-fondue-ranking-mostra-presentes-de-casamento-mais-comuns-e-valor-medio)). A renovação para o Programa do Casal (R$ 199 por ano) não tem evidência e não conta. Espanha: curso presencial por € 50 por casal (US$ 52), sem sinal de busca nem canal | Preço acima de US$ 80 aceito pelo painel completo, ou um segundo produto com evidência de compra |
| Operação enxuta | 3 | Com 100 casais pagantes: pagamento automático e conteúdo escrito uma vez; suporte por e-mail para convite que não chega, parceiro que não responde, link de presente e pedido de apagar respostas, estimado em 2 a 4 horas por semana | Convite do parceiro e apagamento de dados em autoatendimento, e o fluxo do parceiro que some resolvido no produto |
| **Total** | **25/35** | Nenhum critério em 1 | |

## Checagem da Triagem
- [x] Conselho: a maioria não disse "não investiria": 3 investiriam com condições, nenhum disse que não investiria; nota média 5,0 de 10
- [x] Concorrente cobrando ou demanda de busca: Paired cobra de R$ 199,90 a R$ 499,90 por ano na loja brasileira ([App Store BR](https://apps.apple.com/br/app/id1469609343?l=pt-br), 2026-12-18); para noivos, Mrs & Mrs e Prepare/Enrich cobram em dólar
- [x] MVP cabe no core em até 3 semanas: 10 dias pela conta da `core-stack.md` (acima)
- [x] Área regulada: permitido com condições. Compra única e canal de busca não violam regra; o produto não pode se vender como terapia, e o MVP precisa de consentimento específico para vida sexual, apagamento e aviso de que não é terapia (seção abaixo)

## Área regulada
- **Dado sensível (Brasil).** Dado sobre a vida sexual é dado pessoal sensível pela LGPD, art. 5º, II, e o tratamento em geral exige consentimento específico e destacado, art. 11, I, com exceções legais ([Planalto, Lei 13.709](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/L13709.htm); [Serpro](https://serpro.gov.br/lgpd/menu/protecao-de-dados/dados-sensiveis-lgpd), consulta em 2026-12-18).
- **Dado sensível (Portugal, Espanha).** O GDPR, art. 9, trata a vida sexual como categoria especial, em regra proibida de tratar sem base específica. O caso mais próximo é a multa de NOK 65 milhões do Grindr na Noruega, confirmada em tribunal, em que consentimento amarrado a plano pago ou a aceite obrigatório foi considerado fraco ([Heise](https://heise.de/en/news/Datenschutz-Norwegisches-Gericht-bestaetigt-Millionenstrafe-gegen-Grindr-9785849.html), consulta em 2026-12-18). Não encontrei multa a um app de casais.
- **Psicologia.** A Resolução CFP nº 9/2024 regula a atuação de psicólogas mediada por tecnologia e a responsabilidade pelo conteúdo que a profissional veicula ([Normas Brasil](https://www.normasbrasil.com.br/norma/resolucao-9-2024_462577.html), consulta em 2026-12-18). Não encontrei norma que proíba um produto de autoajuda para casais não psicólogo; a pesquisa não cobre se "programa" ou "exercício" esbarram no conselho, então o risco fica aberto e a variável é a promessa.
- **Não pode prometer:** terapia de casal, tratamento, "salvar o casamento", diagnóstico, nem certificado de curso de noivos para a paróquia. O texto de venda e as telas usam "programa de conversas" e trazem o aviso de que não é terapia.
- **Cobrança e canal:** compra única e busca orgânica são permitidas. O link de presente é venda a terceiro, sem indicação a profissional nem captação de clientela. Quem presenteia nunca vê as respostas do casal.
- **O MVP precisa ter:** consentimento específico, separado do aceite dos termos e sem amarrar à compra, para a semana de intimidade; só o casal vê as respostas; apagamento de tudo quando o casal pede; aviso de que não é terapia e indicação de profissional em caso de violência ou crise; opção de pular a semana de intimidade sem perder o programa; revisão do conteúdo por alguém com formação.

## Conselho
Três investiriam com condições, nenhum não investiria; nota média 5,0 de 10 (Ofertas 5, Monopólio 4, Produto 6). Os riscos que mais de um levantou: o link de presente depende de um convidado que prefira o programa a dinheiro, e ninguém provou isso; o parceiro pode não responder, e a revelação trava; nenhum casal usou o programa; e o diferencial é formato, copiável pelo Namoridos e pelo CoupleZing. As condições, todas de prova antes de construir, estão em `founder/board.md`.

## Concorrentes
Quem cobra, em português: Paired (R$ 79,90 por mês, R$ 199,90 a R$ 499,90 por ano, sem português), CoupleZing (R$ 14,90 por mês), Nurtr (R$ 62,90 por ano) e o Namoridos (acordo semanal e contrato do casal). Para noivos, em dólar: Mrs & Mrs (US$ 99), Prepare/Enrich (US$ 90 a 150) e Ascension Press (US$ 52,95). Em português, os produtos para noivos são da Hotmart, com enfoque religioso e sem preço nas páginas lidas ("Casamento: Aí vou eu!", "Estamos Noivos, e Agora?", "Casais Restaurados"), além do curso da paróquia. Nenhum deles tem resposta em separado nem combinado escrito. As reclamações achadas são de cobrança confusa e paywall nos apps de assinatura (4 de 32 avaliações visíveis do Paired); a compra única responde a isso por desenho. A ameaça de cópia mais rápida é um "modo noivos" no Paired ou no CoupleZing; a de maior efeito é um site de casamento, que já controla o canal de presente. Tabela completa em `founder/competitors.md`.

## Mercados
| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | pt | Paired (sem pt), CoupleZing, Namoridos, Nurtr; cursos de noivos da Hotmart e da paróquia | R$ 62,90 a R$ 499,90 por ano nos apps (US$ 11 a 87); o programa custa R$ 299 (US$ 52) | 948.925 casamentos civis em 2024; guias de perguntas na Forbes e no Casamentos.com.br; 3 avaliações do curso de noivos da Hotmart | [IBDFAM](https://ibdfam.org.br/noticias/divorcios-caem-e-casamentos-sobem-em-2024-aponta-ibge); [Casamentos.com.br](https://www.casamentos.com.br/artigos/perguntas-para-fazer-antes-do-casamento--c6232) |
| Portugal | pt | Curso de preparação para o matrimónio da Igreja; os apps acima | preço em euro não encontrado | sem sinal próprio; guias de perguntas no Montepio e no Casamentos.pt | [Montepio](https://www.montepio.org/ei/pessoal/gestao-diaria/5-perguntas-sobre-dinheiro-para-fazer-antes-de-casar/) |
| México | es | Curso prenupcial gratuito e obrigatório do Registro Civil da Cidade do México; Paired sem espanhol | grátis no curso oficial | o curso oficial é obrigatório e grátis, o que tira a razão de pagar por um equivalente | `founder/competitors.md` |
| Espanha | es | Curso presencial da Universidad de Navarra; Ascension Press; apps de pergunta | € 50 por casal no presencial (US$ 52) | sem sinal de busca nem de avaliações | [UNAV](https://en.unav.edu/web/chaplaincy/actividades-y-eventos/cursos-de-preparacion/matrimonio/formulario-de-inscripcion) |

O Paired não atua em português nem em espanhol, mas a lacuna que sobra para noivos é outra: nenhum percurso leigo, em português, com resposta em separado e combinado escrito. O Pix é só meio de pagamento da Stripe, não diferencial. No México o curso oficial é grátis e obrigatório, então o mercado fica para depois; o presente por link e os sites de casamento são do Brasil.

## Compradores simulados
0 dos 20 comprariam (0%); é teto, não previsão. Mesmo no segmento de quem presenteia, nenhum dos 5 comprou. As objeções mais repetidas: não confiar num app novo com respostas sobre dinheiro e família, e o ChatGPT, as listas grátis ou o curso da igreja já cobrem (8); preço, R$ 299 é muito com a festa para pagar (5); hábito, o parceiro não vai responder todo dia, ou presente de casamento é dinheiro ou cota de lua de mel (4); tempo, seis semanas de pergunta diária no meio da organização da festa (2). Dos 17 compradores que responderam em reais, a mediana de "começa a ficar caro" é R$ 150 e a de "caro demais" fica perto de R$ 250; 3 responderam em dólar e ficam fora dessa conta. O que viraria o jogo: um exemplo real do roteiro e do combinado, uma semana grátis, garantia de privacidade com opção de apagar tudo, o programa de presente de um padrinho (2 pediram) e um preço perto de R$ 79 a R$ 99. Painel em `founder/panel-quick/results.md`.

## Riscos para as próximas etapas
- **Preço.** R$ 299 passa do que o painel aceita (mediana de caro demais em R$ 250). O `/market` e o `/monetize` testam R$ 149 a R$ 299; em R$ 149 (US$ 26) a Potencial de receita cai para 2 e a nota para 24.
- **Presente.** Prova de que um convidado paga pelo link, e de que o casal o pede. Sem isso, Aquisição cai para 3 e a nota para 24.
- **Parceiro que não responde.** Taxa de aceite do convite e desenho da semana perdida, antes de construir.
- **Tamanho do MVP no limite.** Qualquer dia a mais na conta derruba a nota para 3.
- **Confiança e dado sensível.** O painel pede privacidade e apagamento em autoatendimento; o consentimento da semana de intimidade é condição do MVP.
- **Cópia.** O ativo que sobra é a lista de combinados do casal; o `/market` precisa dizer o que mais se acumula.
