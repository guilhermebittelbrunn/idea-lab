# Obra na Planta (nome de trabalho)

- What it is: app web que acompanha o contrato de imóvel na planta: confere a correção do INCC de cada parcela, avisa quando o prazo de entrega e a tolerância de 180 dias acabam, calcula a indenização da Lei 13.786/2018 (1% ao mês do valor pago, pro rata die, paga na entrega) e monta a carta de notificação à construtora.
- Who it is for: pessoa física que comprou imóvel na planta (do Minha Casa Minha Vida ao médio padrão) e paga parcelas à construtora durante a obra de 2 a 3 anos. Quem usa e quem paga é o comprador.
- What it sells, at what price: assinatura de R$ 19,90 por mês ou R$ 179 por ano, enquanto a obra dura. Plano grátis mostra a correção das parcelas; alertas de atraso, indenização e carta ficam no pago. Alternativa a testar: valor único pela carta com a conta da indenização.
- Where and how: web, em português (Brasil) primeiro; espanhol como expansão (México, Espanha) só com a parte do atraso. Canal: o grupo de WhatsApp dos compradores do empreendimento (100 a 300 pessoas), com a página do prédio por link; segundo canal, busca ("resíduo de INCC", "atraso na entrega do apartamento"). O índice vem da série pública do Banco Central (SGS). Carta em PDF que o próprio comprador envia.
- Budget and constraints: MVP em até 3 semanas na stack do core. Sem CPF nem contrato em arquivo, só valores e datas. Não indica advogado nem promete resultado judicial. Fora do MVP: leitura de boleto ou contrato, taxa de evolução de obra da Caixa, ação judicial.

## Fatos levantados (consulta em 2026-12-10)
- Calculadoras grátis de INCC: calculadora do cidadão do Banco Central, MySide, Partnr. Corrigem um valor entre duas datas; não guardam a tabela de parcelas nem avisam prazos. Busca por app de acompanhamento não achou nenhum.
- Lei 13.786/2018, art. 43-A da Lei 4.591/1964: tolerância de 180 dias se pactuada de forma clara e destacada; depois dela, indenização de 1% por mês de atraso, pro rata die, sobre o valor efetivamente pago, corrigida, paga por ocasião da entrega da unidade, ao adquirente adimplente. STJ Tema 996 presume prejuízo (lucros cessantes) no atraso.
- Procon-SP: alta de 44,6% nas reclamações por atraso/falta de entrega no 1º semestre de 2025 (Band). MCMV: 224.842 unidades lançadas em 2025 (Agência Gov).
- Série SGS 192 do Banco Central (INCC-M) responde por API pública.
- Compradores já se organizam em grupos de WhatsApp e associações quando a obra atrasa (Sul21, Diário do Rio).
