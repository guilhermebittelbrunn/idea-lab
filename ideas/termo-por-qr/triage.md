---
etapa: triage
veredito: kill
nota: 23
data: 2026-12-10
motivo: 23/35 com o substituto grátis (formulário, papel, contrato do sistema de academia) cobrindo a coleta e 0 de 20 compradores simulados dispostos a pagar R$ 59; a melhor variante (lançar em inglês) também fecha em 23.
resumo: Nota 23/35, abaixo do corte de 25. O gate A passa, mas o substituto grátis limita Disposição a pagar em 2, e o painel rápido teve 0 de 20 compras. Nenhuma das 4 variantes passa (melhor: inglês, 23).
---

# Triagem: Termo por QR

> **Etapa:** Triagem (`/triage`) · **Veredito:** kill · 2026-12-10
>
> Nota 23/35, abaixo do corte de 25. O gate A passa, mas o substituto grátis limita Disposição a pagar em 2, e o painel rápido teve 0 de 20 compras. Nenhuma das 4 variantes passa (melhor: inglês, 23).
>
> **Próximo passo:** decisão no board: descartar (recomendado), seguir mesmo assim ou seguir com a variante `lancar-em-ingles`.

## Veredito

`kill`: a ideia fica 2 pontos abaixo do corte, e o que a separa do corte é justamente o ponto central do rascunho, que o dono pague pelas quatro coisas que o formulário grátis não faz. Nenhuma fonte de fora do painel mostra isso, e as quatro variantes testadas não mudam a causa (variantes em [`variants.md`](variants.md)).

## Scorecard

| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 3 | Sinais indiretos: Smartwaiver tem 51 avaliações no Capterra e 20 no G2 ([Capterra](https://www.capterra.com/p/168238/Smartwaiver/reviews/), [G2](https://www.g2.com/products/Smartwaiver/reviews)) e Waiver Electronic 53 no Capterra México ([ficha](https://www.capterra.mx/software/168335/waiverelectronic)); regulamentos de corrida pedem termo assinado, e o de menor é papel na retirada do kit ([exemplo](https://cdn.ticketsports.com.br/ticketagora/arquivos/evento/74624/54279b25741a410a9e1dd9e9d794b090639075398381236897.pdf)). Sem volume de busca público em português. O termo não é obrigatório por lei ([Rocket Lawyer](https://www.rocketlawyer.com/br/pt/familia-e-pessoal/declaracoes/guia-legal/termo-de-responsabilidade)). Consultas em 2026-12-10. |
| Disposição a pagar | 2 | Há concorrente cobrando (Smartwaiver, de US$ 19 a US$ 199 por mês), mas o substituto grátis já coleta o aceite. Pelo teste da política, o que o produto faz a mais é versão congelada por assinatura, busca com status de validade, aviso de renovação e envio único do responsável por vários filhos; o Jotform grátis também trava em 10 documentos assinados por mês, então a diferença existe. Mas nenhuma fonte de fora do painel mostra dono pagando por isso, e a reclamação de cliente achada sobre os concorrentes é fina (um avaliador do G2 sobre Android). Painel rápido: 0 de 20 compram; 19 de 20 colocam R$ 59 no ponto de "caro" ou acima, e 8 de 20 o põem em "caro demais". Sem a evidência de fora, fica em 2. |
| Aquisição barata | 3 | Canal nomeado: a ABETA (cerca de 200 associados, em matéria de 2016; sem número atual) ([Panrotas](https://www.panrotas.com.br/tudo-sobre/abeta)), grupos de box e cauda longa em português, onde a primeira página é de modelos para baixar. O loop é fraco: quem abre a página do termo é o participante, e o dono do negócio é quem paga; só uma parte dos participantes é dono ou instrutor de outro negócio, sem número. Não achei a contagem de membros de nenhum grupo de box. |
| Tamanho do MVP | 3 | Conta da `core-stack.md`: editor do termo com versão (2 dias) + página pública de assinatura (1,5) + fluxo do menor e de vários filhos (1,5) + PDF por participante (1,5) + busca e validade (1,5) + aviso de vencimento com tarefa agendada, que exige a Vercel Pro (2,5) + template de e-mail (0,5) = 11 dias, nota 3. O rascunho contava 5,5 dias e deixou de fora o PDF por assinatura, a tarefa agendada e o e-mail. Cabe em 3 semanas. Nada de "fora do core" no fluxo principal. |
| Encaixe no portfólio | 4 | Stack do core, pt, en e es, cobrança pela Stripe nos três idiomas; o portfólio ainda não tem app no ar neste mercado (política, seção 1). |
| Potencial de receita | 4 | Brasil: R$ 59 por mês × 12 = R$ 708, cerca de US$ 131 (câmbio aproximado do `idea.md`, de R$ 5,4 por dólar, não reconferido nesta etapa; o `/monetize` confere). Inglês: US$ 19 × 12 = US$ 228 no plano de entrada, mais expansão com evidência: o Smartwaiver cobra US$ 55 e US$ 199 por mês a quem passa de 100 e de 300 termos assinados. O melhor mercado com demanda e canal em fonte é o Brasil, com o canal nomeado acima; o inglês entra como expansão. Nota entre 3 e 5, sem contar a retenção: o painel acha R$ 59 caro. |
| Operação enxuta | 4 | Cadastro, pagamento e geração do PDF são automáticos. Passos manuais: suporte por e-mail sobre o texto do termo e a busca, pedidos de acesso e exclusão de dados (LGPD) de participantes, e pedido de "prova" depois de um acidente. Estimativa com 100 clientes: de 3 a 4 horas por semana. |
| **Total** | **23/35** | Abaixo do corte de 25, nenhum critério em 1. |

## Gate A

- [x] Conselho não votou "pass" (maioria de PASS): 3 "fund if", 0 "pass", média 5,0. As condições estão em [`founder/board.md`](founder/board.md).
- [x] Concorrente cobrando ou demanda de busca: Smartwaiver cobra de US$ 19 a US$ 199 por mês ([preços](https://smartwaiver.com/pricing), 2026-12-10).
- [x] MVP cabe no core em até 3 semanas: 11 dias de trabalho (conta no scorecard).
- [x] Área regulada: o modelo (assinatura mensal do negócio), o canal e a promessa são permitidos se o produto não prometer proteção contra processo; ver "Área regulada".

O gate A passa. A reprovação vem da nota (23, corte 25).

## Área regulada

Toca duas áreas da seção 8 da política: dados de menores e dados de saúde (a declaração de saúde do participante).

**Regras (Brasil)**

- **Valor do termo.** Em relação de consumo, o CDC trata como nula a cláusula que exonera ou limita o dever de indenizar, com exceção para a limitação em casos específicos (art. 51, I) ([MPMG](https://www.mpmg.mp.br/data/files/A5/31/B7/15/E944A7109CEB34A7760849A8/Informe%20Jur_dico_C%C3%B3digo%20de%20Defesa%20do%20Consumidor_Estipular%20cl_usula%20que%20impossibilite%20ou%20exonere%20responsabilidade%20do%20fornecedor%20por%20v_cios_STJ.pdf), consulta 2026-12-10). A responsabilidade do fornecedor é objetiva: tribunais condenaram academias a indenizar alunos feridos, aplicando o CDC ([TJMG](https://tjmg.jus.br/portal-tjmg/noticias/smartfit-e-condenada-a-indenizar-aluno-ferido-durante-exercicio-em-aparelho.htm), consulta 2026-12-10). Não achei acórdão sobre termo de responsabilidade em academia ou atividade de risco; isso fica em aberto e é pergunta para um advogado.
- **Assinatura eletrônica.** Entre particulares, a MP 2.200-2/2001 aceita qualquer meio de comprovar autoria que as partes admitam (art. 10, § 2º) ([Planalto](https://www.planalto.gov.br/ccivil_03/mpv/antigas_2001/2200-2.htm), citada no `idea.md`, não reconsultada). Um fornecedor de modelos diz que seria preciso certificado ICP-Brasil; as duas leituras divergem, e quem decide é um advogado.
- **Dados de menores.** A LGPD (art. 14) e o ECA Digital (Lei 15.211/2025, em vigor desde 17 de março de 2026, segundo o [governo federal](https://www.gov.br/mj/pt-br/assuntos/sua-protecao/sedigi/eca-digital/perguntas_respostas_eca_digital_30072026.pdf), consulta 2026-12-10) tratam dados de crianças e adolescentes. Não li o ECA Digital para dizer se um formulário de termo preenchido pelo responsável entra no escopo dele; precisa de leitura jurídica antes do MVP.
- **Dados de saúde.** Dado pessoal sensível na LGPD (art. 5º, II), com base legal e cuidado reforçados. A declaração de saúde do termo cai aqui.

**Outros mercados.** Espanha e Portugal: GDPR e eIDAS. México, Colômbia, Argentina e Chile: não pesquisei a proteção de dados nem o valor do termo; a triagem não chegou a esses mercados como lançamento. Inglês: um fornecedor diz que atende a ESIGN e à UETA ([OtterSign](https://ottersign.com/industry/trampoline-parks/)), alegação de fornecedor e não verificada.

**O que o produto não pode prometer**

- Proteção contra processo, "blindagem jurídica", "isenção de responsabilidade" ou "validade garantida".
- Que o termo digital vale mais que o de papel diante de um juiz.

**Modelo e canal:** assinatura mensal do negócio, sem repasse e sem indicação de advogado; permitido. Canal por associações e SEO: permitido.

**O que o MVP precisa ter por causa disso:** aviso na página do termo e na venda de que o texto é do dono do negócio e de que o produto não dá aconselhamento jurídico; consentimento do responsável para os dados do menor, com base legal escrita; prazo de guarda e exclusão a pedido; dado de saúde em campo separado e opcional quando o texto permitir; política de privacidade nos três idiomas.

## Conselho

Voto: 3 "fund if", 0 "pass" (Offers 5, Monopoly 4, Product 6; média 5,0). Mais de um membro levantou: o produto parece um recurso e não uma oferta (o formulário grátis já coleta o aceite), não há prova de que o registro ajude numa disputa, a troca custa zero e um sistema de academia pode copiar, e o canal é nome sem custo por cliente. Condições e discordâncias em [`founder/board.md`](founder/board.md).

## Concorrentes

Quem cobra: Smartwaiver (US$ 19, 55 e 199 por mês, por faixa de termos assinados), Waiver Electronic (a partir de US$ 14,99) e outros nos EUA. Substitutos grátis: papel, Google Forms, Jotform Sign (10 documentos assinados por mês), contrato digital dos sistemas de academia. Queixas achadas: o kiosk do Smartwaiver em Android (um avaliador do G2), status e busca (Capterra). Tudo com fonte em [`founder/competitors.md`](founder/competitors.md).

## Mercados

| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | pt | nenhum produto do nicho achado na busca; substitutos: papel, formulários, contrato do sistema de academia | proposto R$ 59 por mês (cerca de US$ 11); sem concorrente de preço local | modelos de termo na primeira página; regulamentos de corrida pedem aceite e o de menor é em papel na retirada do kit | [Rocket Lawyer](https://www.rocketlawyer.com/br/pt/familia-e-pessoal/declaracoes/guia-legal/termo-de-responsabilidade), [Ticket Sports](https://cdn.ticketsports.com.br/ticketagora/arquivos/evento/74624/54279b25741a410a9e1dd9e9d794b090639075398381236897.pdf) |
| Portugal | pt | não pesquisado em separado | n/d | n/d | n/d |
| México e outros hispânicos | es | Waiver Electronic e aWaiver, em inglês com ficha traduzida; nenhum produto nativo em espanhol achado | a partir de US$ 14,99 (Waiver Electronic) | 53 avaliações no Capterra México | [Capterra MX](https://www.capterra.mx/software/168335/waiverelectronic) |
| EUA, Reino Unido, Canadá, Austrália | en | Smartwaiver, WaiverSign, OtterSign, Roller, Waiver Electronic, aWaiver | US$ 19 a US$ 199 por mês (Smartwaiver) | 51 avaliações no Capterra e 20 no G2 do Smartwaiver | [preços](https://smartwaiver.com/pricing), [G2](https://www.g2.com/products/Smartwaiver/reviews) |

Onde o concorrente principal não atua: o Smartwaiver não aparece em português nem em espanhol nas fontes lidas. Isso abre o espaço, mas não cria disposição a pagar: o substituto local é o formulário grátis. O Pix não é diferencial; a cobrança é por cartão pela Stripe nos três idiomas.

## Painel rápido

0 de 20 compram (teto, não previsão; modelo de linguagem inclina a aceitar, e aqui nem assim). Motivos: hábito, 8 (o Google Forms grátis ou o contrato do sistema de academia já cobrem), preço, 5, confiança, 4, necessidade, 3. Objeções repetidas: o termo não isenta de culpa, então não se vê o que se ganha; R$ 59 por mês é caro para um problema que só aparece quando alguém se machuca; dados de saúde e de menores num app novo (LGPD). O que viraria um não: um advogado ou a seguradora indicando a ferramenta ou aceitando o registro como prova num caso real, plano grátis ou perto de R$ 20, e integração com o sistema que já usam. Em 18 de 20, o "caro demais" fica em R$ 99 ou menos, e em 8 de 20, em R$ 59 ou menos. Resultados em [`founder/panel-quick/results.md`](founder/panel-quick/results.md).

## Riscos para as próximas etapas

Se a ideia seguir contra o veredito:

- Achar um advogado ou uma seguradora que ponha por escrito que o registro com versão, IP e data ajuda numa disputa; sem isso, a objeção central do painel e do conselho continua de pé.
- Confirmar com EVO, Tecnofit e Next Fit se já têm módulo de termo de responsabilidade; só vi o Pacto.
- Testar o preço acima de R$ 59 contra o piso de R$ 19 a R$ 29 que o painel apontou como "pechincha".
- Escolher um segmento e um idioma (o conselho pediu) e achar a contagem de membros de um grupo de box ou da ABETA.
- Ler o ECA Digital e a LGPD, art. 14, com um advogado antes de coletar dado de menor.
