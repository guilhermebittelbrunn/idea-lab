# Telas: Versiona

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

| Tela | Rota | Onde | Entidade |
|------|------|------|----------|
| Landing | `/es` | Landing (apps/web) | - |
| Lista maestra | `/documentos` | Painel do usuário (apps/app) | Documento |
| Ficha do documento | `/documentos/[id]` | Painel do usuário (apps/app) | Documento |
| Nova versão | `/documentos/[id]/nueva-version` | Painel do usuário (apps/app) | Versão |
| Aprovar versão | `/aprobar/[token]` | Landing (apps/web) | Aprovação |
| Confirmar leitura | `/leer/[token]` | Landing (apps/web) | Ciência de leitura |
| Informe para el auditor | `/informe` | Painel do usuário (apps/app) | - |
| Panel de socio | `/socios` | Painel do usuário (apps/app) | Indicação |

### Landing

- Rota: `/es`
- Onde: Landing (apps/web)
- Objetivo: Explicar em 10 segundos o que muda em relação à pasta e à planilha e levar ao teste de 30 dias com a lista mestra
- Estados a desenhar: padrão
- Observações: Copy da home do seo.md. Mostra a lista mestra construída como prova do produto; sem depoimento, logo ou número inventado. Preço € 29 por mês.

![Landing](screens/es.png)

### Lista maestra

- Rota: `/documentos`
- Onde: Painel do usuário (apps/app)
- Objetivo: Ver de relance cada documento, a versão vigente, a aprovação, quem falta ler e a próxima revisão; é a tela principal do produto
- Estados a desenhar: cheio, carregando, vazio (importar a lista mestra), erro
- Observações: Painel de partidas: uma linha por documento, estado na borda direita. Filtros por processo e estado na URL. O vazio é a importação da planilha do teste.

![Lista maestra](screens/documentos.png)

### Ficha do documento

- Rota: `/documentos/[id]`
- Onde: Painel do usuário (apps/app)
- Objetivo: Ver a versão vigente, o histórico de versões, as aprovações e a ciência de leitura por pessoa, e lembrar quem falta
- Estados a desenhar: vigente com leituras pendentes, carregando, versão em aprovação, erro
- Observações: A versão como número grande numa placa. Lista de leitura com lidos e pendentes.

![Ficha do documento](screens/documentos-id.png)

### Nova versão

- Rota: `/documentos/[id]/nueva-version`
- Onde: Painel do usuário (apps/app)
- Objetivo: Subir o arquivo da versão nova, escrever o que mudou e escolher aprovadores e áreas leitoras
- Estados a desenhar: preenchendo, enviando, erro de validação, arquivo grande demais
- Observações: Formulário em uma coluna; o resumo mostra quantas pessoas vão receber o link.

![Nova versão](screens/documentos-id-nueva-version.png)

### Aprovar versão

- Rota: `/aprobar/[token]`
- Onde: Landing (apps/web)
- Objetivo: O aprovador, sem conta, vê o arquivo e o que mudou e aprova ou recusa com comentário
- Estados a desenhar: pendente, aprovada, link expirado, recusa sem comentário
- Observações: Página pública por link, no celular.

![Aprovar versão](screens/aprobar-token.png)

### Confirmar leitura

- Rota: `/leer/[token]`
- Onde: Landing (apps/web)
- Objetivo: O funcionário, sem conta, abre o procedimento e confirma que leu e entendeu esta versão
- Estados a desenhar: pendente, confirmada, versão substituída, erro ao abrir o arquivo
- Observações: Página pública por link, no celular, para o chão de fábrica.

![Confirmar leitura](screens/leer-token.png)

### Informe para el auditor

- Rota: `/informe`
- Onde: Painel do usuário (apps/app)
- Objetivo: Montar o relatório de evidências de uma data de corte: documentos vigentes, aprovações e ciência de leitura, e baixar PDF e CSV
- Estados a desenhar: pronto, gerando PDF, com pendências, sem documentos vigentes
- Observações: Também é a exportação completa.

![Informe para el auditor](screens/informe.png)

### Panel de socio

- Rota: `/socios`
- Onde: Painel do usuário (apps/app)
- Objetivo: O consultor parceiro copia o link de indicação e acompanha as empresas indicadas, o estado de cada conta e a comissão do mês
- Estados a desenhar: com indicações, carregando, sem indicações, erro
- Observações: Escolha entre 25% de comissão e 20% de desconto ao cliente.

![Panel de socio](screens/socios.png)
