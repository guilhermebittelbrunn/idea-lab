---
id: site-profissional-pronto-gerado-a
title: Portfólio com Créditos
status: proposed
etapa: idea
veredito: continue
data: 2026-12-22
resumo: "Site gerado a partir das fotos e dos trabalhos de quem atende eventos, grátis no começo e R$ 49 por mês (US$ 8,66) no pago. O Wix já gera portfólio com IA de graça; a aposta é creditar a equipe de cada trabalho e entregar a cada um o próprio site começado."
---

# Portfólio com Créditos

> **Etapa:** Rascunhos (`/idea`) · **Resultado:** rascunho escrito, com uma pergunta de público em aberto · 2026-12-22
>
> Site gerado a partir das fotos e dos trabalhos de quem atende eventos, grátis no começo e R$ 49 por mês (US$ 8,66) no pago. O Wix já gera portfólio com IA de graça; a aposta é creditar a equipe de cada trabalho e entregar a cada um o próprio site começado.
>
> **Próximo passo:** responder com qual público a ideia começa. Depois, a Triagem confere se o profissional creditado cria o site dele e se alguém paga por isso com o Instagram de graça ao lado.

> Para fotógrafos, videomakers e maquiadoras que mostram o trabalho só no Instagram: um site pronto a partir das
> fotos e dos trabalhos feitos, em que cada trabalho credita a equipe e abre o site do próximo profissional.

"Portfólio com Créditos" é nome de trabalho. O nome visível sai da Marca (`/brand`).

## Problema

O profissional autônomo de imagem e beleza vende pelo que já fez, e o que já fez está espalhado: feed do Instagram,
pasta do Drive, galeria que o fotógrafo mandou para a noiva. Quando um cliente pede "me manda seu portfólio", ele
manda o perfil do Instagram, que mistura trabalho com vida pessoal e não separa casamento de ensaio nem diz o que
ele fez em cada foto.

Site próprio é raro: numa pesquisa do Sebrae, 64% dos pequenos negócios tinham perfil no Instagram e 10% tinham site
([Agência Sebrae](https://agenciasebrae.com.br/dados/sete-em-cada-10-pequenos-negocios-tem-perfis-nas-redes-sociais-instagram-e-a-plataforma-preferida),
19/12/2023, consulta em 2026-12-22). O número é de todos os setores, não só destes profissionais, e serve também de
alerta: parte de quem não tem site pode não sentir falta.

Há um segundo problema, que só existe em trabalho de equipe. Um casamento reúne fotógrafo, videomaker, maquiadora e
outros fornecedores, mas o crédito de cada um se perde. Um guia do Style Me Pretty diz que a equipe de beleza está
entre as mais esquecidas, porque sai antes da maior parte da cobertura
([Style Me Pretty](https://perspectives.stylemepretty.com/credit-every-vendor-including-yourself/), 04/08/2026,
consulta em 2026-12-22). A maquiadora depende da foto do fotógrafo para ter portfólio e do crédito para ser achada.

A frequência é a de cada trabalho entregue. O custo em tempo e em clientes perdidos não tem fonte neste rascunho.

## Público

O pedido cita fotografia, desenvolvimento de software, videomaker e maquiagem. Este rascunho parte do recorte
recomendado: **profissionais autônomos que atendem eventos juntos** (fotógrafo, videomaker e maquiadora), com
trabalho novo todo mês. Quem usa e quem paga é a mesma pessoa.

O motivo do recorte é o diferencial: esses profissionais trabalham no mesmo evento e podem creditar uns aos outros.
O desenvolvedor de software mostra código e produto, trabalha com outra equipe e entraria como uma segunda área,
depois. O público é a pergunta em aberto deste rascunho.

Quem visita de graça: o cliente que está escolhendo o profissional.

## Mercados-alvo

- **Português, Brasil primeiro.** O concorrente direto para fotógrafo é a Alboom, em reais. Cobrança pela Stripe, com
  cartão e Pix.
- **Inglês (EUA, Reino Unido, Canadá e Austrália).** O problema existe igual e o preço é maior, mas é onde o crédito
  entre fornecedores já tem produto: Wezoree, Pixelreel e Pic-Time (seção "Quem já cobra").
- **Espanhol (México, Espanha, Colômbia, Argentina e Chile).** O problema parece o mesmo; não encontrei concorrente
  local, e a busca feita não foi suficiente para dizer que não existe. O Pixpa já oferece o site em português e
  espanhol ([Pixpa](https://www.pixpa.com/pt/pricing), 2026-12-22), então idioma não conta como diferença.
- **Portugal** entra na expansão, com o mesmo produto do Brasil.

Nenhum mercado sai nesta etapa.

## Solução

O menor produto que resolve:

1. **Site gerado.** A pessoa informa área, cidade, serviços e contato e sobe as fotos dos trabalhos. A IA escreve a
   apresentação e o texto de cada trabalho, e ela revisa antes de publicar. O site sai num link próprio dentro do
   domínio do produto.
2. **Página por trabalho.** Tipo de evento, cidade, fotos, o que a pessoa fez e, no plano pago, vídeo incorporado por
   link do YouTube ou do Vimeo.
3. **Créditos da equipe.** Quem publica marca os outros profissionais e escolhe quais fotos cada um pode usar. O
   creditado recebe o link por `wa.me` ou e-mail, confirma a participação e, com um clique, começa o próprio site com
   aquele trabalho dentro.
4. **Contato** pelo WhatsApp do profissional, com mensagem pronta que cita o trabalho que o visitante estava vendo.
5. **Plano grátis e plano pago**, com o que cada um libera (seção "Monetização hipotética").

O **centralizador de portfólios por área**, que o pedido traz como etapa posterior, fica para depois do MVP. Um
diretório vazio não atrai cliente; os créditos confirmados é que formariam a base dele, por área e cidade.

Também fica de fora: domínio próprio, upload de vídeo (fora do core), agenda, contrato, galeria de entrega de fotos,
importação automática do Instagram e app nativo. Domínio próprio é o recurso que os concorrentes usam para cobrar;
deixá-lo de fora enfraquece o plano pago, e a Triagem precisa pesar isso.

Conta do Tamanho do MVP pela [`core-stack.md`](../../.claude/core-stack.md): perfil e serviços (1,5) + trabalhos com
fotos (1,5) + site público (1,5) + página pública do trabalho (1) + textos por IA (1,5) + créditos com convite,
confirmação e escolha de fotos (2) + limites do plano grátis (1) + vídeo por link (0,5) + e-mail de convite (0,5) +
`wa.me` (0,5) = 11,5 dias. Nota estimada 3.

## Por que agora

- Escrever o texto e montar as páginas a partir de fotos e poucas respostas ficou barato com IA. Vale para todo
  mundo: Wix e Hostinger já oferecem isso.
- O Google desligou em março de 2024 os sites gratuitos feitos pelo Perfil da Empresa
  ([Search Engine Roundtable](https://www.seroundtable.com/google-business-profiles-websites-now-shut-down-36999.html),
  2026-12-22). O motivo informado foi pouco uso, o que pesa contra a demanda por site simples.
- Contra a ideia: desde 10/07/2025, fotos e vídeos públicos de contas profissionais do Instagram podem aparecer no
  Google ([PPC Land](https://ppc.land/instagram-content-becomes-searchable-on-google-starting-july-10/), 2026-12-22).
  "O Instagram não aparece na busca" deixou de ser argumento para ter site.

## Diferencial

**Gerar o site com IA não é diferencial.** O Wix diz que criar e publicar um portfólio com o gerador de IA dele é
grátis, a partir das imagens e dos vídeos enviados, organizados em categorias
([Wix](https://www.wix.com/portfolio-website/ai-portfolio-generator), lido pelo resultado da busca em 2026-12-22; a
página não abriu inteira). Sozinha, essa parte cai no padrão `substituto-gratis`.

A aposta está no crédito que vira site:

- **Contra Wix, Hostinger, Pixieset e Alboom:** eles montam o site de uma pessoa de cada vez. Aqui, um trabalho
  publicado pelo fotógrafo já chega pronto ao portfólio da maquiadora e do videomaker, com a foto liberada por quem
  a fez.
- **Contra o Instagram:** marcar os colegas numa publicação já é possível e grátis. O que falta ali é a
  participação confirmada, a organização por tipo de trabalho e a página que cada creditado leva para o próprio site.
- **Contra o Behance:** ele tem créditos e convite por e-mail, mas o projeto não entra no perfil de quem foi só
  creditado, e o coautor precisa ter conta
  ([Behance](https://help.behance.net/hc/en-us/articles/204483494-Guide-Co-owning-And-Crediting), lido pelo resultado
  da busca em 2026-12-22; a página recusou a leitura direta).
- **Contra Pic-Time, Pixieset e Pixelreel:** o fotógrafo já envia galerias aos fornecedores por eles, e o Pixelreel
  credita e avisa cada um. Nas páginas lidas, nenhum diz que o fornecedor ganha um portfólio público com isso.

O que ainda não está provado: que o fotógrafo se dê ao trabalho de creditar num produto novo, que o creditado crie o
site e que esse seja o motivo de pagar. Um concorrente com base instalada, como o Pic-Time, poderia copiar em semanas.

## Primeiros clientes

- **Loop do produto:** cada trabalho publicado convida os outros profissionais do evento, que são o mesmo público. Num
  casamento publicado pelo Wezoree, a lista da equipe tinha cerca de 20 créditos
  ([Wezoree](https://wezoree.com/real-weddings/from-an-italian-garden-to-an-80s-nightclub-derev-rudi-s-wedding-at-four-seasons-hotel-bosphorus-1797/),
  2026-12-22). É um evento de luxo; o casamento comum tem menos gente. A taxa de aceite do convite é hipótese.
- **Começo por uma cidade:** abordar fotógrafos de casamento, que têm as fotos e conhecem a equipe, e oferecer a
  montagem dos três primeiros trabalhos. Os demais fornecedores chegam pelos convites.
- **Busca por ofício:** "portfólio de maquiadora" e "site para videomaker", com página por área. O Format e o Pixpa já
  têm páginas em português para maquiadores, então a primeira página não está vazia.

## Vantagem de quem faz

Nenhuma informada. O pedido não cita acesso a fotógrafos, maquiadoras ou organizadores de eventos. Um grupo de
fornecedores que já trabalhe junto numa cidade mudaria a nota de Aquisição barata, e dá para verificar com nomes.

## Quem já cobra

Consultas em 2026-12-22. Câmbio: US$ 1 = R$ 5,66 no fechamento de 22/12/2026
([Bonito Informa](https://www.bonitoinforma.com.br/economia/cotacao-do-dia-dolar-fecha-em-queda-a-r-5-66/1010389/)).

| Produto | Preço | O que faz | Onde não atua |
| --- | --- | --- | --- |
| [Alboom Prosite](https://suporte.alboom.com.br/hc/pt-br/articles/115003191111-Alboom-Prosite-Planos-e-Valores) (tabela de 05/03/2025) | Grátis; R$ 49/mês (US$ 8,66); R$ 69/mês (US$ 12,19) | Site para fotógrafo, em português | Voltado à fotografia; crédito de equipe não aparece na página lida |
| [Pixieset Website](https://pixieset.com/pricing-website/) | Grátis (15 páginas, 100 fotos); US$ 15/mês ou US$ 12 no anual; US$ 24/mês ou US$ 18 no anual | Site de fotógrafo; texto por IA no Pro | O fornecedor recebe galeria privada, não site |
| [Pixpa](https://www.pixpa.com/pt/pricing) | US$ 5,40 a US$ 15/mês no anual; sem plano grátis | Portfólio para criativos, com site em português e espanhol | Crédito de equipe não aparece na página lida |
| [Hostinger](https://www.hostinger.com/br/portfolio-online) | R$ 10,99/mês (US$ 1,94) em 48 meses; renova a R$ 38,99 (US$ 6,89) | Portfólio criado por IA, com domínio | Produto genérico |
| [UniLink](https://unil.ink/pricing) | Grátis; US$ 5 e US$ 10/mês; vitalício US$ 100 | Página com portfólio, avaliações e agendamento para maquiadores, em português | Crédito de equipe não aparece na página lida |
| [Pixelreel](https://pixelreel.io/photographers) | US$ 19 por galeria; US$ 25 e US$ 45/mês em promoção | Entrega de fotos com crédito e aviso automático a cada fornecedor | Portfólio do fornecedor não aparece na página lida |
| [Wezoree](https://wezoree.com/) | Assinatura por região e categoria; valor não publicado | Diretório de casamentos com a equipe creditada em cada história | Interface em inglês |

Do lado do diretório, também há quem pague e reclame. Um DJ português relatou plano de € 4.000 por ano no
Casamentos.pt, com 910 visualizações e um contrato novo
([Portal da Queixa](https://portaldaqueixa.com/brands/casamentospt/complaints/casamentospt-pratica-comercial-abusiva-e-impedimento-de-downgrade-dj-trief-151345026),
03/03/2026). É o relato de um cliente, não um preço de tabela, e se refere a receber pedidos de casais, não a ter site.

**De graça:** o Instagram, o gerador de portfólio do Wix, o plano grátis do Pixieset, da Alboom e do UniLink, e o
perfil do Behance.

## Monetização hipotética

Paga o próprio profissional, por assinatura:

- **Grátis:** site com até 3 trabalhos, 10 fotos em cada, créditos ilimitados e a marca do produto no rodapé. O
  crédito fica sempre grátis, porque é ele que traz gente nova.
- **Pago:** R$ 49 por mês (US$ 8,66) no Brasil e US$ 12 por mês em inglês, com trabalhos ilimitados, mais fotos, vídeo
  por link, sem a marca no rodapé e com as visitas de cada trabalho.

Em 12 meses, são R$ 588 (US$ 104) por cliente no Brasil e US$ 144 em inglês, se a pessoa ficar o ano inteiro; não há
dado de cancelamento. O preço acompanha o da Alboom de propósito, porque cobrar menos não seria motivo de troca. O
diretório pago por área só viraria receita depois. O `/monetize` valida.

## Avisos das lições

Das 21 ideias já registradas, nenhuma passou, e o substituto grátis aparece em todas.

- **`substituto-gratis`** (Orçamento por Link, Certificados Verificáveis, Obra em Fotos): o plano grátis de um
  concorrente já entregava o núcleo. Aqui, isso vale para o site por IA. Para ter outro resultado, a Triagem precisa
  de sinal de que alguém paga pelo portfólio alimentado por créditos. Sem ele, Disposição a pagar fica em 2 no máximo.
- **`mercado-cheio` e `copia-facil`** (Roteiro Musical, Frota em Dia): há muitos construtores de site, e o crédito é
  uma função que o Pic-Time ou o Pixelreel podem estender. O que se acumularia é a rede de trabalhos confirmados por
  mais de uma pessoa, e ela só existe com uso concentrado numa cidade.
- **Loop recusado** (Roteiro Musical): 6 de 20 compradores simulados rejeitaram a marca de outro app no link enviado
  ao cliente. Aqui o convite vai a colegas, não ao cliente final, mas a marca no rodapé do plano grátis pode ter a
  mesma objeção.
- **`sem-canal`** (Lance Certo, Lista do Buffet): sem acesso a profissionais do ramo, o canal é hipótese. Três
  fornecedores com nome, que já trabalhem juntos, valem mais que uma estimativa.
- **Autônomo com poucos clientes** (Aulas em Pacote): quem faz poucos trabalhos cabe no plano grátis e não paga. O
  corte de 3 trabalhos precisa ser conferido com quem usa.

As ideias mais próximas no portfólio são Obra em Fotos (registro de obra para o cliente, sem portfólio) e a versão
para fotógrafo de Orçamento por Link (proposta e contrato). Nenhuma tratava de divulgar trabalhos nem de créditos.

## Perguntas em aberto

- **Com qual público a ideia começa?** O pedido cita áreas muito diferentes. A recomendação é começar por quem atende
  eventos (fotógrafo, videomaker e maquiadora). Dependem da resposta: Público, Diferencial, Primeiros clientes e Quem
  já cobra. Com todas as áreas desde o início, ou só com fotógrafos, o crédito entre colegas perde força e o
  diferencial precisa ser reescrito.
