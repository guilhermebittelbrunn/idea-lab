# Domínio: Ovacio

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Diagrama

```mermaid
erDiagram
    mural {
        string recipientname
        string recipientemail
        enum occasion
        date deliverat
        string timezone
        enum status
        enum tier
        string publicslug
        string revealtoken
        enum source
    }
    recado {
        string authorname
        string authoremail
        string message
        file photo
        boolean hidden
    }
    convidado {
        string email
        boolean wrote
        date remindedat
    }
    pessoa_da_equipe {
        string name
        string email
        string birthday
        date startdate
        boolean active
    }
    mural ||--o{ recado : "1-n"
    mural ||--o{ convidado : "1-n"
    mural }o--|| pessoa_da_equipe : "n-1"
    recado }o--|| mural : "n-1"
    convidado }o--|| mural : "n-1"
    pessoa_da_equipe ||--o{ mural : "1-n"
```

## Entidades

### Mural

**Papel no sistema:** O cartão coletivo para uma pessoa numa ocasião, com data e hora de entrega.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| recipientName | texto | sim | Primeiro nome de quem recebe; aparece no link público |
| recipientEmail | e-mail | sim | Nunca aparece na página pública do recado |
| occasion | lista de opções | sim | farewell, birthday, work anniversary, promotion, parental leave, retirement, sympathy |
| deliverAt | data | sim | Data e hora, no fuso do organizador |
| timezone | texto | sim | Fuso IANA, tirado do navegador |
| status | lista de opções | sim | collecting, delivered |
| tier | lista de opções | sim | free, full; full vem do avulso, de um crédito do pacote ou do plano Equipe |
| publicSlug | texto | sim | Gerado, não adivinhável; forma o link de quem escreve |
| revealToken | texto | sim | Gerado; forma o link de quem recebe, mandado só no e-mail de entrega |
| source | lista de opções | sim | manual ou team (criado pela lista da Equipe) |

Relações:

- um para muitos com **Recado**
- um para muitos com **Convidado**
- muitos para um com **Pessoa da equipe**

### Recado

**Papel no sistema:** O que cada colega escreve no link público, com foto opcional.

Quem acessa: público (landing).

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| authorName | texto | sim | Como a pessoa quer assinar |
| authorEmail | e-mail | não | Opcional; tira a pessoa da lista do lembrete |
| message | texto longo | sim | Até 1.200 caracteres |
| photo | arquivo | não | Só no mural completo; JPEG ou PNG até 5 MB |
| hidden | sim/não | sim | O organizador esconde antes ou depois da entrega |

Relações:

- muitos para um com **Mural**

### Convidado

**Papel no sistema:** E-mail colado pelo organizador para o lembrete de quem ainda não escreveu.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| email | e-mail | sim |  |
| wrote | sim/não | sim | Marcado quando um recado chega com o mesmo e-mail |
| remindedAt | data | não | Um lembrete por mural, no máximo |

Relações:

- muitos para um com **Mural**

### Pessoa da equipe

**Papel no sistema:** Linha da planilha do plano Equipe: de quem são o aniversário e o tempo de casa.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| name | texto | sim |  |
| email | e-mail | sim | Recebe a entrega e os convites dos murais dos outros |
| birthday | texto | não | Mês e dia (MM-DD), sem o ano |
| startDate | data | não | Data de admissão, para o tempo de casa |
| active | sim/não | sim | Desligar para quem saiu; os dados somem em 30 dias |

Relações:

- um para muitos com **Mural**

## Fluxos principais

### Primeira venda: mural avulso de despedida

- O organizador clica em Start a card na landing e cria a conta (core)
- Preenche quem recebe, a ocasião e a data e hora de entrega
- Recebe o link e cola no canal do Slack do time
- Os colegas escrevem no link, sem conta
- No 11º recado o mural grátis bate o limite e o organizador vê a tela de desbloqueio
- Paga US$ 7 pelo Stripe Checkout (ou usa um crédito do pacote) e o mural vira completo: fotos, lembrete e PDF
- Cola os e-mails do time; um dia antes, quem não escreveu recebe o lembrete
- Na hora marcada, a pessoa homenageada recebe o e-mail e abre a revelação
- No fim da revelação, ela baixa o PDF e vê Start a card for someone

### Escrever um recado

- O colega abre o link do mural pelo Slack, quase sempre no celular
- Vê para quem é, a ocasião, quando sai e os recados dos outros
- Escreve o texto, assina com o nome e, no mural completo, põe uma foto
- Informa o e-mail, se quiser sair da lista do lembrete
- Envia e vê o recado dele na mesa, com a hora da entrega

### Moderação antes da entrega

- O organizador abre o mural no painel
- Lê todos os recados
- Esconde o que não deve sair; pode mostrar de novo até a entrega
- Muda a data e hora, se a pessoa sair antes

### Plano Equipe (pré-venda, depois automático)

- People Ops escolhe o plano Equipe e começa o teste de 30 dias sem cartão
- Sobe a planilha com nome, e-mail, aniversário (mês e dia) e data de admissão
- Confere a prévia da importação e as próximas datas
- Sete dias antes de cada data, o Ovacio cria o mural e convida o resto da lista
- No dia, às 9h do fuso da equipe, a pessoa recebe o mural
