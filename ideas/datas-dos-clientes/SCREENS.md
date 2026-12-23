# Telas: Constaviso

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

| Tela | Rota | Onde | Entidade |
|------|------|------|----------|
| Página inicial | `/` | Landing (apps/web) | - |
| Importar planilha | `/apolices/importar` | Painel do usuário (apps/app) | Apólice |
| Hoje | `/hoje` | Painel do usuário (apps/app) | Registro |
| Apólices | `/apolices` | Painel do usuário (apps/app) | Apólice |
| Apólice | `/apolices/[id]` | Painel do usuário (apps/app) | Apólice |
| Registro | `/registro` | Painel do usuário (apps/app) | Registro |
| Seu aviso | `/seu-aviso` | Painel do usuário (apps/app) | Remetente |
| Página do aviso | `/aviso/[codigo]` | Landing (apps/web) | Apólice |

### Página inicial

- Rota: `/`
- Onde: Landing (apps/web)
- Objetivo: Explicar o aviso e o registro e levar o corretor ao teste de 30 dias
- Estados a desenhar: padrão
- Observações: Diz que quem manda o WhatsApp é o corretor e que o registro não vale como prova. O preço aparece aqui; /precos vem do core.

![Página inicial](screens/inicio.png)

### Importar planilha

- Rota: `/apolices/importar`
- Onde: Painel do usuário (apps/app)
- Objetivo: Trazer a carteira da planilha, conferir as colunas e ver as linhas com problema antes de gravar
- Estados a desenhar: padrão, vazio, carregando, erro, sucesso
- Observações: Nada é gravado nem enviado antes do botão de importar.

![Importar planilha](screens/importar.png)

### Hoje

- Rota: `/hoje`
- Onde: Painel do usuário (apps/app)
- Objetivo: Mostrar com quem falta falar hoje e abrir o WhatsApp com a mensagem pronta
- Estados a desenhar: padrão, carregando, vazio, erro, sucesso
- Observações: Tela de entrada do painel. Azul é o que o sistema registrou; âmbar é o que cabe ao corretor.

![Hoje](screens/hoje.png)

### Apólices

- Rota: `/apolices`
- Onde: Painel do usuário (apps/app)
- Objetivo: Achar uma apólice e ver o que vence primeiro
- Estados a desenhar: padrão, carregando, vazio, erro, sem resultado
- Observações: Busca, filtro por ramo e paginação ficam na URL. O formulário de apólice avulsa usa o padrão do core.

![Apólices](screens/apolices.png)

### Apólice

- Rota: `/apolices/[id]`
- Onde: Painel do usuário (apps/app)
- Objetivo: Ver tudo o que foi avisado sobre uma apólice e registrar a renovação
- Estados a desenhar: padrão, carregando, vazio, erro, sucesso
- Observações: Renovar troca o vencimento; arquivar pede confirmação.

![Apólice](screens/apolice.png)

### Registro

- Rota: `/registro`
- Onde: Painel do usuário (apps/app)
- Objetivo: Consultar e exportar cada aviso, com data e hora
- Estados a desenhar: padrão, carregando, vazio, erro
- Observações: Somente leitura.

![Registro](screens/registro.png)

### Seu aviso

- Rota: `/seu-aviso`
- Onde: Painel do usuário (apps/app)
- Objetivo: Definir como o corretor aparece e conferir o e-mail que o segurado recebe
- Estados a desenhar: padrão, carregando, erro, sucesso
- Observações: Prévia do e-mail ao lado do formulário.

![Seu aviso](screens/seu-aviso.png)

### Página do aviso

- Rota: `/aviso/[codigo]`
- Onde: Landing (apps/web)
- Objetivo: Dizer ao segurado qual seguro vence e quando, e levar à conversa com o corretor
- Estados a desenhar: padrão, carregando, erro, descadastrado
- Observações: Sem login, no celular, fora do Google. O nome do corretor vem primeiro; o Constaviso aparece só no rodapé.

![Página do aviso](screens/aviso.png)
