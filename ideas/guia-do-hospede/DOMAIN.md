# Domínio: Anfilista

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Diagrama

```mermaid
erDiagram
    predio {
        string nome
        string endereco
        string whatsapp_da_portaria
        enum campos_da_lista
        string saudacao
    }
    imovel {
        string apelido
        string apartamento
        number capacidade
        string rede_e_senha_do_wi_fi
        string codigo_da_porta
        string horario_de_liberacao
        string estacionamento
        string regras_do_predio
        string check_out
        number prazo_para_apagar_dados
    }
    reserva {
        string responsavel
        date check_in
        date check_out
        string chegada_prevista
        string placa
        string modelo_e_cor_do_carro
        string token_do_link
        enum status
        date enviada_a_portaria_em
    }
    hospede {
        string nome_completo
        enum tipo_de_documento
        string numero_do_documento
        boolean menor_de_idade
    }
    predio ||--o{ imovel : "1-n"
    imovel }o--|| predio : "n-1"
    imovel ||--o{ reserva : "1-n"
    reserva }o--|| imovel : "n-1"
    reserva ||--o{ hospede : "1-n"
    hospede }o--|| reserva : "n-1"
    imovel }o..o{ hospede : "a confirmar"
```

## Entidades

### Prédio

**Papel no sistema:** O condomínio e o modelo da lista que a portaria dele aceita: quais campos, em que ordem e para qual WhatsApp vai.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Nome | texto | sim | Ex.: Edifício Maré Alta |
| Endereço | texto | não | Rua, número e bairro |
| WhatsApp da portaria | texto | sim | Com DDD; vira o destino do link wa.me |
| Campos da lista | lista de opções | sim | Nome completo, tipo e número do documento, placa, modelo e cor do carro, horário de chegada, apartamento; ordem definida pelo anfitrião |
| Saudação | texto longo | não | Abertura da mensagem ao porteiro; padrão: "Bom dia! Segue a lista de hóspedes do apto {apto}." |

Relações:

- um para muitos com **Imóvel**

### Imóvel

**Papel no sistema:** O apartamento e o guia da casa que o hóspede lê pelo link.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Apelido | texto | sim | Ex.: Apto 704, Maré Alta |
| Apartamento | texto | sim | Número que vai na lista da portaria |
| Capacidade | número | sim | Limite de hóspedes por reserva |
| Rede e senha do Wi-Fi | texto | não | Oculto até o dia do check-in |
| Código da porta | texto | não | Oculto até o dia do check-in |
| Horário de liberação | texto | sim | Hora do dia do check-in em que Wi-Fi e código aparecem; padrão 14h |
| Estacionamento | texto longo | não | Vaga, andar da garagem |
| Regras do prédio | texto longo | não | Silêncio, piscina, lixo |
| Check-out | texto longo | não | Horário e o que fazer com chave e lixo |
| Prazo para apagar dados | número | sim | Dias depois do check-out; padrão 7, máximo 30 |

Relações:

- muitos para um com **Prédio**
- um para muitos com **Reserva**

### Reserva

**Papel no sistema:** Uma estadia, com o link único de pré-check-in e guia que o anfitrião manda ao hóspede.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Responsável | texto | sim | Nome de quem reservou, como aparece no Airbnb ou no Booking |
| Check-in | data | sim |  |
| Check-out | data | sim |  |
| Chegada prevista | texto | não | Hora informada pelo hóspede |
| Placa | texto | não | Formato Mercosul ou antigo |
| Modelo e cor do carro | texto | não |  |
| Token do link | texto | sim | Aleatório, gerado na criação; o link é /r/{token} |
| Status | lista de opções | sim | Aguardando hóspede, Preenchida, Enviada à portaria, Encerrada |
| Enviada à portaria em | data | não | Marcada quando o anfitrião toca em Enviar pelo WhatsApp |

Relações:

- muitos para um com **Imóvel**
- um para muitos com **Hóspede**

### Hóspede

**Papel no sistema:** Cada pessoa da reserva, com os dados que a portaria pede. Apagado ao encerrar a estadia ou no prazo do imóvel.

Quem acessa: só o dono do registro.

| Campo | Tipo | Obrigatório | Observação |
|-------|------|-------------|------------|
| Nome completo | texto | sim |  |
| Tipo de documento | lista de opções | sim | CPF, RG, passaporte ou CRNM |
| Número do documento | texto | sim | CPF validado pelos dígitos |
| Menor de idade | sim/não | não | Menor sem documento entra com o nome e a idade |

Relações:

- muitos para um com **Reserva**

## Fluxos principais

### Primeira lista enviada (gera a primeira venda)

- Anfitrião cria a conta e começa o teste de 30 dias
- Cadastra o prédio com o WhatsApp da portaria e escolhe os campos da lista
- Cadastra o imóvel e preenche o guia da casa
- Cria a reserva com o nome do responsável e as datas
- Copia o link e manda ao hóspede pelo chat do Airbnb
- Hóspede abre o link, preenche nomes, documentos, placa e chegada
- Anfitrião recebe o aviso no sino, confere a lista e toca em Enviar pelo WhatsApp
- No fim do teste, assina o plano Essencial ou Anfitrião

### Chegada do hóspede

- Hóspede abre o mesmo link no dia
- A partir do horário de liberação, vê a rede e a senha do Wi-Fi e o código da porta
- Lê estacionamento, regras e check-out
- No rodapé do plano Grátis, vê "feito com Anfilista"

### Fim da estadia

- Anfitrião toca em Encerrar estadia, ou o prazo do imóvel passa
- No próximo acesso ao painel, os hóspedes de reservas vencidas são apagados
- A reserva fica como Encerrada, só com datas e número de hóspedes
