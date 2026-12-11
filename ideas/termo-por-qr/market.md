---
etapa: market
veredito: continue
data: 2026-12-11
resumo: Aprovada, com ressalva: 0 de 100 compradores simulados compram (50 no Brasil a R$ 49, 50 na Espanha a € 19) e cerca de 8 em 10 duvidam que a vigilância aceite ficha digital. Lança no Brasil, em estúdio com equipe; a Espanha é a primeira expansão.
---

# Mercado: Termo por QR

> **Etapa:** Mercado (`/market`) · **Resultado:** Aprovada · 2026-12-11
>
> Aprovada, com ressalva: 0 de 100 compradores simulados compram (50 no Brasil a R$ 49, 50 na Espanha a € 19) e cerca de 8 em 10 duvidam que a vigilância aceite ficha digital. Lança no Brasil, em estúdio com equipe; a Espanha é a primeira expansão.
>
> **Próximo passo:** a Monetização testa R$ 29 a R$ 39 por mês e um plano por número de tatuadores, porque R$ 49 passa da mediana do "caro demais" (R$ 45) no painel completo. A pergunta que decide a ideia segue sem resposta: nenhuma norma lida aceita ou proíbe a ficha digital, e só uma vigilância local responde.

## Nicho

Estúdio de tatuagem, piercing ou micropigmentação **com equipe de 2 a 6 profissionais**, num estado ou município em que a vigilância já pede o termo de consentimento anexado à ficha do cliente (Rio de Janeiro, São Paulo e Mato Grosso, pelas fontes do `idea.md` e da triagem). O recorte vem de dois dados: na triagem, o único comprador simulado que comprou era dono de estúdio com equipe e alvará vencendo, e neste painel nenhum dos 23 tatuadores solo comprou. O solo fica como público secundário, sem prioridade de venda.

Tamanho: 22.568 estúdios de tatuagem e piercing nos dados da Receita reunidos pelo Sebrae, 97% dos abertos em 2022 como MEI ([Agência Sebrae](https://agenciasebrae.com.br/dados/microempreendedores-individuais-representam-97-dos-estudios-de-tatuagem-e-piercing-abertos-em-2022/)). Não há censo de tatuadores: uma busca de 2026-12-11 devolveu uma estimativa de mais de 25 mil registrados atribuída à Associação Brasileira de Tatuadores, citada num trabalho acadêmico, e outra de cerca de 21 mil ativos, da [Contabilizei](https://www.contabilizei.com.br/contabilidade-online/como-abrir-um-estudio-de-tatuagem/). Quantos estúdios têm equipe de 2 a 6 não achei; é o número que faltou para dimensionar o nicho.

Alcance sem anúncio pago: três canais, nenhum provado. As associações (Tattoo do Bem, Associação dos Tatuadores e Perfuradores do Brasil) não divulgam número de membros. A lista de documentos do alvará, que a vigilância entrega a quem abre ou renova o estúdio, chega a quem tem o gatilho de compra. A busca "termo de consentimento tatuagem" é de modelos (forms.app, Jotform, Tally, forms-legal), sem produto do nicho.

## Persona

**Rafaela, 34 anos, dona de um estúdio de tatuagem com três tatuadores numa capital do Sudeste.** Atende cerca de 120 clientes por mês, quase todos vindos do Instagram, e uns 5% são menores acompanhados dos pais. Hoje a ficha é papel numa pasta, mais um Google Forms para a anamnese. O alvará sanitário vence em dois meses, e é nessa renovação que ela junta os documentos. Ela decide e paga sozinha, no cartão da empresa, sem consultar ninguém. O gatilho de compra é a renovação do alvará ou uma visita de fiscal; sem um dos dois, o papel segue. Ela só assina se souber, antes, que a vigilância da cidade dela aceita a ficha digital.

## Objeções

Contagem por palavra-chave nas respostas dos 100 compradores simulados (50 por mercado); os números são aproximados, porque uma resposta cita mais de um tema.

| Objeção | Quantos no painel | Resposta do produto |
| --- | --- | --- |
| A vigilância pode não aceitar a ficha digital e exigir o livro ou o papel, e o app vira trabalho dobrado | 83 de 100 (45 no Brasil, 38 na Espanha). 99 de 100 dizem que só mudariam de ideia com a aceitação por escrito | Não dá. O produto não pode prometer aceite (política, seção 8). O que dá: o texto padrão da página avisa o dono, e o PDF por cliente imprime a ficha para quem a cidade obrigar a manter o papel. A resposta de verdade é uma carta de uma vigilância, que ninguém conseguiu ainda |
| A ficha em papel ou o formulário grátis já resolve e nunca deu problema | 43 de 100 (20 e 23) | Parcial. O que o grátis não faz: texto da versão presa à assinatura, responsável do menor no mesmo registro, busca por nome ou telefone e exportação para a fiscalização. Só vale para quem já teve ficha perdida ou fiscal na porta |
| Dado de saúde e de menores num app novo (LGPD, RGPD) | 23 de 100 (7 e 16); vários compradores espanhóis pedem contrato de encarregado de tratamento e servidor na UE | Dá, com custo: política de privacidade, campo de saúde separado e opcional, consentimento do responsável, prazo de guarda e exclusão a pedido (já no MVP da triagem). Na Espanha, servidor na UE entra como requisito |
| O responsável do menor nem sempre está no estúdio | 22 de 100 (7 e 15) | Dá: o responsável assina por link no próprio celular. É o recurso que a triagem já tinha previsto |
| O cliente no balcão não vai escanear QR e preencher no celular | 8 de 100 (3 e 5) | Dá: modo tablet no balcão. Objeção pequena neste painel |

Duas objeções que a triagem tinha e o painel completo quase não repetiu: preço como motivo principal (11 de 100) e CRM que já tem ficha (8 de 100). O preço aparece mais como "não sei o que ganho", e a medida está na seção seguinte.

## Mercados

| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Pagamento | Papel | Por que | Fonte |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Brasil | pt | Nenhum produto de ficha para estúdio com preço aberto achado. Substitutos grátis (papel, Google Forms, Tally, Jotform) e fichas prontas no Hotmart. O Tattoogenda não mostrou preço nas buscas | Proposto R$ 49 por mês (cerca de US$ 9). Painel: "caro" a R$ 32,50 e "caro demais" a R$ 45 (medianas) | Cartão pela Stripe; o Pix não é diferencial | **Lançamento** | Obrigação do termo na ficha em RJ, SP e MT; 22.568 estúdios; sem concorrente pago no idioma; língua e canal de quem decide aqui. Fraqueza: preço de partida acima do que o painel aceita | [Sebrae](https://agenciasebrae.com.br/dados/microempreendedores-individuais-representam-97-dos-estudios-de-tatuagem-e-piercing-abertos-em-2022/), [Prefeitura de SP](https://www.prefeitura.sp.gov.br/cidade/secretarias/upload/saude/vigilancia_em_saude/vigilancia_sanitaria/Tatuadores_perguntas-respostas.pdf), [SES-MT](https://www.saude.mt.gov.br/storage/old/files/2461-[3338-120521-SES-MT].pdf) |
| Espanha | es | Tattoo Studio System (a partir de € 20), Tattoogenda na listagem da Capterra Espanha (a partir de € 24, pode não ser o mesmo produto do Brasil), Ink on Sky Pro (coleta consentimento digital, em espanhol), Clic2Sign (€ 29, é de assinatura digital geral, não de estúdio) | Proposto € 19 por mês (cerca de US$ 22, câmbio aproximado, não conferido). Painel: "caro" a € 22 e "caro demais" a € 30 (medianas) | Cartão pela Stripe; Bizum não entra na cobrança recorrente da Stripe | **Expansão 1** | Preço de partida cabe no painel (€ 19 fica abaixo da mediana do "caro"), o consentimento é exigido por comunidade (Aragão e Madrid) e rende em dólar 2,5 vezes o Brasil. Fica em segundo porque há três concorrentes de estúdio no idioma, a regra é de 17 comunidades e 27 em 50 compradores citam confiança nos dados (RGPD) | [Capterra ES](https://www.capterra.es/directory/31616/tattoo-studio/pricing/free/software), [Aragón](https://www.aragon.es/documents/20127/674325/Orden%2012012005%20requisitos%20minimos.pdf/081cb4de-ed8e-f365-0efe-3aa78398a755), [Madrid](https://www.comunidad.madrid/sites/default/files/doc/sanidad/samb/consentimiento_informado_tatuajes_2024.pdf) |
| EUA e Austrália | en | InkDesk (a partir de US$ 35), Tattoo Studio Pro (US$ 29 a 239), TatTool (US$ 49), Vagaro (US$ 23,99), todos com termo digital dentro do pacote | De US$ 23,99 a US$ 49 por mês | Cartão pela Stripe | **Expansão 2** | Mercado cheio: o produto só de ficha concorre com pacotes de agenda que já trazem o termo. A regra é por estado e por condado; os resultados da busca citam guarda de 3 anos num distrito de Utah, sem posição de órgão de saúde sobre ficha assinada eletronicamente. Entra depois que o produto ganhar agenda ou exportação para o CRM | [Capterra](https://www.capterra.com/p/10039007/InkDesk/), [Vagaro](https://www.vagaro.com/learn/best-tattoo-studio-software) |
| Reino Unido | en | os mesmos de cima | em libras, não pesquisado | Cartão pela Stripe | **Fora** | Segundo um guia de fornecedor, ninguém com menos de 18 anos pode ser tatuado no país, o que tira o fluxo do menor, uma das peças que diferenciam o produto. Não confirmei em fonte oficial | [Waiver Electronic](https://www.waiverelectronic.com/blogs/tattoo-consent-form) |
| Portugal, México, Colômbia, Argentina e Chile | pt, es | não pesquisados | não pesquisado | não pesquisado | **Fora do lançamento** | O `idea.md` pôs o Brasil, a Espanha e os países de língua inglesa como mercados-alvo; para estes cinco não há norma nem concorrente lidos nesta etapa. Voltam se a Espanha der certo, pelo mesmo texto em espanhol | |

Retenção, onde achei: Aragão pede guardar o consentimento por pelo menos cinco anos no estabelecimento; Madrid fala em três anos para menores não emancipados (resumos de busca de 2026-12-11, os PDFs não foram lidos). O Rio de Janeiro pede três. O prazo de guarda do produto já é configurável, com 3 anos como padrão; para a Espanha o padrão passa a 5.

Equivalente local do diferencial: o diferencial é uma obrigação da vigilância local. Na Espanha o equivalente existe (consentimento informado por comunidade autônoma, com modelo oficial em Madrid, La Rioja e Cantábria). Nos EUA existe por estado e condado. No Brasil e na Espanha, nenhuma fonte lida diz que a ficha digital vale; a única referência é um guia de São Paulo que aceita assinatura eletrônica em formulários de licenciamento, não na ficha do cliente ([Prefeitura de SP](https://prefeitura.sp.gov.br/documents/d/saude/assinatura-eletronica_rev3-1-pdf), resumo de busca de 2026-12-11).

## O que o painel completo mudou em relação à triagem

- **Ninguém compra.** Na triagem, 1 de 20 comprou (dono de estúdio com equipe e alvará vencendo). No painel completo, 0 de 100, e esse gatilho não se repetiu. O painel é teto, não previsão: o modelo de linguagem tende a aceitar, e aqui quase nada o fez aceitar.
- **A vigilância é a objeção central, nos dois países:** 45 de 50 no Brasil e 38 de 50 na Espanha, e 99 de 100 dizem que a aceitação por escrito mudaria a resposta. A oferta do painel avisa que a vigilância de cada cidade decide (o aviso é exigido pela área regulada), então parte dessa objeção veio do texto. Ela não é só artefato: a própria Lei 7.970/2018 do Rio descreve livro de papel autenticado.
- **O preço de R$ 49 não passa.** Medianas do Brasil: R$ 10 "barato demais", R$ 20 "barato", R$ 32,50 "caro", R$ 45 "caro demais". Cerca de 39 de 50 põem R$ 49 no "caro" ou acima e cerca de 29 de 50 no "caro demais". A faixa que o painel defende é de R$ 20 a R$ 32. Na Espanha, € 19 fica logo abaixo da mediana do "caro" (€ 22): 23 de 50 põem € 19 no "caro" ou acima e 13 de 50 no "caro demais".
- **Efeito na nota (informativo, quem dá nota é o `/decide`):** Potencial de receita no Brasil cai de 4 para 3 se o preço fechar em R$ 29 a R$ 32 (cerca de US$ 65 a US$ 71 por ano), o que levaria a ideia a 24 de 35, abaixo do corte. O que a segura é o plano por número de tatuadores (o Tattoo Studio Pro sobe até US$ 239 por mês pelo tamanho da equipe) ou a Espanha a € 19 (cerca de US$ 260 por ano), mas a Espanha ainda não tem canal com fonte. A Monetização é a etapa que decide isso.
- **Plano grátis ou de R$ 15 a R$ 20 para o solo:** apareceu em 5 de 100 respostas, bem menos que na triagem. Não muda a escolha de nicho.
- **Concorrentes:** a Capterra Espanha mostra o Tattoogenda a partir de € 24 e o Ink on Sky Pro com consentimento digital. Para o Brasil, a triagem tinha dito que o Tattoogenda não tem preço nem termo confirmados, e esta busca também não os achou no site brasileiro. Falta conferir direto no site deles se têm ficha por QR.

## Perguntas em aberto

Nenhuma pergunta de produto ao board: o lançamento no Brasil não empatou com a Espanha (o Brasil ganha em concorrência e canal; a Espanha, em preço), então a decisão é desta etapa.

Fatos que o board não consegue decidir e que mudam a ideia:

1. **A vigilância aceita a ficha digital?** Nenhuma norma lida diz que sim nem que não. É uma pergunta para a vigilância de um município (Rio, São Paulo ou uma capital da região de lançamento) ou para um advogado. Se a resposta vier "só papel", Disposição a pagar cai para 1 e a ideia reprova.
2. **Quantos estúdios com equipe de 2 a 6 existem?** Sem esse número, o tamanho do nicho de lançamento é o dos 22.568 estúdios, que inclui muito MEI solo.
3. **O Tattoogenda e o DUBHCORE têm ficha por QR e preço?** Conferir nos sites.
