---
etapa: triage
veredito: kill
nota: 20
data: 2026-12-25
motivo: os stories e o WhatsApp já fazem o que o produto entrega no começo, e não há consumidores para o alerta; a melhor versão alternativa chega a 22 de 35
resumo: "Reprovada: nota 20 de 35 (mínimo 25). O conselho não investiria e 3 de 20 compradores simulados comprariam. A melhor versão alternativa (lista de espera em inglês) chega a 22."
---

# Triagem: Horário Vago

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-25
>
> Reprovada: nota 20 de 35 (mínimo 25). O conselho não investiria e 3 de 20 compradores simulados comprariam. A melhor versão alternativa (lista de espera em inglês) chega a 22.
>
> **Próximo passo:** o card pergunta se descarta, ajusta a ideia e tria de novo (recomendado, porque a melhor versão tem 22), segue mesmo assim ou segue com a versão alternativa.

## Resultado

**Reprovada: nota 20 de 35 (mínimo 25).** Faltaram 5 pontos. Pesaram Disposição a pagar, Aquisição barata e Operação
enxuta, com 2 cada. No primeiro dia o alerta não tem a quem avisar, e o que sobra é um link para o dono postar, coisa
que o story já faz de graça. Os três conselheiros também não investiriam.

## Notas por critério

| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 3 | Sistemas anunciam preenchimento de horário ocioso ([Noteagenda](https://noteagenda.com.br/detalhes), [Atacante](https://atacante.app/sistema-para-society/), 2026-12-25); há artigo sobre como preencher horário vazio de quadra ([Visu](https://visu.network/br/artigos/como-preencher-horario-vazio-da-quadra/), 2026-12-25) e cartilha do Sebrae PE (no `idea.md`). Não achei volume de busca, vídeo nem pergunta de dono em fórum | Volume de busca com fonte, ou reclamações e perguntas de donos sobre horário vazio |
| Disposição a pagar | 2 | Fresha, Booksy e Boona cobram por recursos parecidos, sempre junto da agenda. Pelo teste do substituto grátis, o que o story não faz é alcançar desconhecidos, e o produto não entrega isso no lançamento. 11 dos 20 compradores simulados recusaram por hábito ou falta de confiança | Teste manual em que vagas são preenchidas por quem não seguia o negócio |
| Aquisição barata | 2 | O dono é abordado um a um (Google Maps, Instagram). O consumidor chega pelo link do próprio dono, ou seja, entre quem já o segue. Páginas de busca só existem depois de haver oferta. Não há grupo, associação nem rede informada | Uma associação, rede de arenas ou grupo de donos que traga os dois lados num bairro |
| Tamanho do MVP | 3 | Conta da [`core-stack.md`](../../.claude/core-stack.md): 14,5 dias (estabelecimento e serviços, vaga, interesses, distância, combinação, página com reserva, estados, notificação do navegador, dois e-mails, `wa.me`) | Cortar distância e notificação do navegador |
| Encaixe no portfólio | 4 | Stack, idiomas e Stripe do core; sem app do portfólio no mesmo mercado | Não sobe enquanto o portfólio não tiver app no ar |
| Potencial de receita | 4 | R$ 59 x 12 = R$ 708 (US$ 125, câmbio de 5,6635 do [Banco Central](https://ptax.bcb.gov.br/ptax_internet/consultarUltimaCotacaoDolar.do), 2026-12-22), no Brasil. É o teto: a cobrança só começa na primeira vaga preenchida. O painel achou R$ 59 perto do limite | Expansão com evidência, como plano por unidade ou agenda extra |
| Operação enxuta | 2 | Cada negócio entra por conversa; há dois lados para atender, reserva dupla (a vaga não conversa com a agenda) e faltas sem sinal. Com 100 pagantes, estimo mais de 10 horas por semana, sem contar venda em cidade nova | Autocadastro que funcione sem conversa e um só lado a atender |
| **Total** | **20/35** | | |

## Checagem da Triagem

- [ ] Conselho: a maioria não disse "não investiria": **falhou**. Nenhum investiria (notas 4, 3 e 4; média 3,7)
- [x] Concorrente cobrando ou demanda de busca: Fresha, R$ 39,95 por mês com oferta de última hora ([preços](https://www.fresha.com/pricing), 2026-12-23)
- [x] MVP cabe no core em até 3 semanas: 14,5 dias, no limite dos 15
- [x] Área regulada: não se aplica ao recorte proposto, sem procedimento médico ou odontológico

## Área regulada

Não se aplica. O MVP não vende procedimento médico nem odontológico (o `idea.md` os deixa fora). Bairro ou CEP do
consumidor é dado pessoal comum e pede consentimento para os avisos, como em qualquer app com cadastro.

## Conselho

Zero investiriam, zero investiriam com condições, três não investiriam. O que mais de um levantou:

- no começo não há consumidor para o alerta, e quem chega pelo link do dono já o seguia;
- Fresha, Booksy, Boona e stories cobrem o resto, e R$ 59 compra só o preenchimento;
- duas categorias e janela de poucas horas dividem uma densidade que não existe;
- a vaga vive em dois lugares, com risco de venda dupla e falta sem sinal.

## Concorrentes

Detalhes em [`founder/competitors.md`](founder/competitors.md). Fresha e Booksy fazem a oferta de última hora dentro
da agenda; Boona, Noteagenda, Partiu Play e Atacante fazem para os clientes do próprio negócio; o Lately é o mais
parecido e só atua em Los Angeles. A assinatura vai de US$ 3 a R$ 139,90 por mês. Não achei reclamação de dono sobre
horário vazio; as que achei são de comissão fora do Brasil e de reserva dupla.

## Mercados

| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | pt | Fresha, Booksy, Boona, Noteagenda, Partiu Play | R$ 39,95 (US$ 7,05) | Sistemas anunciam horário ocioso | [Fresha](https://www.fresha.com/pricing) |
| Portugal | pt | Booksy e Fresha; não achei app de última hora | não levantado em euro | Nenhum sinal próprio achado | [Fresha PT](https://www.fresha.com/pt-PT/blog/fresha-vs-booksy) (2026-12-25) |
| EUA | en | Fresha, Booksy, GlossGenius, Square, Lately | US$ 19,95 a US$ 49 | Muitos guias de fornecedores sobre cancelamento | [GlossGenius](https://glossgenius.com/blog/salon-waitlist-software) (2026-12-25) |
| Reino Unido | en | Treatwell, Fresha, Booksy | comissão, segundo terceiro | Treatwell promove última hora | [Treatwell](https://treatwell.co.uk/) (2026-12-25) |
| Canadá e Austrália | en | Fresha | não levantado | Nenhum sinal próprio achado | [Fresha](https://apps.apple.com/au/app/id1297230801) (2026-12-25) |
| Espanha | es | Fresha, Belleceo | não levantado | Belleceo filtra vaga na próxima hora | [Belleceo](https://play.google.com/store/apps/details?id=com.belleceo.app&hl=es) (2026-12-23) |
| México | es | Fresha, Buen Look, Turnito | não levantado | Fraco: foco em falta, não em desconto | [Buen Look](https://www.buenlook.com.mx/) (2026-12-25) |
| Argentina, Chile, Colômbia | es | Wonoma, Pedí Tu Turno (agenda) | não levantado | Não achei oferta de última hora | [Pedí Tu Turno](https://www.capterra.es/software/1113334/Pedi-Tu-Turno) (2026-12-25) |

Não achei no Brasil nem na América Latina um marketplace de vagas que junte categorias. Pode ser espaço livre ou
sinal de que o modelo não se paga: Beautified, Regi e Vaniday (este no Brasil) pararam, sem que as fontes lidas
digam a causa com clareza.

## Compradores simulados

3 de 20 comprariam (é teto, não previsão): 2 de 8 autônomos, 1 de 7 salões e nenhum de 5 donos de quadra. Os três só
toparam porque a cobrança começa depois do primeiro preenchimento. Objeções repetidas: já posto de graça e não sei
quem vai receber o aviso; a reserva sem sinal deixa o furo comigo; o cliente fixo vai querer o desconto. Detalhes em
[`founder/panel-quick/results.md`](founder/panel-quick/results.md).

## Riscos para as próximas etapas

Se a ideia seguir mesmo assim, o `/market` precisa confirmar primeiro, com teste manual num bairro e numa categoria,
que desconhecidos preenchem vagas. O `/monetize` precisa resolver o sinal contra falta: receber pelo negócio exigiria
Stripe Connect, que está fora do core.
