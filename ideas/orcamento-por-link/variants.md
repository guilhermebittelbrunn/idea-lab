# Variantes: Orçamento por Link

## Triagem (2026-12-08)

| id | Eixo | O que muda | Nota | Passa? |
| --- | --- | --- | --- | --- |
| original | | Pro de R$ 19,90 por mês, grátis até 5 orçamentos, para autônomo de serviço em casa | 22/35 | não |
| fotografo | o que soma | nicho de fotógrafo de evento: orçamento em pacotes, contrato e sinal por Pix, R$ 49 por mês | 20/35 | não |
| por-aceite | como cobra | sem mensalidade, R$ 2,90 por orçamento aceito | 20/35 | não |
| mexico | onde vende | mesmo produto em espanhol, para técnico independente no México | 17/35 | não |
| revendedor | quem paga | loja de material e indústria pagam e entregam o app ao prestador | 14/35 | não |

Notas por critério, na ordem Demanda, Disposição a pagar, Aquisição, MVP, Encaixe, Receita, Operação:
original 4, 2, 3, 3, 4, 3, 3; fotografo 3, 2, 2, 2, 4, 4, 3; por-aceite 4, 2, 3, 2, 4, 3, 2; mexico 2, 2, 2, 3, 3, 2, 3; revendedor 2, 1, 3, 2, 3, 2, 1.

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

## Escolha
Nenhuma passou. A original fica em 22 de 35, abaixo do corte de 25. A melhor variante, `fotografo`, tem 20 (empate com `por-aceite`, que perde no desempate por Operação enxuta), e falha por Disposição a pagar 2, Aquisição 2 e MVP acima de 3 semanas. `mexico` e `revendedor` ficam mais abaixo.

Para reabrir a ideia seria preciso evidência nova: um fotógrafo ou prestador real que aceite pagar por algo que o Fechou não faz, um canal com custo de aquisição conhecido, ou taxa de aceite real de clientes pessoa física pelo link.
