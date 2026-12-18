# Domínio: Prometemos

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Diagrama

```mermaid
erDiagram
    casal {
        string nomes
        date datacasamento
        date inicioprograma
        enum acesso
        enum semanaintimidade
    }
    semana {
        number numero
        string tema
        string roteiro
        boolean opcional
    }
    pergunta_do_dia {
        ref semana
        number dia
        string texto
        enum formato
        string opcoes
    }
    resposta {
        ref casal
        ref pergunta
        ref autor
        string conteudo
        date respondidaem
    }
    combinado {
        ref casal
        ref semana
        string texto
        ref escritopor
        ref confirmadopor
        date revisitarem
    }
    consentimento_da_semana_de_intimidade {
        ref casal
        ref pessoa
        enum decisao
        date decididoem
    }
    casal ||--o{ resposta : "1-n"
    casal ||--o{ combinado : "1-n"
    casal ||--o{ consentimento_da_semana_de_intimidade : "1-n"
    semana ||--o{ pergunta_do_dia : "1-n"
    pergunta_do_dia ||--o{ resposta : "1-n"
    combinado }o..o{ semana : "a confirmar"
    consentimento_da_semana_de_intimidade }o..o{ semana : "a confirmar"
```

## Entidades

### Casal

**Papel no sistema:** Espaço do casal, sobre a organização do core com dois membros: o dono, que paga, e o parceiro, que entra pelo convite.

Quem acessa: membros da organização.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| nomes | texto | sim | Como o casal quer ser chamado, ex.: Marina & Rafael |
| dataCasamento | data | não | Data de chegada do programa; o casal pode não ter data fechada |
| inicioPrograma | data | sim | Dia em que o parceiro aceitou o convite; a semana 1 começa aqui |
| acesso | lista de opções | sim | semana grátis, pagamento pendente, liberado |
| semanaIntimidade | lista de opções | sim | a decidir, ligada pelos dois, pulada |

Relações:

- um para muitos com **Resposta**
- um para muitos com **Combinado**
- um para muitos com **Consentimento da semana de intimidade**

### Semana

**Papel no sistema:** Conteúdo fixo do programa: tema, roteiro da conversa de 20 minutos e se a semana é opcional.

Quem acessa: só o admin.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| numero | número | sim | 1 a 6 |
| tema | texto | sim | Dinheiro; Divisão da casa; Família de cada um e festas; Filhos e planos; Intimidade; Conflitos e acordos |
| roteiro | texto longo | sim | Três blocos de cerca de 7 minutos que citam as respostas dos dois |
| opcional | sim/não | sim | Só a semana 5 (intimidade) |

Relações:

- um para muitos com **Pergunta do dia**

### Pergunta do dia

**Papel no sistema:** Uma pergunta ou exercício curto por dia, seis por semana; o sétimo dia é a conversa.

Quem acessa: só o admin.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| semana | referência | sim |  |
| dia | número | sim | 1 a 6 |
| texto | texto | sim |  |
| formato | lista de opções | sim | resposta aberta, escala de 1 a 5, escolha entre opções |
| opcoes | texto longo | não | Uma por linha, só no formato escolha |

Relações:

- um para muitos com **Resposta**

### Resposta

**Papel no sistema:** O que cada um respondeu a uma pergunta. Fica escondida do outro até os dois responderem.

Quem acessa: membros da organização.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| casal | referência | sim |  |
| pergunta | referência | sim |  |
| autor | referência | sim | Membro do casal |
| conteudo | texto longo | sim | Até 600 caracteres |
| respondidaEm | data | sim |  |


### Combinado

**Papel no sistema:** O que o casal decidiu na conversa da semana, escrito por um e confirmado pelo outro.

Quem acessa: membros da organização.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| casal | referência | sim |  |
| semana | referência | sim |  |
| texto | texto longo | sim | Até 400 caracteres por combinado; até 5 por semana |
| escritoPor | referência | sim |  |
| confirmadoPor | referência | não | Vazio até o outro confirmar |
| revisitarEm | data | não | Opcional: quando conversar de novo sobre isso |


### Consentimento da semana de intimidade

**Papel no sistema:** Registro, por pessoa, de que aceita responder a semana 5. Dado sensível (LGPD art. 5º, II; GDPR art. 9º).

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| casal | referência | sim |  |
| pessoa | referência | sim |  |
| decisao | lista de opções | sim | aceito, prefiro pular |
| decididoEm | data | sim | Guarda a data para a prova de consentimento |


## Fluxos principais

### Da semana grátis à compra (primeira venda)

- Quem puxa os assuntos chega pela landing ou por uma página de problema
- Cria a conta (e-mail e senha ou Google)
- Cria o espaço do casal: nomes, data do casamento e e-mail do parceiro
- O parceiro recebe o convite por e-mail, lê o aviso de público e entra sem pagar
- A semana 1 (dinheiro) começa no dia do aceite, uma pergunta por dia
- No fim da semana 1, os dois fazem a conversa de 20 minutos e anotam os combinados
- No dia 8, a tela Hoje mostra a liberação: R$ 199 uma vez, por cartão ou Pix pela Stripe (€ 39 em Portugal)
- Com o pagamento confirmado, as semanas 2 a 6 abrem

### Pergunta do dia e revelação

- Às 8h, cada um recebe por e-mail a pergunta do dia
- Cada um responde em Hoje sem ver a resposta do outro
- Quem respondeu primeiro vê "aguardando" e recebe um e-mail quando o outro responder
- Com as duas respostas, a revelação mostra as duas lado a lado
- Pergunta sem resposta fica pendente; o dia seguinte não anda sem ela, mas a semana pode atrasar

### Conversa da semana e combinados

- No sétimo dia, a conversa da semana monta o roteiro com as respostas dos dois
- O casal conversa 20 minutos, fora do app
- Um dos dois escreve até 5 combinados
- O outro confirma cada combinado ou pede para reescrever
- Os combinados confirmados vão para a página Combinados, com a data

### Semana de intimidade

- No início da semana 5, cada um decide em separado se aceita responder
- Com os dois aceitando, a semana segue como as outras
- Com um "prefiro pular", a semana é pulada para os dois sem dizer quem pulou
