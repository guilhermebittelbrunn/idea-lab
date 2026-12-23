# Telas: SingMyLove

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

| Tela | Rota | Onde | Entidade |
|------|------|------|----------|
| Página inicial | `/` | Landing (apps/web) | - |
| Entrevista | `/musicas/nova` | Painel do usuário (apps/app) | Música |
| Revisar a letra | `/musicas/[id]/letra` | Painel do usuário (apps/app) | Música |
| Prévia e pagamento | `/musicas/[id]/previa` | Painel do usuário (apps/app) | Música |
| Música pronta | `/musicas/[id]` | Painel do usuário (apps/app) | Música |
| Minhas músicas | `/musicas` | Painel do usuário (apps/app) | Música |
| Página do presente | `/p/[slug]` | Landing (apps/web) | Música |
| Pedidos (admin) | `/admin/musicas` | Painel do admin (apps/app) | Compra |

### Página inicial

- Rota: `/`
- Onde: Landing (apps/web)
- Objetivo: Vender a primeira música: tocar a música de exemplo com a letra, dizer o preço, o prazo e a garantia, e levar à entrevista
- Estados a desenhar: padrão, exemplo tocando
- Observações: A prévia de exemplo é o centro da página. Preço e garantia de 7 dias à vista, porque confiança é a maior trava do painel (37 de 100).

![Página inicial](screens/index.png)

### Entrevista

- Rota: `/musicas/nova`
- Onde: Painel do usuário (apps/app)
- Objetivo: Coletar a história de quem recebe em cinco passos curtos, com o campo "como se fala" ao lado do nome
- Estados a desenhar: preenchendo, erro de validação, salvando, rascunho salvo
- Observações: Celular primeiro. Um passo por tela, barra de progresso em texto (passo 2 de 5).

![Entrevista](screens/musicas-nova.png)

### Revisar a letra

- Rota: `/musicas/[id]/letra`
- Onde: Painel do usuário (apps/app)
- Objetivo: Mostrar a letra gerada com os nomes destacados para a pessoa editar antes da prévia
- Estados a desenhar: gerando letra, letra pronta, editando, erro na geração, pedido recusado
- Observações: Nomes e apelidos destacados em rosa para conferir a grafia.

![Revisar a letra](screens/musicas-id-letra.png)

### Prévia e pagamento

- Rota: `/musicas/[id]/previa`
- Onde: Painel do usuário (apps/app)
- Objetivo: Tocar os 30 segundos, oferecer os extras e levar ao checkout da Stripe
- Estados a desenhar: gerando prévia, prévia pronta, limite de prévias, pagamento pendente (Pix), erro
- Observações: Preço em Young Serif, rosa. Garantia em texto curto ao lado do botão.

![Prévia e pagamento](screens/musicas-id-previa.png)

### Música pronta

- Rota: `/musicas/[id]`
- Onde: Painel do usuário (apps/app)
- Objetivo: Escolher entre as duas versões, subir fotos, escrever o recado e copiar o link ou baixar o QR
- Estados a desenhar: gerando versões, versões prontas, publicada, refação em andamento, falhou
- Observações: A ação principal é copiar o link do presente.

![Música pronta](screens/musicas-id.png)

### Minhas músicas

- Rota: `/musicas`
- Onde: Painel do usuário (apps/app)
- Objetivo: Listar os pedidos com status, data do presente e se quem recebeu já abriu
- Estados a desenhar: carregando, vazio, com músicas, erro

![Minhas músicas](screens/musicas.png)

### Página do presente

- Rota: `/p/[slug]`
- Onde: Landing (apps/web)
- Objetivo: Entregar o presente: nome, recado, fotos, a música com a letra e o convite para fazer uma para alguém
- Estados a desenhar: fechada (antes de tocar), tocando, indisponível (devolvida), não encontrada
- Observações: Tema cellar (escuro). Sem conta, noindex.

![Página do presente](screens/p-slug.png)

### Pedidos (admin)

- Rota: `/admin/musicas`
- Onde: Painel do admin (apps/app)
- Objetivo: Acompanhar compras, gerações que falharam, refações e devoluções do dia
- Estados a desenhar: carregando, vazio, com pedidos, erro
- Observações: Tabela densa com filtro por status na URL.

![Pedidos (admin)](screens/admin-musicas.png)
