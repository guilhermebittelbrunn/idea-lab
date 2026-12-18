# Product lens
Score: 6/10 | Vote: FUND IF

## What is strong
- O momento de uso é claro e concreto: o funcionário abre o celular na cozinha, registra a temperatura, e o gerente só é incomodado quando algo sai do limite ou fica sem fazer. A ideia nasce da experiência, não de uma lista de funcionalidades.
- O foco do diferencial é estreito: alerta de registro esquecido e de valor fora do limite. Dá para dizer em uma frase: "o app que avisa o gerente quando o registro da cozinha não foi feito".
- Planos prontos por tipo de cozinha, com limites de cada país, tiram do dono a parte que ele não sabe fazer. Isso reduz o esforço do primeiro uso.
- Histórico sem edição e PDF para a inspeção atendem ao momento em que o fiscal chega, que é o que o dono realmente teme.

## What would kill it (the top 3, most dangerous first)
1. O diferencial já existe nos concorrentes. O brief mostra que SafetyCulture/Mitti tem alerta de atraso não confirmado grátis, e que AD Temp tem notificações contra tarefa esquecida. O Traqfood faz aviso por SMS e e-mail por € 19,99 no anual, abaixo dos € 25 propostos. Sem algo que só este produto entregue, o "foco" é o que os outros já fazem.
2. As costuras da experiência ficam fora do produto. O alerta depende de lembrete em horário, e o brief diz que não há sensores, WhatsApp por API nem app nativo, e que o lembrete exige Vercel Cron no plano Pro. Um alerta que chega tarde ou como e-mail ignorado quebra a única promessa do produto. O mesmo vale para o funcionário: se registrar leva mais tempo que o papel, ele volta ao papel.
3. Escopo espalhado para o tamanho do MVP. O brief lista temperatura, limpeza, recebimento e óleo, mais alertas, PDF, acesso de consultor, planos por tipo de cozinha, limites por país e cinco mercados, em 7,5 dias. Falta dizer qual é a única coisa que precisa ficar brilhante, e o que sai.

## The questions I would ask the founder
- Qual é a única coisa que o produto faz melhor que qualquer concorrente listado, em uma frase, e como você sabe disso sem ter falado com um restaurante?
- Descreva os primeiros cinco minutos do funcionário que nunca viu o app: quantos toques até o primeiro registro de temperatura?
- O que acontece quando o alerta falha (Cron atrasado, e-mail no spam, gerente sem internet)? O que o gerente vê?
- Quais dos quatro tipos de registro você cortaria para lançar só com um? Por que os outros três não esperam?
- O que o consultor de segurança alimentar vê quando entra? Ele é parte da experiência ou só um canal de venda?
- Por que um dono pagaria € 25 se o Traqfood custa € 19,99 e o plano grátis do SafetyCulture manda alerta de atraso?

## If FUND IF: the conditions
- Reduzir o MVP a um registro (temperatura) mais o alerta de esquecido e de fora do limite, com PDF. Limpeza, recebimento e óleo entram depois, se clientes pagantes pedirem.
- Mostrar, antes de construir, que o alerta chega no horário em um teste com a infraestrutura real (Cron, canal de entrega), e definir o que acontece quando falha.
- Cronometrar o registro no celular contra o papel com pelo menos alguns funcionários reais, e só seguir se ficar igual ou mais rápido.
- Nomear o diferencial em uma frase que Traqfood e SafetyCulture/Mitti não possam repetir hoje. Sem isso, o preço de € 25 não se sustenta contra o de € 19,99.
- Começar por um país (Espanha, como no brief) com um plano de limites verificado, em vez de cinco mercados no MVP.
