---
etapa: triage
veredito: continue
nota: 25
data: 2026-12-17
resumo: "Aprovada na segunda triagem, depois da lapidação: nota 25 de 35, o mínimo. Subiu por causa dos sistemas brasileiros pagos que a primeira busca não achou e do MVP cortado para 9,5 dias, mas nenhum dos 20 compradores simulados compraria e o conselho teve um voto contra."
---

# Triagem: Guia do Hóspede

> **Etapa:** Triagem (`/triage`, segunda rodada, depois da lapidação) · **Resultado:** Aprovada · 2026-12-17
>
> Aprovada na segunda triagem, depois da lapidação: nota 25 de 35, o mínimo. Subiu por causa dos sistemas brasileiros
> pagos que a primeira busca não achou e do MVP cortado para 9,5 dias, mas nenhum dos 20 compradores simulados
> compraria e o conselho teve um voto contra.
>
> **Próximo passo:** o `/market` prova primeiro que o porteiro aceita a lista no formato do prédio e que o
> anfitrião paga por ela, porque a aprovação está no mínimo e depende dessas duas coisas.

## Resultado
**Aprovada: nota 25 de 35 (mínimo 25).** A versão que segue é a lapidada (`refine.md`): R$ 19 por imóvel por mês de
1 a 3 imóveis, R$ 15 a partir do quarto, público de 1 a 20 imóveis, só Brasil, MVP sem tradução por IA, sem PDF e
sem apagamento agendado. A primeira triagem, sobre a versão de R$ 29, deu 23 (Reprovada). A aprovação é frágil: um
ponto a menos em qualquer critério reprova, e a nota de Disposição a pagar vem de concorrentes que eu só li em parte.

## Notas por critério
| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 3 | Sinais indiretos: os guias do Airbnb de 2026 recomendam entregar a lista de hóspedes e a placa à portaria ([guia para anfitriões](https://news.airbnb.com/wp-content/uploads/sites/4/2026/08/2026_guia_anfitrioes.pdf)); o Painel do Condomínio está em mais de 50 condomínios ([Airbnb](https://news.airbnb.com/br/pagina-especial-reune-informacoes-essenciais-para-a-comunidade-condominial)); há prédio com formulário próprio no Jotform ([exemplo](https://www.jotform.com/form/240556155808662)); pelo menos três sistemas brasileiros vendem pré-check-in ou guia ao anfitrião pequeno (seção Concorrentes); cerca de 500 mil anúncios ativos no Brasil ([Airbnb/FGV](https://news.airbnb.com/br/airbnb-movimentou-r-113-bilhoes-na-economia-brasileira-em-2025-aponta-est/)). Sem volume de busca, sem avaliações de cliente e sem lei: a exigência vem do regimento de cada prédio. Consultas em 2026-12-17 | Volume de busca com fonte para "lista de hóspedes condomínio", ou grupos de anfitriões com a pergunta medida |
| Disposição a pagar | 3 | Pelo teste do substituto grátis: Forms, WhatsApp, o guia do Airbnb e o plano grátis do Hostfully fazem a coleta e o guia; o que o produto faz a mais é a lista no formato de cada prédio, que é trabalho que o anfitrião deixa de fazer. Um concorrente cobra pelo problema vizinho: o HotelGestão cobra R$ 99 por mês até 3 imóveis, com pré-check-in ([HotelGestão](https://hotelgestao.com.br/sistema-para-aluguel-por-temporada), página lida); Hospeda (R$ 39,90) e Hospedei (R$ 39) aparecem no resumo da busca, páginas não lidas por inteiro. Nenhum deles menciona portaria. Contra: 0 de 20 compradores simulados compraria, 15 pelo hábito de resolver de graça, 3 já pagam um sistema com check-in e guia, e o "caro" mediano do painel é R$ 23,50 por imóvel, perto dos R$ 19. Ninguém pagou ainda pela lista | Um anfitrião pagando pela lista, ou um porteiro aceitando o formato; confirmar o que Hospeda e Hospedei entregam |
| Aquisição barata | 4 | Loop: cada hóspede abre o link e vê o rodapé no plano grátis, e o porteiro recebe o mesmo formato de vários anfitriões do prédio. O rodapé some no plano pago, então o loop depende da base grátis. Cauda longa sem concorrente forte: a busca por modelo de lista de hóspedes para portaria não trouxe modelo pronto. Sem medida de conversão do rodapé | Dado de conversão do rodapé, ou um grupo de anfitriões onde o tema se repete |
| Tamanho do MVP | 4 | Editor do guia 1,5 + página pública 1,5 + pré-check-in com upload 2 + lista da portaria por prédio com `wa.me` e página para imprimir 2,5 + código liberado no dia 1 + apagamento por botão e por expiração no acesso 1 = 9,5 dias, nota 4 (até 10 dias). Upload e cobrança por plano já vêm no core; sem tradução por IA, PDF e Vercel Cron. A conta fica a meio dia do limite: passar de 10 dias leva a 3 | Cortar mais um item, ou provar o modelo de lista com um prédio antes |
| Encaixe no portfólio | 4 | Stack do core, pt-br e cobrança por cartão na Stripe; o Pix é "invite only" para empresa no Brasil (`core/docs/PAYMENTS.md`), então o MVP cobra por cartão. Sem app do portfólio no ar | Já está no teto enquanto o portfólio não tiver app |
| Potencial de receita | 4 | R$ 15 por imóvel por mês para quem tem 4 imóveis ou mais: um gestor com 5 imóveis paga R$ 900 por ano, cerca de US$ 170 (câmbio de R$ 5,30 do `idea.md`, não conferido). Quem tem 1 imóvel paga R$ 228 por ano, cerca de US$ 43, nota 3 sozinho. A nota 4 depende de haver clientes com vários imóveis: o HotelGestão vende planos de até 10, 30 e 80 imóveis, o que mostra que o público existe, mas não quantos operam sem PMS. Os 6 gestores simulados também não comprariam | Dado de quantos gestores com 4 a 20 imóveis operam sem PMS, ou um cliente real com 4 imóveis ou mais |
| Operação enxuta | 3 | Estimativa de 2 a 3 horas por semana com 100 clientes pagantes: hóspede que trava no upload, pedido de apagamento (LGPD, agora sem rotina agendada), anfitrião que não sabe montar o modelo do prédio, gestor com vários prédios. Passos manuais: o anfitrião cria as reservas e o modelo de cada prédio. Algumas horas por semana é a nota 3 da política; a triagem anterior deu 4 ao mesmo cálculo e esta rodada ficou no 3 por causa da faixa de gestores | Importação da reserva do Airbnb (fora do MVP) |
| **Total** | **25/35** | | |

## Checagem da Triagem
- [x] Conselho: a maioria não disse "não investiria": 2 investiriam com condições, 0 sem condições, 1 não investiria;
  nota média 4 de 10.
- [x] Concorrente cobrando ou demanda de busca: HotelGestão cobra R$ 99 por mês por pré-check-in no Brasil
  ([HotelGestão](https://hotelgestao.com.br/sistema-para-aluguel-por-temporada)); Touch Stay e Chekin cobram por partes
  do problema ([Touch Stay](https://touchstay.com/pricing-page?hsLang=en), [Chekin](https://chekin.com/pt/preco/),
  consulta em 2026-12-17).
- [x] MVP cabe no core em até 3 semanas: 9,5 dias pela conta da `core-stack.md`.
- [x] Área regulada: permitida, com condições (seção abaixo).

## Área regulada
Toca dados pessoais (LGPD no Brasil) e pode tocar dados de menores, porque hóspede pode ser criança. A Espanha e
Portugal saíram do lançamento, então o RGPD e o SES.Hospedajes ficam para uma expansão.
- **Brasil.** A LGPD vale para o anfitrião, o condomínio e o produto. A leitura jurídica que achei (coluna do Conjur)
  diz que dado de hóspede só se guarda enquanto a pessoa é hóspede
  ([Conjur](https://www.conjur.com.br/2021-out-05/opiniao-lgpd-tratamento-dados-hoteis-predios-comerciais//?print=1),
  consulta em 2026-12-17; é opinião, não norma). Guias de condomínio recomendam coletar o mínimo, nome e número do
  documento. O TJSP já decidiu que o condomínio não pode exigir cópia autenticada de documento de hóspede nem
  horário de entrada ([Airbnb, pareceres](https://ar.airbnb.com/e/pareceresedecisoesaplicaveis), consulta em
  2026-12-17; página da plataforma). Dado de menor exige cuidado reforçado pela LGPD (art. 14); não achei fonte sobre
  hóspede menor em condomínio, então fica como pendência de parecer jurídico.
- **O produto não pode prometer:** que a portaria vai aceitar a lista, que cumpre a FNRH, nem que o anfitrião está em
  conformidade com a LGPD.
- **Cobrança e canal:** assinatura por imóvel, grupos de anfitriões e SEO são permitidos. Sem captação regulada.
- **O MVP precisa ter:** pedir só nome, número do documento e placa (foto do documento só quando o prédio exigir),
  aviso de LGPD para o hóspede, prazo de apagamento e termo para o anfitrião, que é o controlador. Como o apagamento
  agora é por botão e por expiração no próximo acesso, o dado de um anfitrião que nunca volta ao painel fica guardado
  além do prazo: o `/screens` e o `/decide` precisam fechar isso (por exemplo, apagar também no acesso do hóspede ao
  link depois do check-out).

## Conselho
Dois membros investiriam com condições e um não investiria (notas 4, 3 e 5 de 10; média 4). Riscos que mais de um
levantou: a lista da portaria é a única cunha e é fácil de copiar, o mercado não tem tamanho medido, os substitutos
grátis são fortes, e falta prova do porteiro e de pagamento. As condições: aceite de um porteiro ou síndico, anfitriões
com compromisso de pagamento antes de construir, o caminho do hóspede que não preenche e o posicionamento em torno da
lista, não do guia. Detalhes em `founder/board.md`.

## Concorrentes
Quem resolve hoje: guia do Airbnb, Hostfully (1 guia grátis em pt-br), Touch Stay, Smoobu, Chekin, Stays com a Igoove,
a FNRH digital, Forms mais WhatsApp, e, achados nesta rodada, os sistemas brasileiros HotelGestão (R$ 99 por mês até
3 imóveis, com pré-check-in e envio de código no plano Gestor), Hospeda (R$ 39,90) e Hospedei (R$ 39). Ninguém
encontrado monta a lista da portaria para o anfitrião pequeno; para o HotelGestão a página lida diz isso, para Hospeda e
Hospedei a leitura foi parcial. Não achei avaliações nem reclamações de clientes. Ameaça maior que na primeira rodada:
qualquer um dos três pode acrescentar a lista em semanas, e o R$ 19 por imóvel fica perto do preço por imóvel deles
(R$ 13 a R$ 33). Tudo em `founder/competitors.md`.

## Mercados
| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | pt-br | HotelGestão, Hospeda, Hospedei, Hostfully, Smoobu, Stays, Chekin (FNRH); ninguém com lista da portaria | R$ 19 (US$ 3,60) proposto; sistemas brasileiros R$ 39 a R$ 99 por mês (US$ 7,50 a US$ 18,70) | Indireto: guias do Airbnb e painel do condomínio | [Airbnb](https://news.airbnb.com/br/pagina-especial-reune-informacoes-essenciais-para-a-comunidade-condominial) |
| Portugal | pt-pt | Chekin, Check-in Scan, Guesty, Lodgify | € 3,95 (cerca de US$ 4,60) no Chekin | Obrigação de comunicar ao SIBA | [GuestReady](https://www.guestready.com/pt/blog/siba-comunicacao-boletim-sef-aima/) |
| Espanha | es | Chekin, Check-in Scan, Lodgify, Smoobu | € 3,95 no Chekin | Obrigação com multa desde 2 de dezembro de 2024 | [Moncloa](https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/interior/paginas/2024/021224-registro-hospedaje-alquiler-vehiculos.aspx) |
| México, Argentina, Chile | es | não pesquisado a fundo | sem preço | A busca anterior não achou a regra de portaria nem hábito da lista | [Airbnb](https://www.airbnb.com/e/civismo) |

Portugal e Espanha ficam fora do lançamento: o mercado de registro está ocupado e a lista da portaria é uma
necessidade do condomínio brasileiro. O equivalente local do diferencial em México e Argentina não foi confirmado.

## Compradores simulados
0 de 20 comprariam (0%), e esse número é teto, não previsão. Quebra: 15 por hábito (resolvem de graça com WhatsApp e
Forms, ou já pagam um sistema com check-in e guia), 4 por preço e 1 por falta de necessidade. As objeções que mais se
repetiram: o porteiro aceitar o formato (19 de 20 citam a portaria como dúvida ou condição), o hóspede subir documento
num link desconhecido (12) e pagar todo mês quem aluga pouco, com 8 pedindo cobrança só nos meses com reserva ou por
reserva. Os 6 gestores de 4 a 20 imóveis também não comprariam. Faixa de preço mediana por imóvel por mês: "caro" R$ 23,50,
"pechincha" R$ 9. Resultado em `founder/panel-quick/results.md`.

## Riscos para as próximas etapas
- Provar que o porteiro aceita a lista no formato do prédio, antes de qualquer outra coisa.
- Provar que alguém paga pela lista: os concorrentes brasileiros cobram por outras coisas, e o painel não achou comprador.
- Testar cobrança só nos meses com reserva ou por reserva contra a mensalidade (8 de 20 pedem).
- Confirmar o que Hospeda e Hospedei entregam e se já têm lista para portaria.
- Medir se o hóspede preenche o documento sem travar e se o rodapé traz anfitriões novos.
- Achar quantos gestores de 4 a 20 imóveis operam sem PMS: a nota de Receita depende disso.
