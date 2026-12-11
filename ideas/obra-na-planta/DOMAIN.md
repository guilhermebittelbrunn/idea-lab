# Domínio: ObraLupa

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Diagrama

```mermaid
erDiagram
    empreendimento {
        string nome
        string construtora
        string cidade_e_uf
        date entrega_prometida
        string endereco_da_pagina
        date entrega_realizada
    }
    contrato {
        ref empreendimento
        string unidade
        number valor_do_contrato
        date data_de_assinatura
        enum indice
        date mes_base_do_indice
        date entrega_prometida
        number tolerancia_em_dias
        date chaves_recebidas_em
        enum situacao
    }
    parcela {
        enum tipo
        number numero
        date vencimento
        number valor_de_tabela
        number valor_corrigido
        number valor_do_boleto
        boolean paga
        boolean provisoria
    }
    indice_mensal {
        enum serie
        date mes
        number variacao
        date buscado_em
        enum situacao_da_busca
    }
    carta_da_indenizacao {
        ref contrato
        date comprada_em
        number valor_pago
        enum situacao
        number valor_pago_corrigido
        number dias_de_atraso
        number indenizacao_acumulada
        date ultimo_pdf_gerado_em
    }
    empreendimento ||--o{ contrato : "1-n"
    contrato ||--o{ parcela : "1-n"
    contrato ||--|| carta_da_indenizacao : "1-1"
    parcela }o--|| indice_mensal : "n-1"
```

## Entidades

### Empreendimento

**Papel no sistema:** O prédio ou condomínio; junta os contratos do mesmo lugar e tem a página pública que circula no grupo dos compradores.

Quem acessa: público (landing).

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Nome | texto | sim | Ex.: Residencial Vila Ipê |
| Construtora | texto | sim | Nome que está no contrato |
| Cidade e UF | texto | sim |  |
| Entrega prometida | data | sim | A mais citada nos contratos do prédio |
| Endereço da página | texto | sim | Slug do link público |
| Entrega realizada | data | não | Preenchida quando um comprador informa as chaves |

Relações:

- um para muitos com **Contrato**

### Contrato

**Papel no sistema:** O contrato de compra na planta de um comprador: valor, índice, datas e o estado do prazo.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Empreendimento | referência | sim |  |
| Unidade | texto | não | Só o dono vê |
| Valor do contrato | dinheiro | sim |  |
| Data de assinatura | data | sim |  |
| Índice | lista de opções | sim | INCC-M ou INCC-DI |
| Mês-base do índice | data | sim |  |
| Entrega prometida | data | sim |  |
| Tolerância em dias | número | sim | Padrão 180 |
| Chaves recebidas em | data | não |  |
| Situação | lista de opções | sim | Em obra, na tolerância, em atraso, entregue; calculada |

Relações:

- um para muitos com **Parcela**
- um para um com **Carta da indenização**

### Parcela

**Papel no sistema:** Cada pagamento da tabela do contrato, com o valor corrigido pelo índice e o do boleto para comparar.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Tipo | lista de opções | sim | Sinal, mensal, intermediária, chaves |
| Número | número | sim |  |
| Vencimento | data | sim |  |
| Valor de tabela | dinheiro | sim | Sem correção |
| Valor corrigido | dinheiro | sim | Calculado |
| Valor do boleto | dinheiro | não | O comprador digita para comparar |
| Paga | sim/não | sim |  |
| Provisória | sim/não | sim | Índice do mês ainda não publicado |

Relações:

- muitos para um com **Índice mensal**

### Índice mensal

**Papel no sistema:** Variação mensal do INCC-M e do INCC-DI buscada no SGS do Banco Central pela tarefa agendada.

Quem acessa: só o admin.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Série | lista de opções | sim | INCC-M ou INCC-DI |
| Mês | data | sim |  |
| Variação | número | sim | Em % |
| Buscado em | data | sim |  |
| Situação da busca | lista de opções | sim | OK, atrasado, erro |


### Carta da indenização

**Papel no sistema:** A compra única que libera a conta do art. 43-A mês a mês e a carta em PDF, atualizada enquanto o atraso durar.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Contrato | referência | sim |  |
| Comprada em | data | sim |  |
| Valor pago | dinheiro | sim | R$ 179 |
| Situação | lista de opções | sim | Liberada, devolvida |
| Valor pago corrigido | dinheiro | sim | Base da conta |
| Dias de atraso | número | sim |  |
| Indenização acumulada | dinheiro | sim |  |
| Último PDF gerado em | data | não |  |


## Fluxos principais

### Do link do grupo à carta paga (primeira venda)

- Um comprador manda o link da página do empreendimento no grupo de WhatsApp do prédio
- O comprador abre a página e vê a entrega prometida, a tolerância e os dias de atraso
- Toca em acompanhar o meu contrato e cria a conta (e-mail ou Google)
- Cadastra o contrato: valor, índice, entrega prometida e tolerância, com o empreendimento já escolhido
- Informa as parcelas pagas (tabela ou valor pago até hoje)
- O painel mostra a régua do prazo e a indenização acumulada
- Passada a tolerância, compra a carta por R$ 179 no Stripe Checkout
- Baixa o PDF, assina e envia à construtora

### Conferir o boleto do mês

- Chega o e-mail de que o índice do mês saiu
- O comprador abre as parcelas
- Digita o valor do boleto ao lado do valor corrigido
- O app mostra a diferença e diz de onde ela pode vir

### Busca mensal do índice e avisos

- A tarefa agendada busca INCC-M e INCC-DI no SGS
- Grava o mês e recalcula as parcelas provisórias
- Envia os avisos de prazo do dia por e-mail e no sino
- Falha na busca aparece para o admin, que pode buscar de novo
