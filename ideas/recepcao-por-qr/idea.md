---
id: recepcao-por-qr
title: Recepção por QR
status: proposed
etapa: idea
veredito: continue
data: 2026-12-11
resumo: Registro de visitantes pelo celular, com aviso ao anfitrião, termo assinado e lista de quem está no prédio, para empresas pequenas e médias. Assinatura de US$ 25 por sede e por mês (US$ 300 no ano); SwipedOn, Envoy e Vizito já cobram de US$ 30 a US$ 131.
---

# Recepção por QR

> **Etapa:** Rascunhos (`/idea`) · **Resultado:** Aprovada · 2026-12-11
>
> Registro de visitantes pelo celular, com aviso ao anfitrião, termo assinado e lista de quem está no prédio, para empresas pequenas e médias. Assinatura de US$ 25 por sede e por mês (US$ 300 no ano); SwipedOn, Envoy e Vizito já cobram de US$ 30 a US$ 131.
>
> **Próximo passo:** a Triagem confere se o produto vence os planos grátis (InstaCheckin, Kisi, VisitUs) por algo além do preço e se há canal fora da busca paga num mercado cheio de concorrentes com boas avaliações.

> Para a empresa que recebe visitantes e prestadores sem recepcionista dedicada: o visitante lê um QR na entrada,
> preenche os dados e assina o termo no próprio celular, o anfitrião recebe o aviso, e a empresa sabe quem está no
> prédio a qualquer momento.

"Recepção por QR" é nome de trabalho. O nome visível sai do `/brand`.

## Problema

Escritórios, fábricas pequenas e coworkings recebem visitantes, prestadores e entregadores todos os dias. A entrada
fica num caderno na portaria ou numa planilha. O anfitrião só descobre que a visita chegou quando alguém liga ou
vai procurá-lo. O termo de confidencialidade ou as regras de segurança da fábrica, quando existem, ficam numa folha
que ninguém assina. Numa evacuação, ninguém sabe dizer quem ainda está lá dentro.

O caderno também é um problema de dados pessoais. Cada visitante vê os nomes, as empresas e os documentos de quem
assinou antes, e a empresa não informa para que guarda esses dados. Em 2025 a AEPD, a autoridade espanhola de
proteção de dados, analisou uma reclamação sobre registro de visitas e exigiu que a empresa informasse o visitante
no momento da coleta (artigo 13 do RGPD), reduzisse os dados pedidos e revisasse o protocolo e as folhas de registro
([AEPD, AI/00254/2025](https://www.aepd.es/documento/ai-00254-2025.pdf), consultado em 2026-12-11). No Brasil a
LGPD pede o mesmo: finalidade informada e dado mínimo.

O custo hoje é tempo de quem atende a porta, visita esperando sem ninguém saber, termo sem prova e risco em
fiscalização de dados ou em auditoria de segurança.

## Público

Paga a empresa: o gerente administrativo, o responsável por facilities ou a própria pessoa da recepção, numa empresa
de 10 a 200 funcionários com uma ou poucas sedes. O visitante usa pelo celular, sem conta e sem baixar app.

O núcleo do público são escritórios e indústrias leves que recebem prestadores com termo de segurança ou de
confidencialidade. O coworking entra de dois jeitos: como cliente (uma sede, muitas empresas dentro) e como canal.
Clínica e escola, citadas no pedido, ficam fora do recorte inicial. A clínica já tem sistema de agenda e recepção
do paciente, e na escola o problema é a retirada de alunos, que pede outro fluxo. A Triagem pode testar uma delas
como versão alternativa.

## Mercados-alvo

Os três idiomas do core, com espanhol primeiro, como o pedido indica:

- **Espanhol (Espanha e México primeiro; Colômbia, Chile e Argentina depois).** Na Espanha o RGPD e a fiscalização da
  AEPD dão motivo para trocar o caderno. O Vizito tem preço publicado em euro; InstaCheckin e iVisitor aparecem no
  Capterra México com suporte a espanhol
  ([Capterra España, gestión de visitantes](https://www.capterra.es/directory/10020/visitor-management/software),
  consultado em 2026-12-11), então "ninguém fala espanhol" não se sustenta. O diferencial ali é o preço por sede e
  o termo em espanhol pronto. Meio de pagamento: cartão pela Stripe nos dois países.
- **Português (Brasil e Portugal).** No Brasil há apps grátis de visitante (TimeTec VMS, Visitor PASS na App Store) e
  soluções de portaria e catraca de empresas como Senior e Wise Offices, mais voltadas a prédios e grandes empresas
  ([Wise Offices](https://wiseoffices.com.br/en/modulos/gestao-de-visitantes/), consultado em 2026-12-11). O termo
  com base na LGPD é o equivalente do RGPD. Portugal segue o RGPD, como a Espanha.
- **Inglês (EUA, Reino Unido, Canadá e Austrália).** É o mercado mais cheio: SwipedOn, Envoy, Sign In App, Kisi e
  outros, com centenas de avaliações. O produto só entra por preço e pela ausência de tablet, o que pende para o
  padrão `so-preco`. Fica como mercado de expansão, e o `/market` decide.

## Solução

O menor produto que resolve:

- QR fixo na recepção, que abre o formulário de entrada no celular do visitante.
- Escolha do anfitrião e aviso a ele por e-mail.
- Termo configurável (confidencialidade, regras de segurança, aviso de dados pessoais do RGPD ou da LGPD), assinado
  na tela, com data, hora e cópia por e-mail ao visitante.
- Pré-registro por link para visitas marcadas: o visitante preenche antes e só confirma a chegada.
- Lista de quem está no prédio agora, com registro de saída pelo mesmo QR ou pela recepção, e exportação para
  evacuação.
- Prazo de guarda configurável, com exclusão automática dos registros vencidos.

Fica de fora do MVP: impressão de crachá, tablet ou quiosque de recepção, integração com catraca ou fechadura,
aviso por Slack, Teams ou WhatsApp, foto do visitante e várias sedes num painel.

## Por que agora

Duas mudanças. Com o trabalho híbrido, muita empresa reduziu a recepção ou divide a portaria com outras, e a visita
chega sem ninguém para receber. E a fiscalização de dados pessoais chegou ao registro de visitas: a resolução da AEPD
de 2025 citada acima trata exatamente da folha de visitas e do aviso que falta nela. Na outra ponta, o QR no celular
virou hábito depois da pandemia, então o visitante não estranha preencher um formulário no próprio aparelho, e o
produto dispensa o tablet que SwipedOn e Envoy usam no balcão.

## Diferencial

Frente ao caderno e ao Google Forms: o caderno não avisa o anfitrião, não colhe assinatura do termo com data e não
dá a lista de evacuação, e expõe os dados de um visitante ao seguinte. O Google Forms registra a entrada, mas não
avisa o anfitrião escolhido, não marca saída e não sabe quem está no prédio agora.

Frente aos planos grátis: o InstaCheckin grátis cobre registro e aviso por e-mail numa sede, mas termo (NDA) e
pré-registro ficam nos planos pagos, a partir de US$ 49 por sede e mês no anual
([G2, InstaCheckin pricing](https://www.g2.com/products/instacheckin/pricing), consultado em 2026-12-11). O Kisi
Basic é grátis com registro ilimitado, e a assinatura do termo só vem no plano Pro, a partir de US$ 199
([Kisi, pricing](https://getkisi.com/pricing/visitor-management), consultado em 2026-12-11). O VisitUs Reception
anuncia plano grátis com entradas ilimitadas e QR; não está claro se inclui termo
([GetApp, VisitUs](https://www.getapp.com/visitor-management-software/a/visitus-reception), consultado em
2026-12-11). A Triagem precisa conferir esse último, porque ele pode cobrir o núcleo de graça.

Frente aos pagos: o visitante usa o próprio celular, sem tablet no balcão; o termo vem pronto em espanhol e
português, com o aviso de dados no formato do RGPD e da LGPD; e o preço por sede fica abaixo do plano de entrada
dos concorrentes. A parte do preço sozinha não basta (padrão `so-preco`). O que tem de sustentar a troca é o termo
local pronto e o fluxo sem hardware, e a Triagem testa se isso pesa para o comprador.

## Primeiros clientes

Hipótese, em ordem de custo:

1. **Loop do produto.** Cada visitante preenche o formulário e recebe a cópia do termo com a marca do produto. Boa
   parte dos visitantes trabalha em outras empresas, inclusive em administrativo e facilities. Um rodapé "registro
   feito com <produto>, grátis para testar" no e-mail de cópia leva o produto a quem já é público.
2. **Busca de cauda longa por idioma:** "libro de visitas digital", "registro de visitas RGPD", "control de
   visitantes QR", "registro de visitantes empresa QR code", "termo de confidencialidade visitante". O `/seo` mede
   quem ocupa essas páginas.
3. **Coworkings como canal.** Um coworking atende dezenas de empresas e recebe visitas de todas. Um coworking que
   usa o produto expõe a marca a cada empresa residente. Risco: muitos já usam plataformas de gestão (Nexudus,
   OfficeRnD) com módulo de visitante, o que a Triagem confere.
4. **Diretórios de software:** Capterra e GetApp em espanhol e português têm a categoria de gestão de visitantes,
   com plano de listagem grátis.

## Vantagem de quem faz

Nenhuma informada no pedido. Quem pediu não citou acesso a coworkings, a administradoras de prédios ou a
indústrias.

## Quem já cobra

Consultas de 2026-12-11. Valores em dólar, com reais pelo câmbio de US$ 1 = R$ 5,71 em 2026-12-09
([brapi](https://brapi.dev/news/dolar-recua-0-28-a-r-5-709-antes-de-decisoes-do-e438a3af)).

| Produto | Preço | Onde não atua bem | Fonte |
| --- | --- | --- | --- |
| SwipedOn | US$ 55 por mês no Standard (R$ 314); US$ 109 e US$ 169 por sede nos maiores; queixas de cobrança extra por recurso em várias sedes | interface em inglês, tablet no balcão | [Capterra](https://www.capterra.com/p/134219/SwipedOn/pricing/), [GetApp](https://www.getapp.com/operations-management-software/a/swipedon/) |
| Envoy | a partir de US$ 131 por mês (R$ 748) | foco em empresa média e grande | [Capterra, SwipedOn vs Envoy](https://www.capterra.com/compare/134219-143721/SwipedOn-vs-Envoy) |
| InstaCheckin | grátis numa sede; pago a partir de US$ 49 por sede e mês no anual (R$ 280), US$ 59 no mensal; NDA e pré-registro só no pago | tem espanhol | [G2](https://www.g2.com/products/instacheckin/pricing) |
| Vizito | € 29,95 por sede e mês no anual; Capterra lista US$ 29,95 no Standard, sem plano grátis | sem português | [Capterra](https://www.capterra.com/p/147970/Vizito/pricing/), [hackceleration](https://hackceleration.com/es/labs/mejor/software-gestion-visitantes) |
| Archie | US$ 109 por mês por sede (R$ 622) | | [Archie](https://archieapp.co/blog/es/precio-del-sistema-de-gestion-de-visitantes/) |
| Kisi | Basic grátis (registro ilimitado); termo e assinatura no Pro, a partir de US$ 199 | | [Kisi](https://getkisi.com/pricing/visitor-management) |
| Visitly | plano inicial com QR e NDA; o GetApp mostra US$ 49 por mês num lugar e US$ 1.000 por ano em outro | | [GetApp](https://www.getapp.com/operations-management-software/a/visitly/) |

De graça: caderno, Google Forms, o plano grátis do InstaCheckin, o Kisi Basic, o VisitUs Reception e apps grátis
como TimeTec VMS e Visitor PASS. Nenhum dos grátis conferidos inclui o termo assinado; o VisitUs ficou sem
confirmação.

## Monetização hipotética

Assinatura mensal por sede, paga pela empresa: US$ 25 por mês (R$ 143), US$ 300 no primeiro ano (R$ 1.713). Em
euro, perto de € 24, abaixo dos € 29,95 do Vizito. Plano anual com desconto. Expansão com evidência nos
concorrentes: sede extra e um plano maior com aviso por Slack, Teams ou WhatsApp e várias sedes num painel, como
fazem InstaCheckin e SwipedOn. É hipótese: o `/monetize` valida, inclusive se um plano grátis limitado ajuda o loop
sem canibalizar.

Com concorrentes pagos que cobram de US$ 30 a US$ 131 por sede, a Disposição a pagar tem fonte para chegar a 3 ou
mais. O teto dela depende do que a Triagem achar sobre os planos grátis.

## Avisos das lições

- **`substituto-gratis`** (as 8 ideias do portfólio, entre elas `vencimentos-sst-consultor`, em que a planilha grátis
  resolvia). Aqui o caderno, o Google Forms e três planos grátis cobrem o registro. A ideia só escapa se o termo
  assinado, o aviso ao anfitrião escolhido e a lista de quem está no prédio forem o motivo da compra, e não um
  extra. A Triagem precisa ver o painel de compradores citar o termo ou a evacuação.
- **`mercado-cheio`** (`assinaturas-em-dia`, `aulas-em-pacote`, `caderneta-fiado-pix`, `orcamento-por-link`). Vários
  concorrentes estabelecidos, com boas avaliações. Para não repetir, a ideia precisa de um país e idioma onde
  ninguém atende bem; espanhol e português são a aposta, e a Triagem confere país por país, como manda a política
  (seção 10).
- **`so-preco`** (`caderneta-fiado-pix`, `orcamento-por-link`). No inglês, a diferença para SwipedOn e Envoy é quase
  só preço e ausência de tablet. Por isso o inglês fica para a expansão, e o diferencial principal tem de ser o
  termo local.
- **`copia-facil`** (6 ideias). O InstaCheckin já fala espanhol e pode baixar o preço do NDA quando quiser. O que
  se acumula com o uso aqui é pouco: o histórico de visitas e os termos assinados ficam na conta, o que segura o
  cliente, mas não impede a cópia.
- **`ticket-baixo`** não se aplica: a cobrança é mensal por sede, US$ 300 no ano.

## Relação com o portfólio

Usa o mesmo mecanismo do `termo-por-qr` (QR, formulário e assinatura na tela), que está em outra branch, mas o
comprador e o motivo são outros: lá é o estúdio de tatuagem cumprindo a vigilância sanitária; aqui é a empresa que
recebe visitas e precisa avisar o anfitrião, colher o termo e saber quem está no prédio. Não convém juntar as duas
ideias, porque a Triagem julga cada comprador. Se as duas passarem, dividem o código do formulário e da assinatura.
