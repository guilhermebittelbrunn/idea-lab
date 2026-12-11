---
etapa: triage
veredito: continue
nota: 25
data: 2026-12-11
resumo: Aprovada, no limite: nota 25 de 35 (mínimo 25) para a versão de estúdio de tatuagem e piercing. O termo é exigência da vigilância sanitária (Demanda 4), mas só 1 de 20 compradores simulados paga e ninguém provou que o fiscal aceita ficha digital.
---

# Triagem: Termo por QR

> **Etapa:** Triagem (`/triage`) · **Resultado:** Aprovada · 2026-12-11
>
> Aprovada, no limite: nota 25 de 35 (mínimo 25) para a versão de estúdio de tatuagem e piercing. O termo é exigência da vigilância sanitária (Demanda 4), mas só 1 de 20 compradores simulados paga e ninguém provou que o fiscal aceita ficha digital.
>
> **Próximo passo:** o Mercado confirma o preço (R$ 49 passa do que 18 de 20 compradores chamam de "caro") e procura uma resposta escrita de uma vigilância sanitária sobre a ficha digital; sem ela, a ideia volta a esbarrar no substituto grátis.

## Resultado

**Aprovada: nota 25 de 35 (mínimo 25).** A triagem de 2026-12-10 reprovou a ideia em 23 com a versão para qualquer negócio de atividade com risco. O ajuste da lapidação ([`refine.md`](refine.md)) estreitou para o estúdio de tatuagem, piercing e micropigmentação, onde o termo de consentimento é cobrado pela vigilância sanitária, e a triagem inteira rodou de novo sobre essa versão. A nota bate o corte sem folga: a lapidação estimou 26, e a triagem derrubou Disposição a pagar de 3 para 2.

## Notas por critério

| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 4 | Obrigação legal local: a Lei RJ 7.970/2018 manda arquivar a autorização do cliente por 3 anos, com advertência e multa (art. 2º, par. único, e art. 4º; [texto](https://www.contabeis.com.br/legislacao/4851648/lei-rj-7970-2018/), lido em 2026-12-11, cópia de terceiro). O Decreto MT 2.461/2010 manda anexar o termo à ficha de todo cliente e a Prefeitura de São Paulo exige o termo e a autorização escrita dos pais do menor de 18 anos anexada à ficha ([SES-MT](https://www.saude.mt.gov.br/storage/old/files/2461-[3338-120521-SES-MT].pdf), [Prefeitura de SP](https://www.prefeitura.sp.gov.br/cidade/secretarias/upload/saude/vigilancia_em_saude/vigilancia_sanitaria/Tatuadores_perguntas-respostas.pdf); só pelo resumo da busca de 2026-12-11, não li os PDFs). São 22.568 estúdios de tatuagem e piercing nos dados da Receita reunidos pelo Sebrae ([Agência Sebrae](https://agenciasebrae.com.br/dados/microempreendedores-individuais-representam-97-dos-estudios-de-tatuagem-e-piercing-abertos-em-2022/)). Não é 5: não há lei nacional (a [Anvisa](https://www.gov.br/anvisa/pt-br/assuntos/servicosdesaude/saloes-tatuagens-creches/tatuagem-e-piercing) manda a regra para estado e município), e não achei volume de busca. | Volume de busca com fonte, ou uma lista de estados e capitais que exigem o termo, lida na norma original |
| Disposição a pagar | 2 | Há produto pago com termo digital incluído: InkDesk a partir de US$ 35 por mês, Tattoo Studio Pro a partir de US$ 29, TatTool a partir de US$ 49, Vagaro a partir de US$ 23,99 ([Capterra](https://www.capterra.com/p/10039007/InkDesk/), [Vagaro](https://www.vagaro.com/learn/best-tattoo-studio-software), [GetApp](https://www.getapp.com/all-software/a/tattool/); preços de listagem de terceiros, 2026-12-11). Mas o dono paga o pacote com agenda, não a ficha, e o substituto grátis (papel, Google Forms, Jotform com limite de 10 documentos assinados por mês) coleta o aceite. Pelo teste da política, o que o produto faz a mais é a versão do texto presa à assinatura, o arquivo por cliente pesquisável e exportável, o responsável do menor no mesmo registro e os campos de tinta e lote. Mas nenhuma fonte de fora do painel mostra dono de estúdio pagando por isso, não achei reclamação de dono sobre o formulário grátis, e o único texto de lei lido por inteiro (RJ) descreve um livro de papel autenticado, sem meio eletrônico: o registro digital pode não tirar o papel. A multa existe, mas o valor fica a cargo do Executivo, então o custo de não ter a ficha não é medido. Painel: 1 de 20 compra, e nenhum dos 9 tatuadores solo; 19 de 20 citam a dúvida sobre a vigilância aceitar a ficha digital. | Uma resposta escrita de uma vigilância (Rio ou São Paulo) aceitando a ficha digital; três donos de estúdio pagando ou reservando o preço; ou um caso de multa aplicada por falta de ficha, com valor |
| Aquisição barata | 3 | Canais nomeados: Tattoo do Bem (apresentada como Associação Nacional de Tatuadores) e a Associação dos Tatuadores e Perfuradores do Brasil ([ABC do ABC](https://www.abcdoabc.com.br/anestesia-tatuagem-proibicao-debate/), [Vermelho](https://vermelho.org.br/?p=261472), 2026-12-11), convenções de tatuagem e os 22.568 estúdios, que têm CNPJ e Instagram. Não achei número de membros de nenhuma associação. A busca "termo de consentimento tatuagem" devolve forms.app, forms-legal, Jotform, Tally e Docusign: modelos de páginas fortes, sem produto do nicho. O loop chega ao cliente do estúdio, não ao dono. | O número de membros de uma associação, ou uma primeira página sem as páginas grandes de modelo |
| Tamanho do MVP | 4 | Conta da `core-stack.md`: editor da ficha com versão (2) + página pública de assinatura com anamnese (1,5) + fluxo do menor com o responsável, inclusive por link quando ele não está no balcão (1,5) + PDF por cliente (1,5) + busca e arquivo por cliente com exportação (1,5) + campos de tinta e lote (0,5) + prazo de guarda, exclusão a pedido e consentimento do responsável (1) = 9,5 dias, nota 4. A ficha é por visita, sem renovação, então não há tarefa agendada. Nada de "fora do core" no fluxo principal. | Cortar tinta e lote e o link do responsável levaria a 7,5 dias, ainda nota 4; só até 5 dias dá 5 |
| Encaixe no portfólio | 4 | Stack do core, pt, en e es e cobrança pela Stripe nos três idiomas; o portfólio ainda não tem app no ar neste mercado (política, seção 1). | Nada a fazer: 4 é a nota máxima enquanto o portfólio não tiver app no ar |
| Potencial de receita | 4 | Brasil: R$ 49 por mês × 12 = R$ 588, cerca de US$ 109 (câmbio aproximado de R$ 5,4 por dólar, do `idea.md`, não reconferido aqui; o `/monetize` confere). Com a expansão que tem evidência: o Tattoo Studio Pro sobe de US$ 29 a US$ 239 por mês conforme o tamanho da equipe ([Capterra](https://www.capterra.com/p/186802/TattooPro/)). Melhor mercado com demanda e canal em fonte: o Brasil; espanhol e inglês ficam como expansão. O risco é o preço: no painel, 18 de 20 compradores põem R$ 49 no "caro" ou acima, 6 de 20 o põem no "caro demais", e a mediana do "caro" é R$ 39. A R$ 39 o ano rende R$ 468, cerca de US$ 87, ainda nota 4. | Um plano por número de tatuadores que o painel completo aceite; abaixo de R$ 30 por mês a nota cai para 3 |
| Operação enxuta | 4 | Cadastro, pagamento e PDF são automáticos. Passos manuais, com 100 clientes: suporte por e-mail sobre o texto da ficha e a busca, pedidos de acesso e exclusão de dados de saúde e de menores (LGPD), e o pedido de exportação para uma fiscalização. Estimativa de 3 a 5 horas por semana. | Um modelo de ficha pronto por estado, para reduzir o suporte sobre o texto |
| **Total** | **25/35** | Mínimo 25, nenhum critério em 1. | |

## Checagem da Triagem

- [x] Conselho: a maioria não disse "não investiria": 2 investiriam com condições, 1 não investiria; média 4,3 de 10.
- [x] Concorrente cobrando ou demanda de busca: InkDesk, Tattoo Studio Pro e TatTool cobram de US$ 29 a US$ 49 por mês por gestão de estúdio com termo digital ([Capterra](https://www.capterra.com/p/10039007/InkDesk/)).
- [x] MVP cabe no core em até 3 semanas: 9,5 dias (conta no quadro).
- [x] Área regulada: assinatura mensal do estúdio, canal e promessa são permitidos se o produto não prometer proteção contra processo nem que a ficha digital vale como o livro da vigilância; ver "Área regulada".

A checagem passa inteira, mas duas das quatro linhas dependem de uma premissa que ninguém provou: que o fiscal aceita a ficha digital.

## Área regulada

Toca duas áreas da seção 8 da política: dados de saúde (a anamnese) e dados de menores.

**Regras (Brasil)**

- **Exigência do termo.** Não há lei nacional ([Anvisa](https://www.gov.br/anvisa/pt-br/assuntos/servicosdesaude/saloes-tatuagens-creches/tatuagem-e-piercing)); a fiscalização é das vigilâncias estaduais e municipais. No Rio, a Lei 7.970/2018 manda arquivar a autorização por 3 anos pelo profissional, no estúdio, e manter livro próprio autenticado na Vigilância Sanitária; o descumprimento leva a advertência e multa, e o valor da multa é fixado pelo Executivo (arts. 2º, 3º e 4º; [texto](https://www.contabeis.com.br/legislacao/4851648/lei-rj-7970-2018/), consulta 2026-12-11). A lei não menciona meio eletrônico nem regra para menor. Em São Paulo e no Mato Grosso, pelos resumos da busca de 2026-12-11 (os PDFs não foram lidos): termo preenchido em duas vias, anexado à ficha cadastral, e autorização escrita dos pais para menor de 18 anos. Se o fiscal de uma cidade aceita ficha digital no lugar do papel é a pergunta aberta mais importante da ideia; é para a vigilância local, ou um advogado, responder.
- **Dados de saúde.** Dado pessoal sensível na LGPD (art. 5º, II); a anamnese cai aqui.
- **Dados de menores.** LGPD, art. 14, e o ECA Digital (Lei 15.211/2025, em vigor desde 17 de março de 2026, segundo o [governo federal](https://www.gov.br/mj/pt-br/assuntos/sua-protecao/sedigi/eca-digital/perguntas_respostas_eca_digital_30072026.pdf), consulta 2026-12-10, não reconsultada). Não li o ECA Digital para dizer se uma ficha preenchida pelo responsável entra no escopo dele.
- **Valor do termo.** Em relação de consumo, o CDC trata como nula a cláusula que exonera o dever de indenizar (art. 51, I), e a responsabilidade do fornecedor é objetiva. O termo prova que o cliente foi informado do risco, não afasta culpa.
- **Assinatura eletrônica.** A MP 2.200-2/2001, art. 10, § 2º, aceita qualquer meio de comprovar autoria que as partes admitam ([Planalto](https://www.planalto.gov.br/ccivil_03/mpv/antigas_2001/2200-2.htm), não reconsultada). Um fornecedor de modelos diz que seria preciso certificado ICP-Brasil; as leituras divergem e quem decide é um advogado.

**Outros mercados.** Espanha: a regra é por comunidade autônoma. Aragão exige consentimento informado com registro escrito no estabelecimento e o do representante legal para menor ([Aragón](https://www.aragon.es/documents/20127/674325/Orden%2012012005%20requisitos%20minimos.pdf/081cb4de-ed8e-f365-0efe-3aa78398a755)); Madrid publica o modelo, que pede o registro da tinta ([Comunidad de Madrid](https://www.comunidad.madrid/sites/default/files/doc/sanidad/samb/consentimiento_informado_tatuajes_2024.pdf)). Não achei prazo de guarda nem se aceitam registro digital; GDPR para os dados. Inglês: a regra do estado e a ESIGN e UETA variam, e não pesquisei. A triagem não chegou a esses mercados como lançamento.

**O que o produto não pode prometer**

- Proteção contra processo, "blindagem jurídica", "conformidade garantida" ou "aceito pela vigilância".
- Que a ficha digital substitui o livro de registro ou o papel que a vigilância da cidade exigir.

**Modelo e canal:** assinatura mensal do estúdio, sem repasse; permitido. Canal por associações e SEO: permitido.

**O que o MVP precisa ter por causa disso:** aviso na página da ficha e na venda de que o texto é do dono e de que o produto não dá aconselhamento jurídico nem garante aceite pela vigilância; consentimento do responsável para os dados do menor, com base legal escrita; dado de saúde em campo separado e opcional quando o texto permitir; prazo de guarda configurável (3 anos como padrão) e exclusão a pedido; política de privacidade nos três idiomas.

## Conselho

Voto: 2 "investiria com condições" (Offers 4, Product 6), 1 "não investiria" (Monopoly 3); média 4,3. Os três apontam o mesmo risco: o fiscal pode não aceitar a ficha digital (a lei do Rio fala em livro autenticado) e o produto vira trabalho dobrado. Offers e Product pedem prova de dor de dono real; Offers e Monopoly veem o termo sozinho a R$ 49 como um item contra um pacote de CRM que já traz o termo, fácil de copiar. Product vê o corte de escopo e a versão presa ao texto como cuidado real. Condições e divergências em [`founder/board.md`](founder/board.md).

## Concorrentes

Quem cobra: InkDesk (a partir de US$ 35 por mês), Tattoo Studio Pro (de US$ 29 a US$ 239), TatTool (a partir de US$ 49), Vagaro (a partir de US$ 23,99); na Espanha, Clic2Sign (€29) e Tattoo Studio System (€20). Substitutos grátis: papel, Google Forms, Tally, Jotform e fichas prontas vendidas no Hotmart. No Brasil, Tattoogenda e DUBHCORE são CRMs de estúdio sem preço nem termo confirmados nas fontes lidas. Não achei queixa pública de dono de estúdio sobre ficha em papel ou sobre o formulário grátis, e isso é uma lacuna da pesquisa, não prova de satisfação. Tudo com fonte em [`founder/competitors.md`](founder/competitors.md).

## Mercados

| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | pt | nenhum produto de ficha de estúdio com preço aberto achado; CRMs sem preço (Tattoogenda, DUBHCORE); substitutos grátis | proposto R$ 49 por mês (cerca de US$ 9) | termo exigido pela vigilância (RJ, MT, SP); 22.568 estúdios | [Lei RJ 7.970/2018](https://www.contabeis.com.br/legislacao/4851648/lei-rj-7970-2018/), [Sebrae](https://agenciasebrae.com.br/dados/microempreendedores-individuais-representam-97-dos-estudios-de-tatuagem-e-piercing-abertos-em-2022/) |
| Espanha | es | Clic2Sign, Tattoo Studio System | de €20 a €29 por mês | consentimento informado por escrito exigido em Aragão e Madrid | [Aragón](https://www.aragon.es/documents/20127/674325/Orden%2012012005%20requisitos%20minimos.pdf/081cb4de-ed8e-f365-0efe-3aa78398a755), [Capterra ES](https://www.capterra.es/software/1013641/tattoo-studio-system) |
| EUA, Reino Unido, Austrália | en | InkDesk, Tattoo Studio Pro, TatTool, Vagaro | de US$ 23,99 a US$ 49 por mês | produtos com listagem e preço em Capterra e GetApp | [Capterra](https://www.capterra.com/p/10039007/InkDesk/), [Vagaro](https://www.vagaro.com/learn/best-tattoo-studio-software) |

Onde o concorrente principal não atua: os softwares de estúdio em inglês não aparecem em português nas fontes lidas. Isso abre o espaço, mas o substituto local é o formulário grátis. O Pix não é diferencial; a cobrança é por cartão pela Stripe.

## Compradores simulados

1 de 20 compraria (teto, não previsão; o modelo de linguagem inclina a aceitar, e aqui quase nem assim): um dono de estúdio com 2 a 6 tatuadores, com o alvará vencendo. Nenhum dos 9 tatuadores solo compra. Motivos para passar: confiança, 8 (em geral por a vigilância poder exigir o livro e o app virar trabalho dobrado), hábito, 6 (o Google Forms ou o papel já resolve), preço, 3, necessidade, 2. 19 de 20 citam a vigilância aceitar a ficha digital, o que é uma objeção real e também foi induzida pelo texto da oferta, que avisa que a vigilância de cada cidade decide (o aviso é exigido pela área regulada). Preço: a mediana do "caro" é R$ 39 e a do "caro demais" é R$ 69; 18 de 20 põem R$ 49 no "caro" ou acima, 6 no "caro demais". O que viraria um não: a vigilância aceitando por escrito (a resposta mais repetida) e um plano grátis ou de R$ 15 a R$ 20 para o solo. Resultados em [`founder/panel-quick/results.md`](founder/panel-quick/results.md).

## Riscos para as próximas etapas

- **A premissa de que o fiscal aceita a ficha digital.** O Mercado precisa ler a norma original do Rio, de São Paulo e de mais uma capital e, de preferência, perguntar à vigilância. Se a resposta for "só o livro de papel", a nota de Disposição cai para 1 e a ideia reprova.
- **O preço de R$ 49.** O painel completo e o `/monetize` precisam testar R$ 29 a R$ 39 para o solo e um plano por número de tatuadores para o estúdio; abaixo de R$ 30 por mês, Receita cai para 3 e a nota total para 24.
- **Quem compra.** O único comprador simulado é dono de estúdio com equipe, não o solo; o Mercado escolhe o público (estúdio com equipe, ou solo com plano grátis).
- **O CRM que já traz a ficha.** Conferir se o Tattoogenda e o DUBHCORE têm termo e preço.
- Ler o ECA Digital e a LGPD, art. 14, com um advogado antes de coletar dado de menor.
