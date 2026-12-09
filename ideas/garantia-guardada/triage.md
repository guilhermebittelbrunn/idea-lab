---
etapa: triage
veredito: kill
nota: 21
data: 2026-12-08
motivo: receita de R$ 29 por ano fica abaixo de R$ 50 por cliente (nota 1) e nenhuma das três variantes chega a 25 sem nota 1
---

# Triagem: Garantia Guardada

## Veredito
Kill. O cofre de notas cobrado a R$ 29 por ano rende menos de R$ 50 por cliente no primeiro ano, o que dá nota 1 em Potencial de receita, e a nota total é 21 de 35. Os concorrentes diretos são gratuitos e as três variantes testadas também ficam abaixo do corte.

## Scorecard
| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 3 | Reclamações de garantia e conserto são volumosas: na página da Brastemp/Consul no Reclame Aqui, eletrodomésticos somam 71,53% das reclamações e "produto com defeito" 17,78% ([Reclame Aqui](https://www.reclameaqui.com.br/empresa/brastemp-consul/), consulta em 2026-12-08). O Idec tem página própria sobre perda da nota ([Idec](https://idec.org.br/dicas-e-direitos/perdi-nota-fiscal-e-agora), consulta em 2026-12-05). Sem volume de busca público e sem posts de fórum sobre guardar nota. Sinal indireto, nota 3 |
| Disposição a pagar | 2 | O único concorrente direto com dado, o [Novoto](https://apps.apple.com/br/app/novoto-guardar-nota-fiscal/id6742271998), é gratuito e lê a nota por IA (consulta em 2026-12-08). Teste do substituto grátis: o texto de reclamação é o único extra, e há modelos oficiais gratuitos do [Procon-SP](https://www.al.sp.gov.br/transparencia/participe/defenda-seus-direitos/210-cartas/) e do MPMG. Painel rápido: 2 de 20 compram, 13 de 18 dizem que a nota já está no e-mail ou na galeria. Teto 2 |
| Aquisição barata | 3 | Longa cauda nomeada: "perdi a nota fiscal", "garantia sem nota fiscal". A primeira página tem Idec e sites jurídicos, que não são resultados fracos. Sem loop: o cliente não envia nada a quem não usa o app. Sem comunidade nem diretório testado |
| Tamanho do MVP | 4 | Recurso de produto com garantia (2 dias), upload da nota (zero, já no core), tarefa agendada de aviso (2,5), template de e-mail (0,5), roteiro de reclamação com texto por modelo de IA (1,5) e cobrança com plano (zero) somam cerca de 6,5 dias, nota 4. Sem OCR nem NF-e |
| Encaixe no portfólio | 4 | Stack do core em pt-br e Brasil, sem app do portfólio no mesmo mercado (política, seção 1) |
| Potencial de receita | 1 | R$ 29 por ano, ou R$ 3,90 vezes 12 = R$ 46,80, e uma renovação. Sem expansão com evidência: o único comprador de ticket maior do painel citou R$ 9 por caso. Até R$ 50 por cliente no primeiro ano é nota 1 |
| Operação enxuta | 4 | Pagamento e aviso automáticos. Com 100 pagantes, cerca de 2 horas por semana de suporte por e-mail, mais revisão periódica do texto do roteiro quando o CDC ou o Procon mudarem |
| **Total** | **21/35** | Abaixo do corte de 25, e Potencial de receita está em 1 |

## Gate A
- [x] Conselho não votou "pass": os três votaram "fund if" (Offers 4, Monopoly 3, Product 5), média 4,0. Pela política atual, só a maioria de PASS conta como "pass", então passa.
- [ ] Concorrente cobrando ou demanda de busca: falhou. Nenhum concorrente direto cobra pelo cofre (o Novoto ganha com garantia estendida de seguradora) e não há volume de busca com fonte, só reclamações no Reclame Aqui e páginas do Idec.
- [x] MVP cabe no core em até 3 semanas: cerca de 6,5 dias úteis pela conta da `core-stack.md`.
- [x] Área regulada: não é área da seção 8, mas ver a seção abaixo.

## Área regulada
Não está entre as áreas da seção 8. O ponto de atenção é o texto de reclamação, que cita artigos do CDC. A garantia legal é de 90 dias para durável e de 30 dias para não durável (CDC, art. 26), a escolha entre troca, restituição e abatimento vem do art. 18, §1º, e a reclamação comprovada suspende o prazo (art. 26, §2º, I), segundo guias do consumidor consultados em 2026-12-08; o texto oficial do CDC precisa ser conferido no Planalto antes de ir para o produto. O produto não pode prometer que o texto garante troca ou reembolso, nem que substitui advogado ou Procon. O MVP precisa de aviso de que o texto é um modelo, de base nos modelos públicos do Procon-SP e do MPMG, e de cuidado com a LGPD, porque a nota traz CPF e endereço.

## Conselho
Voto 3 "fund if", média 4,0. Riscos que mais de um membro levantou: frequência de perda de garantia por falta de nota não medida (e a garantia legal não depende da nota), cadastro manual que cobra esforço agora por benefício meses depois, uso esporádico que derruba a renovação, e ausência de barreira contra cópia e de canal para os primeiros 100 usuários. Detalhes em `founder/board.md`. O conselho, o painel e os concorrentes vêm da rodada de 2026-12-05, reaproveitada porque o pitch não mudou desde então.

## Concorrentes
O [Novoto](https://apps.apple.com/br/app/novoto-guardar-nota-fiscal/id6742271998) é gratuito, lê a nota por IA, alerta o fim da garantia e vende garantia estendida; tem 9 avaliações na App Store e informou crescimento de 58% em itens cadastrados no primeiro trimestre ([Tecnoblog](https://tecnoblog.net/noticias/alta-de-58-app-avisa-sobre-garantia-de-celulares-e-outros-aparelhos/), consulta em 2026-12-08). O [Suas Garantias](https://apps.apple.com/us/app/-/id1668226271) lê o QR code do cupom e é gratuito. Reclamações de clientes sobre esses apps não achei. As queixas reais estão contra fabricantes e seguradoras de garantia estendida, por recusa de cobertura e demora. Detalhes em `founder/competitors.md`.

## Painel rápido
2 de 20 compram (10%), teto e não previsão. Quem compra é de família com filhos e já pagou conserto que talvez estivesse na garantia. Objeções mais repetidas: a nota já está no e-mail ou na galeria (13 de 18), cadastrar produto por produto dá trabalho, falta confiança em enviar nota com CPF a um app novo (3). Quase todo "não" vira "sim" com importação automática da nota, que está fora do core. Resultados em `founder/panel-quick/results.md`.

## Riscos para as próximas etapas
Ideia morta, sem próximas etapas. Quem reabrir precisa de um preço que passe de R$ 50 por cliente no primeiro ano e de um motivo para o cliente pagar quando o Novoto é grátis. Ver `variants.md`.
