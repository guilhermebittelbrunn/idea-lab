# Domínio: Retratelia

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Diagrama

```mermaid
erDiagram
    perfil {
        string nome_profissional
        string endereco_publico
        file foto
        string cidade
        string whatsapp
        string instagram
        string apresentacao
        string servicos
    }
    trabalho {
        string cliente
        enum ocasiao
        date data
        enum situacao
    }
    foto {
        file arquivo
        number ordem
        boolean portfolio
        boolean instagram
        boolean tiktok
        date apagada_das_redes_em
    }
    autorizacao {
        string codigo_do_link
        enum situacao
        date enviada_em
        date respondida_em
        string nome_de_quem_respondeu
        boolean tem_18_anos_ou_mais
        string escolhas
        string versao_do_termo
    }
    perfil ||--o{ trabalho : "1-n"
    trabalho ||--o{ foto : "1-n"
    trabalho ||--o{ autorizacao : "1-n"
```

## Entidades

### Perfil

**Papel no sistema:** A página pública da maquiadora: quem ela é, o que faz e como chamar.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Nome profissional | texto | sim | aparece no portfólio e no topo da página da cliente |
| Endereço público | texto | sim | único; vira retratelia.com/p/<endereço> |
| Foto | arquivo | não | mostrada à cliente para ela reconhecer quem mandou o link |
| Cidade | texto | sim |  |
| WhatsApp | texto | sim | usado no botão de contato do portfólio |
| Instagram | texto | não |  |
| Apresentação | texto longo | não | até 280 caracteres |
| Serviços | texto longo | não | um por linha; até 8 |

Relações:

- um para muitos com **Trabalho**

### Trabalho

**Papel no sistema:** Um atendimento com as fotos dele e o pedido enviado à cliente.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Cliente | texto | sim | só a maquiadora e a própria cliente veem |
| Ocasião | lista de opções | sim | noiva, madrinha, formatura, festa, ensaio |
| Data | data | sim |  |
| Situação | lista de opções | sim | rascunho, aguardando resposta, respondido, mudou de ideia; calculada a partir da autorização |

Relações:

- um para muitos com **Foto**
- um para muitos com **Autorização**

### Foto

**Papel no sistema:** Uma imagem do trabalho e os lugares onde ela pode aparecer agora.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Arquivo | arquivo | sim | JPEG, PNG ou WebP até 10 MB; até 12 por trabalho |
| Ordem | número | sim | o número que identifica a foto no termo |
| Portfólio | sim/não | sim | última resposta da cliente; começa em não |
| Instagram | sim/não | sim | última resposta da cliente; começa em não |
| TikTok | sim/não | sim | última resposta da cliente; começa em não |
| Apagada das redes em | data | não | a maquiadora marca depois de uma retirada |


### Autorização

**Papel no sistema:** O registro do que a cliente respondeu pelo link, com data e texto do termo.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Código do link | texto | sim | aleatório, abre retratelia.com/a/<código> sem conta |
| Situação | lista de opções | sim | enviada, respondida, substituída por resposta nova |
| Enviada em | data | sim |  |
| Respondida em | data | não | dia e hora |
| Nome de quem respondeu | texto | não | digitado pela cliente |
| Tem 18 anos ou mais | sim/não | não | sem isso não há autorização |
| Escolhas | texto longo | não | cópia fixa de cada foto e lugar no momento da resposta |
| Versão do termo | texto | sim | texto exato que a cliente leu |


## Fluxos principais

### Primeira venda

- A maquiadora cria a conta e preenche nome, cidade e WhatsApp
- Cadastra o trabalho com cliente, ocasião, data e fotos
- Toca em Enviar pelo WhatsApp e o wa.me abre com a mensagem e o link
- A cliente marca o que pode aparecer e envia, sem conta
- As fotos autorizadas entram no portfólio e a maquiadora recebe o aviso
- No quarto trabalho ou no sexto pedido, o limite do grátis mostra o plano de R$ 39,90
- Ela assina pelo checkout da Stripe e o envio segue de onde parou

### A cliente muda de ideia

- A cliente abre o mesmo link e desmarca a foto ou o lugar
- A foto sai do portfólio na hora
- O sistema grava a resposta nova e avisa a maquiadora
- A maquiadora vê a lista do que apagar nas redes, apaga e marca como feito

### A noiva seguinte chega pelo portfólio

- A maquiadora põe o link do portfólio na bio do Instagram
- A visitante vê só fotos autorizadas e os serviços
- Toca em Chamar no WhatsApp e a conversa abre com a maquiadora
