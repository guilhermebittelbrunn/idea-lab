---
id: site-profissional-pronto-gerado-a
title: Portfólio com Créditos
status: proposed
etapa: idea
veredito: continue
data: 2026-12-22
resumo: "Site gerado para profissionais de qualquer área, grátis no começo e R$ 49 por mês (US$ 8,66) no pago. O Wix já gera portfólio com IA de graça e o WhoDid já confirma trabalhos com o cliente; a aposta é a confirmação valer no site de todos que participaram."
---

# Portfólio com Créditos

> **Etapa:** Rascunhos (`/idea`) · **Resultado:** rascunho completo, para todas as áreas desde o início · 2026-12-22
>
> Site gerado para profissionais de qualquer área, grátis no começo e R$ 49 por mês (US$ 8,66) no pago. O Wix já gera portfólio com IA de graça e o WhoDid já confirma trabalhos com o cliente; a aposta é a confirmação valer no site de todos que participaram.
>
> **Próximo passo:** a Triagem confere se alguém paga por um portfólio confirmado, com Wix, GitHub e Instagram de graça ao lado, e se dá para achar os primeiros clientes sem escolher uma área.

> Para o profissional autônomo que vende pelo que já fez, de fotografia a software: um site pronto a partir dos
> trabalhos dele, em que o cliente e os colegas confirmam cada trabalho e a confirmação vale no site de todos.

"Portfólio com Créditos" é nome de trabalho. O nome visível sai da Marca (`/brand`).

## Problema

Quem trabalha por conta própria vende pelo que já fez, e o que já fez está espalhado. O fotógrafo e a maquiadora têm
o feed do Instagram e a pasta do Drive. O videomaker tem links do YouTube. O desenvolvedor tem repositórios que o
cliente não sabe ler e sistemas que ficam atrás de login. Quando alguém pede "me manda seu portfólio", cada um manda
um link que não diz o que a pessoa fez em cada trabalho.

Site próprio é raro: numa pesquisa do Sebrae, 64% dos pequenos negócios tinham perfil no Instagram e 10% tinham site
([Agência Sebrae](https://agenciasebrae.com.br/dados/sete-em-cada-10-pequenos-negocios-tem-perfis-nas-redes-sociais-instagram-e-a-plataforma-preferida),
19/12/2023, consulta em 2026-12-22). O número é de pequenos negócios de todos os setores e serve também de alerta:
parte de quem não tem site pode não sentir falta.

Há um segundo problema, comum a todas as áreas: quem visita não tem como saber se o trabalho é mesmo daquela pessoa.
Um site feito por ela só traz a palavra dela. Em trabalho de equipe, o crédito também se perde. Um guia do Style Me
Pretty diz que a equipe de beleza está entre as mais esquecidas nos créditos de casamento, porque sai antes da maior
parte da cobertura
([Style Me Pretty](https://perspectives.stylemepretty.com/credit-every-vendor-including-yourself/), 04/08/2026,
consulta em 2026-12-22).

A dor aparece a cada pedido de portfólio. Não encontrei fonte para o tempo gasto nem para os clientes perdidos.

## Público

**Profissionais autônomos de qualquer área que mostram trabalhos prontos para conseguir cliente**, desde o primeiro
dia: fotografia, desenvolvimento de software, vídeo, maquiagem, design e outras. Quem usa e quem paga é a mesma
pessoa. A escolha por todas as áreas veio de quem acompanha o card; o rascunho anterior recomendava começar por
profissionais de eventos.

O que essas áreas têm em comum é a unidade do portfólio: um trabalho feito para alguém, às vezes com mais gente. O que
muda é a prova. Fotógrafo e maquiadora mostram fotos, o videomaker mostra vídeo e o desenvolvedor mostra telas, link
do produto e repositório.

O custo da escolha é a comparação: cada área mede o produto pela ferramenta dela. O fotógrafo olha para a Alboom e
para o Pixieset, e o desenvolvedor, para o GitHub, que é grátis.

Fica de fora quem procura emprego fixo, atendido por currículo e LinkedIn. Quem visita de graça é o cliente que está
escolhendo o profissional.

## Mercados-alvo

- **Português, Brasil primeiro.** Não encontrei concorrente em português que confirme o trabalho com o cliente. Para o
  site em si há Alboom, Hostinger e Wix. Cobrança pela Stripe, com cartão e Pix.
- **Inglês (EUA, Reino Unido, Canadá e Austrália).** O problema existe igual e o preço é maior, mas é onde estão os
  concorrentes mais parecidos: WhoDid, Fueler, Contra e Behance (seção "Quem já cobra").
- **Espanhol (México, Espanha, Colômbia, Argentina e Chile).** Não encontrei concorrente local, e a busca feita não
  basta para dizer que não existe.
- **Portugal** entra na expansão, com o mesmo produto do Brasil.

Idioma sozinho não segura a diferença: o Journo Portfolio e o Pixpa já têm site em português e espanhol. Nenhum mercado
sai nesta etapa.

## Solução

O menor produto que resolve:

1. **Site gerado.** A pessoa informa área, cidade, serviços e contato e cadastra os trabalhos. A IA escreve a
   apresentação e o texto de cada trabalho, e ela revisa antes de publicar. O site sai num link próprio dentro do
   domínio do produto.
2. **Página por trabalho, com a prova de cada área.** Fotos para todos; link do produto e do repositório para software;
   no plano pago, vídeo incorporado do YouTube ou do Vimeo. A área define quais campos aparecem e a ordem deles, sobre
   um modelo só.
3. **Trabalho confirmado.** A pessoa manda um link ao cliente ou aos colegas, por `wa.me` ou e-mail. Quem recebe
   confirma sem criar conta e, se quiser, deixa uma frase. O site mostra "confirmado por" só com a autorização de quem
   confirmou.
4. **O trabalho vai para o site do colega.** Quem participou e confirmou começa o próprio site com aquele trabalho
   dentro, com as imagens que o autor liberou.
5. **Contato** pelo WhatsApp do profissional, com mensagem pronta que cita o trabalho que o visitante estava vendo.
6. **Plano grátis e plano pago**, com o que cada um libera (seção "Monetização hipotética").

O **centralizador de portfólios por área**, que o pedido traz como etapa posterior, fica para depois do MVP. Começar
com todas as áreas já separa os perfis por área e cidade, mas um diretório com poucos perfis em cada área não atrai
cliente.

Também fica de fora: domínio próprio, upload de vídeo (fora do core), importação automática do GitHub e do Instagram,
agenda, contrato, galeria de entrega de fotos e app nativo. Domínio próprio é um recurso que os concorrentes usam para
cobrar (Fueler, Contra e Journo Portfolio); sem ele o plano pago fica mais fraco, e a Triagem precisa pesar
isso.

Conta do Tamanho do MVP pela [`core-stack.md`](../../.claude/core-stack.md): perfil e serviços (1,5) + trabalhos com
fotos (1,5) + campos e links por área (1) + site público (1,5) + página pública do trabalho (1) + textos por IA (1,5) +
confirmação e créditos, com convite e escolha de imagens (2) + frase do cliente com autorização (0,5) + limites do plano
grátis (1) + vídeo por link (0,5) + e-mail de convite (0,5) + `wa.me` (0,5) = 13 dias. Nota estimada 3, com 2 dias de
folga. Se cada área exigir um site com cara própria, a conta passa de 15 dias.

## Por que agora

- Escrever o texto e montar as páginas a partir de fotos e poucas respostas ficou barato com IA. Vale para todo
  mundo: Wix e Hostinger já oferecem isso.
- Dois serviços de perfil profissional para várias áreas fecharam em 2025. O Read.cv foi comprado pela Perplexity e deu
  prazo até meados de maio para exportar os perfis
  ([Fueler](https://fueler.io/blog/fueler-the-best-alternative-to-readcv-portfolio), concorrente, 2026-12-22). O Polywork
  parou em janeiro ([DEV Community](https://dev.to/n4ze3m/top-polywork-alternatives-in-2025-51n6), post promocional,
  2026-12-22). Isso deixa gente sem perfil, mas também sugere que o modelo é difícil de sustentar.
- Contra a ideia: o Google desligou em março de 2024 os sites gratuitos do Perfil da Empresa, por pouco uso
  ([Search Engine Roundtable](https://www.seroundtable.com/google-business-profiles-websites-now-shut-down-36999.html),
  2026-12-22).
- Contra a ideia: desde 10/07/2025, fotos e vídeos públicos de contas profissionais do Instagram podem aparecer no
  Google ([PPC Land](https://ppc.land/instagram-content-becomes-searchable-on-google-starting-july-10/), 2026-12-22).

## Diferencial

**Gerar o site com IA não é diferencial.** O Wix diz que criar e publicar um portfólio com o gerador de IA dele é
grátis, a partir das imagens e dos vídeos enviados
([Wix](https://www.wix.com/portfolio-website/ai-portfolio-generator), lido pelo resultado da busca em 2026-12-22; a
página não abriu inteira). Para software, o GitFolio monta de graça o portfólio a partir do GitHub.

**Confirmar com o cliente, sozinho, também não é.** O WhoDid manda um convite por e-mail para o cliente confirmar o
projeto e deixar um depoimento, inclusive no plano grátis de até 3 projetos.

A aposta é a combinação que não encontrei em nenhum dos dois lados: **uma confirmação só, do cliente ou de um colega,
que vale no site de todos que participaram.**

- **Contra Wix, Hostinger, Alboom, Pixieset e GitFolio:** eles montam o site de uma pessoa de cada vez, com a palavra
  dela. Aqui o trabalho traz quem confirmou e chega pronto ao site do colega.
- **Contra o WhoDid:** ele confirma só com o cliente, em inglês, e as categorias são web, apps, design, marketing e
  texto. Fotografia, vídeo e maquiagem não aparecem nas páginas lidas, nem crédito a colegas.
- **Contra o Fueler:** ele diz que colaboradores se ligam a um mesmo estudo de caso, mas a página de preços não cita
  isso nem explica como alguém confirma um trabalho. O texto do site é em inglês e o preço, em rúpias.
- **Contra o Behance:** ele tem créditos e convite por e-mail, mas o projeto não entra no perfil de quem foi só
  creditado, e o coautor precisa ter conta
  ([Behance](https://help.behance.net/hc/en-us/articles/204483494-Guide-Co-owning-And-Crediting), lido pelo resultado
  da busca em 2026-12-22; a página recusou a leitura direta).

Com todas as áreas, o crédito entre colegas perde força: o desenvolvedor que trabalha sozinho não tem colega a
creditar, e para ele resta a confirmação do cliente, que o WhoDid já faz. Também não está provado que o cliente
responda ao pedido, que o visitante dê valor ao "confirmado por" ou que isso leve alguém a pagar. Qualquer concorrente
com base instalada copia a função em semanas.

## Primeiros clientes

O produto abre para todas as áreas, mas a divulgação precisa começar por algum lugar. As hipóteses, na ordem:

- **Trabalhos que misturam áreas:** o lançamento de um negócio pequeno pode reunir quem fez o site, as fotos e o vídeo.
  Um trabalho desses, publicado com créditos, convida três profissões de uma vez. A abordagem é direta, a quem já fez
  esse tipo de projeto, com a montagem dos três primeiros trabalhos.
- **Loop do produto:** cada pedido de confirmação leva o produto a um cliente ou a um colega. O colega é público; o
  cliente quase nunca é. A taxa de resposta é hipótese.
- **Comunidades de cada área:** TabNews para software e grupos de fotógrafos, videomakers e maquiadoras. São canais
  separados, com mensagem própria, e o trabalho de divulgação cresce a cada área.
- **Busca por ofício:** "portfólio de maquiadora", "portfólio de desenvolvedor", uma página por área. A primeira página
  já tem Wix, Hostinger, HostGator e GoDaddy para desenvolvedor, e Format e Pixpa para maquiadores.

## Vantagem de quem faz

Nenhuma informada. O pedido não cita acesso a profissionais de nenhuma das áreas. Dez autônomos com nome, de duas áreas
que já trabalhem juntas, mudariam a nota de Aquisição barata, e dá para verificar.

## Quem já cobra

Consultas em 2026-12-22. Câmbio: US$ 1 = R$ 5,66 no fechamento de 22/12/2026
([Bonito Informa](https://www.bonitoinforma.com.br/economia/cotacao-do-dia-dolar-fecha-em-queda-a-r-5-66/1010389/)).
Rúpia a 95,89 por dólar, o último valor encontrado
([Deccan Herald](https://www.deccanherald.com/business/rupee-closes-unchanged-at-9589-against-us-dollar-4150798),
18/09/2026).

**Para várias áreas:**

| Produto | Preço | O que faz | Onde não atua |
| --- | --- | --- | --- |
| [WhoDid](https://www.whodid.com/pricing) | Grátis (3 projetos); US$ 29/mês ou US$ 278/ano | Portfólio com [confirmação e depoimento do cliente](https://www.whodid.com/how-it-works) | Só inglês nas páginas lidas; sem crédito a colegas; o site tem imagens provisórias, e não dá para saber se há clientes |
| [Fueler](https://fueler.io/pricing) | Grátis; ₹ 999/ano mais imposto (cerca de US$ 10) | Portfólio de trabalhos para conteúdo, marketing, design, vídeo e software | Só inglês nas páginas lidas; fotografia e maquiagem não aparecem |
| [Contra](https://contra.com/features/get-discovered) | Grátis; US$ 29/mês | Portfólio, propostas e pagamento; pedido de recomendação a clientes antigos | Português, espanhol e crédito a colegas não aparecem nas páginas lidas |
| [Journo Portfolio](https://www.journoportfolio.com/pricing) | Grátis só para montar; US$ 9, US$ 12 e US$ 18/mês | Portfólio para redatores, fotógrafos, designers, vídeo e maquiagem, com site em português e espanhol | Confirmação de trabalho não aparece; software não está na lista de áreas |
| [Behance Pro](https://help.behance.net/hc/en-us/articles/23707029830043-Behance-Pro-Overview) (lido pelo resultado da busca) | US$ 9,99/mês no compromisso anual | Rede de portfólios criativos, com site próprio no plano pago | Voltado a áreas criativas |
| [Hostinger](https://www.hostinger.com/br/portfolio-online) | R$ 10,99/mês (US$ 1,94) em 48 meses; renova a R$ 38,99 (US$ 6,89) | Portfólio criado por IA, com domínio | Produto genérico |

**Para uma área:**

| Produto | Preço | Área |
| --- | --- | --- |
| [Alboom Prosite](https://suporte.alboom.com.br/hc/pt-br/articles/115003191111-Alboom-Prosite-Planos-e-Valores) (tabela de 05/03/2025) | Grátis; R$ 49/mês (US$ 8,66); R$ 69/mês (US$ 12,19) | Fotografia, em português |
| [Pixieset Website](https://pixieset.com/pricing-website/) | Grátis (15 páginas, 100 fotos); US$ 15 e US$ 24/mês | Fotografia |
| [Pixpa](https://www.pixpa.com/pt/pricing) | US$ 5,40 a US$ 15/mês no anual | Áreas criativas, em português e espanhol |
| [GitFolio](https://community.vercel.com/t/gitfolio-github-to-portfolio-in-seconds/37367) (post do criador, 31/03/2026) | Grátis; ₹ 499 a ₹ 799 por modelo, uma vez (US$ 5 a US$ 8) | Software, a partir do GitHub |
| [UniLink](https://unil.ink/pricing) | Grátis; US$ 5 e US$ 10/mês | Maquiagem e outros serviços, em português |
| [Pixelreel](https://pixelreel.io/photographers) | US$ 19 por galeria; US$ 25 e US$ 45/mês em promoção | Fotografia de eventos, com crédito e aviso aos fornecedores |

**De graça:** o gerador de portfólio do Wix, o GitHub, o Instagram, o perfil do Behance e os planos grátis da tabela. A
confirmação do cliente também sai de graça no WhoDid, até 3 projetos.

Não encontrei nesta etapa clientes reclamando da falta de confirmação ou de crédito. Os concorrentes provam que há
quem cobre por portfólio, e não que alguém pague pela confirmação.

## Monetização hipotética

Paga o próprio profissional, por assinatura, com o mesmo preço para todas as áreas:

- **Grátis:** site com até 3 trabalhos, 10 fotos em cada, pedidos de confirmação ilimitados e a marca do produto no
  rodapé. Confirmar e creditar ficam sempre grátis, porque é isso que traz gente nova.
- **Pago:** R$ 49 por mês (US$ 8,66) no Brasil e US$ 12 por mês em inglês, com trabalhos ilimitados, mais fotos, vídeo
  por link, sem a marca no rodapé e com as visitas de cada trabalho.

Em 12 meses, são R$ 588 (US$ 104) por cliente no Brasil e US$ 144 em inglês, se a pessoa ficar o ano inteiro; não há
dado de cancelamento. O risco é a pessoa assinar para montar o site e cancelar quando ele estiver pronto.

O preço fica na faixa da Alboom e do Journo Portfolio de propósito, porque cobrar menos não seria motivo de troca. O
desenvolvedor é o caso mais difícil: o GitHub e o GitFolio atendem de graça, e o Fueler custa cerca de US$ 10 por ano.
O diretório pago por área só viraria receita depois. O `/monetize` valida.

## Avisos das lições

Das 21 ideias já registradas, nenhuma passou, e o substituto grátis aparece em todas.

- **`substituto-gratis`** (Orçamento por Link, Certificados Verificáveis, Obra em Fotos): o plano grátis de um
  concorrente já entregava o núcleo. Aqui isso vale para o site por IA e, até 3 projetos, para a confirmação do cliente.
  Para ter outro resultado, a Triagem precisa de sinal de que alguém paga pelo trabalho confirmado. Sem ele, Disposição
  a pagar fica em 2 no máximo.
- **`mercado-cheio` e `copia-facil`** (Roteiro Musical, Frota em Dia): abrir para todas as áreas soma os concorrentes de
  cada uma. O que se acumularia é a rede de trabalhos confirmados por mais de uma pessoa, e ela demora mais a se formar
  com o uso espalhado por várias profissões.
- **`sem-canal`** (Lance Certo, Lista do Buffet): sem uma área definida, não há uma comunidade única para abordar. É o
  aviso que a escolha do público mais agravou.
- **Loop recusado** (Roteiro Musical): 6 de 20 compradores simulados rejeitaram a marca de outro app no link enviado ao
  cliente. Aqui o pedido de confirmação vai justamente ao cliente, então a objeção vale direto.
- **`confianca`** (Vencimentos de SST, Inventário em Ordem): o cliente recebe um pedido de uma marca que não conhece. A
  confirmação precisa funcionar sem conta e pedir só o necessário.
- **Autônomo com poucos clientes** (Aulas em Pacote): quem faz poucos trabalhos cabe no plano grátis e não paga. O
  corte de 3 trabalhos precisa ser conferido em cada área.

As ideias mais próximas no portfólio são Obra em Fotos (registro de obra para o cliente, sem portfólio) e a versão
para fotógrafo de Orçamento por Link (proposta e contrato). Nenhuma tratava de divulgar trabalhos nem de confirmá-los.

**Versão alternativa já pensada:** o recorte por profissionais de eventos (fotógrafo, videomaker e maquiadora), do
rascunho anterior. Ali os colegas trabalham juntos e o crédito circula mais. A Triagem pode testá-lo como versão
alternativa se a ideia para todas as áreas não passar.
