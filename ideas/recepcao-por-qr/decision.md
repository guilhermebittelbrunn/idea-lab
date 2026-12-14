---
etapa: decide
veredito: graduate
nota: 25
data: 2026-12-14
motivo: passa no corte por um ponto, sem critério em 1, com margem de US$ 28 por sede e equilíbrio em 2 sedes; o plano sai Not yet só pela taxa de compra simulada
resumo: "Aprovada para virar produto: nota 25 de 35 (mínimo 25), no limite. Cada sede deixa US$ 28 por mês e 2 sedes pagam a infra; o plano sai Not yet porque 21% dos compradores simulados comprariam, abaixo de 25%, e a pré-venda vem antes de crescer o MVP."
---

# Decisão: Visiporta

> **Etapa:** Decisão (`/decide`) · **Resultado:** Aprovada para virar produto: nota 25 de 35 (mínimo 25) · 2026-12-14
>
> Aprovada para virar produto: nota 25 de 35 (mínimo 25), no limite. Cada sede deixa US$ 28 por mês e 2 sedes pagam a infra; o plano sai Not yet porque 21% dos compradores simulados comprariam, abaixo de 25%, e a pré-venda vem antes de crescer o MVP.
>
> **Próximo passo:** a Graduação cria o repositório `visiporta` e pergunta o nome e o dono; a primeira tarefa do fork é a pré-venda, junto com o MVP.

## Resultado

**Aprovada para virar produto: nota 25 de 35 (mínimo 25).** Nenhuma etapa depois da Triagem derrubou ou subiu um
critério: a ideia continua no corte, com margem folgada e o canal ainda sem prova. Vira produto com uma condição
escrita no backlog do fork: a pré-venda roda junto com o MVP, e nada além dele se constrói sem venda.

## Notas por critério

| Critério | Triagem | Final | O que mudou |
| --- | --- | --- | --- |
| Demanda | 3 | 3 | Nada. O `/seo` não achou volume de busca com fonte para nenhum termo (`seo.md`). Os sinais continuam indiretos: SwipedOn com 305 avaliações e a resolução da AEPD sobre folha de visitas. |
| Disposição a pagar | 3 | 3 | O painel completo mostrou que preço quase não pesa (5 de 100 recusam por preço) e que quem compra aceita até € 40 (`market.md`). O Vizito não apaga registros, o que passa no teste do substituto grátis. Não subiu porque não apareceu reclamação nova de cliente pagante, e o Villo vende QR com termo por US$ 15 a US$ 20. |
| Aquisição barata | 3 | 3 | O `/seo` viu primeira página fraca nos termos de conformidade ("registro de visitas RGPD", "termo de confidencialidade visitante"), só com órgãos públicos, mas sem volume medido. Nomeou canais: DPOs externos, consultorias de RGPD e LGPD, Capterra e GetApp. CAC máximo de US$ 85 na Espanha e US$ 73 no Brasil. Sem teste aberto, fica em 3. |
| Tamanho do MVP | 3 | 3 | As Telas refizeram a conta com o domínio fechado: 14,5 dias, contra 10,5 na Triagem, por causa da saída automática, do registro pela recepção e do cartaz do QR (`screens-review.md`). Ainda abaixo de 15 dias, com meio dia de folga. |
| Encaixe no portfólio | 4 | 4 | Nada. Stack do core, espanhol e português, cartão pela Stripe nos dois países; nenhum app do portfólio no ar. |
| Potencial de receita | 5 | 5 | O preço subiu de US$ 25 para € 29 na Espanha (`pricing.md`): 12 × € 29 = € 348, US$ 379 (R$ 2.166) no primeiro ano, com expansão por sede extra e plano com integrações. No Brasil, R$ 1.788 (US$ 313). |
| Operação enxuta | 4 | 4 | O fluxo do `kickoff.json` é autoatendimento: teste sem cartão, cobrança e portal da Stripe, exclusão e saída automáticas pela rotina diária. Sobram 2 a 3 horas por semana com 100 sedes para suporte por e-mail e pedidos de DPA e exportação. |
| **Total** | **25** | **25** | |

## Checagem da Decisão

- [x] founder-plan: Not yet. Margem e ano 1 passam; a taxa de compra simulada (21%) fica abaixo da barra de 25% do
  `compile.py`. Não é Incomplete: todos os números existem (`founder/business-plan.md`).
- [x] Margem por venda: US$ 28,29 por sede e mês na Espanha (89%) e US$ 24,30 no Brasil (93%), com os US$ 41 fixos
  (Vercel Pro de US$ 20, Resend Pro e domínio) cobertos por 2 sedes.
- [x] Nota: 25/35, nenhum critério com 1.
- [ ] "Sim" de quem decide: aprovação da coluna Decisão.

O Not yet não reprova a checagem, que só barra o Incomplete. Ele entra aqui como o primeiro risco.

## Números

Câmbio: US$ 1 = R$ 5,71 em 2026-12-09
([brapi](https://brapi.dev/news/dolar-recua-0-28-a-r-5-709-antes-de-decisoes-do-e438a3af)); € 1 ≈ US$ 1,09.

| | Espanha (€ 29) | Brasil (R$ 149) | Fonte |
| --- | ---: | ---: | --- |
| Margem por sede e mês | US$ 28,29 (R$ 161,54) | US$ 24,30 (R$ 138,75) | `founder/cfo.md`, `founder/cfo-br.md` |
| Ponto de equilíbrio | 2 sedes | 2 sedes | idem |
| Receita do ano 1 | US$ 3.888 (R$ 22.200) | US$ 2.165 (R$ 12.362) | idem |
| Lucro operacional do ano 1 | US$ 2.988 (R$ 17.061) | US$ 1.525 (R$ 8.708) | idem |
| CAC máximo (3 meses de margem) | US$ 85 (R$ 485) | US$ 73 (R$ 417) | `seo.md` |
| Caixa antes de se pagar | US$ 425 (R$ 2.427) | US$ 445 (R$ 2.541) | `founder/cfo.md`, `founder/cfo-br.md` |

Os custos fixos entram inteiros em cada país; somar as duas colunas conta a infra duas vezes. Preços sem IVA e sem
ISS, PIS e COFINS.

## Mercados

| Ordem | Mercado | Preço | Receita por cliente no ano 1 |
| --- | --- | --- | --- |
| Lançamento 1 | Espanha | € 29 por mês | US$ 379 (R$ 2.166) |
| Lançamento 2 | Brasil | R$ 149 por mês | US$ 313 (R$ 1.788) |
| Expansão 1 | México | perto de US$ 30 em pesos | cerca de US$ 360, sem painel |
| Expansão 2 | Portugal | € 29 por mês | US$ 379, sem painel |
| Expansão 3 | Colômbia, Chile e Argentina | não definido | não levantado |
| Expansão 4 | EUA, Reino Unido, Canadá e Austrália | US$ 29 por mês | US$ 348, mercado mais cheio |

Ordem e motivos em `market.md`; preços em `pricing.md`.

## Riscos

1. **Ninguém pagar.** A taxa de compra simulada (21%) fica abaixo da barra, e o painel é teto, não previsão. O
   conselho pede prova de pagamento antes de construir além do MVP. **O que fazer:** página de pré-venda em
   espanhol testando € 25 contra € 29 (e R$ 129 contra R$ 149 no Brasil), oferecida a DPOs externos e consultorias
   de RGPD. **Quando:** na primeira semana do fork, em paralelo ao MVP; sem nenhuma venda ou carta de intenção até
   o fim do MVP, nada além dele entra.
2. **Desconfiança nos dados e na assinatura.** No painel, 26 recusam por confiança, 28 pedem DPA ou servidor no país
   e cerca de dois terços pedem parecer sobre a validade da assinatura. **O que fazer:** modelo de DPA e termos
   revisados por advogado na Espanha e no Brasil (cerca de US$ 400), página dizendo onde os dados ficam e nenhuma
   promessa de prova jurídica. **Quando:** antes de abrir o teste ao público.
3. **Concorrente barato ou cópia rápida.** O Villo vende QR com termo por US$ 15 a US$ 20, e o Vizito pode passar a
   apagar registros em um trimestre. **O que fazer:** manter o posicionamento por conformidade ("o registro que o seu
   DPO aceita"), publicar os guias de RGPD e LGPD com modelo para baixar e cuidar da biblioteca de termos por país.
   **Quando:** guias no lançamento; conferir preço e recursos do Vizito e do Villo a cada três meses.

Fora dos três: o Tamanho do MVP tem meio dia de folga. Qualquer recurso a mais derruba o critério para 2 e a ideia
para 24.

## Se graduar

Repositório sugerido: **`visiporta`**. O `/kickoff --specs` do fork recebe:

- o `kickoff.json` (produto, cobrança por sede em euro e real, 4 entidades, fluxos, 8 telas e a marca) e os
  documentos gerados dele: `PRODUCT.md`, `DOMAIN.md`, `SCREENS.md` e `DESIGN-PROMPT.md`;
- os HTML e prints de `screens/`, como referência visual de cada tela;
- `brand.md` (tema Furrow, Red Hat Display e Text), `seo.md` (as 11 páginas da landing e a copy em es e pt) e o
  `founder/` inteiro;
- recursos do core ligados: onboarding, cobrança e e-mail; idioma padrão `es`.

## Expansão

Do `pricing.md`, em ordem de prioridade. Só entram depois do MVP e da primeira venda.

1. **Sede extra com desconto e várias sedes num painel.** SwipedOn cobra por sede nos planos maiores e tem
   reclamação de cobrança extra por recurso; é a expansão mais próxima do comprador atual.
2. **Plano maior com aviso por Slack, Teams ou WhatsApp.** InstaCheckin e SwipedOn põem essas integrações acima do
   plano de entrada.
3. **Licença por coworking**, com cada empresa residente como anfitriã. O painel não mostrou que o coworking paga
   mais, e o Nexudus já inclui visitante; fica atrás das duas primeiras.
4. **Crachá impresso e integração com catraca.** Pedido por 15 do painel, 12 deles no Brasil, mas exige hardware e
   empurra para empresa média; só com demanda real no Brasil.

## Regra dos 90 dias

Data-limite: 90 dias depois do lançamento na Espanha. Sem nenhuma sede pagante até lá, o app congela ou sai do ar, e
o motivo vira uma regra nova na `idea-policy.md`. A data exata entra no `outcome.md` quando o lançamento tiver data.
