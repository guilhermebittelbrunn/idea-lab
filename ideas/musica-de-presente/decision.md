---
etapa: decide
veredito: graduate
nota: 26
data: 2026-12-23
motivo: plano lucrativo nos dois mercados, margem positiva com a infra e nota 26 sem critério 1; a receita por cliente (US$ 23 nos EUA) continua o ponto fraco e a marca ainda não foi conferida nos EUA
resumo: "Aprovada para virar produto: nota 26 de 35 (mínimo 25). O plano fecha lucrativo, com US$ 15,60 por venda nos EUA e US$ 3,81 no Brasil, já com a Vercel Pro. Pontos fracos: cerca de US$ 23 por cliente no ano e a marca SingMyLove ainda não conferida nos EUA."
---

# Decisão: SingMyLove

> **Etapa:** Decisão (`/decide`) · **Resultado:** Aprovada para virar produto: nota 26 de 35 (mínimo 25) · 2026-12-23
>
> Aprovada para virar produto: nota 26 de 35 (mínimo 25). O plano fecha lucrativo, com US$ 15,60 por venda nos EUA e
> US$ 3,81 no Brasil, já com a Vercel Pro. Pontos fracos: cerca de US$ 23 por cliente no ano e a marca SingMyLove
> ainda não conferida nos EUA.
>
> **Próximo passo:** com a coluna aprovada, a Graduação pergunta o nome e o dono do repositório e cria o
> `singmylove` a partir do core. Antes de registrar o domínio, alguém confere a marca na USPTO.

## Resultado

**Aprovada para virar produto: nota 26 de 35 (mínimo 25).** A ideia sobe um ponto em relação à Triagem porque o MVP
encolheu para 9 dias nas Telas, e passa nos três itens da checagem da Decisão; o que a segura perto do corte é a
receita por cliente, que nenhuma etapa conseguiu levar acima de US$ 30 com fonte.

Esta decisão substitui a de 2026-12-14. O nome mudou de Canticor para SingMyLove, e as Telas foram refeitas com ele.
Preço, custos e fluxo são os mesmos, e a simulação foi pulada de novo porque o MiroFish estava fora do ar
([`simulation.md`](simulation.md)). Nenhuma nota mudou desde então.

## Notas por critério

| Critério | Triagem | Final | O que mudou |
| --- | ---: | ---: | --- |
| Demanda | 5 | 5 | Nada. Songfinch com 23.606 avaliações no Trustpilot ([Trustpilot](https://uk.trustpilot.com/review/songfinch.com?page=4), consulta em 2026-12-11) e guias de presente com IA em português e espanhol. O SEO não achou volume de busca com fonte, mas a nota já se apoiava nas avaliações. |
| Disposição a pagar | 3 | 3 | Nada. Concorrentes cobram de US$ 9,99 a US$ 300 e os clientes do Songfinch reclamam do preço, mas o teste lado a lado contra o CustomSong e o Suno grátis não foi feito, então a diferença para o substituto grátis continua argumento ([`pricing.md`](pricing.md), "Perguntas em aberto"). O painel completo trocou a trava principal de preço para confiança: 40 das 74 recusas ([`market.md`](market.md)). |
| Aquisição barata | 4 | 4 | Mantida, com ressalva. O SEO mostrou que a primeira página dos termos principais já é dos geradores e do Suno e sugeriu voltar para 3 ([`seo.md`](seo.md)). Fica 4 porque o loop do produto está desenhado e entra no MVP: cada compra gera uma página aberta por quem ainda não usa, com o convite "Fazer uma para alguém" no fim ([`kickoff.json`](kickoff.json), fluxo "Quem recebe abre o presente"; [`screens/p-slug.html`](screens/p-slug.html)). A régua dá 5 ao loop; a conversão dele não tem fonte, e por isso não sobe. O SEO calculou 24 com a nota 3, mas partiu da nota da Triagem; com o MVP em 4, o total seria 25 e a ideia ainda passaria. |
| Tamanho do MVP | 3 | 4 | Subiu. A Triagem contou 11 dias com a entrega agendada e a letra sincronizada; as Telas tiraram as duas do primeiro corte e refizeram a conta pela [`core-stack.md`](../../.claude/core-stack.md): 9 dias, com fotos, cobrança, login por link e admin vindos do core ([`screens-review.md`](screens-review.md)). |
| Encaixe no portfólio | 4 | 4 | Nada. Stack do core, pt-br e en no lançamento, es na expansão, cartão pela Stripe no Brasil e nos EUA. O Pix na Stripe continua só por convite; MB Way, OXXO e Bizum foram conferidos na documentação da Stripe para a expansão ([`market.md`](market.md)). Nenhum app do portfólio no ar. |
| Potencial de receita | 2 | 2 | Nada, agora com o modelo escolhido. Avulso a US$ 19,99 nos EUA, 1,1 música por cliente no ano e cerca de US$ 0,80 em extras dão cerca de US$ 23 (R$ 131) no melhor mercado; no Brasil, cerca de US$ 8 ([`pricing.md`](pricing.md)). A "Expansão" do `pricing.md` traz itens com evidência de preço (música de casamento de R$ 750 a R$ 2.500, versão feita por pessoa a US$ 99), mas nenhum entra no MVP, e o pacote de 3 depende de uma taxa de compra que só o lançamento mede. |
| Operação enxuta | 4 | 4 | Nada. Pelo fluxo do `kickoff.json`, geração, pagamento, e-mails e a abertura do presente são automáticos. O que sobra para uma pessoa, com 100 clientes pagantes: confirmar devoluções no admin, olhar falhas de geração e responder suporte por e-mail, cerca de 3 horas por semana. |
| **Total** | **25** | **26** | |

## Checagem da Decisão

- [x] founder-plan: Profitable (margem por venda, lucro no ano 1 e 26 de 100 compradores simulados acima do mínimo de
  25%; [`founder/business-plan.md`](founder/business-plan.md))
- [x] Margem por venda: US$ 3,81 no Brasil e US$ 15,60 nos EUA, com US$ 28 por mês de custo fixo, Vercel Pro incluída
- [x] Nota: 26/35, nenhum critério com 1
- [ ] "Sim" de quem decide: aprovação da coluna Decisão

## Números

Câmbio de R$ 5,68 por dólar, fechamento de 2026-12-07 ([Brasil 61](https://brasil61.com/n/dolar-fecha-em-queda-de-0-43-e-e-cotado-a-r-5-68-bras2617580.amp)).

| Número | Brasil (R$ 39,90) | EUA (US$ 19,99) | De onde vem |
| --- | ---: | ---: | --- |
| Margem por venda | US$ 3,81 (R$ 21,64), 54% | US$ 15,60 (R$ 88,61), 78% | [`founder/cfo.md`](founder/cfo.md), [`founder/cfo-us.md`](founder/cfo-us.md) |
| Custo fixo por mês | US$ 28 (R$ 159) | US$ 28 (R$ 159) | `founder/numbers.json`, `founder/numbers-us.json` |
| Ponto de equilíbrio | cerca de 7 músicas por mês | cerca de 2 músicas por mês | `founder/cfo.md`, `founder/cfo-us.md` |
| Ano 1, lucro operacional | US$ 2.247 (R$ 12.763) sobre US$ 4.760 | US$ 9.539 (R$ 54.182) sobre US$ 12.654 | `founder/cfo.md`, `founder/cfo-us.md` |
| Caixa antes de se pagar | US$ 48 (R$ 273) | US$ 48 (R$ 273) | `founder/cfo.md` |
| CAC máximo | cerca de US$ 1,40 (R$ 8) | cerca de US$ 5,70 (R$ 32) | [`seo.md`](seo.md) |

O ano 1 usa uma rampa estimada, não vendas reais. A linha de custo a vigiar é a prévia de quem não compra: com 9
prévias sem compra por venda, a margem no Brasil cai para cerca de US$ 1,11. Imposto sobre a venda não está na conta.

A margem dos EUA usa a tarifa de cartão de uma conta Stripe americana (2,9% + US$ 0,30). Uma conta brasileira cobrando
em dólar pode pagar mais, e essa tarifa não foi conferida. Se ela for o dobro (US$ 1,76 por venda), a margem cai de
US$ 15,60 para US$ 14,72 e o equilíbrio continua em 2 músicas por mês, então a decisão não muda.

## Mercados

| Ordem | Mercado | Preço | Receita por cliente no ano | Por que nessa ordem |
| --- | --- | --- | ---: | --- |
| Lançamento | Brasil | R$ 39,90 | cerca de US$ 8 (R$ 46) | um concorrente local com preço público, mais caro; busca em português sem página local com preço em reais |
| Lançamento | EUA | US$ 19,99 | cerca de US$ 23 (R$ 131) | maior ticket e prova de demanda (Songfinch); concorrência alta |
| Expansão 1 | Portugal | € 14,90 | cerca de US$ 19 (aproximado) | reaproveita o português; MB Way pela Stripe |
| Expansão 2 | México e Espanha | MX$ 249, € 14,90 | cerca de US$ 14 e US$ 19 (aproximado) | uma tradução para os dois; OXXO e Bizum pela Stripe |
| Expansão 3 | Reino Unido, Canadá, Austrália | £ 15,99, C$ 24,99, A$ 29,99 | cerca de US$ 21 a US$ 22 (aproximado) | mesma copy dos EUA, depois de provar o loop |
| Expansão 4 | Colômbia, Argentina, Chile | a definir | sem número | sem método de pagamento local conferido |

A receita por cliente da expansão aplica a mesma recompra de 1,1 ao preço do [`pricing.md`](pricing.md), com
câmbio aproximado e sem extras. Ordem e motivos vêm do [`market.md`](market.md).

## Riscos

1. **Receita por cliente baixa.** Sem segunda compra, o cliente rende cerca de US$ 23 nos EUA e US$ 8 no Brasil, e um
   CAC de R$ 8 no Brasil não paga nenhum canal pago. **O que fazer:** oferecer o pacote de 3 logo depois da primeira
   compra (fica para o primeiro ciclo depois do MVP) e medir quantos compram. **Quando:** nos primeiros 60 dias depois
   do lançamento. Se a taxa ficar abaixo de 10%, testar a música de casamento, a expansão com mais evidência de preço.
2. **Confiança e substituto grátis.** 40 das 74 recusas do painel são confiança num site novo, e 17 dizem que fariam
   de graça no Suno. **O que fazer:** antes de abrir as vendas, gerar as mesmas três histórias na API da
   ElevenLabs, no CustomSong e no Suno grátis e publicar a comparação de letra e pronúncia; publicar 20 músicas de exemplo e a
   garantia de 7 dias na landing. **Quando:** durante a construção do MVP, antes do lançamento.
3. **Nome.** SingMyLove não tem marca igual no INPI nem na EUIPO, mas a consulta na USPTO não deu resultado e o IMPI
   não foi consultado, e os EUA são país de lançamento. No Brasil, "SingMe" está em vigor na classe 41 e pode render
   oposição. O nome também soa romântico, e o nicho é mãe e pai ([`brand.md`](brand.md)). **O que fazer:** conferir
   USPTO e IMPI nas classes 9, 41 e 42 e reservar `singmyloveapp` nas redes; se aparecer marca igual ou muito próxima
   nos EUA, voltar para Almacanto. **Quando:** antes de criar o repositório e de registrar o domínio.

Um quarto ponto, menor: cada prévia gerada como música inteira custa US$ 0,45. O primeiro ciclo de construção deve
gerar a prévia com 30 a 45 segundos e manter o limite de duas por e-mail.

## Se graduar

- **Repositório sugerido:** `singmylove`, igual ao domínio, criado a partir da `main` do `next-boilerplate`.
- **O que o `/kickoff --specs` do fork recebe:** o [`kickoff.json`](kickoff.json) com produto, marca, quatro entidades
  (Música, Versão, Foto, Compra), três fluxos e nove regras; os documentos gerados ([`PRODUCT.md`](PRODUCT.md),
  [`DOMAIN.md`](DOMAIN.md), [`SCREENS.md`](SCREENS.md), [`DESIGN-PROMPT.md`](DESIGN-PROMPT.md)); as 8 telas em
  `screens/`; e o dossiê em `docs/product/` e `founder/`. O MVP liga cobrança avulsa pela Stripe, login por link,
  analytics e admin, e deixa desligados onboarding e notificações no app.
- **Pix:** o `kickoff.json` e a tela Prévia e pagamento mostram Pix, mas a Stripe só o libera por convite para empresa
  no Brasil. Sem o convite, o lançamento sai só com cartão, que é o que os números acima supõem.

## Expansão

Em ordem de prioridade, a partir da seção "Expansão" do [`pricing.md`](pricing.md) e do que ficou fora do MVP nas
Telas:

1. **Pacote "Datas do ano"** (3 músicas por US$ 44,99 ou R$ 89,90): é o que pode levar a receita por cliente para
   perto de US$ 30.
2. **Entrega agendada para a data:** 5 compradores simulados citam o link agendado como o que fecha o presente; custa
   2 a 3 dias de construção.
3. **Música de casamento**, com preço maior: músicos cobram de R$ 750 a R$ 2.500 ([Casamentos.com.br](https://www.casamentos.com.br/musica-de-casamento/cancao-de-presente--e360310), consulta em 2026-12-11).
4. **Amigo ou colega no aniversário e no casamento, nos EUA:** 6 de 12 compradores simulados, a melhor taxa do
   painel, com amostra pequena.
5. **Vídeo com as fotos e a música**, para quem posta a reação (o FlowSong inclui um slideshow no plano Platinum).
6. **Versão feita por pessoa**, revisada por músico: musicmake.ai cobra US$ 99; exige trabalho humano e pesa em
   Operação enxuta, por isso fica por último.

A letra sincronizada com a música, fora do MVP, entra junto com a entrega agendada se o primeiro mês mostrar que a
página do presente é aberta.

## Regra dos 90 dias

Data-limite: 90 dias depois do lançamento sem venda, o app congela ou sai do ar, e o motivo vira uma regra nova na
política.
