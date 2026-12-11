---
etapa: market
veredito: continue
data: 2026-12-11
resumo: "Aprovada: o painel de 100 compradores simulados deu 21 que comprariam (Espanha 22%, Brasil 20%). O nicho é escritório ou coworking de 10 a 50 pessoas já cobrado por DPO ou auditoria; lançamento na Espanha e no Brasil, com México e Portugal na expansão."
---

# Mercado: Recepção por QR

> **Etapa:** Mercado (`/market`) · **Resultado:** Aprovada · 2026-12-11
>
> Aprovada: o painel de 100 compradores simulados deu 21 que comprariam (Espanha 22%, Brasil 20%). O nicho é escritório ou coworking de 10 a 50 pessoas já cobrado por DPO ou auditoria; lançamento na Espanha e no Brasil, com México e Portugal na expansão.
>
> **Próximo passo:** a Monetização testa um preço acima de US$ 25 na Espanha (quem compra aceita até € 40) e a prova de pagamento; o produto precisa nascer com contrato de operador de dados, exclusão automática e preenchimento pela recepção.

## Nicho

O menor grupo que sente o problema com força e dá para alcançar sem anúncio pago: **escritório ou coworking de 10 a 50 pessoas, na Espanha e no Brasil, que recebe clientes e prestadores todo dia e já levou uma pergunta do DPO, do jurídico ou de uma auditoria sobre o caderno de visitas**, ou que ficou sem a lista de quem estava no prédio num simulado de evacuação.

O painel desenha esse recorte sozinho:

- Quem compra rápido no cartão comprou 8 de 10 (80%). Quem está preocupado com dados pessoais comprou 8 de 18 (44%).
- Quem tem o caderno na portaria e está satisfeito comprou 1 de 22 (5%). Quem usa Google Forms ou planilha, 0 de 15. Quem já usa um plano grátis de concorrente, 0 de 8. Quem precisa de aprovação de TI ou da diretoria, 0 de 12.
- Escritório pequeno ou coworking compra mais (25% nos dois países) do que a empresa média de 50 a 200 pessoas (18% na Espanha e 14% no Brasil).

Ficam de fora: indústria leve (na triagem, 0 de 4 comprariam e pedem crachá e catraca, que não entram no MVP), empresa que precisa passar por TI, clínica e escola. O coworking entra como cliente de uma sede e como canal, mas o painel não o separou do escritório pequeno, então a Monetização não deve assumir que ele paga mais.

## Persona

**Marta, 41 anos, responsável administrativa (office manager) de uma agência ou gestoria de 25 pessoas, em Madri ou em Belo Horizonte.** Ela é uma persona de ficção, montada a partir do painel; não é uma cliente entrevistada.

- **Gatilho de compra:** o DPO externo ou o jurídico pergunta para que serve o caderno e quem pode ler os nomes, ou a auditoria pede o registro de visitantes do último ano, ou o simulado de evacuação termina sem lista.
- **Quem aprova:** ela mesma. Paga com o cartão da empresa uma assinatura abaixo de € 30 por mês e cancela se não servir. Se tiver de passar por TI ou pela diretoria, a compra não acontece (0 de 12 no painel).
- **O que ela quer ver antes de pagar:** um mês de teste, um contrato de operador de dados (DPA) que o DPO aceite, a informação de onde os dados ficam e um jeito de a recepção preencher pelo visitante que não consegue usar o celular.

## Objeções

Os motivos de quem não compra, pelo código que cada comprador simulado marcou: hábito (caderno, Forms, plano grátis) 46, confiança 26, preço 5, necessidade que o produto não cobre 2. As objeções abaixo foram contadas por palavra-chave no texto livre, então os números são aproximados.

| Objeção | Quantos no painel | Resposta do produto |
| --- | ---: | --- |
| O caderno, o Google Forms ou o plano grátis já resolvem | 51 (46 por hábito e 5 por preço) | Responde em parte. Nenhum dos grátis conferidos tem o termo assinado, e o Vizito não apaga registros ([Capterra](https://www.capterra.es/software/147970/vizito)). O produto vence com exclusão automática, termo no idioma do visitante e lista de evacuação com saída. Quem usa só caderno e está satisfeito não é público. |
| Dados de visitantes ficam com uma empresa desconhecida; quer DPA e servidor na UE ou no Brasil | 26 pelo código "confiança"; 28 pedem DPA, contrato ou servidor para mudar de ideia | Responde, se for feito antes do lançamento: modelo de DPA assinável, página dizendo onde os dados ficam, prazo de guarda configurável e exclusão automática. É o custo de entrada do produto. |
| A assinatura na tela vale como prova? | cerca de 26 (11 na Espanha, 15 no Brasil) | O produto não promete validade jurídica. Registra data, hora e o aviso mostrado. Um parecer jurídico revisado por advogado do país seria a única resposta que mudaria o voto; fica como pendência do `/brand` e do `/screens`, não do MVP. |
| Precisa de crachá impresso e integração com catraca | cerca de 15 (3 na Espanha, 12 no Brasil) | Não responde, e fica fora do MVP. Pesa mais no Brasil, onde a portaria de prédio é mais comum. É um argumento a favor de lançar a Espanha primeiro. |
| Visitante idoso ou sem internet no celular não preenche | cerca de 10 | Responde com um recurso a entrar no MVP: a recepção preenche pelo visitante, no mesmo registro. Vários compradores simulados pedem isso como condição para comprar. |

Fora da tabela: a necessidade de aprovação de TI ou da diretoria apareceu em cerca de 10 respostas e, como a persona decide sozinha, define quem não é público.

O que viraria um "não" em "sim", nas respostas de "o que me faria mudar de ideia": um teste grátis (cerca de três quartos dos 100), um parecer ou aval jurídico sobre a assinatura (cerca de dois terços), e contrato de operador de dados com servidor no país (28). Teste grátis sem cartão tem de entrar no desenho da Monetização.

## Mercados

Preço do produto no painel: € 24 por mês na Espanha, R$ 143 no Brasil (ambos ≈ US$ 25, câmbio de US$ 1 = R$ 5,71 em 2026-12-09, [brapi](https://brapi.dev/news/dolar-recua-0-28-a-r-5-709-antes-de-decisoes-do-e438a3af)). Na Espanha, 46 de 50 compradores simulados acham € 24 abaixo do ponto em que começa a ficar caro (mediana € 35; quem compra aceita até € 40). No Brasil só 26 de 50 acham R$ 143 abaixo desse ponto (mediana R$ 150; quem compra aceita até R$ 200). Os números do México e de Portugal vêm só de fichas de concorrentes, não do painel.

| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Pagamento | Papel | Por que | Fonte |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Espanha | espanhol | Vizito, Villo, IRIGuest, SignInSafe, Lobbipad, Archie, Nexudus (em coworking) | Vizito € 29,95 (≈ US$ 31); Villo US$ 15 a US$ 20; produto € 24 (≈ US$ 25) | Cartão pela Stripe; o país é de dinheiro vivo, mas o cartão funciona | **Lançamento 1** | Maior compra simulada (22%) e maior tolerância a preço; fiscalização da AEPD sobre folha de visitas; o Vizito não apaga registros, o que o RGPD pede | [Capterra España](https://www.capterra.es/directory/10020/visitor-management/software), [Capterra, Vizito](https://www.capterra.es/software/147970/vizito), [Capterra, Villo](https://www.capterra.es/software/205747/villo), [AEPD](https://www.aepd.es/documento/ai-00254-2025.pdf), [Stripe](https://docs.stripe.com/payments/payment-methods/payment-method-support) |
| Brasil | português | TimeTec VMS e Visitor PASS (grátis), HID Visitor Manager, Wise Offices, Senior, Go Visit (portaria de prédio) | sem preço publicado para empresa pequena; produto R$ 143 (≈ US$ 25) | Cartão pela Stripe; Pix não cobra assinatura recorrente | **Lançamento 2** | Compra simulada de 20% e nenhum concorrente com preço público para o escritório pequeno; LGPD pede finalidade e dado mínimo. Preço pesa: metade acha R$ 143 caro | [Wise Offices](https://wiseoffices.com.br/en/modulos/gestao-de-visitantes/), [HID](https://www.hidglobal.com/pt/products/hid-visitor-manager), [Senior](https://www.senior.com.br/blog/controle-de-visitantes), [Stripe, Pix](https://stripe.com/payment-method/pix) |
| México | espanhol | Lobbipad, iVisitor, InstaCheckin (só inglês na ficha), Archie | Lobbipad a partir de € 41 (≈ US$ 43), sem preço em pesos publicado | Cartão pela Stripe; OXXO e SPEI existem, mas o produto cobra no cartão | **Expansão 1** | Mesmo idioma e mesmo termo que a Espanha, quase sem custo de entrada; sem painel nem sinal de órgão regulador levantado, então só entra depois da Espanha | [Capterra MX, Lobbipad](https://www.capterra.mx/software/152958/lobbipad), [GetApp MX, iVisitor](https://www.getapp.com.mx/software/100983/ivisitor), [Stripe](https://docs.stripe.com/payments/payment-methods/payment-method-support) |
| Portugal | português | VisitLog, Lobbipad | a partir de € 41 em Lobbipad (≈ US$ 43) | Cartão; MB WAY existe, mas o produto cobra no cartão | **Expansão 2** | Reaproveita o termo em português do Brasil e as regras do RGPD da Espanha; mercado pequeno, sem painel | [Capterra PT, VisitLog](https://www.capterra.pt/software/136157/visitlog), [Stripe, MB WAY](https://stripe.com/ie/payment-method/mb-way) |
| Colômbia, Chile e Argentina | espanhol | não levantado | não levantado | não levantado | **Expansão 3** | Mesmo idioma do México e da Espanha, mas nenhum dado de concorrente, lei ou preço foi levantado aqui; entram quando a Espanha e o México provarem a compra | — |
| EUA, Reino Unido, Canadá e Austrália | inglês | SwipedOn, Envoy, Villo, Sign In App, Kisi, InstaCheckin, VisitUs | US$ 15 a US$ 131 | Cartão pela Stripe | **Expansão 4, por último** | Mercado mais cheio, com centenas de avaliações por concorrente; a diferença é só preço e ausência de tablet, o padrão `so-preco`. Só vale se o termo local virar um modelo por país | [Capterra](https://www.capterra.com/p/134219/SwipedOn/), [Capterra, Villo](https://www.capterra.com/p/205747/Villo/) |

**Por que Espanha e Brasil no lançamento, sem pergunta.** Os dois têm taxa de compra parecida (22% e 20% em 50 compradores cada) e a política manda escolher por demanda, concorrência, preço em dólar e canal. Na Espanha, a tolerância a preço, a pressão do DPO e a falha do Vizito com exclusão de dados favorecem o lançamento. No Brasil, a ausência de preço público para empresa pequena e a LGPD favorecem. O México não entra no lançamento porque nenhum comprador simulado o representou; entra como primeira expansão, porque custa só o preço em pesos. Não há empate a resolver, e por isso a etapa não pergunta.

**Canais por mercado (hipóteses, não provadas):**

- **Espanha:** Capterra e GetApp em espanhol, buscas de cauda longa ("libro de visitas digital", "registro de visitas RGPD"), diretório CoworkingSpain para chegar aos coworkings, e consultorias de RGPD e DPOs externos, que são quem faz a pergunta que dispara a compra. Coworkings que usam Nexudus já têm visitante no sistema ([Nexudus](https://nexudus.com/visitor-management/)), então o coworking é canal, não aposta.
- **Brasil:** busca por "controle de visitantes" e "termo de confidencialidade visitante", Capterra e GetApp em português, e escritórios de contabilidade e consultorias de LGPD como quem indica. O `/seo` mede quem ocupa a primeira página nos dois países.

## O que o painel completo mudou em relação à triagem

- A taxa de compra foi de 20% (20 compradores) para 21% (100): sem mudança relevante. O que mudou foi a leitura por grupo: o comprador é quem decide sozinho no cartão e já foi cobrado por dados; quem se contenta com caderno, Forms ou plano grátis não compra.
- A indústria leve saiu do recorte, como a triagem já indicava.
- O preço de € 24 sobra na Espanha: quem compra aceita até € 40 e a mediana do "caro" é € 35. No Brasil, R$ 143 está no limite (mediana do "caro" de R$ 150), e quem compra aceita até R$ 200. A Monetização deve testar preços diferentes por país, e não um valor único em dólar.
- A principal barreira deixou de ser o preço (5 de 100) e passou a ser o hábito (46) e a confiança nos dados (26). Isso sobe o peso de DPA, página de dados e exclusão automática, que a triagem já pedia como condição.
- A falta de crachá e catraca pesa quatro vezes mais no Brasil (12) do que na Espanha (3).
- A nota da triagem (25 de 35, no corte) não muda com esta etapa: nenhum critério caiu. Demanda e Aquisição continuam em 3, sem prova nova; o painel é simulado e o prompt traz viés de concordância, então a taxa é teto, não previsão.

## Perguntas em aberto

Nenhuma pergunta para a pessoa nesta etapa. Ficam para as próximas etapas:

1. **Monetização:** preço por país (Espanha acima de € 24, Brasil perto de R$ 143), teste grátis de 30 dias sem cartão e se um plano grátis limitado ajuda sem canibalizar.
2. **Telas:** preenchimento pela recepção para visitante sem celular, saída do visitante sem tablet e a página de dados com o DPA.
3. **SEO:** quem ocupa a primeira página dos termos em espanhol e português; sem isso, a nota de Aquisição continua em 3.
4. **Parecer jurídico** sobre a assinatura na tela, por país, antes de qualquer promessa de prova.
