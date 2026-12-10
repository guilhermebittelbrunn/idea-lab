---
etapa: triage
veredito: kill
nota: 23
data: 2026-12-08
motivo: nota 23 de 35 (corte 25): Disposição a pagar em 2 porque a planilha própria é grátis e 0 de 20 compradores simulados assinam; a melhor variante chega a 24, ainda abaixo do corte.
---

# Triagem: controle de vencimentos de NR e ASO para consultor de SST

## Veredito
Kill. A nota é 23 de 35, abaixo do corte de 25, sem nenhum critério em 1. O gate A passa, mas o produto não
mostra o que faz a mais que a planilha do consultor, e a melhor variante (relatório com a marca do consultor)
sobe só para 24.

## Scorecard
| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 4 | Obrigação legal: treinamento de NR com reciclagem vencida é tratado como infração grave pela fiscalização ([climec.com.br](https://climec.com.br/blog/treinamentos-de-nr-com-reciclagem-vencida-infracao-gravissima-risco-de-embargo-imediato-climec-sst/), consulta em 2026-12-08). Guias recomendam alerta de 60 a 90 dias ([engehall.com.br](https://engehall.com.br/matriz-de-treinamento/)) e há planilhas de controle à venda na Hotmart ([hotmart.com](https://hotmart.com/pt-br/marketplace/produtos/planilha-inteligente-para-gestao-de-terceiros-e-normas-regulamentadoras/G105150683S)). Não achei volume de busca nem contagem de técnicos: por isso 4 e não 5. |
| Disposição a pagar | 2 | Teste do substituto grátis: a planilha própria e o calendário já fazem o controle, e o painel não mostra o que faz a mais (a importação e o alerta por e-mail são o ganho, ainda não provado). RSData e SOC vendem por proposta e a Conecta Gestão Pro vende acesso mensal na Hotmart, mas nenhum preço ou reclamação é público (`founder/competitors.md`). Painel: 0 de 20 compram; 6 dizem que o cliente não paga a mais (`founder/panel-quick/results.md`). Teto 2 pela política. |
| Aquisição barata | 3 | Canal nomeado e alcançável: grupos de WhatsApp e LinkedIn de técnicos de SST e a Hotmart, onde a Conecta Gestão Pro e as planilhas já vendem. Sem custo ou volume medido. O produto não tem loop: quem vê o relatório é o dono da empresa, não outro consultor. No painel, 6 passam por falta de confiança e vários só mudariam com indicação de colega. |
| Tamanho do MVP | 3 | Conta da core-stack: empresas e funcionários, 2 recursos (3 dias) + catálogo de NR (1,5) + registro de treinamento com anexo, upload pronto (1,5) + regra de vencimento (2) + importar planilha (1,5) + painel (1,5) + tarefa agendada semanal (2,5) + e-mail (0,5) + PDF (1,5) = 14 dias, nota 3. Organizações e e-mail transacional já vêm no core. A importação de planilhas com formatos diferentes pode estourar. |
| Encaixe no portfólio | 4 | Stack do core em pt-br e no Brasil; sem app do portfólio no ar, 4 é a nota máxima (política, seção 1). |
| Potencial de receita | 4 | R$ 79 por mês × 12 = R$ 948 no primeiro ano, ainda sem expansão com evidência. A mediana de "começa a ficar caro" no painel é R$ 65 (R$ 780 por ano), que cai na mesma faixa. Se o preço fechar perto de R$ 39, vai para 3. |
| Operação enxuta | 3 | Com 100 consultores pagantes: 3 a 5 horas por semana. Passos manuais: ajudar na importação de planilhas fora do padrão, pedidos de ajuste do catálogo de NR e pedidos de exclusão de dados (LGPD). Cobrança e alertas são automáticos. |
| **Total** | **23/35** | Corte 25, nenhum critério em 1: reprovado pela soma. |

## Gate A
- [x] Conselho não votou "pass": 3 "fund if", média 5,0 (Offers 5, Monopoly 3, Product 7). Passa no limite (`founder/board.md`).
- [x] Concorrente cobrando ou demanda de busca: RSData e SOC vendem por proposta ([rsdata.com.br](https://www.rsdata.com.br/solucao-prestadores-de-servicos/)); Conecta Gestão Pro vende acesso mensal ([hotmart.com](https://hotmart.com/pt-br/marketplace/produtos/conecta-gestao-pro-sistema-sst-com-ia-acesso-mensal/T105866250R)). Consulta em 2026-12-08.
- [x] MVP cabe no core em até 3 semanas: 14 dias pela conta acima.
- [x] Área regulada: modelo, canal e promessa permitidos desde que o MVP guarde só nome, NR, validade e aptidão (seção abaixo).

## Área regulada
Dado de saúde (ASO) é dado sensível pela LGPD e só pode ser tratado numa das hipóteses do art. 11. No emprego,
a base usual é o cumprimento de obrigação legal do empregador, art. 11, II, "a"; consentimento é base frágil e
legítimo interesse não vale para dado sensível ([Migalhas](https://www.migalhas.com.br/depeso/344418/manipulacao-de-dados-pessoais-e-o-consentimento-do-empregado), consulta em 2026-12-08).
Fontes de divulgação, não o texto da lei nem orientação da ANPD; conferir antes de formalizar.
- **Não pode prometer:** que o produto garante conformidade com a NR-1 ou a ausência de multa, nem que substitui o PGR, o PCMSO ou o médico do trabalho.
- **Cobrança e canal:** assinatura e comunidades são permitidas; a norma não limita.
- **O MVP precisa ter:** guardar só nome, NR, data e aptidão (apto ou inapto), sem resultado clínico; papel do consultor como controlador e do produto como operador, em contrato; exclusão de dados do cliente a pedido; aviso de privacidade.

## Conselho
Voto unânime "fund if" e média 5,0. Riscos de mais de um membro: o painel nasce vazio sem importação; a
concorrência com SOC e RSData não foi medida; ASO é dado sensível; a aquisição não tem custo conhecido.
Product dá 7 (foco certo), Monopoly dá 3 (um CRUD de datas copiável em semanas). A versão mais forte que o
conselho vê é o relatório de conformidade com a marca do consultor, não o painel. Detalhe em `founder/board.md`.

## Concorrentes
RSData tem alerta de vencimento de ASO, exames, documentos e treinamentos, com módulo para prestadores. SOC é o
sistema completo. Sólides e SST Control cobrem ASO e EPI. Conecta Gestão Pro e planilhas na Hotmart são o piso
de preço. O substituto que mais pesa é a planilha própria e o sistema da clínica parceira. Nenhum preço público
nem reclamação de uso foi achado, então "caros ou complexos demais para o autônomo" não tem fonte. A Climec
publica R$ 2.200 a R$ 3.500 por PGR, PCMSO e LTCAT para empresas de até 50 funcionários, com o sistema Datare
incluído: o controle de vencimento costuma vir como brinde do serviço ([climec.com.br](https://climec.com.br/?p=6775)). Detalhe em `founder/competitors.md`.

## Painel rápido
**0 compram, 20 passam** (teto, não previsão). Motivos: hábito 8, confiança 6, preço 6. Objeções repetidas: a
planilha já resolve; não quero subir ASO em ferramenta de terceiro; o cliente não paga a mais; o cliente ou a
clínica já tem sistema. Viraria um "não": plano grátis para poucos clientes ou preço perto de R$ 30 a R$ 40,
guardar só nome, NR e validade, ler o PDF do certificado sozinho e indicação de colega. Mediana de preço: barato
R$ 30, caro R$ 65, caro demais R$ 105. O painel simulado inclina a "sim", então 0 de 20 pesa.

## Riscos para as próximas etapas
Se alguém seguir mesmo assim, o /market e o /monetize provam primeiro: (1) pré-venda ou lista de espera paga com
consultores reais; (2) preço entre R$ 30 e R$ 40 por mês para até 10 empresas; (3) importação da planilha real de
um consultor numa sessão; (4) guardar só nome, NR, validade e aptidão; (5) se o relatório com a marca do consultor
é algo que o cliente final paga.
