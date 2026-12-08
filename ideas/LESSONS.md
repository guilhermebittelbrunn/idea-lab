# Lições das ideias

O que o motor aprendeu com cada ideia que reprovou ou só passou com outra versão. O `/idea` lê este arquivo para
avisar enquanto escreve um rascunho, e a descoberta o usa para não propor de novo o que já falhou.

Quem escreve é o `/graduate`, a partir do `ideas/<slug>/lesson.md` que a etapa do veredito gravou (política, seção
9). Não edite uma entrada à mão: corrija o `lesson.md` da ideia e passe o card pela Graduação de novo.

## Padrões

A contagem é de ideias com o padrão entre as lições abaixo.

| Padrão | O que é | Ideias |
| --- | --- | --- |
| `substituto-gratis` | Um chatbot, uma planilha, o WhatsApp ou o plano grátis de um concorrente já resolve, e a ideia não mostra o que faz a mais | 3 |
| `so-preco` | A única diferença para o concorrente é cobrar menos | 1 |
| `sem-canal` | Nenhum canal alcançável para os primeiros 100 clientes sem anúncio pago | 1 |
| `ticket-baixo` | Receita por cliente no primeiro ano não paga a aquisição: compra única barata e sem motivo para voltar | 2 |
| `operacao-manual` | O fluxo depende de alguém conferir, aprovar, produzir ou vender à mão, do lado do app ou do cliente | 1 |
| `area-regulada` | Uma regra de conselho profissional ou de lei proíbe o modelo, o canal ou a promessa | 0 |
| `mvp-grande` | O fluxo principal passa de 3 semanas ou precisa de algo fora do core | 1 |
| `sem-demanda` | Nenhum sinal de que alguém procura o problema | 0 |
| `mercado-cheio` | Vários concorrentes estabelecidos fazem o mesmo, com avaliações boas | 2 |
| `confianca` | O cliente paga hoje por algo que só entrega muito depois, ou entrega dado sensível a uma marca nova | 1 |
| `copia-facil` | Qualquer concorrente com base instalada copia em semanas, e nada se acumula com o uso | 2 |

## O que passou

Ideias graduadas e os critérios que as fizeram passar.

_Nenhuma ainda._

## Lições

Mais recente primeiro.

### Aulas em Pacote (aulas-em-pacote)

O caderno e o plano grátis bastam para quem tem poucos alunos, e o que sobra rende menos de R$ 240 por ano.

- **Etapa:** triage (2026-12-08).
- **Padrões:** `substituto-gratis`, `ticket-baixo`, `operacao-manual`, `mercado-cheio`, `mvp-grande`.
- **Por que falhou:** nota 23 de 35, corte de 25. Disposição a pagar 3, porque o caderno, o WhatsApp e o plano grátis do Tecnofit (sem teto de alunos) já resolvem, e o painel rápido deu 0 de 20 (13 por hábito, 4 por preço). Receita 3: R$ 19,90 por 12 meses são R$ 238,80 no teto, e só paga quem passa de 5 alunos. Operação 3, com a baixa do Pix manual, que 7 de 20 compradores citaram. Aquisição 3: o link do saldo vai a pais, que não viram clientes.
- **Variantes testadas:** `so-professor` (onde vende), 23/35: tira o personal trainer onde o MFIT domina, mas o conselho votou 2 pass; `escola-equipe` (quem paga), 22/35: ticket de R$ 958,80 e venda que pede demonstração; `pix-automatico` (como cobra), 21/35: exige provedor de pagamentos fora do core; `saldo-minimo` (o que soma), 22/35: sem cobrança o substituto grátis cobre tudo; `pagamento-protegido` (o que soma), 19/35: exige Stripe Connect (fora do core) e mediação de disputa.
- **O que teria mudado o resultado:** professores reais que pagam hoje por algo parecido, baixa automática do Pix e um plano grátis que só termine bem acima de 5 alunos, com um preço que o público aceite acima de R$ 19.
- **Sobre garantir o pagamento:** juntar custódia de valor a uma ferramenta de autônomo não sobe o ticket de aula e põe o produto no meio de um marketplace. Custódia é atividade regulada (Resolução BCB 80/2021) e só se contorna deixando o provedor autorizado segurar o valor. Antes de propor garantia de pagamento, confira se o provedor do core faz repasse condicionado sem Connect.
- **Para a próxima ideia:** ferramenta para autônomo com poucos clientes compete com o caderno e com o plano grátis dos concorrentes; confira quantos clientes o público típico tem antes de escolher o corte do plano grátis, e não dependa de uma tarefa manual do cliente que o produto diz resolver.

### Fiado em Dia (caderneta-fiado-pix)

App de fiado só mais barato perde para a caderneta grátis e para dois concorrentes que já cobram.

- **Etapa:** triage (2026-12-08).
- **Padrões:** `substituto-gratis`, `so-preco`, `sem-canal`, `mercado-cheio`, `copia-facil`.
- **Por que falhou:** Disposição a pagar 2 (caderneta, WhatsApp e plano grátis dos concorrentes servem, e o diferencial, extrato por link e Pix no valor do saldo, não está provado); Aquisição barata 2 (o extrato por link como loop é só desenho, e a primeira página de busca é de sites grandes); Potencial de receita 3 (R$ 238,80 por cliente no primeiro ano). Total 21 de 35.
- **Variantes testadas:** `plano-mercado` (como cobra), 22/35: preço de R$ 38,90 cai na faixa "caro demais" do painel; `cdl-parceiro` (onde vende), 21/35: venda à mão e sem prova de que a CDL aceita; `ja-paguei` (o que soma), 20/35: o Fiado Fácil já tem alertas; `latam-es` (onde vende), 21/35: o Treinta já tem mais de 1,2 milhão de usuários na Colômbia e não há Pix.
- **O que teria mudado o resultado:** dados de donos reais mostrando que o extrato por link traz donos novos, ou uma CDL disposta a oferecer o app; e baixa automática do Pix, que 10 de 20 compradores simulados pediram e que o core não entrega sem PSP.
- **Para a próxima ideia:** quando dois apps já cobram pelo mesmo problema e a alternativa grátis é o hábito do cliente, preço menor não basta. Só vale triar de novo com um motivo de compra que não seja preço e com um canal testado.

### Cápsula do Tempo (a-ideia-e-fazer-uma)

O comprador paga hoje por algo que chega daqui a anos, de uma marca nova, e o substituto grátis cobre quase tudo.

- **Etapa:** triage (2026-12-08).
- **Padrões:** `substituto-gratis`, `ticket-baixo`, `confianca`, `copia-facil`.
- **Por que falhou:** Receita 2 (R$ 50 a R$ 100 por cliente no primeiro ano, compra única); Tamanho do MVP 2 (vídeo grande é fora do core); Disposição a pagar 3, porque WhatsApp e o texto grátis do FutureMe entregam o essencial. O painel rápido deu 0 de 20, com confiança na entrega futura como objeção em 12 deles.
- **Variantes testadas:** `casamento-convidados` (quem paga), 22/35, melhor do lote mas abaixo de 25; `revenda-fornecedores` (onde vende), 19/35; `cofre-anual` (como cobra), 20/35; `sem-video` (o que soma), 21/35.
- **O que teria mudado o resultado:** uma pré-venda real em reais com compra de verdade, uma garantia de entrega que o comprador entende em uma frase, e um ticket acima de R$ 150 com evidência (o serviço presencial de Curitiba cobra R$ 489 a R$ 579).
- **Para a próxima ideia:** produto que entrega só depois de meses ou anos precisa de uma resposta pública para "e se a empresa fechar" e de um preço que comporte o custo de guardar o conteúdo; compra única abaixo de R$ 100, sem recompra, não paga aquisição.

