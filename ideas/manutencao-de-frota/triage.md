---
etapa: triage
veredito: continue
nota: 26
data: 2026-12-11
resumo: "Aprovada: nota 26 de 35 (mínimo 25). Quem já foi multado compra pelo aviso de documento, mas só 4 de 20 compradores simulados comprariam e 16 de 20 duvidam que o motorista preencha o checklist. O diferencial 'sem app' já existe no UpKeep e no QRFleet."
---

# Triagem: Frota em Dia

> **Etapa:** Triagem (`/triage`) · **Resultado:** Aprovada · 2026-12-11
>
> Aprovada: nota 26 de 35 (mínimo 25). Quem já foi multado compra pelo aviso de documento, mas só 4 de 20
> compradores simulados comprariam e 16 de 20 duvidam que o motorista preencha o checklist. O diferencial "sem
> app" já existe no UpKeep e no QRFleet.
>
> **Próximo passo:** o Mercado escolhe o país de lançamento e testa se o aviso de documento sustenta a venda sem o
> checklist do motorista.

## Resultado
**Aprovada: nota 26 de 35 (mínimo 25).** Passa por 1 ponto, e a margem é frágil: Disposição a pagar 4 depende das multas citadas abaixo e Potencial de receita 5 depende de a frota típica ter 7 veículos ou mais. Sem esses dois pontos a nota seria 24. As notas baixas são Demanda, Aquisição barata e Operação enxuta, todas em 3.

## Notas por critério
| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 3 | Sinais indiretos: o Fleetio tem 247 avaliações no Capterra (nota 4,7, [Capterra](https://www.capterra.com/p/120855/Fleetio/pricing/), 2026-12-11); há modelos de planilha de frota em oferta ([Infoautónomos](https://www.infoautonomos.com/utilidades/plantillas/plantilla-control-gastos-vehiculo/), [Malavida](https://www.malavida.com/es/soft/mantenimiento-de-vehiculos-excel/), 2026-12-11); a Geotab publica artigos sobre sair da planilha nos três idiomas. Na Espanha, três em cada dez caminhões e furgonetas circulam sem ITV ([Motor16](https://www.motor16.com/las-ultimas-noticias/multas-itv-camiones-furgonetas-2025/), 2026-12-11). Sem volume de busca público para os termos da ideia. | Volume de busca com número (Search Console depois de lançar a página da planilha) ou um concorrente com milhares de avaliações em espanhol. |
| Disposição a pagar | 4 | Concorrentes cobram (Fleetio US$ 4 a 5, Flota Inteligente COP 10.000, Fletaro 10 € ou mais) e não resolver custa dinheiro medido: ITV vencida é multa de 200 € e, em furgoneta com ITV negativa, até 500 € e imobilização ([Motor16](https://www.motor16.com/las-ultimas-noticias/multa-itv-caducada-200-euros-2/), 2026-12-11); licenciamento vencido no Brasil é multa de R$ 293,47, 7 pontos e remoção ([Doutor Multas](https://doutormultas.com.br/multa-documento-atrasado/), 2026-12-11, valor a conferir no Detran); SOAT vencido na Colômbia passa de COP 1,2 milhão e imobiliza ([Cronista](https://www.cronista.com/colombia/finanzas-y-economia/soat-2026-precio-actualizado-donde-comprarlo-mas-barato-y-multas-por-no-tenerlo), 2026-12-11). Teste do substituto grátis: a planilha não avisa nem recebe o km; o produto faz os dois. No painel, 4 de 20 compraram, os 4 por já terem sido multados. | Clientes reclamando dos concorrentes em espanhol e em português (hoje as queixas achadas são só sobre o preço do Fleetio). |
| Aquisição barata | 3 | Um canal nomeado: termos de cauda longa com a planilha como isca ("plantilla excel control mantenimiento flota", "planilha controle de frota"). A primeira página das buscas tem ClickUp, Infoautónomos, Malavida, Hotmart e Gumroad em espanhol, e Geotab e Produttivo em português, então há espaço mas não é fraca. Oficinas parceiras são hipótese; no painel, 3 de 3 compradores que só adotam por indicação não compraram. Loop do motorista é fraco. Quem faz não tem acesso a frotas. | Uma oficina ou dono de frota real que aceite indicar, com número de contatos; ou termos de cauda longa com primeira página fraca, que o `/seo` confere. |
| Tamanho do MVP | 4 | Conta da [`core-stack.md`](../../.claude/core-stack.md): veículos e documentos 1,5 + planos por km e data 2 + checklist por link com foto 1,5 + avisos agendados 2,5 (sem agendador no core, Vercel Cron) + gastos 1 = 8,5 dias, nota 4. Foto de defeito usa o upload do core. | Cortar o checklist e os gastos do primeiro corte deixa 6 dias, e 5 dias vale nota 5. |
| Encaixe no portfólio | 4 | Stack do core, pt-br, en e es, cobrança pela Stripe nos mercados de lançamento (cartão no México, Espanha e Colômbia). Nenhum app do portfólio atende o mercado. | Já é o máximo enquanto o portfólio não tiver app no ar. |
| Potencial de receita | 5 | US$ 3 por veículo por mês: frota de 10 veículos paga US$ 360 no primeiro ano (R$ 2.056, câmbio R$ 5,71 em 2026-12-09, [brapi](https://brapi.dev/news/dolar-recua-0-28-a-r-5-709-antes-de-decisoes-do-e438a3af)). Passa de US$ 200 com 7 veículos ou mais; o mínimo de 5 veículos dá US$ 180 (nota 4). A faixa de 5 a 50 veículos tem média geométrica de cerca de 16, mas o painel tem 9 de 20 compradores com 5 a 12 veículos. Melhor mercado: Espanha ou México, onde não achei concorrente local de manutenção sem GPS. No painel, o "começa a ficar caro" tem mediana de US$ 4. | Fonte para o tamanho médio da frota-alvo; se for menor que 7 veículos, a nota cai para 4. |
| Operação enxuta | 3 | Com 100 clientes: suporte por e-mail e ajuda para cadastrar veículos (o painel pediu importação da planilha em 7 respostas), cerca de 4 a 6 horas por semana; manter o catálogo de documentos de cada país correto; venda por oficina é à mão. O pagamento é automático. | Importação de planilha no cadastro, catálogo de documentos limitado a um país no início. |
| **Total** | **26/35** | | |

## Checagem da Triagem
- [x] Conselho: a maioria não disse "não investiria": 0 não investiriam, 3 investiriam com condições (Offers 4, Monopoly 3, Product 5; média 4,0 de 10).
- [x] Concorrente cobrando ou demanda de busca: Fleetio cobra US$ 4 a 5 por veículo, com espanhol ([Fleetio](https://fleetio.com/pricing), 2026-12-11).
- [x] MVP cabe no core em até 3 semanas: 8,5 dias pela conta da `core-stack.md`, com o agendador por Vercel Cron (plano Pro, já pago pelo portfólio).
- [x] Área regulada: não se aplica.

## Área regulada
Não se aplica. O produto avisa vencimentos de documentos do veículo e de revisões; não presta serviço de despachante, seguro nem inspeção. As multas citadas são o custo de não avisar, e o produto não promete evitá-las: o aviso depende de a data estar certa no cadastro. O MVP precisa deixar claro que a data é digitada pelo gestor. Dados de motorista: o link coleta km e foto sem conta; o MVP não guarda nome de motorista (LGPD no Brasil e GDPR na Espanha ficam fora do escopo dessa coleta, a confirmar no `/market`).

## Conselho
Três investiriam com condições, nenhum disse que não investiria. Riscos que mais de um levantou: o canal (planilha e oficinas) é hipótese e quem faz não tem acesso a frotas; o produto não escolheu um foco nem prova que o aviso evita multa; o aviso por km some se o motorista não mandar o km; e o diferencial "sem app" é fácil de copiar. A melhor versão, segundo o conselho: aviso de documento e de revisão por data com o catálogo do país, vendido por indicação de oficinas, com o checklist como bônus. O resumo do presidente está em `founder/board.md`.

## Concorrentes
Quem cobra: Fleetio (US$ 4 a 5, espanhol desde 2024), Simply Fleet (grátis até 5 veículos), Flota Inteligente na Colômbia (COP 10.000 por veículo, cerca de US$ 2,5), Fletaro na Espanha (10 € ou mais, com GPS), Vecon no México. A planilha é o substituto grátis. A queixa mais repetida no Fleetio é o preço por veículo para frotas pequenas. **UpKeep e QRFleet já fazem checklist por QR sem app e sem conta do motorista**, então o diferencial "sem instalar nada" deixa de ser exclusivo; o que fica é o catálogo de documentos por país e o preço. Detalhes em `founder/competitors.md`.

## Mercados
| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| México | es | Vecon (pesos, preço pouco claro), Tranciti, Motive e Geotab por cotação, Fleetio | Fleetio US$ 4; Vecon "1,90 MXN" na ficha (unidade incerta); OXXO a conferir no `/monetize` | Só fichas de software; sem volume de busca | [Capterra Vecon](https://www.capterra.es/software/206342/vecon), 2026-12-11 |
| Espanha | es | Fletaro (com GPS), Quartix, Fleetio | Fletaro 10 € a 16,90 € por veículo (sem câmbio consultado); Fleetio US$ 4 | 3 em 10 caminhões e furgonetas sem ITV; multa de 200 € a 500 € | [Motor16](https://www.motor16.com/las-ultimas-noticias/multas-itv-camiones-furgonetas-2025/), 2026-12-11 |
| Colômbia | es | Flota Inteligente (SOAT e tecnomecânica), Geotab, Wialon | COP 10.000 por veículo, cerca de US$ 2,5 | Multa de SOAT acima de COP 1,2 milhão | [Capterra](https://www.capterra.co.uk/software/1106665/Flota-Inteligente), 2026-12-11 |
| Brasil | pt | Drivvo (plano de frotas, preço não publicado), Produttivo, FleetControl, Geotab | Drivvo n/d; Simply Fleet a partir de US$ 2; Pix e Boleto pela Stripe | Multa de licenciamento de R$ 293,47 com 7 pontos | [Drivvo](https://drivvo.com/en/fleet-management/), 2026-12-11 |
| Portugal | pt | Simply Fleet (28 avaliações, nota 4,6), Fleetable, Frotcom, Geotab | n/d; MB Way a conferir | Geotab diz que 82% das pequenas frotas usam localização (dado de fornecedor) | [Capterra Portugal](https://www.capterra.pt/reviews/206316/simply-fleet), 2026-12-11 |
| EUA, Reino Unido, Canadá, Austrália | en | Fleetio, Simply Fleet, UpKeep, Whiparound | Fleetio US$ 4 a 10; Whiparound US$ 5 a 10 por ativo | Fleetio com 247 avaliações | [Fleetio](https://fleetio.com/pricing), 2026-12-11 |

O concorrente principal (Fleetio) atua em espanhol, mas cobra em dólar no cartão e não tem catálogo de documentos por país. Na Colômbia e no Brasil já existe um concorrente local barato, então o lançamento melhor é México ou Espanha. Não achei volume de busca público para nenhum mercado, o que mostra que a fonte não existe e não que a demanda é zero. Português: sem concorrente específico para Portugal achado; fica como expansão.

## Compradores simulados
**4 de 20 comprariam** (20%, teto e não previsão). Os 4 já tinham sido multados ou perdido revisão, e compram pelo aviso de documento. Dos 16 que não comprariam, 11 apontam o hábito (a planilha resolve), 3 o preço (só usam grátis) e 2 a confiança (só adotam por indicação da oficina). A objeção mais repetida, a principal em 16 das 20 respostas: o motorista não vai preencher o checklist ou usar o link, o km fica velho e o aviso de revisão erra. Pedidos repetidos para mudar o não: importar a planilha pronta, ver outro dono de frota usando e indicando, exportar os dados, teste maior que 14 dias. Mediana do "caro": US$ 4 por veículo. Resultados em `founder/panel-quick/results.md`.

## Riscos para as próximas etapas
1. **O que sustenta a venda.** O Mercado e a Monetização precisam confirmar que o aviso de documento e de revisão por data vende sozinho, sem depender do km do motorista, e que o checklist é bônus.
2. **País de lançamento.** México ou Espanha, onde não há concorrente local de manutenção sem GPS; Colômbia e Brasil têm concorrente local barato.
3. **Canal.** Provar com números se oficinas indicam e se a planilha como isca converte; o `/seo` confere quem ocupa a primeira página dos termos de cauda longa.
4. **Preço e plano.** Testar o corte de US$ 3 contra o plano grátis do Simply Fleet até 5 veículos (o mínimo de 5 veículos a US$ 15 cai nessa faixa) e o teste de 14 dias.
5. **Catálogo de documentos.** Começar por um país, com as datas corretas; custo de manter o catálogo.
6. **Importação de planilha** no cadastro, pedida por 7 dos 20 compradores.
