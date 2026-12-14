---
etapa: seo
veredito: continue
data: 2026-12-14
resumo: "Aprovada: dá para chegar ao cliente sem anúncio pago por guias de conformidade (RGPD e LGPD), DPOs e diretórios. CAC máximo de US$ 85 na Espanha e US$ 73 no Brasil. Volume de busca sem fonte pública; a nota de Aquisição fica em 3."
---

# SEO: Recepção por QR

> **Etapa:** SEO (`/seo`) · **Resultado:** Aprovada · 2026-12-14
>
> Aprovada: dá para chegar ao cliente sem anúncio pago por guias de conformidade (RGPD e LGPD), DPOs e diretórios. CAC máximo de US$ 85 na Espanha e US$ 73 no Brasil. Volume de busca sem fonte pública; a nota de Aquisição fica em 3.
>
> **Próximo passo:** a Marca dá o nome e confere domínio e perfis nos dois idiomas; a landing precisa do nome para as rotas e o título.

## Posicionamento

"Registro de visitas que o seu DPO aceita": termo e aviso de dados prontos no formato do RGPD e da LGPD, exclusão automática e sem tablet. Primeiro público: escritório ou coworking de 10 a 50 pessoas na Espanha e no Brasil, que decide sozinho no cartão. Detalhes e as três versões testadas em [`founder/marketing.md`](founder/marketing.md).

## Palavras-chave

Não achei volume nem dificuldade com fonte pública gratuita para nenhum termo abaixo. A coluna "Volume" diz isso; a estimativa vem de quem aparece na primeira página nas buscas de 2026-12-14. Os termos são os do `idea.md` mais os que a pesquisa trouxe.

### Espanhol (lançamento 1: Espanha; México usa os mesmos termos)

Quem aparece hoje nas buscas por "libro de visitas digital QR registro de visitas RGPD empresa": fornecedores (Archie, Capterra España, hackceleration, Geekflare), um blog contábil sobre o antigo libro de visitas laboral ([Quipu](https://getquipu.com/blog/que-es-el-libro-de-visitas-y-como-conseguirlo/)) e uma app de loja. Em "registro de visitas RGPD", a busca devolve sobretudo páginas de administração pública (AEPD, INE, universidades) com cláusulas informativas, e nenhuma página comercial que ofereça o modelo pronto.

| Termo | Intenção | Volume (fonte) | Página |
| --- | --- | --- | --- |
| libro de visitas digital | solução | sem fonte pública; primeira página de fornecedores | home |
| control de visitantes QR / registro de visitantes con QR | solução | sem fonte pública | home |
| registro de visitas RGPD | problema | sem fonte pública; primeira página de administração pública | guia de RGPD |
| cláusula informativa visitantes RGPD / modelo hoja de registro de visitas | problema | sem fonte pública; só modelos de órgãos públicos | guia de RGPD, com modelo para baixar |
| cuánto tiempo guardar el registro de visitas | problema | sem fonte pública | guia de prazo de guarda |
| alternativa a Vizito / Vizito vs <produto> | comparação | sem fonte pública | comparação com Vizito |
| software gestión de visitantes precio | comparação | sem fonte pública; Capterra e hackceleration ocupam | preço |

### Português (lançamento 2: Brasil; Portugal usa os mesmos termos com RGPD no lugar de LGPD)

Na busca por "controle de visitantes QR code termo de confidencialidade visitante LGPD", a primeira página traz o blog e a documentação da Senior ([Senior](https://www.senior.com.br/blog/controle-de-visitantes)), páginas de órgãos públicos (Serpro, Prefeitura do Rio) e guias de condomínio. A busca não achou um modelo de termo de confidencialidade para visitante de empresa.

| Termo | Intenção | Volume (fonte) | Página |
| --- | --- | --- | --- |
| controle de visitantes QR code | solução | sem fonte pública; Senior e fornecedores de portaria | home |
| registro de visitantes empresa | solução | sem fonte pública | home |
| termo de confidencialidade visitante | problema | sem fonte pública; sem modelo comercial na primeira página | guia com modelo para baixar |
| LGPD controle de acesso visitantes | problema | sem fonte pública; Senior, Serpro | guia de LGPD |
| livro de visitas digital | solução | sem fonte pública | home |
| alternativa grátis ao caderno de visitas / planilha de visitantes | comparação | sem fonte pública | página do caderno |
| lista de evacuação quem está no prédio | problema | sem fonte pública | página de evacuação |

**Onde a página nova ranqueia primeiro.** Os termos de modelo ("hoja de registro de visitas RGPD", "termo de confidencialidade visitante") só têm páginas públicas ou de fornecedor de portaria, sem produto de empresa pequena. O Vizito não tem português e a Senior é para prédio e empresa grande, então "termo de confidencialidade visitante" não tem concorrente direto no Brasil. Na Espanha, o Vizito e o Archie ocupam os termos de solução, então o ataque é pelos termos de conformidade.

### O que cada página precisa (seo-audit e ai-seo)

- Um termo principal por página, no título e no H1, com a pergunta como H2 e a resposta na primeira frase (formato que respostas de IA citam).
- Aviso de que o modelo não é parecer jurídico e fonte (AEPD, ANPD, texto da lei) para cada afirmação.
- Dados estruturados `FAQPage` e `SoftwareApplication`; `hreflang` entre es, pt e en; páginas de México e Portugal só quando abrirem.
- Páginas de comparação com tabela, data da consulta e preço do concorrente com link.

## Páginas da landing

As rotas usam `<nome>` até a Marca definir o nome.

| Página | Rota | Termo principal | Objetivo |
| --- | --- | --- | --- |
| Home (es) | `/es` | libro de visitas digital | levar ao teste de 30 dias |
| Home (pt) | `/pt` | controle de visitantes QR code | levar ao teste de 30 dias |
| Preço | `/precio`, `/precos` | software gestión de visitantes precio | mostrar € 29 e R$ 149 e o teste sem cartão |
| Guia de RGPD com modelo | `/registro-visitas-rgpd` | registro de visitas RGPD | captar quem foi cobrado pelo DPO |
| Guia de LGPD com modelo | `/controle-visitantes-lgpd` | LGPD controle de acesso visitantes | idem, no Brasil |
| Termo de confidencialidade | `/termo-confidencialidade-visitante` | termo de confidencialidade visitante | modelo para baixar, com o produto ao lado |
| Prazo de guarda | `/cuanto-guardar-registro-visitas` | cuánto tiempo guardar registro de visitas | levar à exclusão automática |
| Comparação com o Vizito | `/vs/vizito` | alternativa a Vizito | quem já avalia o concorrente |
| Caderno e Forms | `/caderno-de-visitas` | alternativa ao caderno de visitas | quem usa substituto grátis |
| Evacuação | `/lista-evacuacao` | lista de evacuação visitantes | mostrar a lista de quem está no prédio |
| Dados e DPA | `/datos`, `/dados` | DPA visitantes | tirar a objeção de confiança (28 no painel) |

## Copy da home

### Português

- **Título:** Registro de visitas que o seu DPO aceita.
- **Subtítulo:** O visitante lê o QR, assina o termo no próprio celular e o anfitrião é avisado. Os registros se apagam no prazo que você define. Sem tablet na recepção.
- **Chamada:** Testar 30 dias, sem cartão.

### Espanhol

- **Título:** El registro de visitas que tu DPO aprobaría.
- **Subtítulo:** El visitante escanea el QR, firma el aviso en su móvil y avisamos al anfitrión. Los registros se borran solos en el plazo que elijas. Sin tablet en recepción.
- **Llamada:** Prueba 30 días, sin tarjeta.

Os textos não prometem validade jurídica da assinatura: o painel pediu um parecer por país, e ele continua pendência (`market.md`).

## CAC máximo

O valor do cliente sai da margem por sede e mês do `founder/cfo.md` (Espanha, US$ 28,29, 89%) e do `founder/cfo-br.md` (Brasil, US$ 24,30, 93%). A regra é recuperar o gasto em até 3 meses de margem, que é critério desta etapa e não vem de fonte externa, porque a retenção real é desconhecida:

| | Espanha | Brasil |
| --- | ---: | ---: |
| Margem por sede e mês | US$ 28,29 | US$ 24,30 |
| CAC máximo (3 meses) | **US$ 85** | **US$ 73** |

Os canais abaixo custam horas, não dinheiro, então o limite vale como teto de tempo: um cliente que exija mais de umas 6 horas de trabalho (a US$ 12 a hora, número de trabalho) passa do teto. Se a retenção real for menor que 3 meses, o limite cai.

## Idiomas de expansão

| Idioma | Termo principal | Quem ocupa a primeira página | Abertura |
| --- | --- | --- | --- |
| Espanhol, México | control de visitantes QR | Lobbipad, iVisitor e InstaCheckin no Capterra e GetApp México ([GetApp MX](https://www.getapp.com.mx/software/100983/ivisitor)) | reaproveita as páginas da Espanha, com o preço em pesos; sem lei levantada |
| Português, Portugal | registo de visitas RGPD | VisitLog e Lobbipad ([Capterra PT](https://www.capterra.pt/software/136157/visitlog)) | reaproveita o guia de RGPD, em português europeu ("registo") |
| Inglês | visitor management QR code | SwipedOn, Envoy, Villo, Kisi, com centenas de avaliações ([Capterra](https://www.capterra.com/p/134219/SwipedOn/)) | só o termo "visitor log GDPR template", se o guia da Espanha servir; resto fica para depois |

## Canais além do SEO

- **Espanha:** DPOs externos e consultorias de RGPD (quem faz a pergunta que dispara a compra), diretório CoworkingSpain, Capterra e GetApp em espanhol.
- **Brasil:** contabilidades e consultorias de LGPD, Capterra e GetApp em português.
- **Loop do produto:** o e-mail com a cópia do termo leva a marca ao visitante; parte trabalha em administrativo. Quem compra não vê o rodapé, então vale como reforço.
- **Coworking:** canal, não aposta; muitos usam Nexudus com visitante incluso.

## Nota de Aquisição

O critério fica em **3**, como na Triagem. A primeira página dos termos de conformidade parece fraca (sem página comercial com modelo pronto), o que apontaria 4 ou 5, mas não há volume com fonte, e fornecedores fortes ocupam os termos de solução. A nota sobe só com medida real de busca e de testes abertos. Há canal nomeado e alcançável dentro do CAC máximo, então "aquisição barata" não cai para 1.

## Decisões tomadas sem você

- **Posicionamento por conformidade em vez de preço** (política: o padrão `so-preco`).
- **CAC máximo em 3 meses de margem**, sem retenção medida: critério desta etapa.
- **Sem variante testada:** o canal orgânico passa dentro do CAC máximo, então não houve `kill` nem `pivot`.
- **Inglês só como expansão**, como em `market.md`.
- **Volume de busca "sem fonte pública"** em vez de número estimado.
