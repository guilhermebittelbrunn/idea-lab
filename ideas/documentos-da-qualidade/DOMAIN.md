# Domínio: Versiona

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Diagrama

```mermaid
erDiagram
    documento {
        string code
        string title
        enum process
        string ownername
        string owneremail
        number reviewmonths
        date nextreviewat
        enum status
    }
    versao {
        number number
        file file
        string changesummary
        string preparedby
        enum status
        date effectiveat
        ref document
    }
    pessoa {
        string name
        string email
        enum area
        string position
        boolean active
    }
    aprovacao {
        ref version
        ref approver
        enum decision
        string comment
        date decidedat
    }
    ciencia_de_leitura {
        ref version
        ref reader
        date sentat
        date readat
        number reminderssent
    }
    indicacao {
        string companyname
        enum mode
        enum accountstatus
        number monthcommission
        date joinedat
    }
    documento ||--o{ versao : "1-n"
    versao }o--|| documento : "n-1"
    versao ||--o{ aprovacao : "1-n"
    versao ||--o{ ciencia_de_leitura : "1-n"
    pessoa ||--o{ ciencia_de_leitura : "1-n"
    pessoa ||--o{ aprovacao : "1-n"
    aprovacao }o--|| versao : "n-1"
    aprovacao }o--|| pessoa : "n-1"
    ciencia_de_leitura }o--|| versao : "n-1"
    ciencia_de_leitura }o--|| pessoa : "n-1"
    pessoa }o..o{ versao : "a confirmar"
```

## Entidades

### Documento

**Papel no sistema:** Procedimento, instrução ou formulário controlado pela ISO 9001; uma linha da lista mestra.

Quem acessa: membros da organização.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| code | texto | sim | Código único na empresa, ex.: PR-07 |
| title | texto | sim |  |
| process | lista de opções | não | Processo ou área: Compras, Producción, Calidad, Logística, Comercial... |
| ownerName | texto | sim | Responsável pelo documento, que recebe o aviso de revisão |
| ownerEmail | e-mail | sim |  |
| reviewMonths | número | sim | Período de revisão; padrão 12 |
| nextReviewAt | data | não | Calculado: vigência da versão atual + período |
| status | lista de opções | sim | borrador, en aprobación, vigente, obsoleto |

Relações:

- um para muitos com **Versão**

### Versão

**Papel no sistema:** Cada edição de um documento, com arquivo, autor, aprovação e vigência.

Quem acessa: membros da organização.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| number | número | sim | Sequencial por documento |
| file | arquivo | sim | PDF ou DOCX, até 20 MB |
| changeSummary | texto longo | sim | O que mudou em relação à versão anterior |
| preparedBy | texto | sim | Quem elaborou |
| status | lista de opções | sim | borrador, pendiente de aprobación, vigente, sustituida |
| effectiveAt | data | não | Preenchido quando a última aprovação chega |
| document | referência | sim | Documento |

Relações:

- muitos para um com **Documento**
- um para muitos com **Aprovação**
- um para muitos com **Ciência de leitura**

### Pessoa

**Papel no sistema:** Funcionário que lê procedimentos ou aprova versões, sem conta no sistema.

Quem acessa: membros da organização.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| name | texto | sim |  |
| email | e-mail | não | Sem e-mail, o responsável copia o link e entrega por outro meio |
| area | lista de opções | sim | Usada para distribuir uma versão a uma área inteira |
| position | texto | não | Cargo |
| active | sim/não | sim | Inativo sai das distribuições novas e fica no histórico |

Relações:

- um para muitos com **Ciência de leitura**
- um para muitos com **Aprovação**

### Aprovação

**Papel no sistema:** Pedido de aprovação de uma versão a uma pessoa, respondido pelo link.

Quem acessa: membros da organização.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| version | referência | sim |  |
| approver | referência | sim | Pessoa |
| decision | lista de opções | não | pendiente, aprobada, rechazada |
| comment | texto longo | não | Obrigatório na recusa |
| decidedAt | data | não | Data e hora |

Relações:

- muitos para um com **Versão**
- muitos para um com **Pessoa**

### Ciência de leitura

**Papel no sistema:** Registro de que uma pessoa leu e entendeu uma versão.

Quem acessa: membros da organização.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| version | referência | sim |  |
| reader | referência | sim | Pessoa |
| sentAt | data | sim | Quando o link foi enviado |
| readAt | data | não | Vazio = pendente; data, hora e IP quando confirma |
| remindersSent | número | não | Lembretes enviados (máximo 2) |

Relações:

- muitos para um com **Versão**
- muitos para um com **Pessoa**

### Indicação

**Papel no sistema:** Empresa que entrou pelo link de um consultor parceiro, com a comissão do mês.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| companyName | texto | sim |  |
| mode | lista de opções | sim | comisión 25% ou descuento 20% al cliente |
| accountStatus | lista de opções | sim | en prueba, activa, cancelada |
| monthCommission | dinheiro | não | 25% das faturas pagas no mês, em EUR |
| joinedAt | data | sim |  |


## Fluxos principais

### Primeira venda: do teste à assinatura

- O consultor manda o link de indicação, ou a responsável chega pela busca ou pela plantilla da lista maestra.
- Cria a conta e a empresa (onboarding do core) e começa o teste de 30 dias.
- Importa a planilha da lista mestra (CSV ou XLSX): código, título, processo, responsável e período de revisão viram documentos.
- Cadastra as pessoas (ou importa da mesma planilha) e sobe o PDF da versão vigente do primeiro procedimento.
- Escolhe aprovadores e áreas leitoras; cada um recebe o link por e-mail.
- Os aprovadores aprovam, a versão entra em vigor e os leitores confirmam a leitura pelo celular.
- A responsável gera o relatório de evidências e vê o que o auditor vai pedir.
- Antes do fim do teste, assina o plano Empresa (€ 29 por mês ou € 290 por ano) pelo Stripe Checkout.

### Nova versão de um procedimento

- Na ficha do documento, a responsável sobe o arquivo novo e escreve o que mudou.
- Escolhe os aprovadores; a versão fica pendiente de aprobación.
- Cada aprovador abre o link, vê o arquivo e o resumo da mudança e aprova ou recusa com comentário.
- Com todas as aprovações, a versão nova fica vigente e a anterior, sustituida.
- As áreas escolhidas recebem o link de leitura; quem não confirma em 7 dias recebe lembrete.

### Revisão periódica

- Uma rotina diária procura documentos com revisão em 30 dias ou vencida.
- O dono do documento recebe e-mail e o aviso aparece no sino do painel.
- Ele confirma que o documento segue válido (nova data de revisão, sem versão nova) ou sobe uma versão nova.

### Semana da auditoria

- A responsável abre o informe para o auditor e escolhe a data de corte e os processos.
- Vê documentos vigentes, aprovações e ciência de leitura, com os pendentes destacados.
- Baixa o PDF e a exportação em CSV para entregar ao auditor.

### Indicação do consultor

- O consultor cria a conta Parceiro e escolhe entre 25% de comissão e 20% de desconto ao cliente.
- Copia o link de indicação e manda às empresas que atende.
- Acompanha as empresas indicadas, o estado de cada conta e a comissão do mês; o admin paga as comissões por transferência no início do mês seguinte.
