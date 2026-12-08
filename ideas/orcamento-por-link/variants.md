# Variantes: Orçamento por Link

## Triagem (2026-12-08)

| id | Eixo | O que muda | Nota | Passa? |
| --- | --- | --- | --- | --- |
| original | | Pro de R$ 19,90 por mês, grátis até 5 orçamentos, para autônomo de serviço em casa | 22/35 | não |
| fotografo | o que soma | nicho de fotógrafo de evento: orçamento em pacotes, contrato e sinal por Pix, R$ 49 por mês | 20/35 | não |
| por-aceite | como cobra | sem mensalidade, R$ 2,90 por orçamento aceito | 20/35 | não |
| mexico | onde vende | mesmo produto em espanhol, para técnico independente no México | 17/35 | não |
| revendedor | quem paga | loja de material e indústria pagam e entregam o app ao prestador | 14/35 | não |
| garantia-repasse | o que soma | o cliente paga pelo link, a plataforma retém o valor e só repassa ao prestador depois da confirmação do cliente, configurável por orçamento (rodada de 2026-12-08, pedido do card) | 20/35 | não |

Notas por critério, na ordem Demanda, Disposição a pagar, Aquisição, MVP, Encaixe, Receita, Operação:
original 4, 2, 3, 3, 4, 3, 3; fotografo 3, 2, 2, 2, 4, 4, 3; por-aceite 4, 2, 3, 2, 4, 3, 2; mexico 2, 2, 2, 3, 3, 2, 3; revendedor 2, 1, 3, 2, 3, 2, 1; garantia-repasse 4, 3, 3, 1, 4, 3, 2.

Todas as notas são minhas, sem protótipo e sem venda real. Onde falta fonte, a nota é baixa por regra.

## fotografo
**O que muda:** o público vira o fotógrafo de casamento e evento. Orçamento por pacote, contrato assinado na página e sinal com Pix estático, a R$ 49 por mês.

- **Demanda 3.** Um comparativo de 2026 avalia seis sistemas para fotógrafo de casamento, com orçamento, contrato e sinal por Pix ([hackceleration.com](https://hackceleration.com/pt/labs/melhor/crm-para-fotografos), consulta 2026-12-08). Sem volume de busca.
- **Disposição a pagar 2.** O Mekan FotoGestão cobra R$ 79 por mês, com sinal e parcelas por Pix e boleto (mesma página, página comercial, preço a confirmar). O Fechou Pro (R$ 39,90) já traz contrato assinado, e o plano grátis cobre aceite, Pix e recibo ([B2B Stack](https://www.b2bstack.com.br/product/fechou), 2026-12-08). Sem conciliação do sinal, o produto não faz nada que eles não façam, então a nota fica em 2 pelo teste do substituto grátis.
- **Aquisição 2.** Nenhum canal nomeado e verificado. O termo "CRM para fotógrafos" é ocupado por páginas de software e comparativo. O link do contrato chega a noivos, que não são fotógrafos, então não há loop.
- **MVP 2.** Base de 13,5 dias, mais contrato com assinatura (1,5) e sinal com saldo (2) são 17 dias, acima dos 15 da faixa 3.
- **Encaixe 4.** Stack do core, pt-br, Brasil, sem app no portfólio.
- **Receita 4.** R$ 49 × 12 = R$ 588 no primeiro ano, preço hipotético abaixo do Mekan.
- **Operação 3.** Baixa do sinal manual pelo fotógrafo; suporte por e-mail e configuração de conta, algumas horas por semana.
- **Painel (versão genérica):** os 4 fotógrafos recusaram; falaram que evento é pacote com data e sinal, e que fecham por mensagem.
- **Conselho:** 2 fund if e 1 pass, média 4,0. Passaria no item do conselho, mas o total é 20 e o MVP passa de 3 semanas.

## por-aceite
**O que muda:** sem mensalidade e sem limite, o prestador paga R$ 2,90 quando o cliente aceita um orçamento.

- **Demanda 4.** Igual à original: Meu Ajudante com cerca de 2,8 mil avaliações e a obrigação do art. 40 do CDC.
- **Disposição a pagar 2.** Três compradores do painel disseram que mudariam de ideia com cobrança por aceite, mas o painel é simulado. O Fechou continua grátis até 30 por mês, sem cobrança por aceite, e o produto não faz nada a mais.
- **Aquisição 3.** Igual à original: YouTube e programas de fidelidade de fornecedores, como o [Juntos Somos Mais](https://mercadoeconsumo.com.br/30/11/2018/noticias/tigre-votorantim-e-gerdau-criam-empresa-de-programas-de-fidelidade/) (consulta 2026-12-08).
- **MVP 2.** 13,5 dias da original mais a cobrança por uso com lote e inadimplência (2) dão 15,5, acima de 15.
- **Encaixe 4.**
- **Receita 3.** Hipótese de 10 aceites por mês: R$ 2,90 × 10 × 12 = R$ 348, sem fonte para o número de aceites.
- **Operação 2.** Cobrar quem aceita e some, conferir lote e tratar disputa de aceite são tarefas manuais.
- **Conselho:** 2 fund if e 1 pass, média 4,0 (`founder/variant-por-aceite/`).

## mexico
**O que muda:** o mesmo produto em espanhol, para técnico independente no México.

- **Demanda 2.** Só listagens de produto: [Nivel Servicio](https://www.comparasoftware.com/nivel-servicio) e [Cotiza Pro](https://apps.apple.com/mx/app/cotiza-pro/id6747967324) (2026-12-08). Nenhum volume ou obrigação legal levantado.
- **Disposição a pagar 2.** Nivel Servicio tem plano grátis sem prazo e Pro de MXN 299 mais IVA por mês, com aceite registrado; Cotiza Pro cobra MXN 49 por mês. O produto não faz nada a mais.
- **Aquisição 2.** Nenhum canal nomeado.
- **MVP 3.** Espanhol já está no core; 13,5 dias. Mas o Pix não existe lá, e a peça "recibo com Pix" some.
- **Encaixe 3.** Stack do core, mercado novo.
- **Receita 2.** MXN 49 × 12 = MXN 588. Não consultei o câmbio, então fico na faixa mais baixa.
- **Operação 3.**

## revendedor
**O que muda:** loja de material ou indústria paga a licença e entrega o app ao prestador como benefício.

- **Demanda 2.** Existem programas de fidelidade para o ofício, como Clamper e Juntos Somos Mais (mais de 40 mil lojas e cerca de 60 mil profissionais segundo a mesma matéria, de 2018), mas nenhuma fonte mostra uma marca pagando por um app de orçamento.
- **Disposição a pagar 1.** Sem evidência de que uma marca pague por isso.
- **Aquisição 3.** Parceiro nomeado, mas depende de fechar contrato com cada marca.
- **MVP 2.** Exige tela e dado por marca, que o core não traz.
- **Encaixe 3.**
- **Receita 2.** Sem preço de licença levantado.
- **Operação 1.** Venda B2B com demonstração e reunião, trabalho humano todo dia.

## garantia-repasse
**O que muda:** vem do pedido de quem acompanha o card, no modelo do Mercado Livre e da OLX. O cliente paga pela página do orçamento, o dinheiro fica retido e o repasse ao prestador, com desconto da taxa da plataforma, sai depois que o cliente confirma o serviço. A retenção é opcional, escolhida em cada orçamento. Notas na ordem Demanda, Disposição a pagar, Aquisição, MVP, Encaixe, Receita, Operação: 4, 3, 3, 1, 4, 3, 2 = 20/35.

- **Demanda 4.** Igual à original: obrigação do art. 40 do CDC e concorrentes com milhares de avaliações. Para a retenção em si não há fonte de procura entre autônomos com clientela própria; só existe como produto de plataforma que traz o cliente, como o GetNinjas.
- **Disposição a pagar 3.** Muda o resultado do teste do substituto grátis: o Pix direto e o plano grátis do Fechou não retêm nada, e a garantia é o que o produto faria a mais. Mas a retenção protege o cliente, não o prestador, que passa a receber depois em vez de antes. O GetNinjas, em "Preço fechado", já retém o valor até o cliente confirmar ou o prazo de revisão acabar ([termos](https://www.getninjas.com.br/precofechado/termos), consulta 2026-12-08), então o padrão existe no mercado, num produto que traz o cliente. Sem painel nem prestador real que pague por isso, fica em 3.
- **Aquisição 3.** O link vai ao cliente final e agora ele paga ali, o que aumenta o contato com quem não usa o produto. Pedir cartão ou Pix a uma marca nova é a barreira clássica de confiança, e nenhum canal novo foi nomeado.
- **MVP 1.** A [`core-stack.md`](../../.claude/core-stack.md) lista "divisão de pagamento e marketplace (Stripe Connect)" como fora do core, e não há contorno no fluxo principal: guardar o dinheiro sem um parceiro licenciado é atividade regulada (ver abaixo). Mesmo no melhor caso, a conta passa de 13,5 dias para cerca de 22: cadastro e verificação do prestador na Stripe, cobrança e retenção (3 a 4), estados de liberação, prazo e estorno (2 a 3) e disputa (2). A Stripe segura o primeiro repasse de uma conta nova por cerca de 7 dias ([suporte Stripe](https://support.stripe.com/questions/7-day-delay-for-first-payout-for-connected-accounts), 2026-12-08), e o Pix em conta conectada depende do tipo de cobrança ([docs Stripe](https://docs.stripe.com/payments/pix), 2026-12-08). A taxa efetiva do Pix e do repasse para esse modelo não foi levantada.
- **Encaixe 4.**
- **Receita 3.** Sem ticket médio com fonte, não dá para calcular a taxa sobre o valor retido. A hipótese de R$ 800 por serviço e 1 serviço retido por mês, com 2% líquidos, dá R$ 192 por ano, mais a assinatura. O número é suposição.
- **Operação 2.** Liberação automática por prazo, como faz o GetNinjas, tira parte do trabalho. Ficam o cliente que não confirma e discute, o estorno, a verificação de conta e a mediação, que são tarefas humanas recorrentes e crescem com o volume.
- **Área regulada.** Guardar o dinheiro de terceiros e repassar é serviço de pagamento: a [Resolução BCB 80/2021](https://www.legisweb.com.br/legislacao/?id=411674) exige autorização do Banco Central para a instituição de pagamento e manda alocar os saldos em espécie no BC ou em títulos públicos no Selic (consulta 2026-12-08). Só passa por parceiro autorizado que retenha e divida o valor, e se a plataforma pode atuar como subcredenciadora nesse arranjo depende da [Resolução BCB 150, na redação da Resolução BCB 522/2025](https://www.legisweb.com.br/legislacao/?id=486238) e do contrato com o parceiro. Não encontrei fonte que diga isso, e a política (seção 8) não aceita variante que dependa de interpretar a regra a favor. Precisa de parecer jurídico antes de qualquer MVP. A reforma tributária também prevê split de pagamento federal para Pix com QR dinâmico ([legjur](https://www.legjur.com/legislacao/art/dec_00129552026-28), 2026-12-08), ponto a acompanhar.
- **Conselho:** não rodei de novo. A variante empata em 20 com `fotografo` e `por-aceite`, e perde no desempate por Operação enxuta para o `fotografo`, então não é a melhor.

**O que precisa ser verdade para dar certo:** um parceiro de pagamento que retenha e divida sem a plataforma ser instituição de pagamento; prestadores dispostos a receber depois; clientes pessoa física dispostos a pagar adiantado a uma marca nova. Uma versão intermediária que não guarda dinheiro, com o cliente pagando o sinal direto ao prestador e a plataforma só registrando a confirmação, não foi testada nesta rodada.

## Escolha
Nenhuma passou. A original fica em 22 de 35, abaixo do corte de 25. A melhor variante, `fotografo`, tem 20 (empate com `por-aceite`, que perde no desempate por Operação enxuta), e falha por Disposição a pagar 2, Aquisição 2 e MVP acima de 3 semanas. `mexico` e `revendedor` ficam mais abaixo.

A `garantia-repasse`, pedida pelo card em 2026-12-08, também tem 20 e não passa: MVP 1 (Stripe Connect é item fora do core, sem contorno), Operação 2 e dependência de parecer jurídico sobre custódia de valores. Ela é a única variante com um diferencial que o Fechou não tem, então é a mais interessante para uma rodada futura, depois de resolvida a parte regulatória.

Para reabrir a ideia seria preciso evidência nova: um fotógrafo ou prestador real que aceite pagar por algo que o Fechou não faz, um canal com custo de aquisição conhecido, ou taxa de aceite real de clientes pessoa física pelo link.
