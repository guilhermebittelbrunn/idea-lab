---
resumo: "Quatro versões alternativas e uma combinada testadas; a melhor fez 24 de 35 (mínimo 25), então nenhuma passou. A que mais sobe é o foco em renovação de apólice para corretor de seguros."
---

# Variantes: Datas dos Clientes

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-20
>
> Quatro versões alternativas e uma combinada testadas; a melhor fez 24 de 35 (mínimo 25), então nenhuma passou. A que mais sobe é o foco em renovação de apólice para corretor de seguros.
>
> **Próximo passo:** nenhuma versão passa; o card espera a decisão. Lapidar com evidência nova (um piloto com corretores) é o caminho que o conselho aponta.

| id | Eixo | O que muda | Nota (mínimo 25) | Passa? |
| --- | --- | --- | --- | --- |
| original | | a ideia como está no idea.md | 23 de 35 | não |
| corretor-renovacao | quem paga + o que soma | só corretor de seguros, centrada em renovação da apólice 60 e 30 dias antes e aniversário, com lista do dia no WhatsApp; R$ 49 por mês | 24 de 35 | não |
| whatsapp-credito | como cobra | envio pelo WhatsApp com número do profissional, por API, com créditos | 18 de 35 | não |
| mercado-es | onde vende | lançamento na Espanha para mediadores de seguros, em euro | 23 de 35 | não |
| plano-anual | como cobra | plano anual de R$ 348 com a campanha de fim de ano inclusa | 23 de 35 | não |
| corretor-renovacao-es | combinada: quem paga + onde vende | renovação para corretor no Brasil e mediador na Espanha | 24 de 35 | não |

## corretor-renovacao
Demanda 3, Disposição a pagar 2, Aquisição 3, MVP 4 (a conta cai para uns 8 dias sem a campanha de fim de ano), Encaixe 4, Potencial 4, Operação 4 = 24. O que sobe: Potencial, porque a data que vale dinheiro é a renovação e o preço de R$ 49 dá R$ 588, ou US$ 102 no ano (câmbio R$ 5,77). Os sistemas do corretor cobram mais (Segfy a R$ 187 por mês, Agger a R$ 79,80, [comparativo](https://hackceleration.com/pt/labs/funcionalidades/sistema-gestao-corretora-seguros), 2026-12-20), o que mostra que o corretor paga por software de renovação; o mercado tem mais de 170 mil registros na Susep ([CQCS](https://cqcs.com.br/noticia/mercado-alcanca-marca-historica-de-170-mil-corretores-registrados/), 2026-11-03). Disposição a pagar segue em 2: 4 dos 8 corretores do painel já usam sistema que lista datas, e um só pagaria menos de R\$ 15 por mês. O que precisa ser verdade: corretor sem sistema de gestão que pague R\$ 49 por um aviso de renovação com cartão.

## whatsapp-credito
Demanda 3, Disposição a pagar 3, Aquisição 3, MVP 1 (WhatsApp por API no fluxo principal, fora do core), Encaixe 2, Potencial 4, Operação 2 (aprovação de modelo na Meta e suporte do número) = 18. É a coisa que o painel mais pediu, mas a mensagem de marketing custa US$ 0,0625 no Brasil ([Wati](https://www.wati.io/pt-br/blog/precos-da-plataforma-do-whatsapp-business/), 2026-12-20) e os pacotes de WhatsApp custam de R$ 305 por mês ([RD Station](https://www.rdstation.com/marketing/mensagem-de-whatsapp/), 2026-12-20), acima do que o painel pagaria.

## mercado-es
Demanda 3, Disposição a pagar 2, Aquisição 2 (idioma e mercado sem acesso), MVP 4, Encaixe 4, Potencial 4 (€ 14 por mês), Operação 4 = 23. O aviso de renovação 60 dias antes é o ponto de retenção da correduría, e e-mail em massa e WhatsApp são produtos à parte nos CRMs ([Clientify](https://clientify.com/blog/crm/mejores-crm-corredurias-seguros), 2026-12-20), mas o Brevo em espanhol faz o e-mail de graça e não achei preço de concorrente local.

## plano-anual
Mesmas notas da original: o plano anual atenua o cancelamento em janeiro, mas sem evidência nova não sobe nenhum critério. 23.

## corretor-renovacao-es
Soma as duas mudanças que mais subiram a nota, sem ganho a mais: 24. A Espanha adiciona mercado, mas nenhum canal.

## Escolha
Nenhuma passou. A de maior nota é a `corretor-renovacao` (24); a combinada empata. Ambas ficam 1 ponto abaixo do corte, presas em Disposição a pagar (2) e Aquisição (3), que só sobem com corretores reais num piloto. O conselho não rodou de novo, porque nenhuma versão passa.

## Depois da lapidação
A versão `corretor-renovacao` foi a base da lapidação (`refine.md`) e é hoje o `idea.md`. A triagem de 2026-12-20 sobre ela deu nota 25 e veredito `continue`; as notas acima são da triagem anterior, sobre a ideia original.
