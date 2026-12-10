# Obra na Planta, variante evento-carta (nome de trabalho)

- What it is: app web gratuito que acompanha o contrato de imóvel na planta (correção do INCC de cada parcela, prazo de entrega e tolerância de 180 dias) e cobra uma única vez, quando o prazo e a tolerância acabam: o "Pacote da indenização", com a conta do art. 43-A da Lei 4.591/1964 (1% ao mês do valor pago, pro rata die, paga na entrega), o cálculo do que fazer pelas duas saídas da lei (manter o contrato ou resolver) e a carta de notificação à construtora em PDF, que o próprio comprador envia.
- Who it is for: pessoa física que comprou imóvel na planta e paga parcelas à construtora, do MCMV faixa 3 e 4 ao médio padrão. Quem usa e quem paga é o comprador.
- What it sells, at what price: acompanhamento grátis (cadastro, correção das parcelas, avisos por e-mail do fim do prazo e da tolerância). Pagamento único de R$ 149 (cerca de US$ 27) quando o atraso passa da tolerância, para liberar a conta da indenização acumulada mês a mês e a carta. Atualização mensal da conta e novas cartas, durante o atraso, ficam no mesmo pagamento.
- Where and how: web, pt-BR. Canal: o link do acompanhamento grátis circula no grupo de WhatsApp do prédio, e é nos prédios atrasados que o grupo mais fala do problema; a busca por "indenização atraso na entrega apartamento" é o segundo canal. Cobrança pela Stripe, com Pix.
- Budget and constraints: MVP em até 3 semanas na stack do core. Sem CPF nem contrato em arquivo, só valores e datas. Não indica advogado nem promete resultado judicial; a carta é do comprador e traz só a conta da lei. Fora do MVP: leitura de boleto ou contrato, taxa de evolução de obra da Caixa, ação judicial.

## Fatos levantados (consulta em 2026-12-10)
- O art. 43-A da Lei 4.591/1964 paga a indenização de 1% ao mês "por ocasião da entrega", ao adquirente adimplente, e proíbe somá-la à multa da resolução. O STJ (Tema 996) presume o prejuízo do comprador no atraso.
- A indenização numa compra com R$ 60 mil pagos e 6 meses de atraso depois da tolerância é de R$ 3.600; com R$ 150 mil pagos e 3 meses, cerca de R$ 4.500.
- Painel rápido de 20 compradores simulados sobre a versão com assinatura de R$ 19,90 por mês: 0 compram; cerca de 13 de 20 dizem que mudariam de ideia se a cobrança fosse só no atraso ou uma vez só. Eles pedem prova de que a carta funciona com a construtora.
- Calculadoras grátis (Banco Central, MySide, Partnr) corrigem um valor entre duas datas; não há app de acompanhamento nem serviço pago achado. Apps das construtoras (Meu MRV, Cury Cliente, Tenda) mostram boleto e extrato, não conferem o índice.
- Procon-SP: alta de 44,6% nas reclamações por atraso no 1º semestre de 2025.
