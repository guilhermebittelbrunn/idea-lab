# Domínio: Cerimelia

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Diagrama

```mermaid
erDiagram
    evento {
        string nome
        enum tipo
        date data
        string local
        enum situacao
        number versao_do_cronograma
        date publicado_em
    }
    tarefa {
        string descricao
        date prazo
        enum fase
        boolean feita
    }
    fornecedor {
        string nome
        enum categoria
        string whatsapp
        number valor_total
        string codigo_do_link
        number versao_aberta
        date aberto_em
        date conversa_aberta_em
    }
    parcela {
        number numero
        number valor
        date vencimento
        enum quem_paga
        date paga_em
    }
    horario {
        string hora
        string o_que_acontece
        string onde
        string hora_na_versao_anterior
    }
    evento ||--o{ tarefa : "1-n"
    evento ||--o{ fornecedor : "1-n"
    evento ||--o{ horario : "1-n"
    fornecedor ||--o{ parcela : "1-n"
    horario }o--o{ fornecedor : "n-n"
```

## Entidades

### Evento (`event`)

**Papel no sistema:** O casamento ou a festa de 15 anos que a cerimonialista coordena.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Nome | texto | sim | ex.: Lívia e Caetano |
| Tipo | lista de opções | sim | casamento ou 15 anos; escolhe o modelo |
| Data | data | sim |  |
| Local | texto | não |  |
| Situação | lista de opções | sim | ativo ou arquivado |
| Versão do cronograma | número | sim | sobe a cada publicação |
| Publicado em | data | não |  |

Relações:

- um para muitos com **Tarefa**
- um para muitos com **Fornecedor**
- um para muitos com **Horário**

### Tarefa (`task`)

**Papel no sistema:** Item do checklist, com prazo contado a partir da data.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Descrição | texto | sim |  |
| Prazo | data | sim |  |
| Fase | lista de opções | sim | meses antes, semana do evento |
| Feita | sim/não | sim |  |


### Fornecedor (`vendor`)

**Papel no sistema:** Quem trabalha no dia e recebe o link próprio.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Nome | texto | sim |  |
| Categoria | lista de opções | sim | buffet, som, foto, decoração… |
| WhatsApp | texto | sim | com DDI, para o wa.me |
| Valor total | dinheiro | não |  |
| Código do link | texto | sim | sorteado; pode ser trocado |
| Versão aberta | número | não | última versão que ele abriu |
| Aberto em | data | não |  |
| Conversa aberta em | data | não | clique no botão do WhatsApp |

Relações:

- um para muitos com **Parcela**

### Parcela (`installment`)

**Papel no sistema:** Pagamento combinado, com vencimento.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Número | número | sim | ex.: 2 de 5 |
| Valor | dinheiro | sim |  |
| Vencimento | data | sim |  |
| Quem paga | lista de opções | sim | cliente ou assessoria |
| Paga em | data | não |  |


### Horário (`scheduleItem`)

**Papel no sistema:** Linha do cronograma do dia.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Hora | texto | sim | HH:MM; aceita depois da meia-noite |
| O que acontece | texto | sim |  |
| Onde | texto | não |  |
| Hora na versão anterior | texto | não | preenchida quando a linha muda |

Relações:

- muitos para muitos com **Fornecedor**

## Fluxos principais

### Mudou o horário (o fluxo que vende)

- A cerimonialista muda a hora de uma ou mais linhas do cronograma
- A tela mostra quais fornecedores são afetados
- Ela publica as mudanças e a versão nova entra em todos os links
- Para cada afetado, um botão abre o WhatsApp com a mensagem e o link
- O fornecedor abre o link sem conta e vê o que mudou para ele
- A lista mostra quem já abriu a versão nova e quem falta

### Primeiro evento

- Cria a conta (core)
- Informa nome, tipo e data do próximo evento
- O checklist e o cronograma chegam montados pelo modelo
- Cadastra os fornecedores e as parcelas
- Publica o cronograma e manda os links

### Parcelas da semana

- Abre a lista de parcelas a vencer de todos os eventos
- Vê primeiro as vencidas, depois as dos próximos 7 dias
- Marca como paga quando o cliente confirma

### Assinar e pausar

- Ao criar o segundo evento ativo, vê o limite do plano grátis e o preço
- Assina o Profissional pelo Checkout (core)
- Nos meses sem evento, pausa pelo portal da Stripe
