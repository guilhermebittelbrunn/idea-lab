---
etapa: refine
data: 2026-12-16
resumo: A lapidação parou na primeira rodada: nenhuma das três versões passou de 24 de 35, a nota da triagem original. A escolhida é só Brasil, primeira obra inteira grátis, R$ 79 por mês e envio do link pelo WhatsApp.
---

# Lapidação: Obra em Fotos

> **Etapa:** Triagem (`/triage`, lapidação) · 2026-12-16
>
> A lapidação parou na primeira rodada: nenhuma das três versões passou de 24 de 35, a nota da triagem original. A escolhida é só Brasil, primeira obra inteira grátis, R$ 79 por mês e envio do link pelo WhatsApp.
>
> **Próximo passo:** a triagem inteira roda de novo sobre a versão escolhida.

## Ponto de partida
Nota 24 de 35 (mínimo 25). Critérios abaixo de 4 na triagem anterior, com o que faria cada um subir:

- **Disposição a pagar (2):** uma diferença que o Timemark e o WhatsApp não têm, ou dono brasileiro pagando e reclamando de um concorrente.
- **Demanda (3):** volume de busca com fonte ou milhares de avaliações em português. Esta rodada não achou nenhum dos dois.
- **Aquisição barata (3):** sinal de que o cliente de reforma repassa o link a outro prestador. Esta rodada não achou.

## Fatos novos desta rodada (consulta em 2026-12-16)
- O plano grátis do Timemark tem 100 fotos para o Teamspace inteiro e 3 projetos, com marca d'água do desenvolvedor nas fotos; o plano pago tira a marca d'água ([g2.com](https://www.g2.com/products/ocean-galaxy-pte-ltd-timemark/pricing), [timemark.com](https://www.timemark.com/marketing/no1-job-photo-tool)). Uma obra de reforma tira centenas de fotos (idea.md, "Problema"), então o grátis não guarda nem uma obra inteira. A Capterra lista o plano pago a US$ 5 por usuário por mês, e uma equipe de 5 paga US$ 25 ([capterra.com](https://www.capterra.com/p/10031628/Timemark/)).
- O idioma do Timemark segue sem confirmação: a busca por "Timemark português" não trouxe a página de idiomas dele.
- Receber foto pelo WhatsApp: a API oficial tem webhook de imagem e a mídia recebida fica disponível por 7 dias para baixar ([developers.facebook.com](https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/reference/messages/image)). Mensagem recebida não é cobrada, segundo dois provedores ([respond.io](https://respond.io/pt/whatsapp-pricing-calculator.md), [ycloud.com](https://www.ycloud.com/pt/blog/whatsapp-api-message-pricing-update-effective-october-1-2026)); a Meta passa a cobrar mensagem de serviço entregue acima de 1.000 por mês a partir de 1º de outubro de 2026. A [`core-stack.md`](../../.claude/core-stack.md) lista a API do WhatsApp como fora do core, então ela entra como item contornável (nota 2 em Tamanho).
- No iPhone, um app web não recebe arquivo compartilhado de outro app, porque o Safari não implementa a Web Share Target API (bug aberto desde 2019: [bugs.webkit.org](https://bugs.webkit.org/show_bug.cgi?id=194593)). No Android o app instalado recebe ([developer.chrome.com](https://developer.chrome.com/docs/capabilities/web-apis/web-share-target)). Por isso o contorno do WhatsApp não cobre o iPhone.
- Link `wa.me` com mensagem pronta custa 0,5 dia e não usa a API (`core-stack.md`).

## Rodadas
| Rodada | Versão | O que muda | Nota estimada | O que subiu e a fonte |
| --- | --- | --- | --- | --- |
| 0 | original | a ideia como estava | 24 | |
| 1 | obra-gratis | só Brasil, em português; a primeira obra inteira é grátis; R$ 79 por mês (US$ 14) com Pix | 24 (3, 2, 3, 4, 4, 4, 4) | nada subiu. O teto de 100 fotos do Timemark grátis mostra onde o teste grátis nosso difere, mas o WhatsApp continua grátis e o Timemark pago custa menos para 1 a 2 pessoas |
| 1 | whatsapp-entrada-br | versão acima mais foto que chega pelo WhatsApp (API oficial só para receber) | 23 (3, 3, 3, 2, 4, 4, 4) | Disposição a pagar vai a 3, porque a foto que chega já organizada é trabalho que o dono deixa de fazer (teste da seção 1 da política); Tamanho cai a 2, porque a API está fora do core e o contorno não cobre o iPhone |
| 1 | obra-gratis-wame | `obra-gratis` mais botão que abre o WhatsApp com o link da obra e a mensagem prontos, para o dono mandar a atualização ao cliente com um toque | 24 (3, 2, 3, 4, 4, 4, 4) | nada subiu. Tamanho segue 4: 7 dias do MVP mais 0,5 do `wa.me` |

A rodada subiu 0 ponto, menos de 1, e a regra manda parar.

## Versão escolhida
**`obra-gratis-wame`** (24, empatada com `obra-gratis`). Em relação à ideia original:

- **Onde vende:** só Brasil, em português do Brasil. Os outros mercados saem do MVP; o espanhol e o inglês voltam só se o Brasil pagar.
- **Como cobra:** a primeira obra inteira é grátis, sem teto de fotos e sem marca d'água; depois, R$ 79 por mês (US$ 14) para até 5 usuários, no cartão ou no Pix.
- **O que soma:** botão que abre o WhatsApp com o link da obra e a mensagem prontos.
- **Por que esta e não a `whatsapp-entrada-br`:** a versão com entrada pelo WhatsApp pede a API da Meta e não cobre o iPhone. O `wa.me` fica no lado do envio, que é o que o dono já faz todo dia.

O que ainda precisa ser verdade, e a triagem inteira testa de novo: o painel de compradores aceita a primeira obra grátis como razão para testar, e o Timemark não tem português nem preço em reais.
