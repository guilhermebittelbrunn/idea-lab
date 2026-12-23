# Product lens

Score: 6 | Vote: FUND IF

Em uma frase: o negócio divulga um link, o cliente paga o vale no Pix, o presenteado recebe na hora e o caixa dá baixa no saldo. A frase fecha sem parágrafo de explicação, o que conta a favor. A nota para em 6 porque o trecho que faz a experiência funcionar depende de um terceiro e o dono precisa configurá-lo antes de vender o primeiro vale.

## What is strong

- A coisa única está clara: vender vale e saber quanto ainda resta nele. Loja virtual, repasse de dinheiro e passe na carteira ficaram de fora.
- O momento do comprador é bom: escolhe, escreve a mensagem, paga e o presenteado recebe o link sem esperar o dono conferir extrato. Isso vale para compra de última hora, à noite ou com o balcão cheio.
- O ciclo fecha no balcão: o caixa lê o código com a câmera e baixa o saldo. Substitui caderno, papel e imagem no WhatsApp, que o público descrito já usa.
- O escopo cabe em um dev, com cerca de 11,5 dias estimados sobre um boilerplate pronto.

## What would kill it

1. **Ativação.** Os primeiros cinco minutos do dono pedem abrir ou conectar conta no Asaas ou no Mercado Pago, obter a credencial, configurar o webhook e só então publicar o link. Se isso travar, ele volta para a imagem no WhatsApp, que não exige nada. O brief não diz como a conexão acontece nem se o dono consegue fazê-la sozinho.
2. **A emenda entre sistemas no pagamento.** Comprador, provedor, webhook, produto e presenteado formam uma cadeia. Se o aviso atrasar ou falhar, o dinheiro sai e o vale não chega, e o cliente cobra o negócio, não o provedor. O brief não descreve o que acontece nesse caso, nem em estorno ou valor divergente.
3. **O balcão.** O produto só se prova no uso, feito por um funcionário que talvez nunca tenha visto a tela. Câmera que não lê, celular sem login, internet fraca ou dois usos do mesmo saldo em unidades diferentes desfazem a confiança. O nome de trabalho também promete uma "carteira" que o produto não entrega.

## The questions I would ask the founder

- Quantos minutos e quantos passos separam o cadastro do dono do primeiro vale vendido, contando a conta no provedor?
- Você já viu um dono desse perfil fazer essa conexão sozinho?
- Quando o Pix é pago e o webhook não chega, o que o comprador vê, o que o dono vê e quem resolve?
- O que o caixa faz se o código não ler?
- Qual provedor entra primeiro? Para que dois no MVP?
- O que substitui o Pix em Portugal, e isso muda o fluxo de confirmação?

## If FUND IF: the conditions

1. Antes de escrever o produto inteiro, pôr de três a cinco donos para conectar a conta no provedor e gerar um Pix de teste. A maioria precisa terminar sem ajuda em até 10 minutos (meta proposta, não medida). Se falhar, a confirmação automática precisa ser redesenhada.
2. O MVP integra um só provedor, e só o Brasil. MB Way e espanhol ficam para depois.
3. Haver saída definida para pagamento sem vale: tela de "confirmando", reconsulta do status no provedor, alerta ao dono e liberação manual.
4. O caixa poder digitar o código quando a câmera falhar, e a baixa de saldo recusar uso duplicado.
5. Cortar do MVP o gerador grátis de vale e tudo que não sirva a vender, entregar e dar baixa. O painel mostra só vendidos, saldo em aberto e a vencer.
6. Trocar o nome de trabalho se não houver passe na carteira.
