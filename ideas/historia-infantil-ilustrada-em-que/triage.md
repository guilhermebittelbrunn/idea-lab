---
etapa: triage
veredito: kill
nota: 23
data: 2026-12-23
motivo: "nota 23 de 35 (mínimo 25) depois do ajuste: livro de turma já é vendido em outros países, só há PDF, não há canal até a primeira turma, 0 de 20 compradores simulados pagariam e nenhuma versão alternativa passa de 23"
resumo: "Reprovada: nota 23 de 35 (mínimo 25). O ajuste para o livro da turma não bastou: 0 de 20 compradores simulados pagariam, quase todos pelo preço de um PDF ou por não mandar foto de aluno."
---

# Triagem: Herói da Vez

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-23
>
> Reprovada: nota 23 de 35 (mínimo 25). O ajuste para o livro da turma não bastou: 0 de 20 compradores simulados
> pagariam, quase todos pelo preço de um PDF ou por não mandar foto de aluno.
>
> **Próximo passo:** o board decide entre descartar (recomendado), seguir mesmo assim ou seguir com a versão só nos
> EUA.

## Resultado

**Reprovada: nota 23 de 35 (mínimo 25).** Faltaram 2 pontos. Demanda, Disposição a pagar, Tamanho do MVP, Receita e
Operação ficaram em 3. A checagem da Triagem passa nos quatro itens: o que reprova é a nota.

A versão triada é o **livro da turma** ([`idea.md`](idea.md)): um PDF em que cada criança da sala é personagem, pago
por quem organiza, sem vídeo. Ela saiu do ajuste da história individual com vídeo, que tinha 23 de 35. No ajuste a
estimativa foi 24 ([`refine.md`](refine.md)); a triagem completa deu um ponto a menos em Receita, porque não achou
canal com fonte nos EUA.

## Notas por critério

| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 3 | sinais indiretos: [Studentreasures com 656 avaliações](https://reviews.birdeye.com/studentreasures-publishing-159471072345977), livro de turma à venda na Espanha, no Chile e nos EUA; no Brasil, só [modelos para montar](https://nasaladapro.com.br/produto/lembranca-escolar-nossa-turma/) (2026-12-23) | milhares de avaliações de um livro de turma, ou volume de busca com fonte |
| Disposição a pagar | 3 | [Hero of You cobra US$ 34 a 36 por criança](https://heroofyou.com/class) e [La Cuentería, 9.990 pesos](https://lacuenteria.cl/colegios-e-instituciones/). Contra Canva e Gemini, a diferença é a coleta por família e a turma na mesma história, sem prova de que alguém pague. No painel, 11 de 20 recusaram pelo preço | três turmas em pré-venda |
| Aquisição barata | 4 | cada turma leva o link a cerca de 20 casas, e há um canal nomeado (lojas e comunidades de material pedagógico). Fica abaixo de 5 porque quem recebe raramente organiza outra turma e não há caminho até a primeira | um acordo com escola ou rede, ou dado de turma que veio de outra turma |
| Tamanho do MVP | 3 | 11,5 a 13,5 dias pela [`core-stack.md`](../../.claude/core-stack.md): turma e status de cada criança 2 a 4, página pública com consentimento 1,5, ilustrações 2, texto e filtro 1,5, fila 2, PDF 1,5, exclusão da foto 0,5, e-mail 0,5 | cortar a coleta por família, que é a diferença do produto; não vale |
| Encaixe no portfólio | 4 | stack e idiomas do core, cobrança pela Stripe; não há app no ar no mesmo mercado | um app do portfólio que atenda escolas |
| Potencial de receita | 3 | melhor mercado com demanda e canal com fonte: Brasil, turma de 20 a R$ 19,90 rende R$ 398, cerca de US$ 70 (R$ 5,66, [PTAX de 2026-12-22](https://www.piranot.com.br/2026/12/22/noticias/economia/dolar-ptax-fecha-em-r-56635-nesta-terca-feira-22-12-2026-veja-a/)). Nos EUA seriam US$ 160 (nota 4), sem canal nosso | canal com fonte até quem organiza nos EUA, ou a mesma escola comprando várias turmas |
| Operação enxuta | 3 | 100 turmas são cerca de 2.000 crianças; estimamos algumas horas por semana com família que não envia, desenho que não parece e reembolso | prazo automático para família atrasada e refação sem atendimento |
| **Total** | **23/35** | | |

## Checagem da Triagem

- [x] Conselho: a maioria não disse "não investiria": 3 investiriam com condições; média 5,3.
- [x] Concorrente cobrando ou demanda de busca: [Hero of You](https://heroofyou.com/class),
  [La Cuentería](https://lacuenteria.cl/colegios-e-instituciones/) e outros.
- [x] MVP cabe no core em até 3 semanas: 11,5 a 13,5 dias, sem vídeo.
- [x] Área regulada: permitido com condições.

## Área regulada

Dados de crianças. Consultas em 2026-12-22 e 2026-12-23.

- **Brasil:** a LGPD, art. 14, pede consentimento específico e em destaque de um dos pais ou responsável
  ([texto comentado](https://www.aurum.com.br/blog/lgpd-comentada/art-14-lgpd/)). Aqui é um consentimento por criança,
  pelo link; a escola e o organizador não consentem pelas famílias.
- **EUA:** com a escola no meio, entram FERPA e a COPPA. Não achamos orientação oficial sobre o uso de autorização da
  escola para livro gerado por IA; o MVP não deve depender dela
  ([FAQ da FTC](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions)).
- **Europa:** consentimento de quem tem a responsabilidade parental
  ([resumo por país](https://childreninthedigitalworld.twobirds.com/home/spain)).
- **Fornecedor de IA:** os termos da [API do Gemini](https://aistudio.google.com/docs/terms) e da
  [Black Forest Labs](https://bfl.ai/legal/developer-terms-of-service) barram este uso ou parte dele; a
  [OpenAI exige retenção zero aprovada](https://developers.openai.com/api/docs/guides/your-data) para menor de 13 anos.
  É preciso um fornecedor que aceite por escrito.
- **Não pode prometer** semelhança exata nem efeito pedagógico.
- **O MVP precisa ter** consentimento por criança, caminho sem foto, exclusão das fotos após aprovar os personagens,
  arquivo entregue só às famílias da turma e nenhuma conta para a criança.

## Conselho

Os três investiriam com condições. Mais de um membro apontou: uma família sem resposta trava o livro da turma, não há
canal até a primeira turma, o fornecedor de imagem não está confirmado e personagens ruins viram reclamação para quem
organizou. Ver [`founder/board.md`](founder/board.md).

## Concorrentes

Há livro de turma impresso nos EUA e na Espanha e digital no Chile. No Brasil e em Portugal não achamos quem venda o
livro pronto. Queixas: quase nenhuma achada. Grátis: Canva e Gemini. Ver
[`founder/competitors.md`](founder/competitors.md).

## Mercados

| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | pt | nenhum livro de turma pronto achado; modelos para montar | sem preço lido | modelos à venda | [Na Sala da Prô](https://nasaladapro.com.br/produto/lembranca-escolar-nossa-turma/) |
| Portugal | pt | nenhum achado | sem preço lido | sem sinal próprio | busca de 2026-12-23 |
| EUA | en | Hero of You, Studentreasures | US$ 34 a 36 por criança, impresso | 656 avaliações (Studentreasures) | [Hero of You](https://heroofyou.com/class) |
| Reino Unido, Canadá, Austrália | en | Hero of You | em US$, mesmo preço | sem número | [Hero of You](https://heroofyou.com/class) |
| Espanha | es | Duendeo, Libros Únicos | € 20 a 30 (câmbio do euro não consultado) | relato de professora, comentários | [Duendeo](https://es.duendeo.com/regala-un-cuento/cobrais-mas-por-cada-nino-precios-faqcuentoprofe/) |
| Chile | es | La Cuentería | 9.990 pesos chilenos, digital | sem número | [La Cuentería](https://lacuenteria.cl/colegios-e-instituciones/) |
| México, Colômbia, Argentina | es | nenhum achado | sem preço lido | sem sinal próprio | busca de 2026-12-23 |

Brasil, Portugal e o restante da América Latina são a abertura, e é onde não achamos sinal forte de que alguém procure.

## Compradores simulados

0 de 20 comprariam (o número é teto, não previsão). Razões: preço (11), confiança, quase sempre a foto dos alunos (5),
querer algo impresso (2), trabalho de convencer as famílias (1) e hábito de comprar pronto (1). Vários pediram que cada
família pague a sua parte. Os preços respondidos misturam moeda e unidade (por criança e por turma), então não servem
de curva. Ver [`founder/panel-quick/results.md`](founder/panel-quick/results.md).

## Riscos para as próximas etapas

Se a ideia seguir, o `/market` precisa testar se uma professora ou comissão paga antes de construir e como chega a
primeira turma. O `/monetize` precisa do fornecedor de imagem confirmado, do custo de 20 personagens por turma e de uma
cobrança em que cada família pague a sua parte.
