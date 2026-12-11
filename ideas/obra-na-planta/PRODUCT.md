# Produto: ObraLupa

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Ideia

**ObraLupa**: A conta da sua obra, conferida.

| | |
|---|---|
| Problema | Quem comprou imóvel na planta paga parcelas corrigidas pelo INCC durante 2 a 3 anos sem conseguir conferir o boleto, e quando a entrega passa da tolerância de 180 dias não sabe quanto a construtora deve (1% ao mês do valor pago, Lei 13.786/2018) nem como cobrar. |
| Para quem | Comprador pessoa física de médio padrão (e pequeno investidor) que paga parcelas direto à construtora, a menos de um ano da entrega ou já dentro da tolerância; Rafael, 34, analista, apartamento de R$ 420 mil comprado em 2023, atento ao grupo de WhatsApp do prédio. |
| Proposta de valor | Guarda o contrato inteiro, corrige cada parcela pelo INCC do Banco Central, avisa o fim do prazo e da tolerância e entrega a conta da indenização do art. 43-A com a carta pronta para enviar à construtora. |
| Modo do produto | `subscription` (`NEXT_PUBLIC_PRODUCT_MODE`) |
| Cobrança | Brasil (BRL): Acompanhamento grátis (cadastro do contrato, correção das parcelas pelo INCC, avisos de fim do prazo e da tolerância, página do empreendimento). Carta da indenização: R$ 179 em pagamento único, liberado quando a tolerância acaba (conta do art. 43-A mês a mês e carta em PDF atualizada enquanto durar o atraso), com garantia de devolução de 30 dias. Cartão e Boleto pela Stripe; Pix se liberado na conta. |
| Métrica de sucesso | Cartas vendidas por contrato que passou da tolerância; meta do ano 1 no pricing.md. |
| Idioma padrão | `pt-br` (`NEXT_PUBLIC_DEFAULT_LOCALE`) |

### Fora do MVP

- Leitura automática de boleto ou contrato; taxa de evolução de obra da Caixa; ação judicial e indicação de advogado; México e Espanha; aplicativo nativo; WhatsApp por API.

### Concorrentes e referências

- Calculadora do cidadão do Banco Central (grátis)
- Calculadoras de INCC da MySide e da Partnr (grátis)
- Apps das construtoras (Meu MRV, Cury Cliente, Tenda): boleto e extrato, sem conferir o índice
- Advogados de direito imobiliário que cobram só no êxito
- Guias do Idec e do Creci-ES (grátis)

## Recursos do core usados

| Recurso | Ligado | Configuração |
|---------|--------|--------------|
| Onboarding (nome e idioma no primeiro acesso) | sim | ONBOARDING_ENABLED="false" desliga |
| Assinaturas com Stripe (planos, checkout, portal) | sim | STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, catálogo na Stripe |
| Organizações com membros e convites (B2B) | não | NEXT_PUBLIC_ORGANIZATION_MEMBERS_ENABLED="true" |
| Notificações no sino do painel | sim | índices de notification e TTL em expiresAt |
| Upload de arquivos (Cloud Storage) | não | bucket do Firebase Storage ativado |
| Login por link no e-mail | não | EMAIL_LINK_SIGN_IN_ENABLED="true" na api e "Link de e-mail" no console |
| E-mails transacionais (Resend) | sim | RESEND_TOKEN, RESEND_FROM |
| Google Analytics com consentimento | não | NEXT_PUBLIC_GA_MEASUREMENT_ID |

## Papéis

| Papel | O que faz |
|-------|-----------|
| Usuário | Usa o produto no painel comum. |
| Admin | Gerencia usuários e acompanha a operação. |

## Regras de negócio

- A correção de cada parcela usa o índice do contrato (INCC-M ou INCC-DI) do mês-base até o mês anterior ao vencimento, pela série pública do Banco Central (SGS).
- O app nunca afirma que o boleto está errado: mostra o valor calculado, o do boleto e a diferença, e diz que a diferença pode vir de cláusula do contrato.
- A tolerância padrão é de 180 dias corridos depois da data de entrega prometida; o comprador pode mudar se o contrato disser outro prazo.
- Indenização (art. 43-A da Lei 4.591/1964, incluído pela Lei 13.786/2018): 1% ao mês sobre o valor pago corrigido, pro rata die (1/30 do mês por dia), contada a partir do dia seguinte ao fim da tolerância até a entrega das chaves.
- A carta só pode ser comprada quando a tolerância acaba; antes disso o botão mostra a data em que libera.
- A compra da carta é um pagamento único de R$ 179 por contrato e vale enquanto durar o atraso: a carta se atualiza a cada mês sem nova cobrança.
- Garantia de 30 dias: o comprador pede a devolução pelo painel e o admin estorna pela Stripe.
- A carta traz só as contas e o artigo da lei, assinada pelo próprio comprador; nada de indicar advogado nem prometer resultado.
- A página do empreendimento mostra prazo, tolerância, dias de atraso e o número de contratos acompanhados; nunca nome, e-mail, unidade ou valor de ninguém.
- O empreendimento é criado pelo primeiro comprador que cadastra o contrato; os seguintes escolhem o mesmo pela busca ou pelo link.
- Avisos por e-mail e no sino: 30 dias antes da entrega prometida, no dia da entrega, 30 dias antes do fim da tolerância, no fim da tolerância e uma vez por mês durante o atraso.
- Índice publicado com atraso: a parcela fica marcada como provisória até a série do mês sair.
