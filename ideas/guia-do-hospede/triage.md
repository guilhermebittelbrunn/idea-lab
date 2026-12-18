---
etapa: triage
veredito: kill
nota: 23
data: 2026-12-17
motivo: nota 23 de 35 (mínimo 25); Disposição a pagar 2 (WhatsApp, Google Forms e o plano grátis do Hostfully fazem o núcleo) e nenhuma versão alternativa passou (melhor: 24)
resumo: "Reprovada: nota 23 de 35 (mínimo 25). O conselho investiria com condições, mas só 1 de 20 compradores simulados pagaria, e as ferramentas grátis fazem o núcleo. A melhor versão alternativa (gestores pequenos) chegou a 24."
---

# Triagem: Guia do Hóspede

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-17
>
> Reprovada: nota 23 de 35 (mínimo 25). O conselho investiria com condições, mas só 1 de 20 compradores simulados
> pagaria, e as ferramentas grátis fazem o núcleo. A melhor versão alternativa (gestores pequenos) chegou a 24.
>
> **Próximo passo:** a ideia ficou a 2 pontos do corte, então a recomendação é ajustá-la e triar de novo, em vez de
> descartar. Quem acompanha decide.

## Resultado
**Reprovada: nota 23 de 35 (mínimo 25).** Faltaram 2 pontos. Os critérios que seguraram a nota foram Disposição a
pagar (2 de 5), porque o Google Forms com WhatsApp, o guia grátis do Hostfully e o do Airbnb fazem a maior parte
do trabalho, e Demanda, Tamanho do MVP e Potencial de receita (3 de 5 cada). A checagem da Triagem passa nos quatro
itens; o que reprova é a nota.

## Notas por critério
| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 3 | Sinais indiretos: o Airbnb recomenda nos guias de 2026 entregar à portaria a lista de hóspedes e a placa ([guia para anfitriões](https://news.airbnb.com/wp-content/uploads/sites/4/2026/08/2026_guia_anfitrioes.pdf)); o Painel do Condomínio já está em mais de 50 condomínios; um prédio tem formulário próprio no Jotform ([exemplo](https://www.jotform.com/form/240556155808662)); são cerca de 500 mil anúncios ativos no Brasil ([Airbnb/FGV](https://news.airbnb.com/br/airbnb-movimentou-r-113-bilhoes-na-economia-brasileira-em-2025-aponta-est/)). Sem volume de busca e sem avaliações de concorrente sobre este problema. Não é lei no Brasil: a exigência vem do regimento de cada prédio. Consultas em 2026-12-17 | Volume de busca com fonte para "lista de hóspedes condomínio", ou grupos de anfitriões com perguntas medidas |
| Disposição a pagar | 2 | Pelo teste do substituto grátis: o guia da casa tem substituto grátis bom (Airbnb, Hostfully, Canva), e a coleta de dados é feita de graça por Forms e WhatsApp. O que o produto faz a mais (lista no formato do prédio, código só no dia) é plausível, mas nenhum dado mostra que alguém paga por isso. Concorrentes pagos não resolvem este problema no Brasil: Touch Stay (US$ 99 por ano) e Smoobu são só guia ou PMS; o Chekin cobra pré-check-in (€ 3,95) e tem página do Brasil só para a FNRH. Painel: 1 de 20 compraria, e o preço de R$ 29 caiu em "caro" para a maioria | Um caso real de anfitrião pagando pela lista, ou o porteiro de um prédio aceitando o formato; cobrança que acompanhe as reservas |
| Aquisição barata | 4 | Loop: cada hóspede abre o link e vê o rodapé no plano grátis; o porteiro recebe o mesmo formato. Cauda longa sem concorrente: a busca por "modelo de lista de hóspedes para portaria" não trouxe nenhum modelo, só guias do Airbnb e do SíndicoNet. Não há medida de quantos hóspedes viram anfitriões | Dado de conversão do rodapé, ou um grupo de anfitriões onde o tema se repete |
| Tamanho do MVP | 3 | Fluxo do Brasil: editor do guia 1,5 + página pública 1,5 + pré-check-in com upload 2 + lista da portaria por prédio 2 + PDF 1,5 + `wa.me` 0,5 + código liberado no dia 1 + tradução por IA 1,5 + apagamento agendado 2,5 (Vercel Cron) = 14 dias, nota 3. Com a exportação do SES (1,5) passa de 15 | Cortar o apagamento agendado ou a tradução do primeiro lançamento |
| Encaixe no portfólio | 4 | Stack do core, pt, en e es e cobrança por cartão na Stripe. O Pix aparece como "invite only" para empresa no Brasil (`core/docs/PAYMENTS.md`), então o MVP cobra por cartão. Sem app do portfólio no ar | Já está no teto enquanto o portfólio não tiver app |
| Potencial de receita | 3 | R$ 29 por imóvel por mês, cerca de US$ 5,50 (câmbio de R$ 5,30 vindo do `idea.md`, não conferido): US$ 66 por imóvel por ano. O público é de 1 a 5 imóveis, e quem tem 1 ou 2 fica na faixa de US$ 66 a US$ 130 por ano. Espanha e Portugal: € 6 por mês, cerca de US$ 84 por ano por imóvel | Cliente com 5 ou mais imóveis (versão para gestores pequenos) |
| Operação enxuta | 4 | Cobrança e acesso automáticos. Estimativa de 2 a 3 horas por semana com 100 clientes pagantes: dúvida do hóspede que trava no upload, pedido de apagamento (LGPD) e anfitrião que não sabe montar o modelo do prédio. Passos manuais: o anfitrião cria as reservas e o modelo de cada prédio | Importação da reserva do Airbnb (fora do MVP) |
| **Total** | **23/35** | | |

## Checagem da Triagem
- [x] Conselho: a maioria não disse "não investiria": 3 investiriam com condições, 0 sem condições, 0 não investiriam;
  nota média 4 de 10.
- [x] Concorrente cobrando ou demanda de busca: Touch Stay (US$ 99 por ano) e Chekin (€ 3,95 por imóvel por mês)
  cobram por partes do problema ([Touch Stay](https://touchstay.com/pricing-page?hsLang=en),
  [Chekin](https://chekin.com/pt/preco/), consulta em 2026-12-17).
- [x] MVP cabe no core em até 3 semanas: 14 dias pela conta da `core-stack.md`, sem a exportação do SES.
- [x] Área regulada: permitida, com condições (seção abaixo).

## Área regulada
Toca dados pessoais (LGPD no Brasil, RGPD na Espanha) e pode tocar dados de menores, porque hóspede pode ser criança.
- **Brasil.** A LGPD vale para o anfitrião, o condomínio e o produto. A leitura jurídica que achei (coluna do
  Conjur) diz que dado de hóspede só se guarda enquanto a pessoa é hóspede
  ([Conjur](https://www.conjur.com.br/2021-out-05/opiniao-lgpd-tratamento-dados-hoteis-predios-comerciais//?print=1),
  consulta em 2026-12-17; é opinião, não norma). Guias de condomínio recomendam coletar o mínimo, nome e número do
  documento. O TJSP já decidiu que o condomínio não pode exigir cópia autenticada de documento de hóspede nem
  horário de entrada ([Airbnb, pareceres](https://ar.airbnb.com/e/pareceresedecisoesaplicaveis), consulta em
  2026-12-17; página da plataforma). Dado de menor exige cuidado reforçado pela LGPD (art. 14); não achei fonte que
  trate de hóspede menor em condomínio, então isso fica como pendência de parecer jurídico.
- **Espanha.** O Real Decreto 933/2021 manda guardar os dados do registro por três anos, e a AEPD diz que pedir
  cópia do DNI é excessivo ([BOE](https://www.boe.es/eli/es/rd/2021/10/26/933/con);
  [AEPD](https://www.aepd.es/guias/nota-aepd-registro-hospedajes.pdf), consulta em 2026-12-17). Isso conflita com
  "apagar depois do check-out" da ideia, e a Espanha precisaria de prazo de guarda próprio.
- **O produto não pode prometer:** que a portaria vai aceitar a lista, que cumpre a obrigação do SES.Hospedajes, do
  SIBA ou da FNRH, nem que o anfitrião está em conformidade com a LGPD.
- **Cobrança e canal:** assinatura por imóvel, grupos de anfitriões e SEO são permitidos. Não há captação regulada.
- **O MVP precisa ter:** pedir só nome, número do documento e placa (foto do documento só quando o prédio
  exigir), aviso claro de LGPD para o hóspede, prazo de apagamento e termo para o anfitrião, que é o controlador.

## Conselho
Três membros investiriam com condições, nenhum sem condições e nenhum recusou (notas 4, 3 e 5 de 10; média 4).
Riscos que mais de um levantou: substituto grátis forte, o porteiro e o síndico não serem o cliente, cópia fácil sem
fosso e aquisição sem prova. Detalhes em `founder/board.md`.

## Concorrentes
Quem resolve hoje: guia do Airbnb, Hostfully (1 guia grátis em pt-BR; formulário de pré-chegada só dentro do PMS
pago), Touch Stay, Smoobu, Chekin, Stays com a Igoove, a FNRH Digital do governo e Forms mais WhatsApp. Ninguém
encontrado monta a lista da portaria para o anfitrião pequeno. Não achei avaliações nem reclamações de clientes.
Dois sinais de ameaça: o Chekin já atua no Brasil com a FNRH, e o Airbnb dá ao síndico um painel com parte dos
dados. Tudo em `founder/competitors.md`.

## Mercados
| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | pt-BR | Hostfully, Smoobu, Stays, Chekin (FNRH); ninguém com lista da portaria | R$ 29 (US$ 5,50) proposto; Touch Stay US$ 8,25 a US$ 12,50 | Indireto: guias do Airbnb e painel do condomínio | [Airbnb](https://news.airbnb.com/br/pagina-especial-reune-informacoes-essenciais-para-a-comunidade-condominial) |
| Portugal | pt-PT | Chekin, Check-in Scan, Guesty, Lodgify | € 3,95 (cerca de US$ 4,60) no Chekin | Obrigação de comunicar ao SIBA | [GuestReady](https://www.guestready.com/pt/blog/siba-comunicacao-boletim-sef-aima/) |
| Espanha | es | Chekin, Check-in Scan, Lodgify, Smoobu | € 3,95 no Chekin | Obrigação com multa, em vigor desde 2 de dezembro de 2024 | [Moncloa](https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/interior/paginas/2024/021224-registro-hospedaje-alquiler-vehiculos.aspx) |
| México, Argentina, Chile | es | não pesquisado a fundo | sem preço | A busca não achou a regra de portaria nem hábito da lista de convidados | [Airbnb](https://www.airbnb.com/e/civismo) |
| EUA e outros de língua inglesa | en | Touch Stay, Hostfully | US$ 8 a US$ 12 | Fora do recorte da ideia | [Touch Stay](https://touchstay.com/pricing-page?hsLang=en) |

Na Espanha a demanda é obrigação legal, mas o mercado de registro está ocupado, e o envio manual ao portal do
Ministério é grátis. No Brasil o concorrente forte (Chekin) só aparece para a FNRH. Equivalentes locais do
diferencial (lista de portaria) em México e Argentina: não confirmados.

## Compradores simulados
1 de 20 comprou (5%), e esse número é teto, não previsão. As objeções que mais se repetiram: já resolvem com
WhatsApp e Forms de graça (7), medo de subir documento num link desconhecido e dúvida se o porteiro aceita o
formato (6), e R$ 29 por mês pesa para quem aluga pouco (5). Vários pediram cobrança só nos meses com reserva ou por
reserva. A única compradora já foi barrada na portaria por nome faltando. Resultado em `founder/panel-quick/results.md`.

## Riscos para as próximas etapas
- Provar que o porteiro aceita a lista no formato do prédio, antes de qualquer outra coisa.
- Provar que o hóspede preenche e envia o documento sem travar.
- Testar cobrança por reserva ou só nos meses com reserva contra a mensalidade.
- Medir se o rodapé do guia traz anfitriões novos.
