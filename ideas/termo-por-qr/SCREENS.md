# Telas: Inkfirma

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

| Tela | Rota | Onde | Entidade |
|------|------|------|----------|
| Landing | `/` | Landing (apps/web) | - |
| Ficha do cliente (assinatura) | `/f/[estudio]` | Landing (apps/web) | Ficha assinada |
| Assinatura do responsável | `/f/[estudio]/responsavel/[token]` | Landing (apps/web) | Responsável |
| Hoje | `/hoje` | Painel do usuário (apps/app) | Ficha assinada |
| Arquivo de clientes | `/clientes` | Painel do usuário (apps/app) | Cliente |
| Ficha assinada | `/clientes/[id]/fichas/[fichaId]` | Painel do usuário (apps/app) | Ficha assinada |
| Editor da ficha | `/ficha` | Painel do usuário (apps/app) | Versão da ficha |
| QR e exportação | `/balcao` | Painel do usuário (apps/app) | Exportação |

### Landing

- Rota: `/`
- Onde: Landing (apps/web)
- Objetivo: Explicar a ficha assinada no celular para o dono de estúdio e levar ao teste de 30 dias
- Estados a desenhar: padrão
- Observações: Seções: herói com a ficha no celular, como funciona em três passos, a ficha na fiscalização (com o aviso de que a regra é municipal), preços Solo e Estúdio, perguntas. 1440 de largura.

![Landing](screens/landing.html)

### Ficha do cliente (assinatura)

- Rota: `/f/[estudio]`
- Onde: Landing (apps/web)
- Objetivo: O cliente preenche dados, anamnese e assina no celular, sem conta
- Estados a desenhar: preenchendo, alerta de saúde, menor de idade, enviando, assinada, link inválido, estúdio pausado
- Observações: Pública, sem login, aberta pelo QR. 390 de largura. Selo "feito com Inkfirma" no rodapé.

![Ficha do cliente (assinatura)](screens/f-estudio.html)

### Assinatura do responsável

- Rota: `/f/[estudio]/responsavel/[token]`
- Onde: Landing (apps/web)
- Objetivo: O responsável do menor lê a ficha e assina pelo link
- Estados a desenhar: lendo, assinada, link expirado
- Observações: Pública, por link de 48 horas. 390 de largura.

![Assinatura do responsável](screens/f-estudio-responsavel-token.html)

### Hoje

- Rota: `/hoje`
- Onde: Painel do usuário (apps/app)
- Objetivo: O balcão do dia: fichas que chegaram, alertas de saúde e menores aguardando responsável
- Estados a desenhar: com fichas, vazio, carregando, erro
- Observações: Tela inicial do painel. Usada no tablet ou no computador do estúdio.

![Hoje](screens/hoje.html)

### Arquivo de clientes

- Rota: `/clientes`
- Onde: Painel do usuário (apps/app)
- Objetivo: Achar um cliente por nome ou telefone e abrir as fichas dele
- Estados a desenhar: lista, busca sem resultado, vazio, carregando
- Observações: Busca no topo, filtros por período, menores e alerta.

![Arquivo de clientes](screens/clientes.html)

### Ficha assinada

- Rota: `/clientes/[id]/fichas/[fichaId]`
- Onde: Painel do usuário (apps/app)
- Objetivo: Ver a ficha com o carimbo, a versão aceita, a anamnese e preencher tinta e lote
- Estados a desenhar: assinada, aguardando responsável, salvando tinta e lote, erro ao gerar PDF
- Observações: Botão de baixar PDF; trilha de quem editou os campos do profissional.

![Ficha assinada](screens/clientes-id-fichas-ficha-id.html)

### Editor da ficha

- Rota: `/ficha`
- Onde: Painel do usuário (apps/app)
- Objetivo: Editar consentimento e anamnese e publicar uma versão nova
- Estados a desenhar: rascunho, diferença para a versão atual, publicada, erro de validação
- Observações: Lista de versões com o número de assinaturas de cada uma. A versão com assinatura não muda.

![Editor da ficha](screens/ficha.html)

### QR e exportação

- Rota: `/balcao`
- Onde: Painel do usuário (apps/app)
- Objetivo: Imprimir o QR do balcão e exportar as fichas de um período para a fiscalização
- Estados a desenhar: pronto, gerando exportação, exportação pronta, período sem fichas
- Observações: Duas seções na mesma tela: o QR com o cartaz A5 e a exportação.

![QR e exportação](screens/balcao.html)
