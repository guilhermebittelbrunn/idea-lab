---
etapa: triage
veredito: continue
nota: 25
data: 2026-12-11
resumo: "Aprovada: nota 25 de 35 (mínimo 25), no limite. Passa com demanda, disposição a pagar e canal em 3 de 5; o termo assinado e a lista de evacuação são a razão de compra, e há concorrentes de US$ 15 a US$ 31 com termo."
---

# Triagem: Recepção por QR

> **Etapa:** Triagem (`/triage`) · **Resultado:** Aprovada · 2026-12-11
>
> Aprovada: nota 25 de 35 (mínimo 25), no limite. Passa com demanda, disposição a pagar e canal em 3 de 5; o termo assinado e a lista de evacuação são a razão de compra, e há concorrentes de US$ 15 a US$ 31 com termo.
>
> **Próximo passo:** o Mercado escolhe um comprador e um país estreitos e testa se o termo local vence Vizito e Villo; a Monetização testa preço acima de US$ 25 e a prova de pagamento.

## Resultado
**Aprovada: nota 25 de 35 (mínimo 25).** A ideia passa por exatamente um ponto, sem nenhum critério em 1 e com a checagem da Triagem inteira. O rascunho estimava 29: a diferença vem do tamanho do MVP (a exclusão automática e a saída do visitante tinham ficado fora da conta), da aquisição (o rodapé do e-mail chega ao visitante e não a quem compra) e da disposição a pagar (há concorrentes com termo mais baratos).

## Notas por critério
| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 3 | Sinais indiretos: SwipedOn com 305 avaliações e Envoy com 428 ([Capterra](https://www.capterra.com/p/134219/SwipedOn/) e [Capterra UK](https://www.capterra.co.uk/software/146386/swipedon), 2026-12-11); a AEPD pediu aviso e dado mínimo no registro de visitas ([AEPD](https://www.aepd.es/documento/ai-00254-2025.pdf), 2026-12-11); na LGPD a empresa que recebe é a controladora ([Senior](https://www.senior.com.br/blog/controle-de-visitantes), 2026-12-11). Sem volume de busca com fonte. Nenhuma norma fixa registro de visitas: o guia de segurança encontrado só recomenda ([Comcare](https://www.comcare.gov.au/office-safety-tool/spaces/reception-areas/emergencies-and-visitors), 2026-12-11). | Volume de busca de "libro de visitas digital" com fonte, ou uma exigência de auditoria que force o registro. |
| Disposição a pagar | 3 | Sete concorrentes cobram pelo mesmo problema, de US$ 15 a US$ 131. Teste do substituto grátis: os três planos grátis não trazem o termo assinado, e a lista de quem está dentro com saída não aparece nos planos grátis conferidos. No painel, os 4 que compram citam evacuação e auditoria, e 16 passam, 9 por hábito com o caderno. Mas Villo e Vizito já vendem QR com termo por US$ 15 a US$ 31. | Quem compra apontar o termo e a evacuação como a razão da compra com fonte de fora do painel (pré-venda, carta de intenção), e achar reclamação de preço ou de recurso nos concorrentes com termo. |
| Aquisição barata | 3 | Um canal nomeado: o e-mail com a cópia do termo leva a marca a cada visitante, e parte deles trabalha em administrativo ou facilities, mas quem compra não vê o rodapé. Termos de cauda longa em três idiomas e diretórios (Capterra, GetApp) também aparecem; os diretórios põem o produto ao lado dos mesmos grátis. Coworkings que usam Nexudus já têm check-in de visitante incluído ([Nexudus](https://nexudus.com/visitor-management/), 2026-12-11). Primeira página dos termos não conferida. | Medir quem ocupa a primeira página de "libro de visitas digital" e "registro de visitas RGPD" (se for fórum ou blog pequeno, sobe para 4), ou um teste do rodapé que mostre cliques. |
| Tamanho do MVP | 3 | Conta da core-stack: página pública do QR e formulário (1,5 dia) + assinatura na tela (1,5) + 2 e-mails, ao anfitrião e a cópia ao visitante (1) + pré-registro por link (1) + lista de presentes com saída (2) + exclusão agendada por prazo (2,5, Vercel Cron) + termo configurável por empresa e idioma (1) = 10,5 dias, nota 3. Nada fora do core. | Cortar a exclusão agendada (apagar ao abrir a lista) ou o pré-registro leva a 5 ou menos de 10 dias, e a nota sobe para 4. |
| Encaixe no portfólio | 4 | Stack do core, pt-br, en e es no core, cobrança por cartão pela Stripe na Espanha e no México ([Stripe](https://docs.stripe.com/payments/payment-methods/payment-method-support), 2026-12-11). Sem app do portfólio no ar no mesmo mercado. | Teto atual de todas as ideias, enquanto o portfólio não tem app no ar. |
| Potencial de receita | 5 | US$ 25 por mês dá US$ 300 no primeiro ano (R$ 1.713 a R$ 5,71), no melhor mercado, a Espanha, onde Vizito cobra € 29,95. Expansão com evidência: sede extra e plano com aviso por Slack, Teams ou WhatsApp como fazem InstaCheckin e SwipedOn. Preço de US$ 15 a US$ 20 de Villo derrubaria para 4 (US$ 180 a US$ 240). | Já é 5 com o preço de US$ 25. |
| Operação enxuta | 4 | Cadastro, cobrança e exclusão automáticos; suporte por e-mail, pedidos de contrato de operador de dados e visitante sem celular dão por volta de 2 a 3 horas por semana com 100 sedes pagantes. Passo manual: responder pedido de DPA e de exportação. | Modelo de DPA e página de dados publicados reduzem o suporte; nota 5 só com suporte raro. |
| **Total** | **25/35** | | |

## Checagem da Triagem
- [x] Conselho: a maioria não disse "não investiria": 2 de 3 investiriam com condições (Offers 4, Product 6), 1 não investiria (Monopoly 3); média 4,3 de 10.
- [x] Concorrente cobrando ou demanda de busca: Vizito, € 29,95 por sede ([Capterra](https://www.capterra.com/p/147970/Vizito/pricing/), 2026-12-11), e mais seis.
- [x] MVP cabe no core em até 3 semanas: 10,5 dias pela conta acima.
- [x] Área regulada: dados pessoais comuns; modelo de cobrança e canal permitidos (seção abaixo).

## Área regulada
Aplica-se em grau leve: o produto guarda nome, empresa e assinatura de visitantes, que são dados pessoais comuns, sem dado sensível nem de menores no MVP.

- **Espanha e Portugal (RGPD):** informar o visitante no momento da coleta (artigo 13) e coletar só o necessário; a AEPD tratou isso para folhas de visita em 2025 ([AEPD](https://www.aepd.es/documento/ai-00254-2025.pdf), 2026-12-11). Pedir cópia do documento do visitante já foi sancionado em hotéis, por excesso de dado: PS/00331/2023, € 2.000, e PS/00499/2022, € 75.000, segundo resumo de terceiros achado na busca de 2026-12-11, sem conferir na resolução. O MVP não pede documento.
- **Brasil (LGPD):** a empresa que recebe é a controladora; finalidade informada, dado mínimo e eliminação quando a finalidade acaba ([Senior](https://www.senior.com.br/blog/controle-de-visitantes) e [Serpro](https://www.serpro.gov.br/privacidade-protecao-dados/aviso-de-privacidade-controle-de-acesso), 2026-12-11). Não achei prazo de guarda fixado pela ANPD para visitantes; o prazo fica configurável, sem número prometido.
- **O produto não pode prometer** que a assinatura na tela vale como prova em auditoria ou juízo, nem que torna a empresa "em conformidade". Pode dizer que registra data, hora e aviso mostrado.
- **Cobrança e canal:** assinatura por sede e e-mail de cópia ao visitante são permitidos. O e-mail com o rodapé do produto não pode usar o dado do visitante para outra finalidade; o rodapé é só a marca.
- **O MVP precisa de:** aviso de dados no formulário, prazo de guarda configurável com exclusão, modelo de contrato de operador de dados e página dizendo onde os dados ficam. Cinco dos 20 compradores do painel pediram o contrato ou a indicação de onde os dados ficam.

## Conselho
Dois membros investiriam com condições e uma não investiria. O risco que mais de um levantou: o grátis e o barato são a comparação real, e o canal só chega ao visitante, que não compra. As condições estão em `founder/board.md`: foco num comprador e país estreitos, prova de pagamento antes de construir além do MVP, definição da saída do visitante, e modelos de termo revisados.

## Concorrentes
Sete cobram de US$ 15 a US$ 131. Os mais próximos são Vizito (€ 29,95, QR e termo, sem português) e Villo (US$ 15 a US$ 20, QR e termo, em inglês). O preço de US$ 25 não é o menor, ao contrário do que o rascunho dizia. Detalhes em `founder/competitors.md`.

## Mercados
| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Espanha | espanhol | Vizito, Villo, IRIGuest, SignInSafe, Lobbipad, Archie | € 29,95 (≈ US$ 31); Villo US$ 15 a 20 | AEPD 2025 sobre folhas de visitas | [Capterra España](https://www.capterra.es/directory/10020/visitor-management/software), [AEPD](https://www.aepd.es/documento/ai-00254-2025.pdf) |
| México | espanhol | InstaCheckin (listado, só inglês na ficha), Lobbipad, iVisitor, Archie | de € 41 (≈ US$ 43) em Lobbipad | fichas no Capterra México | [Capterra MX](https://www.capterra.mx/software/152958/lobbipad) |
| Brasil | português | TimeTec VMS e Visitor PASS (grátis), Senior, Wise Offices, Elo (prédios e grandes empresas) | só sob consulta | LGPD cobra finalidade e dado mínimo | [Wise Offices](https://wiseoffices.com.br/en/modulos/gestao-de-visitantes/) |
| Portugal | português | VisitLog, Lobbipad | de € 41 em Lobbipad | RGPD | [Capterra PT](https://www.capterra.pt/software/136157/visitlog) |
| EUA, Reino Unido, Canadá, Austrália | inglês | SwipedOn, Envoy, Villo, Sign In App, Kisi, InstaCheckin, VisitUs | US$ 15 a US$ 131 | 305 e 428 avaliações | [Capterra](https://www.capterra.com/p/134219/SwipedOn/) |

Os dois mercados de português e o México têm menos oferta de preço publicada para empresas pequenas: no Brasil, os produtos achados são grátis ou de portaria para prédios, e em Portugal e no México só achei Lobbipad e fichas sem preço. Isso é uma abertura a confirmar no Mercado, não uma prova de demanda. No inglês a diferença é só preço e fica para a expansão. No Pix, Bizum ou MB Way não há dependência: o produto cobra por cartão.

## Compradores simulados
4 dos 20 comprariam (20%), teto e não previsão. Quem compra: os que passaram por auditoria ou por simulado de evacuação (todos citam `need`). Objeções que mais se repetem: o caderno resolve (9), dúvida de que a assinatura na tela vale como prova (4 passam por isso), pedido de crachá impresso e catraca (8), visitante sem celular (5) e onde os dados ficam e contrato de operador (5). Indústria leve: 0 de 4 comprariam.

## Riscos para as próximas etapas
1. **O Mercado** confirma se existe um comprador estreito (escritório ou coworking com visitante de cliente, num país) em que o termo local vence Vizito e Villo. A indústria leve pede crachá e catraca, que ficam fora do MVP, e nenhum dos 4 compradores simulados era de indústria.
2. **A Monetização** testa um preço acima de US$ 25 e a prova de pagamento; as faixas "caro" dos compradores ficam entre US$ 20 e US$ 60.
3. **A saída do visitante** precisa de desenho: sem tablet nem crachá, a lista de quem está dentro depende do link no e-mail ou de saída automática.
4. **O SEO** mede a primeira página dos termos de cauda longa em espanhol e português.
5. A nota está no corte: qualquer queda na Aquisição, na Demanda ou na Disposição a pagar reprova a ideia nas etapas seguintes.
