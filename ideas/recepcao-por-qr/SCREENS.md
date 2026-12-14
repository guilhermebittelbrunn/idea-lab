# Telas: Visiporta

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

| Tela | Rota | Onde | Entidade |
|------|------|------|----------|
| Landing (es) | `/es` | Landing (apps/web) | - |
| Entrada do visitante | `/v/[codigo]` | Landing (apps/web) | Visita |
| Termo e assinatura | `/v/[codigo]/firma` | Landing (apps/web) | Visita |
| Saída do visitante | `/v/salida/[token]` | Landing (apps/web) | Visita |
| Dentro agora | `/app/dentro` | Painel do usuário (apps/app) | Visita |
| Registro de visitas | `/app/visitas` | Painel do usuário (apps/app) | Visita |
| Nova visita | `/app/visitas/nueva` | Painel do usuário (apps/app) | Visita |
| Sede | `/app/sede` | Painel do usuário (apps/app) | Sede |

### Landing (es)

- Rota: `/es`
- Onde: Landing (apps/web)
- Objetivo: Levar a office manager que foi cobrada pelo DPO a começar o teste de 30 dias sem cartão; mostra o registro como ele chega, o preço de € 29 por sede e o prazo de guarda
- Estados a desenhar: padrão, formulário de contato enviado, erro no envio
- Observações: Termo principal: libro de visitas digital. Sem logos, números ou depoimentos inventados.

![Landing (es)](screens/es.html)

### Entrada do visitante

- Rota: `/v/[codigo]`
- Onde: Landing (apps/web)
- Objetivo: O visitante, no próprio celular, diz quem é e quem veio ver
- Estados a desenhar: vazio, erro de validação, visita marcada encontrada, sede sem assinatura ativa, carregando
- Observações: Sem conta. Idioma trocável no topo. Lista de anfitriões com busca.

![Entrada do visitante](screens/v-codigo.html)

### Termo e assinatura

- Rota: `/v/[codigo]/firma`
- Onde: Landing (apps/web)
- Objetivo: O visitante lê o aviso de dados e o termo e assina com o dedo; ao confirmar, vê que o anfitrião foi avisado e o link de saída
- Estados a desenhar: sem assinatura, assinado, enviando, confirmado, erro no envio
- Observações: O aviso de dados vem antes do termo e não pode ser pulado.

![Termo e assinatura](screens/v-codigo-firma.html)

### Saída do visitante

- Rota: `/v/salida/[token]`
- Onde: Landing (apps/web)
- Objetivo: O visitante registra a saída pelo link do e-mail, sem tablet nem recepção
- Estados a desenhar: pronto para sair, saída registrada, link já usado, link inválido

![Saída do visitante](screens/v-salida-token.html)

### Dentro agora

- Rota: `/app/dentro`
- Onde: Painel do usuário (apps/app)
- Objetivo: A recepção vê quem está no prédio agora, marca saídas e, num alarme, imprime ou baixa a lista de evacuação
- Estados a desenhar: com visitas, vazio, carregando, erro
- Observações: Tela principal do painel. A planta não entra no MVP: a lista é o objeto.

![Dentro agora](screens/app-dentro.html)

### Registro de visitas

- Rota: `/app/visitas`
- Onde: Painel do usuário (apps/app)
- Objetivo: Histórico das visitas com termo assinado, filtro por dia e anfitrião, exportação para auditoria e quantas visitas se apagam na próxima semana
- Estados a desenhar: com visitas, vazio, carregando, erro, filtro sem resultado

![Registro de visitas](screens/app-visitas.html)

### Nova visita

- Rota: `/app/visitas/nueva`
- Onde: Painel do usuário (apps/app)
- Objetivo: Pré-registrar uma visita marcada (o visitante recebe o link) ou registrar agora quem chegou sem celular
- Estados a desenhar: vazio, erro de validação, enviando, link enviado

![Nova visita](screens/app-visitas-nueva.html)

### Sede

- Rota: `/app/sede`
- Onde: Painel do usuário (apps/app)
- Objetivo: Configurar a sede: cartaz com o QR, anfitriões, termo ativo por idioma, prazo de guarda e saída automática
- Estados a desenhar: configurada, sem anfitriões, salvando, erro ao salvar

![Sede](screens/app-sede.html)
