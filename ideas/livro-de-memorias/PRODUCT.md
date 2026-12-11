# Produto: Cartas de Domingo

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Ideia

**Cartas de Domingo**: Uma pergunta por semana. Um livro no fim do ano.

| | |
|---|---|
| Problema | Filhos e netos querem guardar as histórias de pais e avós, mas a conversa não acontece ou se perde em áudios de WhatsApp; quando a pessoa morre, as histórias vão junto. |
| Para quem | Nicho: filhos e filhas de 35 a 55 anos, de renda média-alta, com pai ou mãe de 70 anos ou mais que usa WhatsApp e mora em outra cidade, comprando presente de data. Persona: Carla, 43, analista em São Paulo, pai viúvo de 76 anos em Londrina, que manda áudio e nunca digitou; ela decide a compra e consulta os irmãos. |
| Proposta de valor | Todo domingo o pai recebe uma pergunta e responde por um link, sem app nem senha; a família lê cada história por e-mail no mesmo dia e o livro em PDF sai a qualquer momento. Só se paga depois da terceira resposta. |
| Modo do produto | `subscription` (`NEXT_PUBLIC_PRODUCT_MODE`) |
| Cobrança | Brasil (lançamento): Teste grátis com as 3 primeiras perguntas; Livro de um ano por R$ 219 (US$ 38,56), pagamento único cobrado depois da 3ª resposta do contador, com 52 perguntas, leitores por link, PDF a qualquer momento e reembolso proporcional até a semana 12. Cartão pela Stripe; Pix se a Stripe liberar. Expansão: Espanha € 37, Portugal € 35. |
| Métrica de sucesso | Taxa de livros em teste cujo contador responde 3 vezes em até 4 semanas, e quantos desses pagam os R$ 219. |
| Idioma padrão | `pt-br` (`NEXT_PUBLIC_DEFAULT_LOCALE`) |

### Fora do MVP

- Livro impresso e envio pelo correio
- Resposta por áudio gravado com transcrição
- Edição ou reescrita do texto por IA
- WhatsApp por API (a pergunta vai por e-mail ou pelo link wa.me que o comprador toca)
- Árvore genealógica
- App nativo
- Espanhol, português de Portugal e inglês no lançamento
- Renovação para um segundo ano e cópia extra do PDF por parente

### Concorrentes e referências

- MyHeritage MyStories (US$ 99 por ano, perguntas em pt-BR e es)
- Storyworth (US$ 59 a 199 por ano, página em es, cobra em dólar)
- Weera (R$ 399,90 por ano, app no Brasil)
- Livros de perguntas impressos (R$ 49,90 a R$ 89,90; € 15,90 na Espanha)
- Áudio no WhatsApp (grátis)

## Recursos do core usados

| Recurso | Ligado | Configuração |
|---------|--------|--------------|
| Onboarding (nome e idioma no primeiro acesso) | sim | ONBOARDING_ENABLED="false" desliga |
| Assinaturas com Stripe (planos, checkout, portal) | sim | STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, catálogo na Stripe |
| Organizações com membros e convites (B2B) | não | NEXT_PUBLIC_ORGANIZATION_MEMBERS_ENABLED="true" |
| Notificações no sino do painel | sim | índices de notification e TTL em expiresAt |
| Upload de arquivos (Cloud Storage) | sim | bucket do Firebase Storage ativado |
| Login por link no e-mail | não | EMAIL_LINK_SIGN_IN_ENABLED="true" na api e "Link de e-mail" no console |
| E-mails transacionais (Resend) | sim | RESEND_TOKEN, RESEND_FROM |
| Google Analytics com consentimento | não | NEXT_PUBLIC_GA_MEASUREMENT_ID |

## Papéis

| Papel | O que faz |
|-------|-----------|
| Usuário | O filho ou neto que dá o presente: cria o livro, cadastra o contador, troca perguntas, convida leitores, paga depois da 3ª resposta e baixa o PDF. |
| Admin | Mantém o banco de perguntas, acompanha os livros em teste e faz o reembolso proporcional pela Stripe. |

## Regras de negócio

- As 3 primeiras cartas são grátis e não pedem cartão; a cobrança de R$ 219 abre quando o contador responde a 3ª.
- Sem pagamento, a carta 4 não sai; o livro espera em aguardando pagamento por até 30 dias e depois fica pausado, com as 3 histórias e o PDF liberados.
- Reembolso proporcional até 12 semanas depois do pagamento: R$ 219 × (52 − semana atual) ÷ 52, arredondado para baixo em centavos.
- Uma carta por semana, no dia escolhido (domingo por padrão) às 9h do fuso do comprador; um lembrete só, na quarta, se não houver resposta.
- A pergunta da semana pode ser trocada até as 23h59 de sábado; depois disso já está na fila de envio.
- Pergunta marcada como sensível (política, religião, saúde) nunca entra na fila sozinha: só quando o comprador escolhe.
- O link da carta não pede login, vale só para aquela carta e permite editar a resposta por 7 dias; depois disso, só o comprador corrige.
- Na primeira resposta o contador aceita que a família leia e guarde o que ele contar (LGPD); sem o aceite a resposta não é enviada.
- Cada história vai por e-mail a todos os leitores ativos no mesmo minuto em que o contador envia; o leitor sai por um link no rodapé.
- O PDF sai a qualquer momento, inclusive no teste e depois de um reembolso, com as histórias respondidas até ali.
- Pausa de até 4 semanas por livro; as 52 cartas contam semanas enviadas, não semanas do calendário.
