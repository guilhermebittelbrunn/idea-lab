# Domínio: Cartas de Domingo

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Diagrama

```mermaid
erDiagram
    livro {
        string titulo
        enum diadoenvio
        string horadoenvio
        enum status
        number respostasnoteste
        number semanaatual
        date pagoem
        number valorpago
        string stripecheckoutid
    }
    contador {
        string nome
        string comochamar
        enum parentesco
        enum canal
        string email
        string celular
        date consentimentoem
    }
    pergunta {
        string texto
        enum tema
        enum mercado
        boolean sensivel
        number ordem
    }
    carta {
        number semana
        string textodapergunta
        enum status
        date agendadapara
        string token
        date lembreteem
        string resposta
        file foto
        date respondidaem
    }
    leitor {
        string nome
        string email
        date convidadoem
        boolean ativo
    }
    livro ||--|| contador : "1-1"
    livro ||--o{ carta : "1-n"
    livro ||--o{ leitor : "1-n"
    contador ||--|| livro : "1-1"
    pergunta ||--o{ carta : "1-n"
    carta }o--|| livro : "n-1"
    carta }o--|| pergunta : "n-1"
    leitor }o--|| livro : "n-1"
    livro }o..o{ pergunta : "a confirmar"
    contador }o..o{ carta : "a confirmar"
```

## Entidades

### Livro

**Papel no sistema:** O presente: um ano de perguntas para um contador, do teste grátis ao PDF.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| titulo | texto | sim | Ex.: O livro do seu Antônio |
| diaDoEnvio | lista de opções | sim | domingo (padrão) a sábado |
| horaDoEnvio | texto | sim | padrão 9h, fuso do comprador |
| status | lista de opções | sim | teste, aguardando pagamento, pago, pausado, encerrado, reembolsado |
| respostasNoTeste | número | sim | 0 a 3; na 3ª abre a cobrança |
| semanaAtual | número | sim | 1 a 52 |
| pagoEm | data | não | Data do Checkout pago; conta as 12 semanas do reembolso |
| valorPago | dinheiro | não | R$ 219 |
| stripeCheckoutId | texto | não |  |

Relações:

- um para um com **Contador**
- um para muitos com **Carta**
- um para muitos com **Leitor**

### Contador

**Papel no sistema:** O pai, a mãe ou o avô que responde. Não tem conta nem senha; entra só pelo link de cada carta.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| nome | texto | sim | Antônio Ferreira |
| comoChamar | texto | sim | Como a pergunta o chama: Seu Antônio, Vó Lurdes, Pai |
| parentesco | lista de opções | sim | pai, mãe, avô, avó, outro |
| canal | lista de opções | sim | e-mail direto, ou WhatsApp pelo comprador (link wa.me) |
| email | e-mail | não | Obrigatório no canal e-mail |
| celular | texto | não | Só para montar o link wa.me; nada é enviado por API |
| consentimentoEm | data | não | Aceite na primeira resposta (LGPD) |

Relações:

- um para um com **Livro**

### Pergunta

**Papel no sistema:** O banco de perguntas escrito para o Brasil, em ordem sugerida.

Quem acessa: só o admin.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| texto | texto longo | sim | Usa {nome}: Qual foi a primeira casa em que o senhor morou, {nome}? |
| tema | lista de opções | sim | infância, casa e cidade, trabalho, casamento e família, comida e receitas, o país, conselhos |
| mercado | lista de opções | sim | pt-br no lançamento |
| sensivel | sim/não | sim | Política, religião ou saúde: nunca entra sozinha na fila |
| ordem | número | sim | Ordem sugerida no ano |

Relações:

- um para muitos com **Carta**

### Carta

**Papel no sistema:** Uma semana do livro: a pergunta enviada, o link de resposta e a história que volta.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| semana | número | sim | 1 a 52 |
| textoDaPergunta | texto longo | sim | Cópia do texto no envio (do banco ou escrito pelo comprador) |
| status | lista de opções | sim | na fila, enviada, respondida, pulada |
| agendadaPara | data | sim |  |
| token | texto | sim | Link de resposta sem login; expira quando a carta é respondida e editada por 7 dias |
| lembreteEm | data | não | Quarta-feira seguinte, uma vez |
| resposta | texto longo | não | Digitada ou ditada pelo teclado |
| foto | arquivo | não | Uma foto por carta |
| respondidaEm | data | não |  |

Relações:

- muitos para um com **Livro**
- muitos para um com **Pergunta**

### Leitor

**Papel no sistema:** Parente convidado que recebe cada história por e-mail.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| nome | texto | sim |  |
| email | e-mail | sim |  |
| convidadoEm | data | sim |  |
| ativo | sim/não | sim | Falso depois de sair pelo link do rodapé |

Relações:

- muitos para um com **Livro**

## Fluxos principais

### Do teste grátis à primeira venda

- A Carla chega na home pela busca "presente para pai idoso" e toca em Mandar a primeira pergunta
- Cria a conta (e-mail ou Google) e o onboarding pede só o nome dela
- Cadastra o contador: como chamá-lo, parentesco e o canal (e-mail dele, ou WhatsApp pelo link que ela toca)
- Confere a primeira pergunta e o domingo do envio; o livro nasce em teste, sem cartão
- No domingo, às 9h, a carta 1 sai: por e-mail ao pai, ou num e-mail à Carla com o botão que abre o WhatsApp com a pergunta e o link prontos
- O pai responde três domingos; a cada resposta a Carla e os leitores recebem a história
- Na 3ª resposta, o livro vira aguardando pagamento e a Carla recebe o e-mail Seu pai respondeu três vezes
- Ela paga R$ 219 no Stripe Checkout; o webhook marca o livro como pago e a carta 4 entra na fila

### O contador responde

- O pai abre o link da carta no e-mail ou no WhatsApp, sem login
- Lê a pergunta com o nome dele e toca no campo; dita pelo microfone do teclado ou digita
- Na primeira resposta, aceita que a família leia e guarde o que ele contar
- Pode anexar uma foto
- Toca em Mandar para a família; vê a confirmação e quando chega a próxima pergunta
- Sem resposta até quarta, recebe um lembrete, uma vez só

### A família lê e o loop

- A Carla convida os irmãos e os netos por e-mail no painel do livro
- Cada resposta vira uma história: um e-mail com o título, a data e a foto, e uma página por link
- No rodapé, Dê um livro destes leva à home com a origem marcada
- O leitor sai do envio por um link no rodapé

### O ano e o livro

- A Carla troca a pergunta da semana por outra do banco ou escreve a dela até sábado
- Pode pausar o envio por até 4 semanas
- Baixa o PDF do livro a qualquer momento, com as histórias respondidas até ali
- Até a semana 12 depois do pagamento, pede o reembolso proporcional às semanas que faltam; o admin devolve pela Stripe
- Na semana 52 o livro fecha e o PDF final vai por e-mail a ela
