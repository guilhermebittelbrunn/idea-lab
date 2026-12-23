---
id: vale-presente-na-carteira
title: Vale-Presente na Carteira
status: proposed
etapa: idea
veredito: continue
data: 2026-12-23
resumo: "O pequeno negócio paga R$ 79 por mês (US$ 13,69) para emitir vale-presente com saldo, passe no celular e aviso de vencimento. Gift Up, GIFITI e Forja já cobrem boa parte e dois têm faixa grátis; a diferença está no aviso e no português, e falta provar que alguém paga por ela."
---

# Vale-Presente na Carteira

> **Etapa:** Rascunhos (`/idea`) · **Resultado:** rascunho pronto para a triagem · 2026-12-23
>
> O pequeno negócio paga R$ 79 por mês (US$ 13,69) para emitir vale-presente com saldo, passe no celular e aviso de vencimento. Gift Up, GIFITI e Forja já cobrem boa parte e dois têm faixa grátis; a diferença está no aviso e no português, e falta provar que alguém paga por ela.
>
> **Próximo passo:** a Triagem confere se o negócio paga pelo aviso de vencimento e pelo passe na Apple Wallet, já que o saldo sozinho sai de graça ou mais barato em outros lugares.

> Para restaurantes, salões, spas e estúdios que vendem vale-presente em papel ou por WhatsApp: um vale com saldo
> controlado, que fica na carteira do celular de quem ganhou e avisa antes de vencer.

"Vale-Presente na Carteira" é nome de trabalho e descreve o produto. O nome visível sai da Marca (`/brand`) e precisa
funcionar em espanhol.

## Problema

O vale-presente traz dinheiro adiantado e, muitas vezes, um cliente que nunca tinha entrado no negócio. O pequeno
negócio costuma fazê-lo em papel ou como imagem no WhatsApp. O gerador grátis da Upuou mostra bem esse uso: a pessoa
escolhe valor ou serviço, validade e um código de controle, e imprime ou baixa a imagem para mandar pelo WhatsApp
([Upuou](https://upuou.com/pt/ferramentas/modelo-de-vale-presente/), consulta em 2026-12-23). Dali em diante o
controle é do negócio: anotar o saldo, conferir se o código já foi usado e lembrar a validade.

Os custos são o vale usado duas vezes, a discussão no caixa sobre saldo ou prazo e o cliente que nunca aparece. Quem
ganha esquece: nos EUA, 43% dos adultos tinham ao menos um vale-presente, voucher ou crédito de loja sem usar, com
média de US$ 244 por pessoa, numa pesquisa de agosto de 2024
([Bankrate](https://www.bankrate.com/credit-cards/news/gift-cards-survey/), 2026-12-23). Não achei número equivalente
para Brasil, Portugal ou Espanha, nem medida de quanto o uso em dobro custa a um negócio pequeno.

A frequência é sazonal: Dia das Mães, Dia dos Namorados e Natal concentram a venda, e o uso se espalha pelos meses
seguintes.

## Público

Quem paga: o dono de restaurante, salão, spa, estúdio ou loja com 1 a 5 unidades que já vende vale-presente e o
controla em papel, caderno ou planilha.

O melhor começo parece ser quem não usa sistema de agenda. Entre os salões, o Booksy e o Salão na Hora já incluem
vale-presente na mensalidade (tabela em "Quem já cobra"), e sobra pouco motivo para pagar por outro. Restaurante, spa
pequeno e estúdio ficam na frente da fila; o `/market` confirma.

Quem usa de graça: quem dá o presente e quem o recebe.

## Mercados-alvo

- **Português, Brasil primeiro.** O problema existe e há um concorrente direto com preço publicado, a GIFITI. O negócio
  recebe por Pix ou cartão, como já faz.
- **Português, Portugal em seguida.** É o mercado com menos oferta local: a busca só trouxe o BonusQR, que tem página
  em português e vende o vale sem saldo nem uso parcial. O Booksy português não lista cartão-presente entre os
  recursos. O pagamento ao negócio seria por MB Way ou cartão.
- **Espanhol, expansão.** É mais disputado do que o pedido supunha. Na América Latina, a Forja já vende tarjeta de
  regalo com saldo na carteira do celular. Na Espanha, a Txiptxip faz o mesmo por € 59, e Square e SumUp vendem
  tarjeta regalo sem mensalidade para quem usa o caixa deles.
- **Inglês, fora do lançamento.** Gift Up, Square, Pointly e Loyaltymaster já põem o vale na carteira do celular. O
  Square atende EUA, Reino Unido, Canadá, Austrália e Irlanda
  ([Square](https://community.squareup.com/t5/Product-Updates/Square-eGift-cards-in-Apple-wallet/ba-p/658032),
  2026-12-23). Entrar ali seria disputar só preço.

A validade muda de país para país:

- **Espanha:** a lei estatal não fixa prazo. A Junta de Andalucía disse em janeiro de 2025 que vales não podem caducar e
  depois ajustou para um mínimo em torno de três anos quando o vale é em dinheiro
  ([WWWhat's new](https://wwwhatsnew.com/2026/11/25/tarjetas-regalo-caducidad-saldo-tienda-cierra-concurso-reembolso/),
  2026-12-23).
- **México:** a data de vencimento é aceita se for informada com clareza antes da compra
  ([Noticias Gobierno](https://www.noticiasgobierno.com/tarjetas-de-regalo-en-mexico-lo-que-dice-profeco-si-la-tienda-no-te-respeta-el-saldo/),
  2026-12-23).
- **Brasil e Portugal:** não achei regra com fonte. A Triagem precisa achar.

## Solução

O menor produto que resolve:

1. O negócio cria os modelos de vale: valor livre ou serviço, como "massagem de 60 minutos", com a validade.
2. Ele vende no balcão ou pelo Instagram, recebe como já recebe e emite o vale com o nome e a mensagem de quem deu.
3. O presenteado abre uma página por link, sem login, vê a mensagem e o saldo, e salva o vale na Apple Wallet ou na
   Google Wallet. A página basta para usar o vale; o passe é o que o mantém à vista.
4. No uso, o caixa lê o código com a câmera do celular e baixa o valor ou o serviço. O saldo muda na página e no passe.
5. Faltando 30 e 7 dias, o passe avisa o presenteado. Quem deixou e-mail na página recebe também por e-mail.
6. O painel mostra vales vendidos, usados e a vencer, com o saldo em aberto.

Fica de fora: venda online com repasse ao negócio (pediria Stripe Connect), integração com caixa ou ERP, fidelidade,
cartão físico com NFC e envio automático por WhatsApp (o link vai por `wa.me`).

Conta do Tamanho do MVP pela [`core-stack.md`](../../.claude/core-stack.md): modelos de vale (1,5) + saldo, baixa e
validade (2) + página pública (1,5) + leitura do código no balcão (1) + avisos agendados (2,5) + dois e-mails (1) +
painel (1) + passes da Apple e do Google (3) = 13,5 dias, nota 3. Os passes não estão na `core-stack.md`, e os 3 dias
são estimativa. Se a Triagem os tratar como integração de terceiros, a nota cai para 2, mesmo com a página por link
servindo de contorno.

## Por que agora

O comércio pequeno começou a pôr cartão na carteira do celular do cliente. O VolteSempre cobra a partir de R$ 49,90 por
mês, o Volta Aí a partir de R$ 24, e o walletu tem plano grátis em português, inglês e espanhol
([VolteSempre](https://www.voltesempre.ai/), [Volta Aí](https://www.voltaai.com.br/),
[walletu](https://walletu.app/), 2026-12-23). Os três vendem fidelidade, e nenhum cita vale-presente na página. O
Google tem um tipo de passe próprio para vale-presente; na Apple ele entra como cartão de loja, com o saldo num campo
([Pushwoosh](https://www.pushwoosh.com/pt/blog/wallet-gift-cards/), 2026-12-23).

O mesmo movimento é uma ameaça: quem já emite passe de fidelidade precisa de pouco para somar o vale. O VolteSempre já
aceita saldo pago antes no cartão de cashback.

## Diferencial

Duas frases do pedido não se sustentaram na consulta. O Gift Up tem, sim, checkout e e-mails em português e espanhol
([Gift Up, idiomas](https://help.giftup.com/article/120-changing-the-language-of-your-checkout-emails), 2026-12-23), e
salva o vale na Apple Wallet e na do Android
([Gift Up, carteira](https://help.giftup.com/article/167-saving-to-apple-walletgoogle-pay), 2026-12-23). E a GIFITI
anuncia "Google Wallet integrada" e não exige ERP ([GIFITI](https://gifiti.com.br/), 2026-12-23), embora o resto da
página descreva uma carteira web própria.

O que sobra, por alternativa:

- **Papel, imagem e caderno:** saldo controlado, código que não vale duas vezes e aviso antes de vencer.
- **GIFITI:** passe na Apple Wallet, que ela não cita, e aviso de vencimento.
- **Gift Up:** painel em português (o deles é só em inglês), aviso de vencimento e cobrança em reais. O preço só é
  vantagem para quem vende bastante, como mostra a seção de monetização.
- **Forja:** português, validade, aviso e mensagem de quem deu. A página dela não cita nenhum dos quatro.
- **Sistemas de salão (Booksy, Salão na Hora):** vale que funciona sem trocar de agenda e fica no celular.

O aviso de vencimento é o recurso que não aparece em nenhuma das páginas lidas. Isso não prova que ninguém o tem, só
que ninguém o anuncia. Há também uma dúvida de incentivo: quem ganha com o aviso é o presenteado, e o negócio que paga
a assinatura fica com o dinheiro do vale esquecido. A aposta é que ele prefere a visita, porque o cliente volta, gasta
além do vale e não reclama do prazo. Nenhuma fonte confirma isso ainda.

## Primeiros clientes

- Restaurantes, spas e estúdios que anunciam vale-presente no Instagram ou no Google Maps, abordados direto. O anúncio
  já mostra que vendem vale.
- Datas de compra: abordagem em abril para o Dia das Mães, em maio para o Dia dos Namorados no Brasil e em novembro
  para o Natal.
- Busca por "modelo de vale-presente para salão" ou "para restaurante", em que o resultado é arte para imprimir. Um
  gerador grátis de vale com link pode levar ao produto.
- Loop do produto: cada vale leva a página a uma pessoa nova, com o nome do produto no rodapé. A maioria dessas pessoas
  é consumidora e não dona de negócio, então o loop ajuda mais o cliente do que a aquisição. É hipótese fraca.

## Vantagem de quem faz

Nenhuma informada. O pedido deixa a confirmar se há acesso a restaurantes ou lojas. Se houver, uma lista de cinco donos
que vendem vale hoje, com o nome do negócio, já conta como evidência de canal.

## Quem já cobra

Consultas em 2026-12-23. Câmbio: US$ 1 = R$ 5,77 e € 1 = R$ 6,15 no fechamento de 2026-12-16
([Brasil 61](https://brasil61.com/n/preco-do-dolar-fecha-em-r-5-77-e-euro-encerra-a-r-6-15-bras2617642.amp)).

| Produto | Preço | O que faz | O que não faz ou não cita |
| --- | --- | --- | --- |
| [GIFITI](https://gifiti.com.br/vendedor) (Brasil) | R$ 69,90 a R$ 299,90/mês (US$ 12,11 a US$ 51,98) | Vale com uso parcial, dinheiro direto na conta do lojista, "Google Wallet integrada" | Apple Wallet, aviso de vencimento |
| [Gift Up](https://www.giftup.com/pricing) (global) | 3,49% por vale vendido; emissão manual grátis até 5 por mês e 1,99% do saldo acima disso | Checkout em português e espanhol, passe na Apple e no Android, validade configurável; nota 4,9 com 2.645 avaliações no [Trustpilot](https://www.trustpilot.com/review/www.giftup.com) | Painel só em inglês; aviso de vencimento não aparece na ajuda |
| [Forja](https://tuforja.com/gift-cards/) (América Latina) | US$ 29/mês, ou US$ 144/ano com um só cartão; grátis até 20 clientes | Vale com saldo em dinheiro ou serviço nas duas carteiras, leitura no balcão, cobrança por fora | Português, validade, aviso; não diz se o vale entra no grátis |
| [Txiptxip](https://giftcard.txiptxip.com/) (Espanha) | € 59/mês (US$ 62,89), sem comissão | Venda online, passe nas duas carteiras, entrega em 12 idiomas, inclusive português | Aviso de vencimento |
| [GiftCardLayers](https://giftcardlayers.com/es/) (Espanha) | € 19 + 5% ou € 39 + 2% (US$ 20,25 ou US$ 41,57 por mês, mais a comissão) | Venda online, saldo parcial, e-mail e PDF | Carteira do celular, aviso |
| [BonusQR](https://bonusqr.com/pt/p/sell-gift-cards-online) (Brasil, Portugal e outros) | R$ 53/mês (US$ 9,19) ou € 19/mês, mais 5% por venda | Vale de serviço sem validade | Saldo, uso parcial |
| [BeauCadeau Brasil](https://beaucadeau-brasil.com.br/) | R$ 0 + 13%, ou R$ 750/mês (US$ 129,98) | Vale-experiência para hotéis e restaurantes | Carteira do celular |
| [Booksy](https://biz.booksy.com/pt-br/recursos) (Brasil) | R$ 99,99/mês (US$ 17,33), agenda completa | Cartão-presente online com saldo no checkout | Carteira do celular |
| [Salão na Hora](https://salaonahora.com.br/precos) (Brasil) | A partir de R$ 39,90/mês (US$ 6,92), agenda completa | Vale-presente em todos os planos | Não descreve saldo nem carteira |
| [Square](https://squareup.com/es/es/gift-cards) e [SumUp](https://www.sumup.com/es-es/tarjetas-regalo/) (Espanha) | Sem mensalidade; Square só cobra a taxa do cartão, SumUp 1,95% do valor | Venda de tarjeta regalo ligada ao caixa deles | Aviso de vencimento |

De graça: a arte da Upuou ou do Canva com um caderno; o Gift Up com até 5 vales manuais por mês; e a Forja até 20
clientes, em espanhol.

Não consegui conferir o Desio ([desio.app](https://desio.app/comparison/tagme)). A busca diz que ele tem plano sem
mensalidade para restaurantes com vale-presente incluído, mas o site recusou a leitura. A Triagem precisa abrir essa
página primeiro: se for verdade, há um substituto grátis em português para metade do público.

## Monetização hipotética

Paga o negócio, por assinatura: R$ 79 por mês no Brasil (US$ 13,69) e € 19 em Portugal e na Espanha (US$ 20,25). Em 12
meses, R$ 948 (US$ 164) ou € 228 (US$ 243). O vale em aberto dá motivo para ficar: enquanto houver saldo a usar, o
negócio precisa do sistema. O risco é o contrário, assinar em novembro e cancelar em fevereiro.

O plano grátis de até 5 vales, do pedido, empata com o que o Gift Up já dá na emissão manual.

A conta que decide é o volume. Contra os 3,49% do Gift Up, R$ 79 fixos só saem mais baratos acima de R$ 2.264 em vales
por mês. Contra os 1,99% da emissão manual, que é o fluxo igual ao desta ideia, acima de R$ 3.970. Com vale médio de
R$ 150 (suposição), são cerca de 16 e 27 vales por mês, todo mês. Um negócio de uma unidade pode ficar abaixo disso fora das
datas, e o `/monetize` deve testar preço por vale emitido ao lado da mensalidade.

É hipótese: o `/monetize` valida.

## Avisos das lições

- **`substituto-gratis`** (Certificados Verificáveis, Orçamento por Link, Lance Certo): o plano grátis de um concorrente
  já entregava o núcleo. Aqui a emissão manual do Gift Up e o grátis da Forja chegam perto. Para ter outro resultado, a
  ideia precisa mostrar que o aviso de vencimento e o painel em português valem a mensalidade; sem isso, Disposição a
  pagar fica em 2.
- **`copia-facil`** (Lista do Buffet, Obra em Fotos): VolteSempre, Volta Aí e walletu já emitem passes para o mesmo
  comércio e podem somar o vale em semanas. O que se acumula com o uso é o saldo em aberto dos clientes, que torna a
  troca trabalhosa.
- **`so-preco`** (Fiado em Dia, Marca Vigiada): o preço fixo não é diferença, porque perde para o Gift Up em volume
  baixo e fica acima da entrada da GIFITI.
- **`operacao-manual`** (Aulas em Pacote): o negócio confirma o pagamento à mão antes de emitir. O vale é uma venda
  isolada, que ele já registra hoje, mas a etapa continua sendo dele.
- **Idioma como diferença** (Roteiro Musical): "ninguém traduziu" precisa ser conferido site a site. A conferência já
  derrubou a frase sobre o Gift Up; falta o Desio.

Ideias parecidas no portfólio: Aulas em Pacote (saldo de aulas pré-pagas) e Fiado em Dia (saldo de fiado) também
controlavam saldo para negócio pequeno e reprovaram. Esta difere porque o saldo está com uma terceira pessoa, que não
fez a compra e pode não conhecer o negócio, e por isso o caderno do lojista não chega até ela.

## Para a Triagem conferir primeiro

- O plano grátis do Desio.
- Se o contrato da Apple permite o passe. Ele proíbe usar o certificado para assinar o passe de um terceiro e exige que
  a distribuição seja sob a marca de quem assina
  ([Apple](https://developer.apple.com/support/terms/apple-developer-program-license-agreement/), 2026-12-23). O plano é
  emitir com a marca do produto e citar a do negócio com autorização dele. Vários concorrentes emitem passes para
  lojistas, o que não prova que seguem o contrato.
- O Google aceita até 3 avisos por passe em 24 horas
  ([Google Wallet](https://developers.google.com/wallet/retail/gift-cards/use-cases/trigger-push-notifications),
  2026-12-23). Os dois avisos do MVP cabem.
- A regra de validade e de reembolso no Brasil e em Portugal, com fonte.
- Um sinal de demanda em português. As avaliações do Gift Up mostram que a categoria vende, mas em inglês.
