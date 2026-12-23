# Domínio: Constaviso

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Diagrama

```mermaid
erDiagram
    apolice {
        string segurado
        string whatsapp
        string e_mail
        date aniversario
        enum ramo
        string seguradora
        string numero_da_apolice
        date vencimento
        date arquivada_em
        date e_mail_descadastrado_em
    }
    registro {
        enum prazo
        date vencimento_avisado
        enum acontecimento
        date data_e_hora
        enum autor
        string motivo_da_devolucao
        string codigo_do_link
    }
    remetente {
        string nome_que_aparece
        file logo
        string whatsapp
        string e_mail_para_resposta
        string mensagem_do_whatsapp
    }
    apolice ||--o{ registro : "1-n"
    registro }o--|| apolice : "n-1"
```

## Entidades

### Apólice

**Papel no sistema:** Uma linha da planilha do corretor: o segurado, o seguro e a data em que vence. É dela que saem os avisos.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Segurado | texto | sim |  |
| WhatsApp | texto | não | obrigatório se não houver e-mail |
| E-mail | e-mail | não | obrigatório se não houver WhatsApp |
| Aniversário | data | não | usado só na lista do dia |
| Ramo | lista de opções | sim | auto, residencial, vida, empresarial, outros |
| Seguradora | texto | sim |  |
| Número da apólice | texto | não | identifica a apólice ao importar de novo |
| Vencimento | data | sim |  |
| Arquivada em | data | não | vazio enquanto a apólice está ativa |
| E-mail descadastrado em | data | não | vale para o mesmo endereço em todas as apólices |

Relações:

- um para muitos com **Registro**

### Registro

**Papel no sistema:** Uma linha do que aconteceu com um aviso: e-mail enviado, e-mail devolvido, link aberto ou conversa aberta no WhatsApp. Só o sistema grava.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Prazo | lista de opções | sim | 60, 30 ou 7 dias, ou aniversário |
| Vencimento avisado | data | sim | separa um ciclo de renovação do outro |
| Acontecimento | lista de opções | sim | e-mail enviado, e-mail devolvido, link aberto, WhatsApp aberto |
| Data e hora | data | sim | horário de Brasília |
| Autor | lista de opções | sim | Constaviso ou o corretor |
| Motivo da devolução | texto | não |  |
| Código do link | texto | não | endereço da página do aviso, sem dado pessoal |

Relações:

- muitos para um com **Apólice**

### Remetente

**Papel no sistema:** Como o corretor aparece para o segurado no e-mail e na página do aviso.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Nome que aparece | texto | sim |  |
| Logo | arquivo | não | PNG ou JPG; sem logo, aparece o nome |
| WhatsApp | texto | sim |  |
| E-mail para resposta | e-mail | sim |  |
| Mensagem do WhatsApp | texto longo | sim | modelo com nome, seguro e data |


## Fluxos principais

### Do teste ao primeiro aviso

- O corretor chega pela landing e escolhe testar por 30 dias
- Cria a conta e informa o cartão no checkout da Stripe
- Preenche nome, WhatsApp e e-mail de resposta em Seu aviso
- Sobe a planilha e confere as colunas
- Corrige ou deixa de fora as linhas com problema e importa
- No dia seguinte, às 8h, saem os primeiros e-mails e a lista do dia aparece

### Lista do dia

- O corretor abre Hoje e vê com quem falta falar
- Lê o que o sistema já fez com cada pessoa
- Abre a conversa no WhatsApp com a mensagem pronta
- O registro guarda a hora em que a conversa foi aberta

### O segurado recebe o aviso

- O e-mail chega com o nome e o logo do corretor
- O segurado abre o link e vê qual seguro vence e quando
- Toca no botão e fala com o corretor no WhatsApp
- A hora da abertura aparece para o corretor

### Renovação

- O corretor abre a apólice
- Informa a nova data de vencimento, ou arquiva se o segurado não renovou
- Os avisos são marcados para a data nova

### Consulta ao registro

- O corretor filtra por segurado ou período
- Lê o que foi enviado, devolvido e aberto
- Exporta o arquivo CSV
