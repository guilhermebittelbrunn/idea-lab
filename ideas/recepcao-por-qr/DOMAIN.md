# Domínio: Visiporta

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Diagrama

```mermaid
erDiagram
    sede {
        string nome
        string endereco
        string codigo_do_qr
        enum idioma_padrao
        number prazo_de_guarda_dias
        enum saida_automatica
        enum campos_pedidos
        string encarregado_de_dados
    }
    anfitriao {
        string nome
        string e_mail
        string area
        boolean ativo
    }
    termo {
        string titulo
        enum idioma
        string texto
        number versao
        boolean ativo
    }
    visita {
        string nome_do_visitante
        string e_mail_do_visitante
        string empresa
        string telefone
        ref anfitriao
        enum origem
        enum status
        date data_marcada
        date entrada
        date saida
        ref versao_do_termo_assinada
        string assinatura
        string token_de_saida
        date apagar_em
    }
    sede ||--o{ anfitriao : "1-n"
    sede ||--o{ termo : "1-n"
    sede ||--o{ visita : "1-n"
    anfitriao }o--|| sede : "n-1"
    anfitriao ||--o{ visita : "1-n"
    termo }o--|| sede : "n-1"
    termo ||--o{ visita : "1-n"
    visita }o--|| sede : "n-1"
    visita }o--|| anfitriao : "n-1"
    visita }o--|| termo : "n-1"
```

## Entidades

### Sede

**Papel no sistema:** O local que recebe visitas; cada sede tem um QR fixo e é a unidade da assinatura.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| nome | texto | sim | ex.: Oficina Chamberí |
| endereço | texto | sim | aparece no cartaz e no termo |
| código do QR | texto | sim | gerado, 8 caracteres, entra na rota pública /v/<código>; pode ser trocado, o que invalida o cartaz antigo |
| idioma padrão | lista de opções | sim | es, pt ou en; o visitante pode trocar no formulário |
| prazo de guarda (dias) | número | sim | de 7 a 730; padrão 30 |
| saída automática | lista de opções | sim | hora do dia em que quem não marcou saída sai sozinho; padrão 20:00 |
| campos pedidos | lista de opções | sim | empresa e telefone ligáveis; nome e e-mail sempre |
| encarregado de dados | e-mail | não | aparece no aviso de dados ao visitante |

Relações:

- um para muitos com **Anfitrião**
- um para muitos com **Termo**
- um para muitos com **Visita**

### Anfitrião

**Papel no sistema:** Pessoa da empresa que recebe a visita e o aviso por e-mail.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| nome | texto | sim |  |
| e-mail | e-mail | sim | recebe o aviso de chegada |
| área | texto | não | ajuda o visitante a achar a pessoa na lista |
| ativo | sim/não | sim | inativo some da lista do visitante |

Relações:

- muitos para um com **Sede**
- um para muitos com **Visita**

### Termo

**Papel no sistema:** Texto que o visitante lê e assina: confidencialidade, regras de segurança e o aviso de dados.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| título | texto | sim | ex.: Acuerdo de confidencialidad |
| idioma | lista de opções | sim | es, pt ou en |
| texto | texto longo | sim | parte de um modelo pronto; editável |
| versão | número | sim | sobe a cada edição; a visita guarda a versão assinada |
| ativo | sim/não | sim | um ativo por idioma |

Relações:

- muitos para um com **Sede**
- um para muitos com **Visita**

### Visita

**Papel no sistema:** Um registro de entrada e saída, com o termo assinado.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| nome do visitante | texto | sim |  |
| e-mail do visitante | e-mail | sim | recebe a cópia do termo e o link de saída |
| empresa | texto | não |  |
| telefone | texto | não | só se a sede ligar o campo |
| anfitrião | referência | sim |  |
| origem | lista de opções | sim | QR, pré-registro ou recepção |
| status | lista de opções | sim | esperada, dentro, saiu |
| data marcada | data | não | só no pré-registro |
| entrada | data | não | data e hora |
| saída | data | não | data e hora; marca se foi pelo visitante, pela recepção ou automática |
| versão do termo assinada | referência | não | termo e versão |
| assinatura | texto longo | não | traço em SVG; sem upload de arquivo |
| token de saída | texto | sim | aleatório, vale até a saída |
| apagar em | data | sim | entrada + prazo de guarda da sede |

Relações:

- muitos para um com **Sede**
- muitos para um com **Anfitrião**
- muitos para um com **Termo**

## Fluxos principais

### Primeira venda: do cadastro à assinatura

- A responsável chega pela busca ("libro de visitas digital") e começa o teste de 30 dias sem cartão.
- No onboarding dá nome e idioma, cria a sede com endereço e prazo de guarda.
- Cadastra os anfitriões (nome e e-mail).
- Escolhe o termo pronto em espanhol ou português e ajusta o texto.
- Baixa o cartaz A5 com o QR e cola na entrada.
- A primeira visita entra; o anfitrião recebe o aviso e a lista 'Dentro agora' mostra a pessoa.
- Perto do fim do teste, recebe o e-mail com o número de visitas e assina pela Stripe (€ 29 ou R$ 149 por mês, por sede).

### Entrada pelo QR

- O visitante lê o QR com a câmera do celular e abre /v/<código>.
- Preenche nome, e-mail, empresa e escolhe o anfitrião na lista.
- Lê o aviso de dados e o termo no idioma dele.
- Assina com o dedo e confirma.
- O anfitrião recebe o e-mail de chegada; o visitante recebe a cópia do termo com data, hora e o link de saída.
- A visita entra em 'Dentro agora'.

### Visita marcada (pré-registro)

- A responsável cria a visita com nome, e-mail, anfitrião e data.
- O visitante recebe o link, preenche e assina antes de vir.
- Na chegada, lê o QR, digita o e-mail e confirma a entrada com um toque.
- O anfitrião recebe o aviso.

### Visitante sem celular

- A recepção abre 'Nova visita' no painel e escolhe 'Registrar agora'.
- Preenche os dados com o visitante, vira a tela para ele assinar.
- A visita entra como dentro, com origem recepção.

### Saída e evacuação

- O visitante toca 'Registrar saída' no e-mail ou na tela de confirmação.
- Ou a recepção marca a saída na lista.
- Na hora de saída automática da sede, quem ficou sai sozinho, marcado como automático.
- Num alarme, a recepção abre 'Dentro agora' e imprime ou baixa a lista em PDF pelo navegador ou CSV.

### Exclusão no prazo

- Uma rotina diária apaga as visitas cuja data 'apagar em' passou, com assinatura e e-mail.
- O painel mostra quantas visitas saem na próxima semana.
