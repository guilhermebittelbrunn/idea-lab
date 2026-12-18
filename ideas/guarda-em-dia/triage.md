---
etapa: triage
veredito: kill
nota: 22
data: 2026-12-16
motivo: Reprovada: nota 22 de 35 (mínimo 25); a melhor versão alternativa fez 24. Parentalis, Family Bridge e NIDDO já cobrem o produto em espanhol, dois deles de graça, e 0 de 20 compradores simulados comprariam.
resumo: "Reprovada: nota 22 de 35 (mínimo 25). Em espanhol, a Parentalis (grátis, do governo) e o NIDDO já fazem calendário, despesas e PDF; nenhum comprador simulado dos 20 compra. A melhor versão alternativa fez 24."
---

# Triagem: Guarda em Dia

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-16
>
> Reprovada: nota 22 de 35 (mínimo 25). Em espanhol, a Parentalis (grátis, do governo) e o NIDDO já fazem calendário, despesas e PDF; nenhum comprador simulado dos 20 compra. A melhor versão alternativa fez 24.
>
> **Próximo passo:** o board pergunta se descarta, lapida (a melhor nota foi 24, dentro da faixa de 21 a 24), segue mesmo assim ou segue com a versão em inglês com a família pagando uma vez.

## Resultado

**Reprovada: nota 22 de 35 (mínimo 25).** Faltaram 3 pontos, e o que pesa é Disposição a pagar (2) e a falta de uma diferença contra apps que já existem em espanhol. A checagem da Triagem passou inteira: o conselho não barrou (2 investiriam com condições, 1 não), há concorrentes cobrando, o MVP cabe em cerca de 13,5 dias e a área regulada permite o modelo se o app não prometer valor de prova. Cinco versões alternativas foram testadas e a melhor fez 24 (`variants.md`).

## Notas por critério

| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 4 | OurFamilyWizard com 30,2 mil avaliações no iOS (EUA) e TalkingParents e AppClose com cerca de 29 mil e 40 mil ([AppGoblin](https://appgoblin.info/apps/1092220726), 2026-12-16); na Espanha a guarda compartilhada passou de 50% dos divórcios com filhos ([INE, via El Debate](https://www.eldebate.com/sociedad/20260723/divorcios-bajan-27-2025-custodia-compartida-supera-primera-vez-50-casos-hijos_442887.html)). Em espanhol os concorrentes têm poucas avaliações (2ForKids sem avaliações suficientes) e não achei volume de busca. Parentalis é financiada pelo Ministério, sinal de que o problema é reconhecido. | Volume de busca com fonte em espanhol. |
| Disposição a pagar | 2 | Teste do substituto grátis falha: Parentalis (UNAF) é grátis e cobre calendário, gastos, mensagens e documentos ([UNAF](https://unaf.org/wp-content/uploads/2021/09/UNAF-Parentalis.pdf), 2026-12-16); NIDDO já exporta PDF ([App Store](https://apps.apple.com/app/niddo/id6748092035)); Family Bridge é grátis com compras. Concorrentes cobram, mas o que o produto faz a mais (recado imutável) não apareceu como diferença nos concorrentes lidos. Painel: 0 de 20 compram; "caro" na mediana em US$ 45 e "caro demais" em US$ 72,5, e 9 dos 20 já acham caro demais um preço de US$ 65 ou menos. | Um recurso que Parentalis e NIDDO não têm e que um mediador confirme usar, ou um teste de pré-venda. |
| Aquisição barata | 3 | Canal nomeado e alcançável: mediadores e advogados de família na Espanha (a LO 1/2025 aumenta os casos de mediação prévia; [ICAM](https://web.icam.es/los-jueces-de-familia-de-madrid-aprueban-criterios-sobre-el-requisito-de-procedibilidad-de-la-lo-1-2025/), 2026-12-10). Não achei nenhuma fonte de mediador ou advogado que recomende um app específico na Espanha ou no México, e o código de ética da advocacia espanhola proíbe pagar comissão por cliente (art. 18). O loop do convite depende de o outro pai aceitar: 11 dos 20 recusam por confiança (o outro pai, o juiz ou os dados dos filhos). Nota 3 pelo parceiro nomeado, sem sinal ainda. | Alguns mediadores de um país dizendo que recomendariam. |
| Tamanho do MVP | 3 | Conta da [`core-stack.md`](../../.claude/core-stack.md): família e convite por link 1,5 + calendário com padrões 2 + pedido de troca com estado 1,5 + despesas 1,5 + saldo e proporção 1,5 + aceitar ou contestar 1 + recados imutáveis com leitura 2 + PDF 1,5 + e-mails 1 = 13,5 dias. Upload de recibo e cobrança já vêm no core. Sem item fora do core. | Cortar recados e PDF do primeiro lançamento levaria a menos de 10 dias. |
| Encaixe no portfólio | 4 | Stack do core; pt-br, en e es no core; Stripe cobra cartão em euro e em dólar; nenhum app do portfólio nesse mercado. | Já no máximo. |
| Potencial de receita | 3 | US$ 65 por pai por ano (cerca de R$ 360; câmbio aproximado do `idea.md`), na faixa de US$ 30 a US$ 80; com os dois pais pagando, US$ 130 por família. Melhor mercado com demanda e canal: Espanha. O mercado em inglês, com US$ 99, fica fora da conta porque não tem canal. | Cobrança por família a US$ 89 a 99 (testada nas variantes). |
| Operação enxuta | 3 | Com 100 pagantes: cerca de 3 a 4 horas por semana (suporte de convite recusado, pedidos de exclusão de dados de menores, disputas sobre registros). Pagamento e envio são automáticos. Passos manuais: atender pedidos de exclusão e de acesso a dados. | Fluxo de exclusão e exportação autoatendido. |
| **Total** | **22/35** | | |

## Checagem da Triagem
- [x] Conselho: a maioria não disse "não investiria": 2 investiriam com condições (Offers 4, Product 5), 1 não investiria (Monopoly 3); média 4,0 de 10.
- [x] Concorrente cobrando: OurFamilyWizard (US$ 99 a 199 por pai por ano), 2ForKids (US$ 37 a 55), NIDDO (a partir de € 6,49), em 2026-12-16.
- [x] MVP cabe no core em até 3 semanas: 13,5 dias úteis pela conta da `core-stack.md`.
- [x] Área regulada: permitida, com as condições abaixo (sem prometer valor de prova, sem comissão por indicação).

## Área regulada

Toca dados de menores e a fronteira com orientação jurídica (política, seção 8). Regras levantadas em 2026-12-16:

- **Dados de menores (Espanha):** a LOPDGDD fixa 14 anos como idade em que o menor consente sozinho; abaixo disso, consente quem tem a patria potestad ([AEPD, infografia](https://www.aepd.es/infografias/infografia-consentimiento-menores.pdf)). No GDPR, os dados dos filhos entram no app por decisão de um dos pais; em guarda compartilhada os dois têm autoridade, e o app não pode tratar o dado de um filho a pedido de só um sem regra clara. Não achei orientação da AEPD específica para apps de família nem sobre avaliação de impacto; fica como pendência para o `/market` e o `/screens`.
- **Indicação por advogado (Espanha):** o código deontológico de 2019 (art. 18) proíbe pagar ou receber comissão por captar clientela ([Abogacía Española](https://www.abogacia.es/publicaciones/blogs/blog-comunicacion-y-marketing-juridicos/las-buenas-practicas-en-el-marketing-legal-xvii-las-nuevas-obligaciones-deontologicas/)). O canal precisa ser recomendação sem pagamento.
- **México:** não levantei a regra de proteção de dados nem a de mediação por estado nesta etapa.
- **O que o produto não pode prometer:** que o relatório vale como prova ou que substitui um advogado.
- **O que o MVP precisa ter:** aviso na primeira tela e no PDF de que o registro não é orientação jurídica nem garante valor de prova, política de privacidade dizendo onde os dados ficam e como apagar, e consentimento dos dois pais para dados do filho.

## Conselho

2 investiriam com condições, 1 não investiria (`founder/board.md`). Riscos em comum: os recursos já existem, alguns de graça; o app só vale se o outro pai aceitar o convite; o relatório é a promessa central e o app não pode prometer valor de prova. O Monopoly vê uma ideia fácil de copiar em cerca de três semanas, sem rede entre famílias.

## Concorrentes

Quem cobra e quem é grátis (`founder/competitors.md`): Parentalis grátis; Family Bridge grátis com compras (cerca de US$ 6 por mês); NIDDO freemium (a partir de € 6,49); 2ForKids US$ 37 a 55 por ano; OurFamilyWizard US$ 99 a 199 por pai por ano, com perfil de profissional grátis, nota 3 de 5 no Trustpilot por cobrança e cancelamento. Em inglês, TalkingParents passou a exigir assinatura em 2026-03-30 e o AppClose cobra de US$ 6 a 8 por mês: a premissa do `idea.md` de que o AppClose era grátis estava desatualizada.

## Mercados

| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Espanha | es | Parentalis, NIDDO, Family Bridge, 2BePart, OurFamilyWizard (app em es desde 2026-02-12) | do grátis a cerca de € 50 por ano (US$ 55); NIDDO Pro a partir de € 6,49 | guarda compartilhada em 50,8% dos divórcios com filhos | [El Debate](https://www.eldebate.com/sociedad/20260723/divorcios-bajan-27-2025-custodia-compartida-supera-primera-vez-50-casos-hijos_442887.html) |
| México | es | nenhum app específico achado; Family Bridge e 2ForKids atendem de fora | não achei | pensão alimentícia e registro de devedores; não achei dado de guarda compartilhada no México | [Justia México](https://mexico.justia.com/derecho-de-familia/registro-de-deudores-alimentarios-morosos) |
| EUA, Reino Unido, Canadá, Austrália | en | OurFamilyWizard, TalkingParents, AppClose | US$ 6 a 8 por mês, ou US$ 99 a 199 por ano | 30 mil a 40 mil avaliações por app | [AppGoblin](https://appgoblin.info/apps/1092220726) |
| Brasil e Portugal | pt | TJPR grátis (Guarda no Celular), 2ForKids, Compartilhando a Guarda | não achei | dado do `idea.md`, não reconferido nesta etapa | [Tribuna PR](https://www.tribunapr.com.br/noticias/parana/tjpr-aplicativo-guarda-no-celular-pais-filhos/) |

O México é o mercado sem concorrente local, mas nada achado mostra demanda de coparentalidade ou canal ali. Colômbia, Argentina e Chile não foram pesquisados um a um.

## Compradores simulados

0 dos 20 compram (é teto, não previsão). Razões: confiança em 11 (o outro pai não aceita o convite, o juiz pode não aceitar o relatório, dados dos filhos com uma marca nova), hábito em 4 (WhatsApp, pasta de recibos), preço em 4, valores em 1. O que faria mudar de ideia: recomendação do advogado ou do mediador, versão grátis para o outro pai, política de privacidade clara. Preço: mediana de "caro" em US$ 45 e de "caro demais" em US$ 72,5 (`founder/panel-quick/results.md`).

## Riscos para as próximas etapas

Se a ideia seguir: o `/market` precisa achar mediadores de um país que recomendem o app e testar se o segundo pai entra; o `/monetize` precisa decidir entre a cobrança por pai e por família com o segundo pai grátis.
