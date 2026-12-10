# Conselho: controle de vencimentos de NR e ASO para consultor de SST

## Voto
3 "fund if", 0 "fund", 0 "pass". Média **5,0** (Offers 5, Monopoly 3, Product 7). Pela política, média abaixo de 5
conta como "pass"; 5,0 passa raspando, e só por isso.

## Riscos levantados por mais de um membro
1. **Dados entram à mão e o painel nasce vazio.** Offers e Product: sem importação por planilha testada com um
   arquivo real, o consultor paga o custo antes de ver valor. Painel vazio é painel morto.
2. **Concorrência não medida.** Offers, Monopoly e Product: SOC e RSData não têm preço público, e ninguém
   confirmou se atendem o autônomo com 10 clientes. A lacuna está suposta, não provada.
3. **Dado de saúde (ASO) na LGPD.** Os três: decidir o mínimo guardado (por exemplo, só a data de validade,
   sem resultado do exame).
4. **Aquisição sem número.** Offers e Monopoly: nenhum caminho com custo por cliente conhecido; a R$ 79 por
   mês o CAC aceitável é baixo.

## Divergências
- Product (7) vê foco e escopo certos. Monopoly (3) vê um CRUD de datas sem nenhuma fonte de durabilidade: um
  concorrente copia em semanas. Offers (5) fica no meio: a dor é real, mas a oferta se confunde com planilha
  mais e-mail.

## Condições (lista para as próximas etapas)
- [ ] Pré-venda ou lista de espera paga com consultores reais (nenhum número de simulação substitui). → /market, /monetize
- [ ] Caminho de importação por planilha que leve do cadastro ao painel cheio numa sessão. → /screens
- [ ] Oferta reposicionada no resultado ("nenhum cliente com NR vencida"), com garantia que o CFO aguente. → /monetize
- [ ] Preço e escopo dos concorrentes (SOC, RSData, Sólides, planilhas) registrados com fonte. → /market
- [ ] Decisão de LGPD: guardar só data de validade, não resultado de ASO. → /screens
- [ ] Algo que acumula com o uso (histórico de conformidade do cliente) dentro do MVP. → /screens
- [ ] PDF do cliente com a marca do consultor, e data de "última atualização" em cada validade. → /screens
- [ ] Caminho priorizado até 100 clientes, com custo por cliente. → /seo

## Versão mais forte do negócio
Não é "painel de vencimentos". É o **relatório de conformidade com a marca do consultor**, que ele entrega todo
mês ao dono da empresa e que prova que nada venceu. O painel e o alerta alimentam esse relatório. Isso muda a
oferta de ferramenta interna para entregável vendável do consultor, e dá um motivo para o cliente final ver a
marca do produto. A ideia original não diz isso.
