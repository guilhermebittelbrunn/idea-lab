# Domínio: SingMyLove

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Diagrama

```mermaid
erDiagram
    musica {
        string nome_de_quem_recebe
        string como_se_fala
        enum relacao
        enum ocasiao
        date data_do_presente
        string apelidos
        string lembrancas
        string coisas_que_so_voces_entendem
        enum estilo
        enum idioma
        string letra
        enum status
        string recado
        string endereco_publico
        number refacoes_usadas
        date aberta_em
    }
    versao {
        ref musica
        enum tipo
        file arquivo
        number duracao
        enum status
        boolean escolhida
        number custo
    }
    foto {
        ref musica
        file arquivo
        string legenda
        number ordem
    }
    compra {
        ref musica
        number valor
        enum moeda
        enum extras
        enum meio_de_pagamento
        enum status
        string id_da_sessao_na_stripe
        date devolvida_em
    }
    musica ||--o{ versao : "1-n"
    musica ||--o{ foto : "1-n"
    musica ||--|| compra : "1-1"
    versao }o--|| musica : "n-1"
    foto }o--|| musica : "n-1"
    compra ||--|| musica : "1-1"
    versao }o..o{ compra : "a confirmar"
```

## Entidades

### Música

**Papel no sistema:** O pedido: a história de quem recebe, a letra e a página do presente que nasce dela.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Nome de quem recebe | texto | sim | como aparece na página do presente |
| Como se fala | texto | não | pronúncia escrita pelo comprador, ex.: Dulce = DUL-ci; vai para o modelo de música |
| Relação | lista de opções | sim | mãe, pai, parceiro ou parceira, avó ou avô, amigo ou amiga, outro |
| Ocasião | lista de opções | sim | aniversário, Dia das Mães, Dia dos Pais, Dia dos Namorados, aniversário de casamento, outra |
| Data do presente | data | não | aparece na página; não agenda envio no MVP |
| Apelidos | texto | não |  |
| Lembranças | texto longo | sim | duas ou três memórias; mínimo de 80 caracteres |
| Coisas que só vocês entendem | texto longo | não | piadas internas, frases da casa |
| Estilo | lista de opções | sim | MPB acústico, sertanejo romântico, samba leve, pop, balada ao piano, forró |
| Idioma | lista de opções | sim | pt-br, en, es |
| Letra | texto longo | não | gerada pelo modelo de texto e editável até o pagamento |
| Status | lista de opções | sim | rascunho, letra pronta, prévia pronta, paga, gerando, pronta, falhou, devolvida |
| Recado | texto longo | não | bilhete do comprador no topo da página do presente; até 280 caracteres |
| Endereço público | texto | não | slug aleatório de 10 caracteres da página /p/<slug>; nasce no pagamento |
| Refações usadas | número | sim | 0 ou 1 |
| Aberta em | data | não | primeira abertura da página do presente por quem recebe |

Relações:

- um para muitos com **Versão**
- um para muitos com **Foto**
- um para um com **Compra**

### Versão

**Papel no sistema:** Um áudio gerado para a música: a prévia de 30 segundos ou uma das duas versões completas.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Música | referência | sim |  |
| Tipo | lista de opções | sim | prévia, completa A, completa B, instrumental |
| Arquivo | arquivo | não | MP3 no Cloud Storage; a prévia sai com 30 segundos |
| Duração | número | não | em segundos |
| Status | lista de opções | sim | na fila, gerando, pronta, falhou |
| Escolhida | sim/não | sim | só uma completa por música vai para a página do presente |
| Custo | dinheiro | não | custo da chamada à API de música, em US$, para o admin |

Relações:

- muitos para um com **Música**

### Foto

**Papel no sistema:** Fotos que aparecem na página do presente.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Música | referência | sim |  |
| Arquivo | arquivo | sim | JPEG ou PNG até 8 MB; até 6 por música |
| Legenda | texto | não | até 80 caracteres |
| Ordem | número | sim |  |

Relações:

- muitos para um com **Música**

### Compra

**Papel no sistema:** O pagamento de uma música na Stripe, com os extras e a devolução.

Quem acessa: só o admin.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Música | referência | sim |  |
| Valor | dinheiro | sim | R$ 39,90 no Brasil, US$ 19,99 nos EUA, mais extras |
| Moeda | lista de opções | sim | BRL, USD |
| Extras | lista de opções | não | instrumental (R$ 6,90 / US$ 2,99), outro estilo (R$ 9,90 / US$ 4,99) |
| Meio de pagamento | lista de opções | sim | cartão, Pix |
| Status | lista de opções | sim | pendente, paga, devolvida |
| Id da sessão na Stripe | texto | sim |  |
| Devolvida em | data | não |  |

Relações:

- um para um com **Música**

## Fluxos principais

### Primeira venda: da história à página do presente

- Na landing, a pessoa ouve a música de exemplo e toca em "Começar a história"
- Entra com Google ou link no e-mail (a prévia é limitada a duas por e-mail)
- Responde a entrevista em cinco passos: quem recebe, como se fala o nome, lembranças, coisas que só vocês entendem, estilo
- O modelo de texto escreve a letra; a pessoa lê, edita e confirma
- O modelo de música gera a prévia de 30 segundos com o nome e uma lembrança
- A pessoa ouve, escolhe os extras e paga R$ 39,90 (cartão ou Pix pela Stripe)
- O webhook da Stripe marca a compra como paga e dispara as duas versões completas
- A pessoa escolhe a versão, sobe até 6 fotos, escreve o recado e copia o link ou baixa o QR
- Um e-mail confirma a compra com o link da página do presente

### Quem recebe abre o presente

- Abre /p/<slug> pelo link ou QR, sem conta
- Vê o nome, o recado e as fotos, e toca a música com a letra embaixo
- O primeiro acesso grava "Aberta em" e avisa o comprador por e-mail
- No fim da página, "Fazer uma para alguém" leva à landing com a origem marcada

### Refazer ou devolver

- Em até 7 dias da compra, o comprador pede para refazer na tela da música
- Escolhe o que mudar (estilo ou letra) e uma nova geração roda, uma vez só
- Se ainda não gostar, pede a devolução; o admin confirma e a Stripe devolve o valor
- A página do presente da música devolvida sai do ar
