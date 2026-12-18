---
etapa: triage
veredito: kill
nota: 23
data: 2026-12-17
motivo: O Modera Brasil, do Ministério da Saúde, entrega grátis e em todo o país o núcleo da ideia; Disposição a pagar fica em 2 e nenhuma versão alternativa passa de 24.
resumo: Reprovada, nota 23 de 35 (mínimo 25). O Modera Brasil e o ModeraSP já dão meta, diário e AUDIT de graça, e só 1 dos 20 compradores simulados compraria. A melhor versão alternativa chega a 24.
---

# Triagem: Beber com Medida

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-17
>
> Reprovada, nota 23 de 35 (mínimo 25). O Modera Brasil e o ModeraSP já dão meta, diário e AUDIT de graça, e só 1 dos
> 20 compradores simulados compraria. A melhor versão alternativa chega a 24.
>
> **Próximo passo:** quem acompanha o card decide: descartar, ajustar a ideia e triar de novo (recomendado, a nota está
> a 2 pontos do corte), seguir mesmo assim ou seguir com a versão "grátis com parceiro".

## Resultado
**Reprovada: nota 23 de 35 (mínimo 25).** Faltam 2 pontos. O que segura a nota é Disposição a pagar (2 de 5): o
Modera Brasil, lançado em agosto de 2026 pelo Ministério da Saúde no Meu SUS Digital, e o ModeraSP já dão AUDIT, meta de
redução e diário de graça em português. Aquisição barata e Tamanho do MVP ficam em 3. A checagem da Triagem passa
inteira; só a nota reprova. Nenhuma das quatro versões alternativas nem a combinada passa de 24.

## Notas por critério
| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 4 | ModeraSP passou de 111 mil usuários cadastrados em maio de 2026 ([Prefeitura de SP](https://prefeitura.sp.gov.br/web/saude/w/modera-sp-estimula-redu%C3%A7%C3%A3o-no-consumo-de-%C3%A1lcool-e-ultrapassa-114-mil-acessos), 2026-12-17); o Ministério pôs o Modera Brasil em todo o país ([Ministério da Saúde](https://bvsms.saude.gov.br/modera-brasil-em-novo-aplicativo-do-meu-sus-digital-populacao-podera-medir-o-seu-consumo-de-alcool-e-verificar-riscos-para-a-saude/), 2026-12-17); Reframe tem cerca de 41 mil avaliações nos EUA; 15% dos adultos têm consumo abusivo ([InfoMoney](https://www.infomoney.com.br/?p=3100436), 2026-12-17). Sem volume de busca em português com fonte | Volume de busca de "como beber menos" e avaliações de um pago em português |
| Disposição a pagar | 2 | Pagam por redução: Reframe, Sunnyside e Burn Bar (R$ 99 por ano). Teste do substituto grátis: o Modera Brasil e o ModeraSP entregam AUDIT, metas, diário e assistente com conteúdo; o Drink Less (NHS) traz humor e sono. O plano por evento e a revisão com dinheiro poupado não aparecem neles, mas nenhum comprador simulado pediu isso: 19 de 20 não compram e 5 acham R$ 24,90 por mês já caro (mediana de "caro": R$ 27,50) | Prova de que o plano por evento muda o resultado (piloto com pessoas reais) e uma recusa do grátis que apareça em avaliações |
| Aquisição barata | 3 | Termos de cauda longa e datas de redução são canais nomeados, sem volume com fonte; a categoria vive nas lojas de apps e o produto é web (a Dana, do painel, prefere app na loja); o cartão compartilhável expõe dado que 4 de 20 não entregariam a uma marca nova | Loop que alcance quem não usa (parceiro de meta) ou um criador de saúde com acordo fechado |
| Tamanho do MVP | 3 | Conta pela [`core-stack.md`](../../.claude/core-stack.md): registro e meta (recurso 1,5 + regra da meta 1,5 = 3) + plano por evento (1,5) + AUDIT-C e encaminhamento (regra 1,5) + revisão de domingo (tarefa agendada 2,5 + e-mail 0,5 + cálculo de dinheiro e calorias 1 = 4) + 30 lições liberadas por dia (1,5 + 0,5 = 2) + calculadora na landing (0,5) + cartão compartilhável (página pública 1,5) = 14 dias, nota 3. O rascunho somava 7,5 e não contava AUDIT, cartão nem calculadora. Escrever as 30 lições é redação, fora da conta (3 a 5 dias) | Cortar o cartão e a calculadora leva a 12 dias, ainda nota 3; só abaixo de 10 dias chega a 4 |
| Encaixe no portfólio | 4 | Stack do core, pt, en e es; cartão pela Stripe; Pix na Stripe só por convite ([`PAYMENTS.md`](../../core/docs/PAYMENTS.md)); MB Way é método da Stripe para Portugal, de € 0,50 a € 5.000 ([Stripe](https://docs.stripe.com/payments/mb-way), 2026-12-17) | Nota máxima enquanto o portfólio não tem app no ar |
| Potencial de receita | 3 | R$ 199 por ano = US$ 34,7 com o dólar de R$ 5,7407 (PTAX de 11/12/2026, [Meu Dividendos](https://www.meusdividendos.com/indicadores/dolar)); € 49 em Portugal, cerca de US$ 55 pelo câmbio do rascunho, que não reconferi. No Brasil, melhor mercado com demanda e canal com fonte. Quem assina o mensal e sai depois dos 30 dias paga cerca de R$ 25 a R$ 75 (US$ 4 a 13): nota 3 vale só se o anual dominar | Anual como plano principal e retenção depois do dia 30 medida; preço acima de US$ 80 por ano |
| Operação enxuta | 4 | Com 100 clientes: cancelamento e troca de cartão no portal do core, revisão e lições por e-mail agendado, lições escritas uma vez. Sobram pedidos de exportação e exclusão de dado de saúde e suporte por e-mail, perto de 2 horas por semana | Autoatendimento de exportação e exclusão de dados |
| **Total** | **23/35** | | |

## Checagem da Triagem
- [x] Conselho: a maioria não disse "não investiria": 2 investiriam com condições (Offers 4/10 e Product 6/10) e 1 não investiria (Monopoly 3/10); média 4,3 de 10.
- [x] Concorrente cobrando ou demanda de busca: Burn Bar cobra R$ 99 por ano no Brasil ([Mobile Time](https://www.mobiletime.com.br/tapps/26/10/2026/burn-bar-dica-de-app/), 2026-12-17); Reframe e Sunnyside cobram em dólar.
- [x] MVP cabe no core em até 3 semanas: 14 dias pela conta da `core-stack.md`.
- [x] Área regulada: permitido com as exigências da seção abaixo.

## Área regulada
Saúde e dado sensível, no Brasil, em Portugal e na Espanha.
- **LGPD, art. 11:** dado de saúde é sensível e o tratamento sem finalidade assistencial pede consentimento específico ([Planalto, Lei 13.709](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/Lei/L13709.htm), consultada em 2026-12-17). A ANPD ainda não esclareceu como as plataformas de saúde se enquadram na exceção de proteção da saúde (art. 11, § 4º), então o produto fica no consentimento.
- **GDPR, art. 9 (Portugal e Espanha):** dado de saúde exige consentimento explícito, e cada Estado pode pôr condições a mais ([texto do art. 9](https://gdpr-info.eu/art-9/), 2026-12-17; confira no EUR-Lex antes de lançar).
- **Anvisa, RDC 657/2022:** software com finalidade médica declarada (diagnosticar, tratar) é dispositivo médico; aplicativo de bem-estar fica fora ([Anvisa, perguntas e respostas](https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2022/software-como-dispositivo-medico-perguntas-e-respostas/perguntas-respostas-rdc-657-de-2022-v1-01-09-2022.pdf/@@download/file), 2026-12-17). A pesquisa não achou critério para triagem por AUDIT-C, então a finalidade declarada decide.
- **Não pode prometer:** tratar ou diagnosticar dependência, "reduzir o consumo" como resultado clínico, substituir médico.
- **Cobrança e canal:** assinatura paga pela própria pessoa é permitida. O CONAR rege publicidade de bebida, não de app de moderação, mas anúncio e afiliado não podem mostrar nem sugerir o ato de beber ([Migalhas sobre o CONAR](https://www.migalhas.com.br/quentes/58265/publicidade-de-bebida-alcoolica-nao-deve-conter-apelo-sexual-define-conar), 2026-12-17; texto atual a conferir em conar.org.br).
- **O MVP precisa de:** consentimento explícito no cadastro, exportação e exclusão de dados, apelido em vez de nome, AUDIT-C com aviso e link do CAPS AD, do AA e do serviço de cada país, e texto que se declare ferramenta de bem-estar.
- **Correção ao rascunho:** o Brasil adotou a dose-padrão de 10 g de álcool em dezembro de 2024 ([manual técnico do ModeraSP](https://prefeitura.sp.gov.br/documents/d/saude/manual_tecnico_modera_mar25-pdf), 2026-12-17), e não os 14 g do CISA que o rascunho cita.

## Conselho
Dois investiriam com condições e um não investiria. Os três levantaram os mesmos riscos: o grátis público cobre o núcleo, o produto perde o motivo de pagar depois do dia 30 e não há fosso nem prova de resultado. O Product vê o plano por evento como a cunha real; o Monopoly o vê como função copiável. Memos em `founder/board/` e resumo em `founder/board.md`.

## Concorrentes
Reframe (US$ 59,99 a 119,99 por ano, sem português), Sunnyside (US$ 99,99 por ano, só inglês), Burn Bar (R$ 99 por ano, em inglês). De graça: Modera Brasil (nacional), ModeraSP (111 mil usuários), Drink Less (NHS) e Try Dry. Soberly atende em português, mas não achei o preço. Não achei avaliações em português que reclamem dos pagos. Detalhe em `founder/competitors.md`.

## Mercados
| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | pt | Burn Bar (en); Soberly; Modera Brasil e ModeraSP (grátis) | R$ 99 por ano no Burn Bar, cerca de US$ 17 | 111 mil usuários no ModeraSP; 15% de consumo abusivo | [Mobile Time](https://www.mobiletime.com.br/tapps/26/10/2026/burn-bar-dica-de-app/), [Prefeitura de SP](https://prefeitura.sp.gov.br/web/saude/w/modera-sp-estimula-redu%C3%A7%C3%A3o-no-consumo-de-%C3%A1lcool-e-ultrapassa-114-mil-acessos) |
| Portugal | pt | Reframe e Sunnyside em inglês; nenhum app em pt-PT achado | Reframe US$ 60 a 120 por ano; sem preço em euros achado | 20% bebem todo dia ou quase; 3,1% com consumo de risco elevado (2022) | [RTP](https://www.rtp.pt/noticias/pais/dependencia-de-alcool-quase-quadruplicou-em-portugal-mas-so-20-estao-em-tratamento_n1769447), 2026-12-17 |
| México, Espanha e outros | es | Reframe em espanhol | Reframe, US$ 60 a 120 por ano | Sem dado próprio nesta rodada | [App Store](https://apps.apple.com/ve/app/reframe-bebe-menos-y-prospera/id1485756576) |

O Modera Brasil e o ModeraSP só existem para quem tem o SUS, o que deixa Portugal e a Espanha sem o substituto público. Em Portugal, o dado de demanda é de consumo, não de busca por moderação, e o canal pt-PT não foi testado. Nenhum mercado dispensa o grátis no Brasil.

## Compradores simulados
1 dos 20 compraria (5%; é teto, não previsão). Motivos de recusa: hábito (6), não precisa (4), desconfiança de guardar dado de bebida (4), preço (4), conveniência (1). Objeções que se repetem: dá para anotar de graça; não registrariam dose na festa; esquecem na segunda semana; cancelariam depois dos 30 dias. Faixa de preço mensal (mediana): barato demais R$ 5, pechincha R$ 12, caro R$ 27,50, caro demais R$ 47,50. Cinco pediram registro grátis e cobrança só pelo resto. Resultados em `founder/panel-quick/results.md`.

## Riscos para as próximas etapas
Se a ideia seguir: provar o que o plano por evento muda para quem já usa o Modera Brasil; testar disposição a pagar em Portugal; decidir o que o assinante recebe depois do dia 30; desenhar o registro na festa; checar o enquadramento da triagem AUDIT-C na RDC 657.
