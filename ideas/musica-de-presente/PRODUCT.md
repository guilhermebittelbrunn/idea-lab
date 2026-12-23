# Produto: SingMyLove

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Ideia

**SingMyLove**: Você conta a história. A gente canta.

| | |
|---|---|
| Problema | Dar um presente pessoal e emocionante a quem se ama custa caro (compositor humano: US$ 179 a US$ 300) ou dá trabalho (gerador de IA grátis exige prompt, letra e erra nomes), e quase ninguém entrega o resultado como um presente pronto para abrir. |
| Para quem | Nicho: filho ou filha adulta de 28 a 45 anos que quer dar à mãe ou ao pai um presente que emocione. Persona: Camila, 34, analista de marketing em São Paulo, que procura um presente diferente uma semana antes da data e decide sozinha a compra. |
| Proposta de valor | A pessoa responde uma entrevista curta sobre quem vai receber, revisa a letra com os nomes do jeito que a família fala, ouve 30 segundos de graça e recebe a música em duas versões dentro de uma página do presente aberta por link ou QR, sem prompt e sem compositor. |
| Modo do produto | `subscription` (`NEXT_PUBLIC_PRODUCT_MODE`) |
| Cobrança | Compra avulsa por música, com extras no checkout e pacote de 3 depois da primeira compra. Brasil: prévia grátis de 30 segundos; Música R$ 39,90 (duas versões, letra, página do presente com QR, refazer ou devolver em 7 dias); extras: versão instrumental R$ 6,90, outro estilo R$ 9,90; pacote Datas do ano com 3 músicas por R$ 89,90, oferecido depois da primeira compra. EUA: Música US$ 19,99; extras US$ 2,99 e US$ 4,99; pacote de 3 músicas US$ 44,99. |
| Métrica de sucesso | Primeira venda em até 30 dias após o lançamento; depois, 1 compra a cada 4 prévias geradas e pelo menos 1 em cada 20 páginas do presente abertas virando prévia nova. |
| Idioma padrão | `pt-br` (`NEXT_PUBLIC_DEFAULT_LOCALE`) |

### Fora do MVP

- Entrega agendada para a data
- Letra sincronizada com a música na página do presente
- Pacote Datas do ano (3 músicas) e calendário de datas
- Vídeo com fotos e a música
- Voz de artista real ou pedido "na voz de"
- App nativo

### Concorrentes e referências

- Songfinch
- CustomSong
- FlowSong
- GiftSong
- musicmake.ai
- Songifted
- Innovario
- Suno grátis com ChatGPT

## Recursos do core usados

| Recurso | Ligado | Configuração |
|---------|--------|--------------|
| Onboarding (nome e idioma no primeiro acesso) | não | ONBOARDING_ENABLED="false" desliga |
| Assinaturas com Stripe (planos, checkout, portal) | sim | STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, catálogo na Stripe |
| Organizações com membros e convites (B2B) | não | NEXT_PUBLIC_ORGANIZATION_MEMBERS_ENABLED="true" |
| Notificações no sino do painel | não | índices de notification e TTL em expiresAt |
| Upload de arquivos (Cloud Storage) | sim | bucket do Firebase Storage ativado |
| Login por link no e-mail | sim | EMAIL_LINK_SIGN_IN_ENABLED="true" na api e "Link de e-mail" no console |
| E-mails transacionais (Resend) | sim | RESEND_TOKEN, RESEND_FROM |
| Google Analytics com consentimento | sim | NEXT_PUBLIC_GA_MEASUREMENT_ID |

## Papéis

| Papel | O que faz |
|-------|-----------|
| Comprador | Conta a história, revisa a letra, paga e envia a página do presente. |
| Admin | Acompanha pedidos, gerações que falharam, refações e devoluções. |

## Regras de negócio

- A prévia tem 30 segundos e cada e-mail gera no máximo duas prévias sem pagar.
- A letra só fica editável até o pagamento; depois, mudar a letra conta como a refação.
- Cada compra dá direito a uma refação em até 7 dias; depois dela, ou no lugar dela, a devolução integral em até 7 dias.
- As duas versões completas só são geradas depois que a Stripe confirma o pagamento (webhook), inclusive no Pix.
- A página do presente é pública por um endereço aleatório de 10 caracteres, não aparece em busca (noindex) e não pede conta.
- Pedidos com nome de artista real, "na voz de" ou letra de música existente são recusados antes da geração.
- O modelo de música tem licença comercial; o comprador recebe o MP3 para uso pessoal.
- Preço por região: R$ 39,90 no Brasil (cartão ou Pix) e US$ 19,99 nos EUA (cartão).
- Geração que falha duas vezes vira status "falhou", avisa o admin e não cobra de novo.
