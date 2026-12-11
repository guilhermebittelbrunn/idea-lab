---
etapa: triage
veredito: kill
nota: 23
data: 2026-12-11
motivo: Mercado cheio de apps pagos e de material grátis, mercado de naturalização em queda e compra única de US$ 20 a US$ 40; nenhuma versão alternativa passou (a melhor também ficou em 23 de 35).
resumo: "Reprovada: nota 23 de 35 (mínimo 25). Muitos apps pagos e material grátis, pedidos de naturalização 43% menores que um ano antes e compra única de US$ 20 a US$ 40. Nenhuma versão alternativa passou: a melhor também tirou 23."
---

# Triagem: Prova de Cidadania

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-11
>
> Reprovada: nota 23 de 35 (mínimo 25). Muitos apps pagos e material grátis, pedidos de naturalização 43% menores que um ano antes e compra única de US$ 20 a US$ 40. Nenhuma versão alternativa passou: a melhor também tirou 23.
>
> **Próximo passo:** a ideia tem nota de 21 a 24 e nenhum ajuste anterior; a recomendação é ajustar a ideia e triar de novo, mirando Aquisição barata e Potencial de receita.

## Resultado
**Reprovada: nota 23 de 35 (mínimo 25).** Faltam 2 pontos, em Aquisição barata (2) e Potencial de receita (2). A estimativa do pedido era 28 de 35: ela não tinha considerado os mais de dez apps pagos já na loja, o grátis em português e espanhol, nem a queda dos pedidos. Das cinco versões alternativas testadas, nenhuma passou (a melhor, `pt-garantia`, também tirou 23). A checagem da Triagem falha só na nota: conselho, concorrente cobrando, tamanho do MVP e área regulada estão em ordem.

## Notas por critério
| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 4 | Obrigação de quem quer a cidadania; cerca de 818.500 naturalizações no ano fiscal de 2024 ([USCIS](https://uscis.gov/sites/default/files/document/fact-sheets/USCIS-Celebrates-Constitution-Day-and-Citizenship-Day-2024-Fact-Sheet.pdf)); o Citizen Now tem cerca de 8.100 avaliações no Google Play, nota 4,9 ([AppFollow](https://apps.appfollow.io/android/citizen-now-us-citizenship/net.citizennowapp?country=us), 2026-12-11). Fica em 4 e não em 5 porque o mercado encolhe: 140.179 pedidos no 3º trimestre fiscal de 2026 contra 245.879 um ano antes, e as aprovações caíram cerca de 76% ([NFAP](https://nfap.com/wp-content/uploads/2026/07/Naturalization-Trends.NFAP-Policy-Brief.July-2026.pdf) e [Bloomberg Government](https://news.bgov.com/daily-labor-report/citizenship-approvals-plummet-a-year-into-trumps-second-term), 2026-12-11). | Número de volume de busca em espanhol e português, que não achei em fonte pública. |
| Disposição a pagar | 3 | Vários concorrentes cobram (US$ 19,99 a US$ 39,99 vitalício). Substituto grátis forte: USCIS, USAHello com as 128 perguntas em espanhol e português, YouTube. O que o produto faz a mais é a explicação em português, o ditado corrigido e a simulação do N-400, e os pagos já fazem parte disso. A única listagem com português (Citizen Pro) mostra US$ 2,99 ([App Store](https://apps.apple.com/app/id6748588043), 2026-12-11). No painel, 4 de 20 compram, todos por medo de reprovar após pagar US$ 710. | Teste lado a lado em que candidatos reais paguem pela explicação em português em vez do PDF grátis; reclamações públicas dos apps pagos. |
| Aquisição barata | 2 | Os canais são hipóteses: nenhuma organização foi contatada. A primeira página de busca em espanhol e português já tem USAHello, Univision e jornais com as 128 perguntas de graça. As organizações comunitárias dão aula e ajuda com o N-400 (a MAPS cobra US$ 20, [MAPS](https://maps-inc.org), 2026-12-11), ou seja, são também o substituto. No painel, nove dos 16 que não compram citam confiança e só comprariam com indicação da igreja, da ONG ou do grupo de WhatsApp. O loop do cônjuge e do certificado só funciona depois de haver clientes e acontece uma vez por família. | Um acordo de cupom assinado com uma organização lusófona; 20 a 30 compras sem anúncio com custo medido. |
| Tamanho do MVP | 4 | Conta da `core-stack.md`: banco de 128 perguntas e simulado com regra de parada em 12 certas ou 9 erradas (1,5 + 2 dias), leitura e ditado com a voz do navegador (2), entrevista por IA sobre o resumo do N-400 (1,5 de IA + 1,5 de formulário). Cobrança, login e landing contam zero. Total 8,5 dias, nota 4. O conteúdo (128 explicações em dois idiomas, com revisão) é trabalho editorial fora dessa conta. | Cortar a entrevista do N-400 para o lançamento leva a 5 dias, nota 5. |
| Encaixe no portfólio | 4 | Stack do core, pt-br, en e es, cobrança em dólar pela Stripe com cartão; nenhum app do portfólio no ar neste mercado. Máximo da régua enquanto não houver app no ar. | Não sobe. |
| Potencial de receita | 2 | O pedido cobra US$ 4,99, US$ 19,99 ou US$ 29,99 por processo, uma vez. O painel dá "começa a ficar caro" na mediana de US$ 15 e "caro demais" na mediana de US$ 30, e os quatro compradores dão teto de US$ 35 a US$ 55. Com cônjuge (US$ 9,99) e extras, a conta realista fica perto de US$ 25 (R$ 143) por cliente, no melhor mercado (EUA, espanhol ou português). Concorrentes: vitalício a US$ 19,99 (Citizen Now) e US$ 39,99 (Citizenry). O câmbio usado é R$ 5,714 ([SpaceMoney](https://www.spacemoney.com.br/economia/dolar-hoje/dolar-recua-cautela-pacote-fiscal/), 2026-12-09). | Preço de US$ 39,99 a US$ 59,99 aceito em teste real, ou venda por turma a organizações (a Civic Mirror cobra US$ 400 pela primeira turma, [Civic Mirror](https://civicmirror.com/faq), 2026-12-11). |
| Operação enxuta | 4 | Autoatendimento: pagamento automático e conteúdo escrito uma vez. Pede suporte por e-mail, a revisão das respostas quando o USCIS muda alguma (muda com eleições e nomeações) e a exclusão de dados do N-400 sob pedido; algo como 2 horas por semana com 100 clientes. | Não sobe. |
| **Total** | **23 de 35** | | |

## Checagem da Triagem
- [x] Conselho: a maioria não disse "não investiria": 2 investiriam com condições, 1 não investiria; média 4,0 de 10.
- [x] Concorrente cobrando: Citizen Now, Citizenry e outros, de US$ 19,99 a US$ 39,99 (ver Concorrentes).
- [x] MVP cabe no core em até 3 semanas: 8,5 dias pela conta da `core-stack.md`.
- [x] Área regulada: treino de prova é permitido com limites (seção abaixo).

A reprovação vem só da nota: 23 contra o mínimo de 25.

## Área regulada
Imigração é área regulada nos EUA, e o treino da prova é permitido se ficar fora do aconselhamento. O que vale:

- Só advogado e representante credenciado pelo Departamento de Justiça podem dar conselho jurídico de imigração; notários e "consultores" não podem ([USCIS](https://uscis.gov/legaladvice), 2026-12-11). A ajuda com formulário sem conselho é tolerada para parentes, amigos e preparadores de documentos.
- Alguns estados regulam quem presta "assistência não jurídica" em assuntos de imigração. A Califórnia exige registro, fiança e aviso de que não é advogado de quem faz esse serviço ([Business and Professions Code, seção 22441](https://law.justia.com/codes/california/code-bpc/division-8/chapter-19-5/section-22441/), 2026-12-11). A definição exata de "assunto de imigração" e o valor da fiança não foram confirmados no texto atual da lei; isso precisa de revisão jurídica antes do lançamento.
- **O app não pode prometer:** "você vai passar", opinar sobre elegibilidade, preencher o N-400 ou tratar a parte 9 (antecedentes) como orientação.
- **Cobrança e canal:** a compra única do treino é permitida. Repassar comissão a organizações lusófonas exige cuidado: a organização que ganha por venda não pode aconselhar o cliente sobre o caso dele.
- **O MVP precisa de:** aviso fixo de que não é orientação de imigração; política de dados escrita na tela; o resumo do N-400 digitado, sem guardar o formulário, com exclusão pelo cliente; data da última conferência do banco de perguntas. O plano de US$ 29,99 com entrevista sobre o N-400 só vende depois da revisão jurídica.

## Conselho
Dois membros investiriam com condições (Offers 4 de 10, Product 5) e um não investiria (Monopoly 3). Riscos repetidos: mercado cheio sem diferencial que o comprador veja, mercado em queda com compra única, canal sem prova, e a entrevista sobre o N-400 como ponto frágil de privacidade e de aconselhamento. O conselho vê a versão forte como um produto só, em português, com prévia grátis e garantia. Detalhes em `founder/board.md`.

## Concorrentes
Mais de dez apps pagos com as 128 perguntas; os principais cobram de US$ 0,99 por mês a US$ 39,99 vitalício, e o Citizenry e o Citizen Pro têm entrevista por voz ou vídeo com espanhol. Serviços de preenchimento do N-400 cobram de US$ 99,99 a US$ 199 e oferecem garantia do pedido, não da prova. O grátis (USCIS, USAHello, Univision, Citizenshipworks) cobre as perguntas em espanhol e português. Reclamação pública: só uma, sobre a entrevista simulada do Citizenry. A listagem do Citizen Pro mostra US$ 2,99, e não os US$ 24,99 por ano do rascunho; o conflito não foi resolvido. Tabela em `founder/competitors.md`.

## Mercados
| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| EUA, espanhol | es | Citizenry, Citizen Now, US Citizenship Test 2025, Civics Prepper e mais de dez | US$ 19,99 a US$ 39,99 vitalício (R$ 114 a R$ 229) | 818.500 naturalizações no ano fiscal de 2024; pedidos −43% em 2026 | [USCIS](https://uscis.gov/sites/default/files/document/fact-sheets/USCIS-Celebrates-Constitution-Day-and-Citizenship-Day-2024-Fact-Sheet.pdf); [NFAP](https://nfap.com/wp-content/uploads/2026/07/Naturalization-Trends.NFAP-Policy-Brief.July-2026.pdf), 2026-12-11 |
| EUA, português | pt | Só o Citizen Pro diz ter português; listagem com US$ 2,99 | US$ 2,99 (R$ 17) no app; grátis na USAHello e na MAPS | 725 mil nascidos no Brasil nos EUA em 2024, 33% naturalizados, cerca de 40% com inglês abaixo de "muito bem"; Flórida 178 mil e Massachusetts 130 mil | [Migration Policy Institute](https://www.migrationpolicy.org/article/brazilian-immigrants-united-states-2026), 2026-12-11 |
| EUA, inglês | en | Citizen Now e os demais | igual ao espanhol | mesmo volume; quem estuda em inglês tem mais opção grátis | idem |
| Espanha, CCSE (fase 2) | es | App oficial do Instituto Cervantes (grátis) e apps de €4,99 | €4,99 (conversão para dólar e reais fica para o `/market`, que não é etapa desta ideia ainda) | Inscrição de €85, 300 questões | [parainmigrantes.info](https://www.parainmigrantes.info/inscripcion-examen-nacionalidad-ccse/), 2026-12-11 |

O português é o mercado com menos oferta paga, e é onde a lacuna existe; ela é pequena e, pelo conselho, fácil de copiar. O Pix e os equivalentes locais não entram: o comprador paga em dólar, com cartão.

## Compradores simulados
4 de 20 comprariam (20%), é teto e não previsão. Os que compram são ansiosos pelo risco depois de pagar US$ 710; os 16 que não compram citam confiança (9), preço (4) e hábito de usar YouTube e PDF grátis (3). Objeções que mais se repetem: desconfiança de marca nova e medo de golpe de notário, "o PDF do USCIS é grátis", "a prova pode mudar de novo e o conteúdo ficar velho" e dúvida sobre a simulação por IA. O que viraria um "não": indicação da igreja, de uma ONG ou do grupo de WhatsApp; prévia grátis; garantia de atualização ou de reembolso. A faixa de preço do painel (mediana de "caro demais": US$ 30) é uma pista, não evidência, e vai para o `/monetize` se a ideia seguir.

## Riscos para as próximas etapas
Se a ideia seguir: (1) o `/market` precisa medir o tamanho da fatia que pede o produto em português e quantos pedidos vão realmente entrar em 2027; (2) o `/monetize` precisa testar um preço acima de US$ 30 e o custo da garantia; (3) a revisão jurídica da entrevista sobre o N-400 e da comissão a organizações vem antes de vender o plano maior.
