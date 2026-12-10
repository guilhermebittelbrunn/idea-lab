# Produto: Cotamor

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Ideia

**Cotamor**: O presente cai inteiro na conta de vocês.

| | |
|---|---|
| Problema | Quem vai casar quer receber presentes em dinheiro, mas os sites de lista ficam com 3% a 3,89% de cada presente e liberam o saldo dias depois, enquanto a chave Pix no convite não tem lista nem controle de quem deu o quê. |
| Para quem | Casais brasileiros que casam nos próximos 12 meses e preferem dinheiro; a persona é a noiva ou o noivo que faz planilha de gastos, compara taxa antes de contratar e decide a compra em conjunto com o parceiro. |
| Proposta de valor | Lista de presentes em que cada presente é um Pix direto na chave do casal, com o valor já preenchido no QR Code: nenhuma taxa por presente, nada de saque, e o casal sabe quem deu o quê. |
| Modo do produto | `subscription` (`NEXT_PUBLIC_PRODUCT_MODE`) |
| Cobrança | Brasil: pagamento único de R$ 99 (cerca de US$ 17) pelo casal, plano único, no Stripe Checkout com Pix ou cartão. Inclui site do casal, lista com cotas, QR Code e Pix copia e cola com valor, recados, painel de presentes e RSVP, no ar até 90 dias depois do casamento. O casal monta e vê o site de graça; o pagamento libera a publicação. |
| Métrica de sucesso | Casais que pagam os R$ 99 depois de montar a prévia; meta do primeiro trimestre: 1,4 casal por mês, o ponto de equilíbrio do cfo.md. |
| Idioma padrão | `pt-br` (`NEXT_PUBLIC_DEFAULT_LOCALE`) |

### Fora do MVP

- Lista vinculada a lojas
- Pagamento por cartão para o convidado
- Conciliação automática do Pix (exige PSP e intermediar dinheiro)
- Convite digital e impresso
- Domínio próprio do casal
- Lembrete agendado por e-mail

### Concorrentes e referências

- iCasei (até 3,69% por presente; plano Basic grátis)
- Casar.com (3,89%)
- Lejour (3,89%)
- Festeggiare (3%)
- Zankyou (cerca de 3,75%)
- Quero de Casamento, do Magalu (grátis, vira crédito na loja)
- Chave Pix no convite (grátis, sem lista)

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
| Casal | Quem compra: monta o site, a lista e a chave Pix, confere os Pix no banco e vê recados e presenças. Uma conta por casamento; o parceiro entra com a mesma conta. |
| Admin | Gerencia usuários e acompanha as vendas no admin do core. |

## Regras de negócio

- O dinheiro dos presentes nunca passa pelo Cotamor: o QR Code é um BR Code estático gerado a partir da chave do casal.
- O BR Code leva o valor (cotas vezes valor da cota) e um identificador único da contribuição, que o banco do casal mostra no extrato.
- Nenhum texto promete confirmação automática nem recebimento garantido; a conferência é do casal, no banco.
- O casal monta tudo e vê a prévia de graça; publicar exige o pagamento único de R$ 99 (Stripe, Pix ou cartão).
- O site fica no ar até 90 dias depois da data do casamento; a situação encerrado é calculada na leitura, sem tarefa agendada.
- Cotas reservadas são as das contribuições aguardando conferência ou recebidas; presente sem cota livre aparece como completo e não aceita nova contribuição.
- Contribuição marcada como não recebida libera as cotas.
- Chave Pix de CPF ou telefone mostra aviso de que fica visível no copia e cola; a recomendação é a chave aleatória.
- Recados e presenças só o casal vê; o site público mostra só o quanto de cada presente já foi dado.
- O endereço do site é único e não muda depois de publicado.
- O rodapé do site do casal sempre mostra "feito com Cotamor" com link para a landing.
- Presente com cotas dadas não é apagado: sai do site e continua em Recebidos.
- O teste de R$ 1,00 gera um BR Code para a própria chave do casal, para ele conferir no banco antes de publicar.
