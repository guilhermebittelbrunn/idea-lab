# Domínio: Inkfirma

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Diagrama

```mermaid
erDiagram
    estudio {
        string nome
        string endereco_curto_slug
        string cidade_e_uf
        enum tipo
        number prazo_de_guarda_anos
    }
    versao_da_ficha {
        number numero_da_versao
        string texto_do_consentimento
        string perguntas_de_anamnese
        boolean pede_tinta_e_lote
        date publicada_em
        string hash_do_texto
    }
    cliente {
        string nome_completo
        date data_de_nascimento
        string telefone
        string e_mail
        string documento
    }
    ficha_assinada {
        enum status
        string respostas_da_anamnese
        boolean alerta_de_saude
        file assinatura_traco
        date assinada_em
        string ip_e_aparelho
        string profissional
        string procedimento_e_regiao_do_corpo
        string tinta_marca_e_lote
        file pdf
    }
    responsavel {
        string nome_completo
        string documento
        enum parentesco
        file assinatura_traco
        date assinada_em
        string link_de_assinatura
    }
    exportacao {
        string periodo
        enum filtro
        enum formato
        date gerada_em
        number quantidade_de_fichas
    }
    estudio ||--o{ versao_da_ficha : "1-n"
    estudio ||--o{ cliente : "1-n"
    versao_da_ficha ||--o{ ficha_assinada : "1-n"
    cliente ||--o{ ficha_assinada : "1-n"
    ficha_assinada ||--|| responsavel : "1-1"
    responsavel }o..o{ cliente : "a confirmar"
```

## Entidades

### Estúdio

**Papel no sistema:** O negócio que assina o plano e recebe as fichas

Quem acessa: membros da organização.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| nome | texto | sim |  |
| endereço curto (slug) | texto | sim | usado no link e no QR: inkfirma.com/f/<slug> |
| cidade e UF | texto | sim |  |
| tipo | lista de opções | sim | tatuagem, piercing, micropigmentação |
| prazo de guarda (anos) | número | sim | padrão 3 |

Relações:

- um para muitos com **Versão da ficha**
- um para muitos com **Cliente**

### Versão da ficha

**Papel no sistema:** O texto de consentimento e as perguntas de anamnese numa versão congelada

Quem acessa: membros da organização.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| número da versão | número | sim |  |
| texto do consentimento | texto longo | sim |  |
| perguntas de anamnese | texto longo | sim | lista de perguntas sim/não com campo de detalhe |
| pede tinta e lote | sim/não | sim |  |
| publicada em | data | não |  |
| hash do texto | texto | não | calculado ao publicar |

Relações:

- um para muitos com **Ficha assinada**

### Cliente

**Papel no sistema:** A pessoa atendida, com todas as fichas dela no estúdio

Quem acessa: membros da organização.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| nome completo | texto | sim |  |
| data de nascimento | data | sim |  |
| telefone | texto | sim |  |
| e-mail | e-mail | não |  |
| documento | texto | não | CPF ou RG |

Relações:

- um para muitos com **Ficha assinada**

### Ficha assinada

**Papel no sistema:** Uma visita: o aceite de uma versão, a anamnese e o registro técnico

Quem acessa: membros da organização.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| status | lista de opções | sim | assinada, aguardando responsável, excluída |
| respostas da anamnese | texto longo | sim |  |
| alerta de saúde | sim/não | sim |  |
| assinatura (traço) | arquivo | sim | imagem do traço, guardada no próprio registro |
| assinada em | data | sim | data e hora com fuso |
| IP e aparelho | texto | sim |  |
| profissional | texto | não |  |
| procedimento e região do corpo | texto | não |  |
| tinta, marca e lote | texto longo | não | preenchido pelo profissional |
| PDF | arquivo | não | gerado ao concluir |

Relações:

- um para um com **Responsável**

### Responsável

**Papel no sistema:** Quem assina pelo cliente menor de idade

Quem acessa: membros da organização.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| nome completo | texto | sim |  |
| documento | texto | sim |  |
| parentesco | lista de opções | sim | mãe, pai, tutor legal, outro |
| assinatura (traço) | arquivo | sim |  |
| assinada em | data | sim |  |
| link de assinatura | texto | não | token que expira em 48 horas |


### Exportação

**Papel no sistema:** O pacote de fichas de um período entregue à fiscalização

Quem acessa: membros da organização.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| período | texto | sim | de, até |
| filtro | lista de opções | não | todas, só menores, só com alerta |
| formato | lista de opções | sim | PDF único, ZIP com um PDF por cliente, planilha |
| gerada em | data | sim |  |
| quantidade de fichas | número | sim |  |


## Fluxos principais

### Primeira venda: do cadastro à primeira ficha assinada

- O dono chega pela busca de "termo de consentimento tatuagem" ou pelo selo numa ficha de outro estúdio e cria a conta.
- No onboarding, informa nome do estúdio, cidade, tipo e escolhe o endereço da ficha.
- Abre o editor com o texto de exemplo, ajusta consentimento e anamnese, confirma que revisou e publica a versão 1.
- Imprime o QR do balcão (A5 ou adesivo) e abre o teste de 30 dias.
- O primeiro cliente lê o QR, preenche dados, responde a anamnese e assina com o dedo.
- A ficha aparece em "Hoje" com o carimbo de assinada; o dono abre, preenche tinta e lote e baixa o PDF.
- Antes do fim do teste, o dono escolhe Solo ou Estúdio e paga pela Stripe.

### Cliente menor de idade

- O cliente informa a data de nascimento e o sistema vê que tem menos de 18 anos.
- A ficha pede os dados e a assinatura do responsável.
- Se o responsável está no balcão, assina no mesmo celular; se não, o cliente manda o link do responsável.
- Até a assinatura do responsável, a ficha aparece como "Aguardando responsável" no painel.
- Com a assinatura, a ficha fica completa e o PDF traz as duas assinaturas.

### Fiscalização

- O fiscal pede as fichas de um período.
- O dono busca por nome ou telefone, ou abre Exportar.
- Escolhe o período e o formato e baixa o pacote com as fichas e as versões do texto aceitas.

### Texto novo

- O dono muda o texto da ficha.
- O sistema mostra a diferença para a versão atual e cria a versão seguinte ao publicar.
- As fichas antigas continuam presas à versão que cada cliente aceitou.
