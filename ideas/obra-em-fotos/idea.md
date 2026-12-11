---
id: obra-em-fotos
title: Obra em Fotos
status: proposed
etapa: idea
veredito: continue
data: 2026-12-11
resumo: Rascunho sem nota; a nota sai na Triagem. O CompanyCam (US$ 63 a 79 por mês) já atende em espanhol, e o Timemark cobra US$ 5 por pessoa, então a triagem precisa provar o que a linha do tempo por cômodo e o relatório fazem que eles não fazem.
---

# Obra em Fotos

> **Etapa:** Rascunhos (`/idea`) · **Resultado:** rascunho pronto para a Triagem, ainda sem nota · 2026-12-11
>
> Rascunho sem nota; a nota sai na Triagem. O CompanyCam (US$ 63 a 79 por mês) já atende em espanhol, e o
> Timemark cobra US$ 5 por pessoa, então a triagem precisa provar o que a linha do tempo por cômodo e o
> relatório fazem que eles não fazem.
>
> **Próximo passo:** a Triagem confere os concorrentes por país e idioma (principalmente em português, onde o
> CompanyCam não atende) e testa se o dono de uma empresa de reforma paga pelo link do cliente.

> Para o dono de uma empresa de reforma ou de instalação com equipe em campo: cada foto tirada no celular cai
> na obra e no cômodo certos, com data e autor, e o cliente acompanha a obra por um link com a marca da empresa.

## Problema

Empresa de reforma, instalador (ar-condicionado, energia solar, marcenaria) e pequena construtora tiram
centenas de fotos por obra, no celular de cada funcionário. Essas fotos ficam espalhadas entre grupos de
WhatsApp e galerias pessoais. Três coisas acontecem com frequência:

- o cliente pergunta quase todo dia como está a obra, e alguém do escritório para o que está fazendo para
  procurar fotos e mandar;
- quando surge uma disputa (o piso já estava trincado? a tomada foi entregue funcionando?), ninguém acha a
  foto com a data, e a empresa refaz o serviço ou dá desconto para encerrar a discussão;
- na entrega da obra, montar um relatório de antes e depois toma horas de quem junta as fotos e monta o
  documento no Word.

O custo aparece em horas do escritório por semana, em retrabalho cedido em disputa e em funcionário que sai da
empresa levando as fotos no celular. Ainda não há número medido para nenhum desses custos; a triagem e o
painel de compradores devem estimar.

## Público

Paga o dono da empresa de reforma ou de instalação, com 2 a 20 pessoas em campo e várias obras abertas ao mesmo
tempo. Quem usa no dia a dia é a equipe de campo (tira as fotos) e o escritório (comenta, monta o relatório). O
cliente final (morador, síndico, gerente de loja) recebe o link e não paga.

Ficam de fora o pedreiro autônomo com uma obra por vez, que se vira com o WhatsApp, e a construtora de obra
grande, que já usa diário de obra com engenheiro responsável.

## Mercados-alvo

Os três idiomas do core, na ordem que o pedido sugere: espanhol, português e inglês.

- **Espanhol (Espanha, México, depois Colômbia, Argentina e Chile).** O pedido supunha que não havia
  CompanyCam em espanhol. Não é o caso: o app, a central de ajuda, o suporte e a página compartilhada com o
  cliente têm espanhol
  ([help.companycam.com](https://help.companycam.com/en/articles/10983877-using-companycam-in-spanish-faq),
  consulta em 2026-12-11). Na App Store da Espanha a assinatura individual aparece a 59,99 €
  ([apps.apple.com/es](https://apps.apple.com/es/app/companycam/id960043499)). O que sobra de espaço é preço:
  o plano de entrada custa mais do que muitas empresas pequenas de reforma pagam por qualquer software. Na
  Espanha há apps locais de diário de obra, como o iNeo, a 8,49 € por mês
  ([apps.apple.com/es](https://apps.apple.com/es/app/ineo-informes-diarios-de-obra/id1072145917)). Pagamento
  por cartão; Bizum (Espanha) e OXXO ou SPEI (México) ficam para o `/monetize` conferir na Stripe.
- **Português (Brasil e Portugal).** O CompanyCam não aparece com interface em português nas fontes
  consultadas. No Brasil há diários de obra pensados para engenharia (OrçaFascio, Produttivo, Diário de Obra
  Online), sem preço público, e um comparativo cita um módulo de diário de obras a R$ 60 por mês
  ([hackceleration.com](https://hackceleration.com/pt/labs/melhor/erp-para-pequenas-construtoras)). Pix e
  boleto pela Stripe já estão no core. Pela concorrência, o português pode ser um lançamento melhor que o
  espanhol; o `/market` decide.
- **Inglês (EUA, Reino Unido, Canadá, Austrália).** O CompanyCam domina, com Fieldwire, SiteCam e Timemark
  logo atrás. Fica como expansão, com o motivo: mercado cheio e sem diferencial de idioma.

## Solução

O menor produto que resolve:

- obras divididas em cômodos ou etapas; a foto tirada pelo navegador do celular entra direto na obra certa, com
  data, hora e autor gravados pelo servidor;
- linha do tempo da obra por link, sem conta para o cliente, com logo e cores da empresa;
- relatório de antes e depois em PDF, por cômodo, para entregar a obra ou responder a uma reclamação;
- comentário por foto entre equipe e escritório.

Fica de fora: app nativo (o MVP é web no celular), orçamento, cronograma, vídeo, marcação na planta e leitura
de foto por IA. O upload usa o Cloud Storage do core; o PDF pede uma biblioteca nova, de 1 a 2 dias segundo a
[`core-stack.md`](../../.claude/core-stack.md).

## Por que agora

O cliente de reforma já espera acompanhar tudo pelo celular, como acompanha uma entrega, e reclama quando o app
da construtora não funciona: um exemplo é a reclamação sobre o app de acompanhamento de obra da Santa Ângela
([reclameaqui.com.br](https://www.reclameaqui.com.br/santa-angela-construtora/dificuldade-de-acesso-ao-aplicativo-da-construtora-para-acompanhar-obra_Hrtgg9iy0oGv0iSH/)).
Empresas de reforma no Brasil já vendem o acompanhamento pelo app como argumento de venda, caso da Blink
Reformei ([reclameaqui.com.br](https://www.reclameaqui.com.br/empresa/blink-reformei/faq/)). A empresa pequena
não tem como construir um portal próprio, e o líder da categoria cobra em dólar.

## Diferencial

Contra o WhatsApp e o Google Fotos, que guardam a foto de graça: eles não separam por obra e cômodo, não montam a
linha do tempo para o cliente com a marca da empresa e não geram o relatório datado para uma disputa. A foto
também não fica no celular do funcionário que sai da empresa.

Contra os pagos e os planos grátis, a diferença ainda é hipótese, e a triagem precisa confirmar:

- o CompanyCam já tem página compartilhada e relatórios; aqui a diferença é português e preço em moeda local
  com Pix. Em espanhol, sobra só preço, que sozinho não é diferencial;
- o Timemark tem plano grátis (100 fotos, 3 projetos) e o Business a US$ 5 a 7 por pessoa por mês, com carimbo
  de data e GPS; a diferença seria a linha do tempo por cômodo para o cliente e o relatório de antes e depois,
  se ele não tiver isso;
- o Fieldwire grátis (até 5 usuários e 3 projetos, com fotos) é feito para obra com planta e tarefa; a diferença
  seria a simplicidade para reforma e a página do cliente.

O que o produto faz e nenhum dos três foi confirmado fazer em português: linha do tempo por cômodo, com a marca
da empresa, aberta pelo cliente sem conta.

## Primeiros clientes

- **Loop do produto:** cada obra manda um link ao cliente final, que vê a marca da empresa e o rodapé do
  produto. O cliente de reforma contrata outros prestadores (eletricista, marceneiro, vidraceiro) na mesma obra,
  e cada um vê o link. É o canal principal, ainda sem taxa medida.
- **Grupos de reformistas e instaladores** no Facebook e no Instagram, nos dois idiomas, e associações de
  instaladores de energia solar.
- **Busca de cauda longa:** "relatório fotográfico de obra modelo", "informe fotográfico de obra plantilla",
  com um gerador grátis de relatório como porta de entrada. Há conteúdo de OrçaFascio, Produttivo e SafetyCulture
  nesses termos, o que mostra procura e também quem ocupa a primeira página.

## Vantagem de quem faz

Nenhuma informada no pedido. Sem acesso a uma rede de empresas de reforma ou de instaladores, a Aquisição
depende do loop do link, que precisa ser provado.

## Quem já cobra

Consulta em 2026-12-11.

| Produto | Preço | Onde não atua |
| --- | --- | --- |
| CompanyCam | Core US$ 63 por mês (anual) ou US$ 79 (mensal), 1 usuário; Crew US$ 119 a 149, 3 usuários; usuário extra US$ 29 ([superdupr.com](https://superdupr.com/blog/companycam-pricing), [capterra.com](https://www.capterra.com/p/171143/CompanyCam/pricing/)). App Store Espanha: 59,99 € a assinatura individual ([apps.apple.com/es](https://apps.apple.com/es/app/companycam/id960043499)). Sem plano grátis | Sem interface em português; cobra em dólar |
| Timemark | Grátis até 100 fotos e 3 projetos; Business US$ 5 a 7 por pessoa por mês ([apps.apple.com](https://apps.apple.com/us/app/timemark-photo-proof/id6446071834), [timemark.com](https://www.timemark.com/blog/best-companycam-alternatives)) | Mais de 20 idiomas; a triagem confere se tem página do cliente e relatório |
| SiteCam | US$ 29 por usuário por mês ([capterra.com](https://www.capterra.com/p/276689/SiteCam/)) | Só inglês nas fontes |
| Fieldwire (Hilti) | Basic grátis até 5 usuários e 3 projetos, com fotos; Pro de US$ 39 a 54 por usuário ([fieldwire.com](https://www.fieldwire.com/pricing/), [g2.com](https://www.g2.com/products/fieldwire/pricing)) | Pensado para obra com planta e tarefa |
| iNeo | 8,49 € por mês, diário de obra com relatório em PDF ([apps.apple.com/es](https://apps.apple.com/es/app/ineo-informes-diarios-de-obra/id1072145917)) | Sem página do cliente nas fontes |
| OrçaFascio Diário de Obras, Produttivo | Sem preço público ([orcafascio.com](https://www.orcafascio.com/diario-de-obras), [produttivo.com.br](https://www.produttivo.com.br/blog/o-que-e-relatorio-fotografico-e-por-que-e-importante/)) | Foco em engenharia e obra grande |

De graça: WhatsApp, pastas no Google Fotos (sugeridas por guias de reforma, como o da
[Lar Pontual](https://larpontual.com.br/portal/diario-de-obra)) e o modelo de relatório fotográfico da
[SafetyCulture](https://safetyculture.com/library/construction/relatorio-fotografico).

Há concorrente que cobra pelo mesmo problema, então a Disposição a pagar não fica limitada a 2 pela regra do
substituto grátis.

## Monetização hipotética

Assinatura mensal paga pelo dono da empresa: US$ 24 por mês para até 5 usuários (R$ 137), com obras e fotos
ilimitadas dentro de uma franquia de armazenamento. Primeiro ano: US$ 288 (R$ 1.644). Câmbio: US$ 1 = R$ 5,71 em
2026-12-09 ([brapi.dev](https://brapi.dev/news/dolar-recua-0-28-a-r-5-709-antes-de-decisoes-do-e438a3af)).

O cliente paga todo mês porque usa toda semana: cada obra nova gera fotos, link e relatório. Duas ressalvas para o
`/monetize`: com 5 pessoas, o Timemark Business custa de US$ 25 a 35 por mês, então US$ 24 não é mais barato que
ele, só que o CompanyCam; e o armazenamento de centenas de fotos por obra é custo que cresce com o uso e entra na
conta do plano.

## Avisos das lições

- **`substituto-gratis`** (as oito ideias do portfólio): o WhatsApp e o Google Fotos guardam a foto, e o
  Fieldwire e o Timemark têm plano grátis. A ideia precisa mostrar, com compradores reais ou simulados, que a
  página do cliente e o relatório por cômodo fazem o dono pagar.
- **`so-preco`** (`orcamento-por-link`, `caderneta-fiado-pix`): contra o CompanyCam em espanhol, a única
  diferença é o preço. A lição do Orçamento por Link manda conferir o plano grátis de cada concorrente antes de
  apostar num espaço livre; aqui, o Timemark custa menos por pessoa. Português e Pix são diferença real só no
  mercado em português.
- **`mercado-cheio`** (`orcamento-por-link` e outras três): em inglês há pelo menos quatro concorrentes com
  avaliações. A triagem confere quem atende em português e em espanhol com preço local.
- **`sem-canal`** (`caderneta-fiado-pix`, cuja lição diz que o extrato por link como loop era só desenho): o
  link do cliente aqui tem o mesmo risco. Precisa de um sinal de que cliente de reforma repassa o link a outro
  prestador ou de que o prestador pergunta "que app é esse".
- **`copia-facil`**: o CompanyCam pode baixar o preço ou lançar português. O que se acumula com o uso é o
  histórico de fotos de cada obra, que prende o cliente, mas não impede a cópia.
