# Domínio: Racha Casa

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Diagrama

```mermaid
erDiagram
    casa {
        string nome
        enum divisaopadrao
        date mesaberto
        enum plano
    }
    morador {
        string nome
        string chavepix
        number renda
        number porcentagem
        string telefone
        string email
        string codigolink
        boolean ativo
    }
    conta {
        string descricao
        number valor
        enum tipo
        date competencia
        ref pagopor
        enum divisao
        ref excluidos
        boolean ativa
    }
    fechamento {
        date competencia
        number total
        date fechadoem
    }
    transferencia {
        ref de
        ref para
        number valor
        string pixcopiaecola
        boolean paga
        date pagaem
    }
    casa ||--o{ morador : "1-n"
    casa ||--o{ conta : "1-n"
    casa ||--o{ fechamento : "1-n"
    morador }o--|| casa : "n-1"
    conta }o--|| casa : "n-1"
    conta }o--|| morador : "n-1"
    fechamento }o--|| casa : "n-1"
    fechamento ||--o{ transferencia : "1-n"
    transferencia }o--|| fechamento : "n-1"
    transferencia }o--|| morador : "n-1"
```

## Entidades

### Casa

**Papel no sistema:** O grupo que divide as contas. Pertence ao organizador.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| nome | texto | sim | ex.: Apê da Augusta |
| divisaoPadrao | lista de opções | sim | igual, porcentagem ou renda |
| mesAberto | data | sim | competência do mês em aberto |
| plano | lista de opções | sim | grátis ou casa; vem da assinatura da Stripe |

Relações:

- um para muitos com **Morador**
- um para muitos com **Conta**
- um para muitos com **Fechamento**

### Morador

**Papel no sistema:** Quem divide a casa. Não tem login; o organizador também é um morador.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| nome | texto | sim |  |
| chavePix | texto | não | CPF, celular, e-mail ou aleatória; sem chave, não recebe Pix |
| renda | dinheiro | não | só para o rateio por renda; o morador não vê a renda dos outros |
| porcentagem | número | não | só para o rateio por porcentagem |
| telefone | texto | não | para o lembrete por wa.me |
| email | e-mail | não | para o lembrete por e-mail |
| codigoLink | texto | sim | aleatório, gerado pelo app |
| ativo | sim/não | sim |  |

Relações:

- muitos para um com **Casa**

### Conta

**Papel no sistema:** Uma despesa da casa num mês: aluguel, luz, mercado. Fixa ou variável, paga por um morador.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| descricao | texto | sim |  |
| valor | dinheiro | sim |  |
| tipo | lista de opções | sim | fixa ou variável |
| competencia | data | sim | mês a que a conta pertence |
| pagoPor | referência | sim | morador que pagou a conta |
| divisao | lista de opções | sim | padrão da casa, igual, porcentagem ou renda |
| excluidos | referência | não | moradores fora desta conta |
| ativa | sim/não | sim | fixa desativada para de se repetir |

Relações:

- muitos para um com **Casa**
- muitos para um com **Morador**

### Fechamento

**Papel no sistema:** O mês fechado de uma casa: total, saldos e transferências.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| competencia | data | sim |  |
| total | dinheiro | sim |  |
| fechadoEm | data | sim |  |

Relações:

- muitos para um com **Casa**
- um para muitos com **Transferência**

### Transferência

**Papel no sistema:** Quanto um morador paga a outro para zerar o mês, com o Pix pronto.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| de | referência | sim | morador que paga |
| para | referência | sim | morador que recebe |
| valor | dinheiro | sim |  |
| pixCopiaECola | texto longo | não | BR Code estático; vazio se quem recebe não tem chave |
| paga | sim/não | sim | marcada pelo organizador, plano Casa |
| pagaEm | data | não |  |

Relações:

- muitos para um com **Fechamento**
- muitos para um com **Morador**

## Fluxos principais

### Primeiro mês até a assinatura (gera a primeira venda)

- Bruna vê a landing pela busca "dividir contas de casa" e cria a conta
- No primeiro acesso cria a casa: nome e divisão padrão
- Cadastra os moradores com nome, chave Pix e, se a divisão for por renda, a renda
- Lança as contas fixas (aluguel, internet, condomínio) uma vez
- Lança as variáveis do mês (luz, mercado), dizendo quem pagou e quem fica de fora
- Fecha o mês: o app mostra o saldo de cada um e as transferências mínimas
- Copia o link de cada morador e manda no grupo do WhatsApp
- Cada morador abre o link, vê quanto deve e para quem, copia o Pix e paga no banco
- No segundo mês, para saber quem já pagou e mandar lembrete, Bruna assina o plano Casa
- O app lança os R$ 9,90 do plano como conta fixa rachada entre todos

### Virada do mês

- Organizador abre o mês seguinte
- O app copia as contas fixas ativas com o último valor
- Organizador ajusta o valor da luz quando a conta chega e lança as variáveis
- Fecha o mês como no primeiro

### Cobrança de quem atrasou (plano Casa)

- No fechamento, o organizador marca as transferências que já caíram na conta
- Nas pendentes, toca em lembrar: abre o WhatsApp com a mensagem e o link do morador, ou manda o e-mail
- Quando o Pix cai, marca como paga
