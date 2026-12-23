---
etapa: triage
veredito: kill
nota: 23
data: 2026-12-22
motivo: "nota 23 de 35 (mínimo 25): série, prévia, vídeo e português já existem em concorrentes baratos, o Gemini faz o livro de graça, 1 de 20 compradores simulados pagaria e nenhuma versão alternativa passa de 23"
resumo: "Reprovada: nota 23 de 35 (mínimo 25). Série, prévia, vídeo e português já são vendidos por concorrentes, o Gemini faz o livro de graça e só 1 de 20 compradores simulados pagaria."
---

# Triagem: Herói da Vez

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-22
>
> Reprovada: nota 23 de 35 (mínimo 25). Série, prévia, vídeo e português já são vendidos por concorrentes, o Gemini faz
> o livro de graça e só 1 de 20 compradores simulados pagaria.
>
> **Próximo passo:** o board decide entre descartar, ajustar a ideia e triar de novo (recomendado) ou seguir mesmo
> assim.

## Resultado

**Reprovada: nota 23 de 35 (mínimo 25).** Faltaram 2 pontos, sobretudo em Tamanho do MVP (2), porque o vídeo está fora
do que o core entrega, e em Disposição a pagar e Aquisição (3), porque o que a ideia chamava de diferença já é vendido e
não há canal comprovado. A checagem da Triagem passa nos quatro itens: o que reprova é a nota.

## Notas por critério

| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 4 | [Wonderbly com 93.846 avaliações](https://www.trustpilot.com/review/wonderbly.com) (livro impresso); [Protagonizei declara 1.247](https://protagonizei.com/); [Fable tem 63](https://apps.apple.com/us/app/-/id6497625686) no formato com vídeo. Sem volume de busca público. Consultas em 2026-12-22 | volume de busca com fonte para os momentos, ou milhares de avaliações de um produto digital |
| Disposição a pagar | 3 | vários concorrentes cobram. Contra o [Gemini](https://support.google.com/gemini/answer/16434396), sobram o vídeo pronto, a continuidade e não escrever comandos, sem prova de que alguém pague por isso. No painel, 4 citaram preço ou IA grátis como razão principal | pré-venda, ou teste cego em que pais prefiram este resultado ao do Gemini |
| Aquisição barata | 3 | o link para a família é um canal, mas quem recebe não é o comprador do MVP. A busca por momento tem PDFs grátis de [hospitais](https://www.nationwidechildrens.org/-/media/nch/specialties/dentistry/w730703-dental-social-story.pdf) e, em português, editoras e universidades. Sem parceiro | um perfil, escola ou autor com acordo de divulgação; dado de que o link traz compradores |
| Tamanho do MVP | 2 | 15 dias pela [`core-stack.md`](../../.claude/core-stack.md): perfil e consentimento 1,5, texto e filtro 1,5, ilustrações 2, fila 2, narração 1,5, leitura 1,5, PDF 1,5, vídeo 2,5, exclusão da foto 0,5, e-mail 0,5. Vídeo é item fora do core, contornável com imagens paradas | página que toca a narração, sem arquivo de vídeo (12,5 dias, nota 3), ao custo de perder a diferença para o Gemini |
| Encaixe no portfólio | 4 | stack e idiomas do core, cobrança pela Stripe; não há app no ar no mesmo mercado | um app do portfólio com o mesmo público |
| Potencial de receita | 3 | melhor mercado: EUA, US$ 59 por ano na série (cerca de R$ 334, a R$ 5,66, [PTAX de 2026-12-22](https://www.piranot.com.br/2026/12/22/noticias/economia/dolar-ptax-fecha-em-r-56635-nesta-terca-feira-22-12-2026-veja-a/)); no Brasil, R$ 199 (US$ 35). Só avulsa fica em US$ 10 ou menos. A [CuentosIA cobra US$ 42 por ano](https://cuentosia.ai/en/usa/pricing) pela série | dado de renovação, ou um produto de valor maior que a família compre junto |
| Operação enxuta | 4 | fluxo automático, texto revisado pelo próprio responsável. Com 100 clientes, estimamos 1 a 2 horas por semana de suporte: personagem que não parece, reembolso e pedido de exclusão | refazer o personagem sem limite manual e reembolso automático |
| **Total** | **23/35** | | |

## Checagem da Triagem

- [x] Conselho: a maioria não disse "não investiria": 2 investiriam com condições, 1 não investiria; média 4,3.
- [x] Concorrente cobrando ou demanda de busca: [KidBook](https://kidbook.online/en), [CuentosIA](https://cuentosia.ai/pt)
  e outros.
- [x] MVP cabe no core em até 3 semanas: 15 dias, no limite, com o vídeo montado a partir das ilustrações.
- [x] Área regulada: permitido com condições (fornecedor de IA que aceite o uso, consentimento do responsável, sem
  promessa terapêutica).

## Área regulada

Produto para crianças e dado de menores. Consultas em 2026-12-22.

**Fornecedores de imagem e texto**

- [API do Gemini](https://aistudio.google.com/docs/terms) (vigente desde 2026-03-23): proíbe apps dirigidos a menores de
  18 anos ou que eles provavelmente acessem. A criança assiste à história, então não contamos com ela.
- [API da Black Forest Labs (FLUX)](https://bfl.ai/legal/developer-terms-of-service) (revista em 2026-08-04): proíbe
  enviar imagens ou dados pessoais de menores de 18 anos. Fora.
- [OpenAI](https://developers.openai.com/api/docs/guides/safety-checks/under-18-api-guidance): dado pessoal de menor de
  13 anos só com retenção zero, que [depende de aprovação prévia](https://developers.openai.com/api/docs/guides/your-data).
- [fal](https://fal.ai/terms) (2026-09-08): exige 18 anos do cliente e dos usuários finais; não achamos cláusula sobre
  fotos de crianças. O modelo hospedado pode ter termo próprio, que precisa ser conferido.
- [Replicate](https://replicate.com/terms) (2026-04-01): exige os consentimentos necessários; lemos só parte do texto.

Há caminho, mas é preciso confirmar o fornecedor por escrito antes de construir.

**Dados**

- Brasil: a LGPD, art. 14, pede consentimento específico e em destaque de um dos pais ou responsável, no melhor interesse
  da criança ([texto comentado](https://www.aurum.com.br/blog/lgpd-comentada/art-14-lgpd/)). O
  [ECA Digital](https://www.dataprivacybr.org/a-quem-se-aplica-o-eca-digital-os-avancos-do-novo-guia-orientativo-da-anpd/)
  alcança serviços de acesso provável por crianças.
- EUA: a [FAQ da FTC](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions) (A.8)
  diz que a COPPA vale para dado coletado da própria criança. Aqui quem envia é o responsável, e a criança não pode ter
  conta nem enviar nada. A regra mudou em 2025; reconferir.
- Europa: quando a base é o consentimento, o dado de criança precisa do aval de quem tem a responsabilidade parental
  ([resumo por país](https://childreninthedigitalworld.twobirds.com/home/spain)). Conferir de novo no `/market` se
  Espanha ou Portugal entrarem no lançamento.

**Não pode prometer** efeito terapêutico, de aprendizagem ou de superação de medo, nem "desenho animado".

**O MVP precisa ter** consentimento em destaque antes do envio, opção sem foto, exclusão da foto após aprovar o
personagem, filtro que barre imagem imprópria, link privado que o responsável possa desligar e nenhuma conta para a
criança.

## Conselho

Dois investiriam com condições e um não investiria. Mais de um membro apontou: falta de diferença para o grátis e o
barato, falta de canal para os primeiros 100 pagantes, risco de a criança não se reconhecer e a confiança para mandar a
foto. Ver [`founder/board.md`](founder/board.md).

## Concorrentes

Pelo menos dez produtos vendem a mesma coisa, de US$ 3,99 a R$ 249,90 (impresso). A série, que o rascunho tratava como
diferença, a [CuentosIA](https://cuentosia.ai/pt) já vende em português (clube mensal, US$ 42 por ano), além de
[Adventures Of](https://theadventureof.com/) em inglês. A prévia grátis existe na
[KidTeller](https://kidteller.com/) e na [ToonyStory](https://toonystory.com/es). As reclamações achadas são de atraso
no impresso e de semelhança. Ver [`founder/competitors.md`](founder/competitors.md).

## Mercados

| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | pt | Protagonizei, Era Uma Vez Eu, Dentro da História, CuentosIA | R$ 31 a R$ 49,99 digital (US$ 5,50 a 9) | 1.247 avaliações declaradas | [Protagonizei](https://protagonizei.com/), [CuentosIA](https://cuentosia.ai/pt) |
| Portugal | pt | O Meu Livro, Booklydoo | € 6,99 (câmbio do euro não consultado) | 33 avaliações, 4,6 | [O Meu Livro](https://omeulivro.com/pt/precos) |
| EUA, Reino Unido, Canadá, Austrália | en | Wonderbly, Fable, KidTeller, Adventures Of, KidBook | US$ 4,99 a 6 avulso; US$ 14,99 a 19,99 por mês | 93.846 avaliações (impresso) | [Trustpilot](https://www.trustpilot.com/review/wonderbly.com), [Adventures Of](https://theadventureof.com/) |
| Espanha e México | es | StoryIA, ToonyStory, CreatusCuentos | € 5,99; MX$ 99 por mês | sem número achado | [StoryIA](https://storyia.es/), [ToonyStory](https://toonystory.com/es) |
| Chile, Colômbia, Argentina | es | La Cuentería (Chile), CreatusCuentos | a partir de 9.990 pesos chilenos | sem número achado | [La Cuentería](https://www.lacuenteria.cl/), consultada no rascunho |

Não achamos mercado sem quem atenda. Não achamos Pix em nenhum concorrente além da Era Uma Vez Eu, que o aceita.

Procuramos e não achamos: volume de busca público, vídeos ou visualizações sobre o problema, taxa de recompra ou de
cancelamento de qualquer assinatura.

## Compradores simulados

1 de 20 compraria, uma história avulsa, e nenhum assinaria a série. O número é teto, não previsão. Razões principais:
confiança (7, quase sempre a foto ou a semelhança), hábito (5), preço (4), falta de necessidade (2) e tela demais (1).
Vários querem livro de papel ou a opção só por descrição. Os preços respondidos misturam moedas, então não servem de
curva. Ver [`founder/panel-quick/results.md`](founder/panel-quick/results.md).

## Riscos para as próximas etapas

Se a ideia seguir, o `/market` precisa confirmar primeiro se famílias pagam a segunda história, e se há um canal que não
dependa de anúncio. O `/monetize` precisa do custo da prévia que não vira compra e de um fornecedor de imagem que aceite
por escrito fotos de crianças enviadas pelo responsável.
