---
etapa: triage
veredito: kill
nota: 13
data: 2026-12-05
motivo: nota 13 de 25 (corte 18), com disposição a pagar e aquisição em 2; painel rápido deu 0 de 20 compras e o consultor já tem planilha grátis e o sistema da clínica.
---

# Triagem: controle de vencimentos de NR e ASO para consultor de SST

## Veredito
Kill. A nota é 13 de 25, abaixo do corte de 18. O gate A passa, mas a nota não: nenhum comprador simulado
compraria a R$ 79, a lacuna frente aos concorrentes não está provada e a aquisição não tem número.

## Scorecard
| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 3 | O problema aparece em vagas de técnico de SST (controlar vencimento de treinamentos, ASO e certificados) e há planilhas de ASO e de terceiros à venda na Hotmart ([hotmart.com](https://hotmart.com/pt-br/marketplace/produtos/hagsxd-planilha-controle-de-aso-dos-colaboradores-ykbt0/C94891918J), consulta em 2026-12-05). Não achei volume de busca para "planilha de controle de treinamentos NR" nem contagem atual de técnicos; sem número, não passa de 3. |
| Disposição a pagar | 2 | RSData e SOC vendem por proposta, e a Conecta Gestão Pro e as planilhas são vendidas na Hotmart, mas nenhum preço público e nenhuma reclamação de cliente foram encontrados (`founder/competitors.md`). No painel, 0 de 20 compram; a faixa "começa a ficar caro" tem mediana de R$ 65 e só 8 de 20 dão R$ 79 ou mais como "caro" (`founder/panel-quick/results.md`). Seis dizem que o cliente não paga a mais. |
| Aquisição barata | 2 | Grupos de WhatsApp e LinkedIn existem como canal, mas nenhum custo ou volume foi medido. No painel, 6 passam por falta de confiança e vários só mudariam de ideia com a indicação de um colega do grupo; isso é o contrário de aquisição barata por anúncio ou busca. |
| Tamanho do MVP | 3 | Cadastro, importação de planilha, catálogo de NR, anexo de certificado, painel, e-mail semanal e PDF cabem no core em 2 a 3 semanas. A importação de planilhas de formatos diferentes é o ponto que pode estourar. |
| Encaixe no portfólio | 3 | Reaproveita a stack do core e o idioma pt-BR. O portfólio está vazio, então não há mercado já atendido para somar. |
| **Total** | **13/25** | Corte 18, nenhum critério em 1: reprovado pela soma. |

## Gate A
- [x] Conselho não votou "pass": 3 "fund if", média 5,0 (Offers 5, Monopoly 3, Product 7). Passa no limite: média abaixo de 5 já seria "pass".
- [x] Concorrente cobrando ou demanda de busca: RSData e SOC vendem por proposta ([rsdata.com.br](https://www.rsdata.com.br/solucao-prestadores-de-servicos/), 2026-12-05). O valor não é público.
- [x] MVP cabe no core em até 3 semanas: cadastro, importação, painel, e-mail e PDF, em 2 a 3 semanas.

## Conselho
Voto unânime "fund if", sem nenhum "fund". Riscos levantados por mais de um membro: dados entram à mão e o
painel nasce vazio; a concorrência com SOC e RSData não foi medida; ASO é dado sensível na LGPD; a aquisição não
tem custo conhecido. Divergência: Product dá 7 (foco certo), Monopoly dá 3 (um CRUD de datas que um concorrente
copia em semanas). A versão mais forte que o conselho enxerga é o relatório de conformidade com a marca do
consultor, não o painel. Detalhe em `founder/board.md`.

## Concorrentes
RSData tem alerta de vencimento de ASO, exames, documentos e treinamentos e um módulo para prestadores. SOC é o
sistema completo. Sólides e SST Control cobrem ASO e EPI. Conecta Gestão Pro e planilhas na Hotmart custam pouco
e são o piso. O substituto que mais pesa é a planilha própria, de graça, e o sistema da clínica parceira, que já
avisa o ASO. Nenhum preço público nem reclamação de uso foram achados, então a frase "caros ou complexos demais
para o autônomo" não tem fonte. Detalhe em `founder/competitors.md`.

## Painel rápido
**0 compram, 20 passam** (teto, não previsão). Motivos: hábito 8, confiança 6, preço 6. Objeções repetidas: a
planilha já resolve; não quero subir ASO de funcionário em ferramenta de terceiro; o cliente não paga a mais; o
cliente ou a clínica já tem sistema. O que viraria um "não": plano grátis para poucos clientes ou preço perto de
R$ 30 a R$ 40; guardar só nome, NR e validade; ler o PDF do certificado sozinho; indicação de colega. Faixa de
preço (mediana): barato R$ 30, caro R$ 65, caro demais R$ 105; R$ 79 fica acima do "começa a ficar caro" para
12 de 20. Painel simulado inclina a "sim", então 0 de 20 pesa.

## Demanda na web
Consulta em 2026-12-05. Vagas de técnico de SST listam o controle de vencimento como tarefa; blogs de
consultoria recomendam alerta de 60 a 90 dias antes do vencimento
([engehall.com.br](https://engehall.com.br/matriz-de-treinamento/)); a NR-1 sobre riscos psicossociais entrou em
fiscalização em 26/05/2026, conforme o dossiê. Não achei volume de busca por termo, nem contagem de técnicos
(o único número, de um PDF do MTE de 2022, não tem leitura clara). Isso é demanda indicada, não medida.

## Riscos para as próximas etapas
Se alguém revivesse a ideia, o /market e o /monetize teriam de provar primeiro: (1) pré-venda ou lista de espera
paga com consultores reais; (2) preço entre R$ 30 e R$ 40 por mês para até 10 empresas, já que R$ 79 não fecha;
(3) importação da planilha real de um consultor em uma sessão; (4) guardar só nome, NR e validade, sem resultado
de ASO; (5) se o relatório com a marca do consultor é algo que o cliente final paga.
