# Domínio: Cotamor

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Diagrama

```mermaid
erDiagram
    casamento {
        string nomes_do_casal
        string endereco_do_site
        date data_do_casamento
        string local
        string historia
        file foto_de_capa
        enum tipo_da_chave_pix
        string chave_pix
        string nome_de_quem_recebe
        string cidade_de_quem_recebe
        enum situacao
        date pago_em
    }
    presente {
        string nome
        file foto
        string descricao
        number valor_da_cota
        number numero_de_cotas
        number ordem
    }
    contribuicao {
        ref presente
        string nome_do_convidado
        string recado
        number cotas
        number valor
        string identificador_do_pix
        enum situacao
        boolean agradecido
    }
    presenca {
        string nome
        boolean vai
        number acompanhantes
        string restricao_alimentar
        string recado
    }
    casamento ||--o{ presente : "1-n"
    casamento ||--o{ contribuicao : "1-n"
    casamento ||--o{ presenca : "1-n"
    presente }o--|| casamento : "n-1"
    presente ||--o{ contribuicao : "1-n"
    contribuicao }o--|| presente : "n-1"
    contribuicao }o--|| casamento : "n-1"
    presenca }o--|| casamento : "n-1"
    contribuicao }o..o{ presenca : "a confirmar"
```

## Entidades

### Casamento

**Papel no sistema:** O site do casal: nomes, data, local, história, foto, endereço público e a chave Pix que recebe os presentes.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Nomes do casal | texto | sim | como aparece no site, ex.: Lívia e Rafael |
| Endereço do site | texto | sim | único, minúsculas e hífen; vira cotamor.com.br/<endereço> |
| Data do casamento | data | sim | define até quando o site fica no ar |
| Local | texto | não | nome do lugar e cidade |
| História | texto longo | não | até 600 caracteres |
| Foto de capa | arquivo | não | uma foto do casal |
| Tipo da chave Pix | lista de opções | sim | aleatória (recomendada), e-mail, telefone, CPF |
| Chave Pix | texto | sim | validada pelo formato do tipo |
| Nome de quem recebe | texto | sim | titular da chave, até 25 caracteres no BR Code |
| Cidade de quem recebe | texto | sim | exigida no BR Code, até 15 caracteres |
| Situação | lista de opções | sim | rascunho, publicado, encerrado |
| Pago em | data | não | preenchido pelo webhook da Stripe |

Relações:

- um para muitos com **Presente**
- um para muitos com **Contribuição**
- um para muitos com **Presença**

### Presente

**Papel no sistema:** Um item simbólico da lista (jantar na lua de mel, panela, passagem), dividido em cotas de valor fixo.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Nome | texto | sim | ex.: Jantar em Lisboa |
| Foto | arquivo | não |  |
| Descrição | texto | não | uma frase |
| Valor da cota | dinheiro | sim | em reais, mínimo R$ 10 |
| Número de cotas | número | sim | 1 a 50 |
| Ordem | número | não | posição na lista |

Relações:

- muitos para um com **Casamento**
- um para muitos com **Contribuição**

### Contribuição

**Papel no sistema:** O Pix que um convidado diz ter feito para um presente, com nome e recado, esperando o casal conferir no banco.

Quem acessa: público (landing).

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Presente | referência | sim |  |
| Nome do convidado | texto | sim |  |
| Recado | texto longo | não | até 400 caracteres; só o casal vê |
| Cotas | número | sim | até as cotas que restam |
| Valor | dinheiro | sim | cotas vezes valor da cota, gravado na criação |
| Identificador do Pix | texto | sim | txid do BR Code, 25 caracteres, aparece na descrição do Pix no extrato |
| Situação | lista de opções | sim | aguardando conferência, recebido, não recebido |
| Agradecido | sim/não | não | o casal marca depois de agradecer |

Relações:

- muitos para um com **Presente**
- muitos para um com **Casamento**

### Presença

**Papel no sistema:** A resposta de um convidado ao RSVP.

Quem acessa: público (landing).

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Nome | texto | sim |  |
| Vai? | sim/não | sim |  |
| Acompanhantes | número | não | 0 a 5; o casal define o máximo |
| Restrição alimentar | texto | não |  |
| Recado | texto longo | não |  |

Relações:

- muitos para um com **Casamento**

## Fluxos principais

### Primeira venda: o casal monta e publica

- Casal chega pela busca ou pelo rodapé "feito com Cotamor" de outro casamento e cria a conta
- No primeiro acesso, preenche nomes, data e o endereço do site
- Cadastra a chave Pix (a tela recomenda a chave aleatória) e o nome e a cidade de quem recebe
- Monta a lista: nome, foto, valor da cota e número de cotas de cada presente
- Vê a prévia do site como o convidado verá, com o QR Code de teste
- Toca em Publicar por R$ 99 e paga no Stripe Checkout, com Pix ou cartão
- O webhook marca o casamento como publicado e o site vai ao ar em cotamor.com.br/<endereço>

### O convidado dá um presente

- Abre o link do site do casal no celular
- Escolhe um presente e quantas cotas quer dar
- Escreve o nome e um recado
- Vê o QR Code e o Pix copia e cola com o valor e o identificador já preenchidos
- Paga no app do próprio banco, direto na chave do casal
- Toca em "Já fiz o Pix": a contribuição fica aguardando conferência e as cotas ficam reservadas
- O casal recebe e-mail e aviso no sino

### O casal confere os Pix

- Abre Recebidos no painel, de preferência ao lado do app do banco
- Compara valor, nome e identificador com o extrato
- Marca recebido ou não recebido; não recebido libera as cotas de volta
- Depois de agradecer, marca a linha como agradecida

### O convidado confirma presença

- Abre Presença no site do casal
- Diz se vai, quantos acompanhantes e alguma restrição alimentar
- O casal vê a lista e o total de pessoas em Presenças
