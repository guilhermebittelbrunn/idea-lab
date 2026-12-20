---
etapa: market
veredito: continue
data: 2026-12-20
resumo: "Aprovada. Nicho: cerimonialista estabelecida (10 a 30 casamentos por ano) com 3 a 8 eventos abertos. Lançamento no Brasil e no México; Portugal e o resto do espanhol depois. No painel de 100 compradoras simuladas só 4 comprariam (2 por país) e a barreira é recadastrar eventos e o fornecedor não abrir o link."
---

# Mercado: Roteiro do Cerimonial

> **Etapa:** Mercado (`/market`) · **Resultado:** Aprovada · 2026-12-20
>
> Aprovada. Nicho: cerimonialista estabelecida (10 a 30 casamentos por ano) com 3 a 8 eventos abertos. Lançamento no Brasil e no México; Portugal e o resto do espanhol depois. No painel de 100 compradoras simuladas só 4 comprariam (2 por país) e a barreira é recadastrar eventos e o fornecedor não abrir o link.
>
> **Próximo passo:** o `/monetize` testa o preço (R$ 79 e MXN 290 ficam dentro da faixa do painel), o limite de 10 eventos e um plano para quem faz poucos casamentos. Nenhuma pergunta em aberto.

## Nicho

Cerimonialista ou equipe de até 5 pessoas que faz de 10 a 30 casamentos por ano e costuma ter de 3 a 8 abertos ao mesmo tempo. Quem tem menos de 10 por ano fica de fora do alvo: no painel, 0 de 40 iniciantes comprariam, porque raramente têm dois eventos abertos e o plano grátis de 1 evento basta. As estabelecidas e as equipes pequenas compram em 7% (4 de 60).

Dá para alcançar sem anúncio pago: o Casamentos.com.br e o Bodas.com.mx listam cerimonialistas com perfil e contato, e a Associação Brasileira de Profissionais de Cerimonial faz um encontro nacional a cada alguns anos ([busca de 2026-12-20](https://www.casamentos.com.br/artigos/os-melhores-cursos-de-cerimonialista-do-brasil-uma-profissao-emocionante--c10731)). Não achei um número confiável de cerimonialistas em atividade: o CAGED registra 393 vínculos CLT em 12 meses ([Salario.com.br](https://www.salario.com.br/ocupacao/cargos/cbo-354825/)), mas a maioria é autônoma e não aparece ali. Isso segue sem resposta.

## Persona

**Marina, 38 anos, cerimonialista autônoma em São Paulo** (no México, a mesma pessoa com o nome de outra). Faz cerca de 20 casamentos por ano, com 4 a 6 abertos nos meses de movimento. Mantém uma planilha por evento, confere os pagamentos toda segunda e manda o cronograma em PDF no grupo de WhatsApp de cada fornecedor.

- **Gatilho de compra:** o cronograma mudou na véspera e um fornecedor chegou no horário antigo, ou uma parcela venceu sem ela ver.
- **Quem aprova:** ela mesma. Na equipe pequena, a sócia que cuida do financeiro.
- **O que a faz parar:** recadastrar os eventos abertos no meio da temporada.

## Objeções

Contagem por tema nas respostas do painel (busca por palavras na objeção de cada compradora, então os números são aproximados e uma resposta pode contar em mais de um tema).

| Objeção | Quantos no painel | Resposta do produto |
| --- | --- | --- |
| O fornecedor não vai abrir o link e prefere o PDF no WhatsApp | cerca de 61 (28 Brasil, 33 México) | Em parte. O link abre sem cadastro e o aviso sai pelo WhatsApp dela, então o fornecedor continua recebendo mensagem; o link é o que a mensagem aponta. Só um teste com fornecedores reais responde, e 83 compradoras disseram que isso é o que as faria mudar de ideia. |
| Dá trabalho recadastrar os eventos | cerca de 35 | Hoje não resolve: a importação de planilha não está no MVP. 25 compradoras pediram importação. As Telas e o `/monetize` pesam entrar (1,5 dia). |
| Já tenho planilha, WhatsApp ou Assessoria VIP e funciona | cerca de 36 | Só responde ao que a planilha não faz: lista de parcelas entre eventos e link por fornecedor sem o orçamento do casal. 76 passaram por hábito. |
| O planning.wedding é grátis | 9 | Responde pelo link restrito e pela lista de parcelas, que as páginas dele não mostram. Não foi testado por dentro (ver riscos). |
| Pagar mensalidade com poucos casamentos | 3 | A assinatura pausa nos meses sem evento e há plano grátis de 1 evento. Plano menor fica para o `/monetize`. |

## Mercados

| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Pagamento | Papel | Por que | Fonte |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Brasil | pt | Assessoria VIP (iPhone e iPad), WedAssist (iPhone), planning.wedding (grátis, em português) | Assessoria VIP US$ 10,99 a 26,99 por mês; produto a R$ 79 (US$ 15,80). Painel: R$ 90 "caro, mas compraria", R$ 149 "não compraria" (medianas) | Cartão e Pix. Pix recorrente existe na Stripe pelo Pix Automático, mas a página marca o Brasil como só por convite | Lançamento | Tem demanda com fonte (476 mil cerimônias por ano; 7.958 cerimonialistas no diretório), canal de diretório e concorrentes só em iPhone. R$ 79 cabe abaixo da mediana de "caro". Pagar por cartão resolve se o Pix recorrente não liberar | [App Store](https://apps.apple.com/us/app/id1486018283), [Stripe Pix](https://docs.stripe.com/payments/pix/accept-a-recurring-payment), [triagem](triage.md) |
| México | es | planning.wedding (grátis, em espanhol), OPHIRA (casais; MXN 99 por colaborador por mês), miboda.love (casais; MXN 999 pagamento único). Não achei ferramenta paga para planner com preço publicado | MXN 290 (cerca de US$ 15,80). Painel: MXN 350 "caro, mas compraria", MXN 500 "não compraria" (medianas) | Só cartão: a Stripe não cobra OXXO de forma recorrente | Lançamento | Cerca de 600 mil casamentos por ano e 5.424 planners no diretório; planner cobra de MXN 25.000 a 150.000 por evento (blog, sem fonte oficial). A mesma taxa de compra do Brasil (2 de 50) e preço dentro da faixa | [Comparasoftware](https://www.comparasoftware.com/miboda-love), [Capterra](https://www.capterra.ca/software/1109649/OPHIRA), [Stripe OXXO](https://docs.stripe.com/payments/oxxo?locale=es-419) |
| Portugal | pt | planning.wedding | Sem preço achado | Cartão e MB Way | Expansão, 1º | O mesmo idioma do produto, sem tradução nova. Mercado pequeno: 37.714 casamentos em 2025, o maior número desde 2010 | [RR](https://rr.pt/especial/pais/2026/05/02/portugal-regista-maior-numero-de-casamentos-desde-2010-mas-portugueses-casam-cada-vez-mais-tarde/469149/) |
| Espanha, Colômbia, Argentina e Chile | es | planning.wedding, Wedinest (Barcelona, sem preço publicado), Odoo e Anolla (genéricos) | Sem preço achado | Cartão | Expansão, 2º | O espanhol já está pronto pelo México; falta conferir concorrente e preço por país | [Software Advice](https://www.softwareadvice.co.uk/software/559710/Wedinest) |
| EUA, Reino Unido, Canadá e Austrália | en | Aisle Planner, Zennvue, DeskWedding, Planning Pod, HoneyBook, Dubsado | US$ 19 a 79 por mês | Cartão | Fora por ora | Mercado cheio, com ferramentas em inglês que já fazem timeline compartilhada. Só volta se o produto provar o diferencial nos outros | [Aisle Planner](https://www.aisleplanner.com/pricing) |

Consulta em 2026-12-20. Onde a tabela diz "Sem preço achado", a busca não trouxe fonte; não dá para tratar como mercado sem concorrente.

**Onde o público se reúne:** os diretórios Casamentos.com.br e Bodas.com.mx (perfil e contato público), a associação e os encontros de cerimonialistas, e os cursos de formação listados no Casamentos.com.br. Não achei grupos de Facebook ou Instagram com fonte; entram como hipótese a conferir à mão.

**Idioma:** o problema é buscado em português e em espanhol ("cronograma de casamento", "organizadora de bodas"); o planning.wedding já ocupa a busca por cronograma nos dois, de graça.

## O que o painel completo mudou em relação à triagem

- **Taxa de compra:** 4 de 100 (4%), contra 1 de 20 (5%) no painel rápido. Em números absolutos é pouco; é teto de compradora simulada, não previsão de venda.
- **Quem compra:** só as estabelecidas e as equipes pequenas (7% cada). Iniciantes, quem tem planilha como método e quem já usa um app: 0%. A "curiosa por ferramenta" compra em 20% (3 de 15).
- **Preço:** a mediana de "caro, mas ainda compraria" é R$ 90 no Brasil (R$ 79 fica abaixo) e MXN 350 no México (MXN 290 fica abaixo). A de "não compraria" é R$ 149 e MXN 500. Preço não é a barreira; hábito e custo de migrar são.
- **México:** pesa igual ao Brasil na compra (2 de 50 em cada), mas sem concorrente pago para planner com preço publicado.
- **Cobrança no México:** a ideia citava OXXO. A Stripe só cobra OXXO uma vez, não em assinatura, então o México é só cartão. Isso vai para o `/monetize`.
- **O que viraria a resposta:** testar no plano grátis num casamento real e ver o fornecedor abrir o link (83 de 100), e importar planilha (cerca de 25).

## Perguntas em aberto

Nenhuma para a pessoa decidir: os dois países de lançamento saíram da demanda, do canal e do preço, sem empate.

Para as próximas etapas:

- **planning.wedding por dentro.** Uma busca nova achou que ele deixa convidar fornecedores para o projeto e editar o cronograma; não achei se o fornecedor vê só a parte dele. Se ele já faz isso e lista parcelas entre projetos, Disposição a pagar cai para 2 e a ideia reprova. Conta de teste dele e do Assessoria VIP continuam pendentes.
- **Importação de planilha:** entra no MVP? Custa 1,5 dia (MVP de 10 dias, nota de Tamanho 4).
- **Número de cerimonialistas em atividade** por país, para dimensionar o teto de receita.
- **Pix recorrente no Brasil** é por convite na Stripe: confirmar na conta antes de prometer Pix.
