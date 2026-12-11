# Product lens
Score: 6 | Vote: FUND IF

## What is strong

O pitch cabe numa frase: toda semana o painel cruza a Revista da Propriedade Industrial com a carteira do escritório e entrega uma fila de pedidos parecidos, com o prazo de 60 dias e a taxa já calculados. A ideia não precisa de um parágrafo para ser entendida, e isso é raro.

O momento de uso está bem descrito. O profissional abre a fila, vê o pedido novo ao lado da marca do cliente, vê quantos dias restam e quanto custa opor. A decisão (opor ou não) fica com ele, e o produto só entrega o dado público. Esse recorte é honesto: não dá parecer de colidência, não protocola, não representa ninguém no INPI. Dizer não a essas três coisas mantém o produto pequeno e evita responsabilidade que ele não consegue assumir.

A experiência vai além da fila. O relatório mensal em PDF com a marca do escritório transforma o trabalho de vigilância em algo que o profissional mostra ao cliente. Isso fecha a ponta que o escritório vê (o painel) e a que o cliente dele vê (o PDF), e é o único ponto do brief em que o produto sai da categoria de "alerta" e vira entrega do próprio escritório.

O MVP de três semanas sobre o core (organizações, importação CSV, tarefa agendada, e-mail, PDF) é coerente com o que a ideia pede. Não há peça que obrigue a construir infraestrutura nova.

## What would kill it (the top 3, most dangerous first)

1. **Não há um "uma coisa" que os três concorrentes não façam.** Nicio, Wallip e Monitor Brasil já cobram a partir de R$ 59 a R$ 59,90 e já atendem escritório. O brief não aponta nada que o painel faça de forma claramente melhor, só que faz o mesmo na mesma faixa de preço. A listagem de recursos (grafia, som em português, marca contida, classe vizinha, prazo, taxa, relatório) é a base de qualquer vigilância séria, não um diferencial. Sem um ponto em que o primeiro contato seja visivelmente melhor, o escritório não troca. O que "melhor" significa aqui ainda não foi dito.

2. **A qualidade da fila é o produto, e o brief não diz como ela será medida.** Uma fila com ruído (pedidos que não se parecem) ou com buracos (pedido parecido que passou) destrói a confiança na primeira semana, e o prazo de 60 dias não perdoa: exigência de mérito não cumprida arquiva o pedido, sem recurso. O "som em português" e a "marca contida" são os pontos onde essa qualidade se decide, e são os mais difíceis de acertar. Nada no brief mostra um critério de acerto nem um conjunto de marcas reais para testar.

3. **Os primeiros cinco minutos dependem de uma planilha.** A carteira entra por CSV. Se o escritório tem a carteira num formato bagunçado (número de processo, titular, classe, situação em colunas variadas), a primeira experiência é de limpeza de dado, não de ver a fila. O brief não descreve esse momento. Além disso, nenhum escritório se comprometeu a testar, então ninguém viu esse primeiro uso na prática.

## The questions I would ask the founder

- Em uma frase, o que o painel faz que Nicio, Wallip e Monitor Brasil não fazem, ou fazem pior?
- Como a pessoa chega à primeira fila? Quantos passos entre criar a conta e ver o primeiro pedido parecido com uma marca dela? A planilha precisa estar no formato certo?
- Como você vai medir se a fila acerta (pedidos parecidos que apareceram, pedidos parecidos que faltaram) antes de cobrar? Quem faz esse teste, e com a carteira de quem?
- O que o cliente final do escritório vê no PDF? Dá para o escritório mandar sem editar?
- O que você cortaria do MVP se só pudesse entregar uma coisa na semana 3: a fila de oposição, os avisos de exigência e despacho da carteira, ou o relatório mensal?
- Quando o INPI avisa de graça por e-mail os pedidos em "Meus Pedidos", o que o painel entrega que esse aviso não entrega para o escritório?

## If FUND IF: the conditions

- Escrever o diferencial em uma frase que nomeie o que o painel faz melhor que os três concorrentes citados no brief, e que um escritório consiga conferir sozinho em uma semana de uso.
- Montar um conjunto de teste com marcas reais (de um escritório disposto a ceder a carteira) e medir acertos e omissões da fila contra a RPI antes de cobrar qualquer assinatura.
- Definir o primeiro uso: da conta criada à primeira fila, com a importação da planilha tolerante a formatos diferentes e um exemplo pronto, e testar com pelo menos um escritório real.
- Escolher uma coisa para o MVP fazer de forma excelente (a fila de oposição com prazo e taxa) e tratar exigências, despachos e prorrogações da carteira e o relatório em PDF como segunda etapa, se a semana 3 apertar.
- Conseguir ao menos um escritório que aceite testar e dar retorno sobre a fila, porque hoje o canal e o uso são hipótese. Quem responde a isso é o `/founder-consumer`, com o painel de compradores, e a confirmação de preço fica com o `/founder-pricing`.
