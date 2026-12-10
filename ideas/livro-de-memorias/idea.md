---
id: livro-de-memorias
title: Livro de Memórias
status: proposed
etapa: idea
veredito: continue
data: 2026-12-09
resumo: Filho ou neto dá de presente um ano de perguntas semanais que o pai ou o avô responde por link, sem app; a família lê cada história por e-mail e no fim sai o PDF do livro. Anual de R$ 199 a R$ 249 (US$ 36 a 45), pt primeiro, es depois.
---

# Livro de Memórias

> **Etapa:** Rascunhos (`/idea`) · **Veredito:** continue · 2026-12-09
>
> Filho ou neto dá de presente um ano de perguntas semanais que o pai ou o avô responde por link, sem app; a
> família lê cada história por e-mail e no fim sai o PDF do livro. Anual de R$ 199 a R$ 249 (US$ 36 a 45), pt
> primeiro, es depois.
>
> **Próximo passo:** o `/triage` confere se o MyStories, da MyHeritage, já pergunta em português e quanto os
> livros de perguntas impressos (R$ 49,90 a R$ 59,90) tiram do espaço; os dois sinais apareceram nesta etapa e
> mudam o "nenhum concorrente em português" do pedido.

Para o filho ou o neto adulto que quer guardar as histórias dos pais e avós: um presente que manda uma
pergunta por semana ao contador, recebe a resposta por um link sem senha, entrega cada história à família por
e-mail e fecha o ano com o livro em PDF.

## Problema

Filhos e netos querem registrar as histórias de pais e avós (infância, casamento, trabalho, receitas,
conselhos), mas a conversa não acontece. Quando acontece, fica espalhada em áudios de WhatsApp que ninguém
organiza e que se perdem na troca de celular. Quando a pessoa morre, as histórias vão junto.

O custo não é dinheiro nem tempo de trabalho: é uma perda que não volta, e quem a sente é justamente quem
compraria o presente. A frequência do problema é baixa (ninguém pensa nisso toda semana), mas ele volta em cada
data de presente e em cada aniversário redondo de um pai ou avô, e fica urgente quando o idoso adoece.

## Público

São três pessoas diferentes, e só uma paga:

- Quem paga é o filho ou neto adulto, de 30 a 55 anos, que compra como presente no Dia das Mães, no Dia dos Pais,
  no Natal ou no aniversário de 70 ou 80 anos.
- Quem usa é o pai, a mãe ou o avô (o contador). Recebe uma pergunta por semana e responde pelo celular,
  digitando ou ditando pelo teclado, sem instalar app e sem criar senha.
- Quem lê é a família, convidada por link, que recebe cada história nova por e-mail.

O público não tem duas leituras: o pedido separa quem paga, quem usa e quem lê. A barreira está no contador.
Segundo a TIC Domicílios 2023-2024, 87% dos idosos que usam internet no Brasil usam aplicativo de mensagens, mas
estudos com idosos de baixa escolaridade apontam dificuldade para escrever mensagens e baixar aplicativos
([Olhar Digital, 24/07/2025](https://olhardigital.com.br/2025/07/24/internet-e-redes-sociais/internet-ja-e-usada-por-7-a-cada-10-idosos-diz-ibge-tvs-de-tubo-e-telefone-fixo-resistem/);
[Monitor Mercantil](https://monitormercantil.com.br/nove-em-10-brasileiros-com-mais-de-60-usam-smartphones/),
consultados em 2026-12-09). Por isso a resposta é por link aberto no próprio WhatsApp e o ditado do teclado
conta como caminho principal, não como extra.

## Mercados-alvo

O pedido define a ordem: pt primeiro, es em seguida, en como expansão.

- **Português (Brasil e Portugal), lançamento.** O pedido diz que não achou concorrente em português, e isso
  precisa de ajuste: a MyHeritage vende o MyStories por US$ 99 ao ano, com livro de capa dura e frete incluídos
  para mais de 100 países, e tem a ajuda do serviço em pt-BR
  ([MyHeritage, preço](https://www.myheritage.com/help/pt-BR/articles/12852242-quanto-custa-o-mystories-e-o-que-esta-incluso-na-assinatura),
  consultado em 2026-12-09). Não ficou claro se as perguntas saem em português; o `/triage` confere. Há também
  os livros impressos de perguntas: "Vó, quero ouvir sobre sua vida" (Fontanar, R$ 59,90) e "Pai, quero ouvir
  sobre sua vida" (R$ 49,90), da coleção Hear Your Story, e "Vó, me conta a sua história?", de Elma van Vliet
  ([Companhia das Letras](https://www.companhiadasletras.com.br/livro/9786584954809/vo-quero-ouvir-sobre-sua-vida),
  [Zoom](https://www.zoom.com.br/livros/vo-me-conta-a-sua-historia-elma-van-vliet-9788543106717), consultados em
  2026-12-09). Pagamento: Pix e cartão pela Stripe no Brasil; em Portugal, cartão e o que a Stripe oferecer
  além disso (o `/monetize` confere o MB Way).
- **Espanhol (Espanha e México primeiro), segundo mercado.** O Memorygram tem edição em espanhol a US$ 123,50
  (fonte no pedido), e o Storyworth tem página em espanhol, mas cobra em dólar
  ([Storyworth es](https://welcome.storyworth.com/es/1), consultado em 2026-12-09). As perguntas precisam ser
  reescritas por país, não traduzidas. Pagamento: cartão; na Espanha o Bizum não sai pela Stripe, e no México o
  OXXO sai.
- **Inglês (EUA, Reino Unido, Canadá, Austrália), expansão.** É o mercado do Storyworth (planos de US$ 69 a
  US$ 199 e cerca de 65 mil avaliações no Trustpilot, segundo o pedido), do Remento, do My Life in a Book e do
  MyStories. O problema é igual, mas o mercado está cheio; entrar ali pede um diferencial que ainda não existe.

## Solução

O menor produto que resolve:

1. O comprador paga, cadastra o contador (nome, celular ou e-mail, mercado e idioma) e escolhe o dia da semana.
2. Toda semana o contador recebe uma pergunta com um link. O link abre uma página sem login onde ele digita ou
   dita a resposta e pode anexar uma foto. Sem resposta em alguns dias, o lembrete vai uma vez.
3. Cada resposta vira uma história que vai por e-mail aos leitores que o comprador convidou.
4. O comprador pode trocar a pergunta da semana por outra do banco ou escrever a dele.
5. No fim das 52 semanas, o livro sai em PDF, pronto para levar a uma gráfica.

O banco de perguntas é escrito para cada mercado: a roça e a migração para a cidade, o primeiro emprego, a
ditadura no Brasil e em Portugal, o franquismo na Espanha.

Fica fora do MVP: impressão e envio do livro, resposta por áudio gravado com transcrição, edição de texto por IA,
árvore genealógica, app nativo e o mercado em inglês.

Conta do tamanho, pela [`core-stack.md`](../../.claude/core-stack.md): banco de perguntas e perfil do contador
(1,5 dia) + página de resposta por link sem login (1,5) + envio semanal agendado (2,5) + e-mail da história aos
leitores (0,5) + convite de leitores (1) + PDF do livro (1,5) = cerca de 8,5 dias. O agendamento pede a Vercel
Cron, que exige o plano Pro.

## Por que agora

- O idoso brasileiro já está no celular. Pela TIC IBGE 2025, 80,3% dos brasileiros com 60 anos ou mais têm
  celular próprio, e o PNAD divulgado em julho de 2025 mostra 11 milhões de idosos a mais conectados em cinco
  anos ([Olhar Digital, 24/07/2025](https://olhardigital.com.br/2025/07/24/internet-e-redes-sociais/internet-ja-e-usada-por-7-a-cada-10-idosos-diz-ibge-tvs-de-tubo-e-telefone-fixo-resistem/),
  consultado em 2026-12-09). Um link aberto no WhatsApp alcança o contador sem app.
- O ditado pelo teclado do celular funciona bem em português e espanhol, o que tira a barreira de digitar uma
  página inteira.
- A categoria está crescendo lá fora: a MyHeritage lançou o MyStories em fevereiro de 2025
  ([blog da MyHeritage](https://blog.myheritage.com/2025/02/introducing-mystories-a-new-service-to-turn-cherished-memories-into-a-printed-keepsake-book/),
  consultado em 2026-12-09), e a Companhia das Letras trouxe a coleção Hear Your Story para o Brasil. Os dois
  sinais mostram demanda; o segundo também mostra que existe um substituto barato em papel.

## Diferencial

Por que alguém troca o que usa hoje:

- **Contra o livro impresso de perguntas (R$ 49,90 a R$ 59,90):** o livro fica na gaveta. O produto manda a
  pergunta toda semana, lembra quando o contador não responde, e a família lê cada história no mesmo dia, em vez
  de esperar o caderno ficar pronto (se ficar).
- **Contra o áudio no WhatsApp:** o WhatsApp não organiza, não insiste toda semana e não vira livro.
- **Contra o Storyworth, o Remento e o My Life in a Book:** perguntas escritas em português e espanhol para a
  vida de cada país, e não traduzidas do inglês; cobrança em reais com Pix e em euros.
- **Contra o MyStories:** resposta por link sem cadastro, em vez de responder por e-mail, que é o canal que o
  idoso brasileiro menos usa; e perguntas locais. Se o `/triage` achar o MyStories perguntando em português, o
  diferencial fica só nesses dois pontos e no preço em moeda local.

O que se acumula com o uso: cada semana respondida é uma história que só existe ali. Depois de seis meses, trocar
de serviço significa deixar o livro pela metade.

## Primeiros clientes

- **O loop do produto.** Cada história nova vai por e-mail a 3 a 10 parentes, e cada um tem os próprios pais e
  avós. A página da história traz "dê um livro destes de presente". É o canal que a política mais pontua, mas
  aqui ainda é desenho: falta mostrar que um leitor vira comprador.
- **Datas de presente.** Dia das Mães (maio) e Natal, com termos como "presente para avó" e "presente para mãe
  que tem tudo". O `/seo` mede a primeira página desses termos.
- **Comunidades.** Grupos de genealogia e de família no Facebook e perfis de memória afetiva no Instagram.

Quem pediu não citou acesso próprio a um nicho.

## Monetização hipotética

Quem paga é o comprador do presente, uma vez, na compra:

- Brasil: R$ 199 a R$ 249 por ano (cerca de US$ 36 a 45), com Pix e cartão pela Stripe Checkout.
- Portugal e Espanha: € 49 por ano (cerca de US$ 53).
- Expansão da receita: renovação para mais 52 perguntas e cópia extra do PDF por parente.

Com esses preços, a receita por cliente no primeiro ano fica entre US$ 36 e 53 sem contar a renovação, que só
acontece no segundo ano. O `/monetize` valida o preço e as conversões, com fonte de câmbio.

## Avisos das lições

- **`substituto-gratis` (todas as oito ideias que reprovaram).** O pedido trata o WhatsApp como substituto, mas
  o substituto mais próximo é o livro impresso de perguntas, a R$ 49,90 a R$ 59,90, vendido como presente na
  mesma data. Para não repetir o resultado, o `/triage` precisa mostrar o que a cadência semanal e a família
  lendo junto fazem que o livro na gaveta não faz, com evidência de fora do painel, como reclamações ou
  avaliações dizendo que o livro nunca foi preenchido.
- **`confianca` (Cápsula do Tempo).** É a ideia do portfólio mais parecida: também é presente afetivo pago hoje.
  A Cápsula morreu porque entregava só depois de anos. Aqui a entrega é semanal, o que resolve a maior parte do
  problema, mas o comprador ainda paga o ano adiantado. O dossiê precisa responder "e se o serviço fechar":
  exportar o PDF a qualquer momento resolve.
- **`ticket-baixo` (cinco ideias).** O presente de R$ 199 fica acima do teto que derrubou as outras, mas a
  receita do primeiro ano é uma compra só (US$ 36 a 53, nota 3). A renovação é hipótese sem evidência.
- **`copia-facil` (seis ideias).** A MyHeritage já tem a ajuda do MyStories em português; acrescentar perguntas
  em pt é trabalho de semanas para ela. O que protege é a pergunta local e a resposta por link, e isso precisa
  aparecer na triagem.
- **`mercado-cheio` (quatro ideias).** Vale para o inglês, por isso en fica como expansão.

## Perguntas em aberto

Nenhuma para quem acompanha o board. O nome de trabalho fica "Livro de Memórias" até o `/brand`, e o público está
definido no pedido. Para o `/triage` conferir:

- se o MyStories pergunta em português e em espanhol (afeta Mercados-alvo e Diferencial);
- se as perguntas sobre a ditadura levam a dado sensível pela LGPD, como opinião política ou religião (afeta
  Solução; pode pedir consentimento do contador na primeira resposta).
