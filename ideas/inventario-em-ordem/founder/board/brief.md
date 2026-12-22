# Inventário em Ordem (nome de trabalho)

- What it is: app web que ajuda quem organiza o inventário de um parente falecido: conta o prazo e a multa do ITCMD do estado, monta a lista de documentos pelo caso, cobra cada herdeiro por link e entrega ao advogado uma pasta completa com estimativa de custos.
- Who it is for: o filho adulto, cônjuge ou parente que ficou responsável pelo inventário, no Brasil. Os outros herdeiros usam o link sem pagar; o advogado recebe a pasta pronta.
- What it sells, at what price: compra única por inventário, cerca de R$ 297 (US$ 55), com 12 meses de acesso e links ilimitados para herdeiros. Calculadora de prazo e multa grátis como porta de entrada (hipótese).
- Where and how: online, em português. Canais: o próprio link do herdeiro (loop), funerárias e planos funerários que entregam o acesso no atendimento, advogados de família e sucessões que mandam o link ao cliente (sem comissão por indicação), busca de cauda longa ("documentos para inventário", "prazo inventário multa ITCMD") com a calculadora grátis por estado.
- Budget and constraints: MVP no core do portfólio em cerca de 13,5 dias (recursos de caso, bens e herdeiros; lista de documentos pelo caso; prazo e multa por estado; link do herdeiro com upload; estimativa de custos; lembrete agendado; link de leitura para o advogado). Fora do MVP: OCR, WhatsApp por API, consulta automática de bens, guia de ITCMD, indicação de advogado, outros países. Área regulada: inventário em cartório exige advogado (OAB); o produto organiza e informa, não dá orientação jurídica nem indica advogado por comissão. Documentos com CPF de vários herdeiros: confiança e LGPD pesam.

## Contexto levantado até aqui (do dossiê, com fontes em ideas/inventario-em-ordem/idea.md)
- Prazo de 60 dias na maioria dos estados; multa de 10% do ITCMD em SP (20% após 180 dias) e 20% em SC.
- Mais de 1,3 milhão de atos de partilha em cartório entre 2020 e 2024; 142,9 mil inventários no 1º semestre de 2025.
- Resolução CNJ 571/2024 liberou inventário em cartório com herdeiro menor e testamento (com advogado e MP).
- LC 227/2026 tornou o ITCMD progressivo obrigatório; as tabelas dos estados vão mudar em 2026 e 2027.
- Substitutos grátis: pasta no Drive, WhatsApp da família, checklist de blog, chatbot geral.
- EUA: Atticus (US$ 175-499), EstateExec, SwiftProbate (US$ 39), Empathy (US$ 72 milhões captados em 2025). Não foi achado app brasileiro em português que organize inventário (busca do pedido).
- Riscos declarados: família pode pagar só ao advogado; manter 27 tabelas estaduais em dia é curadoria recorrente; confiança em subir documentos com CPF.
