---
etapa: triage
veredito: continue
nota: 25
data: 2026-12-16
resumo: "Aprovada no limite: nota 25 de 35 (mínimo 25). Há obrigação legal e concorrente que cobra, mas Disposição a pagar fica em 2: o Traqfood cobra € 19,99, apps grátis fazem o alerta, e 0 de 20 compradores simulados comprariam."
---

# Triagem: APPCC Digital

> **Etapa:** Triagem (`/triage`) · **Resultado:** Aprovada · 2026-12-16
>
> Aprovada no limite: nota 25 de 35 (mínimo 25). Há obrigação legal e concorrente que cobra, mas Disposição a pagar fica
> em 2: o Traqfood cobra € 19,99, apps grátis fazem o alerta, e 0 de 20 compradores simulados comprariam.
>
> **Próximo passo:** o Mercado precisa provar que o consultor de segurança alimentar indica o produto e achar o que o
> grátis e o Traqfood não fazem, antes de qualquer preço.

## Resultado
**Aprovada: nota 25 de 35 (mínimo 25).** A nota passa por um ponto de folga zero: qualquer critério a menos reprova. A obrigação
legal de guardar registros e o MVP pequeno seguram a nota; a Disposição a pagar (2) e a ausência de prova de canal são os
pontos fracos. Os três avisos que o rascunho já trazia (`substituto-gratis`, `so-preco`, `mercado-cheio`) se confirmaram.

## Notas por critério
| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 4 | O Regulamento CE 852/2004 e a RDC 216/2004 obrigam o registro (ver `idea.md`); há ao menos sete apps pagos e grátis disputando o tema. Sem volume de busca com fonte; AD Temp tem só 18 avaliações. Não é 5 porque a obrigação força o registro, não o digital | Volume de busca com fonte ou avaliações de concorrente na casa dos milhares |
| Disposição a pagar | 2 | Teste do substituto grátis: AD Temp grátis tem notificação contra tarefa esquecida; Mitti grátis tem agenda e PDF; o papel é aceito. O Traqfood cobra € 19,99, abaixo dos € 25. O painel deu 0 de 20, 17 por hábito. A diferença (plano por país, histórico sem edição) não foi provada com comprador | Prova de que o fiscal exige ou aceita o digital, ou reclamações de clientes dos pagos com fonte |
| Aquisição barata | 3 | Canal nomeado: busca de cauda longa por modelo e consultores. Primeira página de "plantilla registro temperaturas APPCC pdf": governos (Madrid, Euskadi), Qamarero, SafetyCulture; em inglês: SafetyCulture, Toast, FoodDocs, Lumiform. Consultor é o que mais o painel citou, e não há contato | Um consultor ou associação com acordo de indicação, ou termo com primeira página fraca |
| Tamanho do MVP | 4 | Conta da `core-stack.md`: 2 recursos (plano e registro, 3 dias) + regra de alerta (2) + tarefa agendada (2,5) + PDF (1,5) + e-mail de alerta (0,5) = 9,5 dias, nota 4. Organizações, upload de foto, cobrança e três idiomas são do core | Cortar para temperatura + alerta + PDF (cerca de 6,5 dias, nota 4 ainda; abaixo de 5 dias é 5) |
| Encaixe no portfólio | 4 | Stack do core, pt, en e es, cobrança em euro por cartão pela Stripe; sem app do portfólio no ar | Não sobe: 5 exige app do portfólio no mesmo mercado |
| Potencial de receita | 5 | € 25 por mês = US$ 27,17 (R$ 155); primeiro ano € 300 = US$ 325,98 (R$ 1.861), por unidade, na Espanha. Ao preço do Traqfood (€ 19,99, US$ 261 no ano) a nota continua 5. O painel achou € 25 perto do "caro demais" | Já é 5; o risco é o preço cair abaixo de US$ 200 por ano (€ 15,3 por mês) |
| Operação enxuta | 3 | Com 100 clientes: suporte por e-mail e configuração de plano por conta, curadoria dos limites de cada país, acompanhamento do lembrete agendado (falha de Cron = alerta que não chega), consultor pedindo acesso. Estimo 3 a 5 horas por semana | Plano por país fixo e lembrete com monitoramento automático |
| **Total** | **25/35** | | |

## Checagem da Triagem
- [x] Conselho: a maioria não disse "não investiria": 2 investiriam com condições, 1 não investiria; média 4,3 de 10
- [x] Concorrente cobrando ou demanda de busca: Traqfood a € 19,99 ([comparativo](https://hackceleration.com/es/labs/mejor/software-appcc), 2026-12-16) e appticc a € 29
- [x] MVP cabe no core em até 3 semanas: 9,5 dias pela conta da `core-stack.md` (dois dias a mais que o pedido estimou)
- [x] Área regulada: não é uma das áreas da seção 8; ver abaixo

## Área regulada
Segurança alimentar não está na lista da seção 8 da política, mas o produto registra o cumprimento de uma norma sanitária:
- Regra: Regulamento CE 852/2004, art. 5 (procedimentos com base no APPCC e registros); RDC 216/2004 (Brasil), que define
  registro como anotação com data e responsável. As faixas de multa não foram achadas em lei: uma fonte secundária
  ([Legalitas](https://www.legalitas.com/actualidad/que-tipo-de-sanciones-se-imponen-en-materia-de-manipulacion--)) cita infração
  leve até € 5.000 pela Lei 17/2011, sem confirmar o artigo nem que falta de registro cai ali (consulta em 2026-12-16).
- O produto não pode prometer: que o relatório "passa na inspeção", "cumpre a lei" ou "substitui o plano APPCC do consultor".
- O modelo de cobrança (assinatura) e o canal (busca e consultores) são permitidos.
- O MVP precisa de: aviso de que os limites são sugestão por país e o dono confirma; fonte e data de cada limite.

## Conselho
Duas lentes investiriam com condições (Offers: 4/10; Product: 6/10) e uma não investiria (Monopoly: 3/10). Os três apontaram o
mesmo risco: o alerta de registro esquecido, a cunha do rascunho, já existe no Traqfood, no AD Temp grátis e no Qamarero, e o
preço de € 25 fica acima do mais barato pago. Também apontaram a falta de prova e de canal. Detalhe em `founder/board.md`.

## Concorrentes
Traqfood € 19,99 (30 dias grátis), Trazabilidad Express € 39 a 49, appticc € 29, Andy APPCC € 24 a 85, Qamarero desde € 119,
FoodDocs US$ 79 a 299 mais taxa de adesão. De graça: Mitti (agenda e PDF grátis; histórico só no Premium), AD Temp, Safe Control,
APPCC Check, papel e modelos de governos. Reclamações de clientes: não achamos. Detalhe em `founder/competitors.md`.

## Mercados
| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Espanha | es | Traqfood, Trazabilidad Express, appticc, Andy APPCC, Qamarero; AD Temp grátis | € 19,99 a € 49 (US$ 21,72 a 53,24) | Obrigação legal; seis pagos em comparativo de 2026 | [comparativo](https://hackceleration.com/es/labs/mejor/software-appcc) |
| Portugal | pt | Safe Control grátis; nenhum pago com preço público achado | n/d | Mesma norma da UE; sem volume | [App Store](https://apps.apple.com/pt/app/safe-control/id6756633019) |
| Brasil | pt | Nenhum pago brasileiro com preço público achado; SafetyCulture com modelo RDC 216 | n/d | RDC 216; limites usados em planilhas de prefeituras (refrigerado até 5 °C, congelado −18 °C) | [Prefeitura de Guarulhos](https://portaleducacao.guarulhos.sp.gov.br/siseduc/portal/exibir/arquivo/9765/inline/) |
| México, Colômbia, Argentina, Chile | es | APPCC Check grátis (México) | n/d | Não pesquisado: fica para o `/market` | [App Store](https://apps.apple.com/mx/app/appcc-check/id1597331657) |
| Reino Unido e Irlanda | en | SFBB+, SafeTap, FoodDocs | £ 4,99 (US$ 6,48) | Pacote grátis da FSA | [App Store](https://apps.apple.com/gb/app/sfbb/id1405688537) |
| EUA, Canadá e Austrália | en | FoodDocs, Mitti, Toast com guias | US$ 79 a 299 | Registro varia por condado | [FoodDocs](https://www.fooddocs.com/pricing) |

O concorrente pago não aparece em Portugal nem no Brasil: ali o plano grátis do Mitti e o papel são o preço de referência, e
não achamos preço pago que sirva de âncora. É a abertura que o `/market` precisa testar, e o preço de € 25 não vale para lá sem teste.
O Pix e o MB Way não entram na conta: a cobrança em euro por cartão basta para a Espanha.

## Compradores simulados
0 dos 20 comprariam (é teto, não previsão). 17 passaram por hábito (papel funciona, o consultor entrega os modelos), 2 por preço
(o concorrente de € 20) e 1 por falta de necessidade (o fiscal nunca pediu digital). O que faria mudar: o consultor indicar o app
(a resposta mais repetida), o fiscal passar a exigir registro digital, uma versão grátis para uma unidade e tablet fixo na
cozinha. A faixa de preço dos compradores: "caro" entre € 10 e € 25 e "caro demais" entre € 15 e € 45.
Os cartões incluíram a objeção do concorrente de € 20, que veio do dossiê e não do painel.

## Riscos para as próximas etapas
1. Achar com consultores e donos reais se o relatório em PDF passa numa inspeção; sem isso, o painel diz que ninguém troca o papel.
2. Fechar com um consultor ou associação o canal dos primeiros 100 clientes.
3. Decidir o preço contra o Traqfood (€ 19,99) e o grátis; um teste de 30 dias parece obrigatório.
4. Conferir se o plano grátis do Mitti agenda e avisa registro atrasado (não confirmado) e o que o AD Temp faz além do alerta.
5. Pesquisar Portugal e Brasil, onde não há pago com preço público: ver se a lacuna é oportunidade ou falta de demanda.
