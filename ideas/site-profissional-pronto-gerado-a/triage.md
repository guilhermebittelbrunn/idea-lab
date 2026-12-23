---
etapa: triage
veredito: continue
nota: 25
data: 2026-12-23
resumo: "Aprovada: nota 25 de 35 (mínimo 25), no limite, depois do ajuste para autorização de imagem. Nenhum dos 20 compradores simulados pagaria R$ 49 e os três membros do conselho só investiriam com condições."
---

# Triagem: Portfólio com Créditos

> **Etapa:** Triagem (`/triage`) · **Resultado:** Aprovada · 2026-12-23
>
> Aprovada: nota 25 de 35 (mínimo 25), no limite, depois do ajuste para autorização de imagem. Nenhum dos 20 compradores simulados pagaria R$ 49 e os três membros do conselho só investiriam com condições.
>
> **Próximo passo:** o Mercado escolhe um ofício para o lançamento e testa se a cliente abre o link e se a profissional paga tendo contrato com cláusula de imagem.

## Resultado

**Aprovada: nota 25 de 35 (mínimo 25).** A versão avaliada é a do `idea.md` reescrito: para fotógrafos,
videomakers, maquiadoras e cabeleireiros, o cliente recebe um link, confirma o trabalho e autoriza o uso das fotos,
e só o autorizado vai para o portfólio. Desenvolvedores e designers ficaram de fora.

A aprovação é frágil. Um ponto a menos em qualquer critério reprova, e os dois que mais pesam na dúvida são Demanda
(a lei pede autorização, mas não vi profissional procurando ferramenta para isso) e Disposição a pagar (contrato,
modelo grátis e ZapSign resolvem parte).

## Notas por critério

| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 4 | Publicar imagem com fim comercial sem autorização gera indenização ([Súmula 403](https://arquivocidadao.stj.jus.br/index.php/sumula-403)); houve [condenação de R$ 3 mil](https://diariodejustica.com.br/esteticista-e-condenada-por-postar-antes-e-depois-das-sobrancelhas-de-cliente/) em 2024. A obrigação existe, mas é cobrada pouco, por isso não é 5. | Volume de busca por "autorização de uso de imagem" por ofício, ou queixas de profissionais notificados. |
| Disposição a pagar | 3 | A [Mekan Foto](https://www.mekanfoto.com.br/precos) cobra R$ 79 por mês por um sistema que inclui o termo de imagem assinado, e a [Consentify](https://getconsentify.com/pricing) cobra por consentimento na beleza. O substituto grátis (modelo, contrato, [ZapSign](https://zapsign.com.br/precos)) não publica só o autorizado nem tira do ar. Nenhum comprador simulado pagaria. | Cinco profissionais pagando antecipado. |
| Aquisição barata | 3 | Termo de cauda longa ("autorização de uso de imagem" por ofício), com modelos genéricos e blogs de fornecedores na primeira página, além de cursos e grupos. O link chega à cliente, que raramente é do ramo. Nenhum canal foi testado. | Cadastros vindos de um modelo grátis, com custo medido. |
| Tamanho do MVP | 3 | 11 dias pela `core-stack.md`: perfil (1,5) + trabalhos com fotos (1,5) + site público (1,5) + página de autorização (1,5) + termo, estados e revogação (2) + PDF (1,5) + limites do grátis (1) + `wa.me` (0,5). | Trocar o PDF por página de impressão e chegar a 10 dias. |
| Encaixe no portfólio | 4 | Stack, idiomas e cobrança do core. Nenhum app do portfólio no ar. | Só sobe com app no mesmo canal. |
| Potencial de receita | 4 | R$ 49 × 12 = R$ 588 (US$ 104) no Brasil, onde há canal com fonte; US$ 144 (R$ 815) em inglês, sem canal pesquisado. Câmbio de US$ 1 = R$ 5,66. O painel achou o preço alto, e a R$ 29 a nota cairia para 3. | Cancelamento medido e preço aceito acima de R$ 49. |
| Operação enxuta | 4 | Autorização, publicação, revogação e cobrança são automáticas. Com 100 pagantes, sobram suporte e algum caso de foto contestada. | Contestação resolvida pela própria pessoa. |
| **Total** | **25/35** | | |

## Checagem da Triagem

- [x] Conselho: a maioria não disse "não investiria". Os três investiriam com condições; média 4,3 de 10.
- [x] Concorrente cobrando: Mekan Foto, R$ 79 por mês, no Brasil.
- [x] MVP cabe no core em até 3 semanas: 11 dias.
- [x] Área regulada: permitido, com os limites abaixo.

## Área regulada

Toca direito de imagem e LGPD. Consultas em 2026-12-23.

- Publicar imagem sem autorização com fim econômico gera indenização sem prova de prejuízo
  ([Súmula 403 do STJ](https://arquivocidadao.stj.jus.br/index.php/sumula-403)).
- A imagem identificável é dado pessoal, e o consentimento pode ser revogado a qualquer momento
  ([Mekan Foto, sobre a LGPD](https://www.mekanfoto.com.br/blog/termo-de-autorizacao-de-uso-de-imagem-modelo-pronto-e-o-que),
  blog de concorrente).
- Menor de idade exige autorização do responsável
  ([guia de direito de imagem](https://agnaldoteixeira.com.br/guias/direito-de-imagem-na-fotografia/)).

O produto não pode prometer que protege de processo nem que o aceite vale como prova em qualquer disputa. A
revogação retira a foto só do site do produto, e a tela precisa dizer isso. O MVP precisa de texto de termo revisado
por advogado, registro de data e fotos aceitas, revogação pelo mesmo link e bloqueio de menor. Profissionais de
saúde ficam fora. Cobrar assinatura e divulgar por busca e grupos é permitido. Para lançar fora do Brasil, falta
conferir GDPR e as regras de imagem de cada país.

## Conselho

Nenhum investiria sem condições, os três investiriam com condições e nenhum recusou. Mais de um membro apontou:
quatro ofícios diluem o lançamento; a cliente pode não abrir o link; nenhum canal está provado; o produto é fácil de
copiar; e o registro precisa de revisão jurídica. As condições: um ofício só e em português, conversar com 15
profissionais e ter 5 dispostos a pagar, testar o link à mão antes de codar (`founder/board.md`).

## Concorrentes

| Quem | Preço | O que faz |
| --- | --- | --- |
| Mekan Foto | R$ 79/mês, 14 dias de teste | gestão para foto e vídeo, com termo de imagem assinado e site de portfólio |
| Consentify | US$ 9,99 a US$ 39,99/mês | formulários de consentimento para beleza, em inglês |
| ZapSign | grátis (3 documentos/mês); R$ 29,90/mês no anual | assinatura eletrônica genérica |
| Wix | grátis | site de portfólio, sem autorização |
| Modelos e contrato | grátis | texto para assinar à mão |

Não achei reclamações sobre essas ferramentas no que li (`founder/competitors.md`).

## Mercados

| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | português | Mekan Foto, ZapSign, modelos grátis | R$ 79 (US$ 13,96) | Súmula 403, condenação, muitos modelos | [Mekan](https://www.mekanfoto.com.br/precos), 2026-12-23 |
| Portugal | português | não pesquisado à parte | sem referência | sem sinal próprio | |
| EUA, Reino Unido, Canadá, Austrália | inglês | Consentify, Vagaro, GlowForms | US$ 9,99 | ferramentas pagas de consentimento | [Consentify](https://getconsentify.com/pricing), 2026-12-23 |
| México, Espanha, Colômbia, Argentina, Chile | espanhol | Booksy, Zenoti (ficha e clínica), FairConsent | sem preço achado | guias sobre consentimento | [Booksy](https://biz.booksy.com/es-es/blog/3-consejos-para-hacer-fotografias-profesionales-en-tu-salon-de-belleza), 2026-12-23 |

A Mekan atende fotógrafo e videomaker. Para maquiadora e cabeleireiro no Brasil não achei quem junte autorização e
portfólio.

## Compradores simulados

Nenhum dos 20 compraria. Onze recusaram por não precisar, cinco pelo preço, três por hábito e um por desconfiança. As
objeções mais repetidas: o contrato já tem cláusula de imagem, nunca houve problema, o que se publica é no Instagram
e R$ 49 é caro (o teto ficou perto de R$ 35 a R$ 45). Mudariam de ideia depois de uma reclamação de cliente
(`founder/panel-quick/results.md`). É simulação, sem valor de previsão.

## Riscos para as próximas etapas

1. Escolher o ofício. Maquiagem e cabelo não têm a Mekan ao lado; fotógrafo tem mais renda e mais contrato.
2. Medir quantas clientes concluem o link.
3. Achar quem pague antes do código, e a que preço: o painel aponta menos de R$ 49.
4. Confirmar um canal. Sem ele, o conselho avisa que o voto vira "não investiria".
5. Revisão jurídica do termo.
