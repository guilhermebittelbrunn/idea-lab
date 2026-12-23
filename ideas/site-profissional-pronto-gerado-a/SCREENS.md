# Telas: Retratelia

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

| Tela | Rota | Onde | Entidade |
|------|------|------|----------|
| Página inicial | `/` | Landing (apps/web) | - |
| Autorização da cliente | `/a/:codigo` | Landing (apps/web) | Autorização |
| Portfólio público | `/p/:endereco` | Landing (apps/web) | Perfil |
| Trabalhos | `/trabalhos` | Painel do usuário (apps/app) | Trabalho |
| Novo trabalho | `/trabalhos/novo` | Painel do usuário (apps/app) | Trabalho |
| Trabalho | `/trabalhos/:id` | Painel do usuário (apps/app) | Foto |
| Termo da autorização | `/trabalhos/:id/termo` | Painel do usuário (apps/app) | Autorização |
| Meu portfólio | `/portfolio` | Painel do usuário (apps/app) | Perfil |

### Página inicial

- Rota: `/`
- Onde: Landing (apps/web)
- Objetivo: Levar a maquiadora a criar o portfólio grátis, mostrando a ficha de um trabalho com o que a cliente autorizou
- Estados a desenhar: padrão
- Observações: Título da Marca; segunda chamada leva ao modelo de autorização grátis do plano de SEO.

![Página inicial](screens/index.png)

### Autorização da cliente

- Rota: `/a/:codigo`
- Onde: Landing (apps/web)
- Objetivo: A cliente escolhe, foto a foto, o que pode aparecer e onde, ou não autoriza nenhuma
- Estados a desenhar: escolhendo, carregando, enviada, mudando a resposta, menor de idade, erro ao enviar, link não encontrado
- Observações: Sem conta. Nome e foto da maquiadora à frente da marca. As duas respostas têm o mesmo destaque.

![Autorização da cliente](screens/a-codigo.png)

### Portfólio público

- Rota: `/p/:endereco`
- Onde: Landing (apps/web)
- Objetivo: Mostrar só as fotos autorizadas para o portfólio e levar a visitante ao WhatsApp
- Estados a desenhar: com fotos, carregando, sem fotos autorizadas, erro, não encontrado
- Observações: Não mostra o nome da cliente. A marca Retratelia no rodapé só aparece no plano grátis.

![Portfólio público](screens/p-endereco.png)

### Trabalhos

- Rota: `/trabalhos`
- Onde: Painel do usuário (apps/app)
- Objetivo: Ver o que cada cliente respondeu e o que pede ação
- Estados a desenhar: com trabalhos, carregando, vazio, erro, limite do grátis
- Observações: Quem mudou de ideia sobe para o topo.

![Trabalhos](screens/trabalhos.png)

### Novo trabalho

- Rota: `/trabalhos/novo`
- Onde: Painel do usuário (apps/app)
- Objetivo: Cadastrar as fotos de um atendimento e abrir o WhatsApp com o link pronto
- Estados a desenhar: preenchendo, enviando fotos, erro de validação, foto recusada, pronto para enviar
- Observações: O telefone da cliente não é guardado: o wa.me abre a lista de conversas.

![Novo trabalho](screens/trabalhos-novo.png)

### Trabalho

- Rota: `/trabalhos/:id`
- Onde: Painel do usuário (apps/app)
- Objetivo: Ver onde cada foto pode aparecer e o que apagar quando a cliente muda de ideia
- Estados a desenhar: respondido, aguardando resposta, mudou de ideia, nenhuma autorizada, carregando, erro
- Observações: A marca de autorizada é uma moldura e uma palavra, nunca só cor.

![Trabalho](screens/trabalhos-id.png)

### Termo da autorização

- Rota: `/trabalhos/:id/termo`
- Onde: Painel do usuário (apps/app)
- Objetivo: Mostrar o registro do que a cliente aceitou e baixar o PDF
- Estados a desenhar: respondido, com resposta substituída, gerando PDF, PDF só no plano pago, erro
- Observações: Mesma folha do PDF. O texto do termo é provisório até a revisão de advogado.

![Termo da autorização](screens/trabalhos-id-termo.png)

### Meu portfólio

- Rota: `/portfolio`
- Onde: Painel do usuário (apps/app)
- Objetivo: Editar o que aparece na página pública e copiar o link para a bio
- Estados a desenhar: preenchido, salvando, salvo, endereço já usado, carregando, erro
- Observações: As fotos não se escolhem aqui: vêm das respostas das clientes.

![Meu portfólio](screens/portfolio.png)
