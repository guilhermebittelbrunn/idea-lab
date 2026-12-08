# O que o core já entrega

Todo app graduado nasce como fork da `main` do [next-boilerplate](https://github.com/guilhermebittelbrunn/next-boilerplate).
Este arquivo diz o que esse fork já traz pronto, o que ainda precisa ser construído e o que não cabe nele. É a
base para a nota de **Tamanho do MVP** no `/triage` e no `/decide`, para os recursos que o `/screens` liga no
`kickoff.json` e para os custos do `/monetize`.

A fonte é o próprio core, copiado em [`core/docs/`](../core/docs/) pelo `node scripts/sync-skills.mjs`, no commit
gravado em [`core/COMMIT`](../core/COMMIT): `ARCHITECTURE.md` (como as peças se ligam), `PAYMENTS.md` (cobrança) e
`DESIGN.md` (o gate de telas). Os recursos que o `kickoff.json` liga e desliga estão em `CORE_FEATURES`, no
`scripts/kickoff/documents.mjs`. Se algo aqui divergir de `core/docs/`, vale `core/docs/`, e este arquivo precisa
ser corrigido. Os links internos de `core/docs/` apontam para arquivos do core, que não existem neste repositório.

## Pronto: custo zero de construção

Estes itens não entram na soma do tamanho do MVP. Quando dependem de configuração, ela está na coluna "Liga com".

| Recurso | O que o fork já faz | Liga com |
| --- | --- | --- |
| Conta e login | Cadastro por e-mail e senha, verificação, redefinição de senha, troca de e-mail, login com Google; sessão única entre landing e painel | sempre ligado |
| Login social extra e por link | GitHub, Microsoft e link de acesso no e-mail | `magicLink` no kickoff e variáveis de cada provedor |
| Onboarding | Nome e idioma no primeiro acesso | `onboarding` (padrão ligado) |
| Painel do usuário | Layout, tema claro e escuro, responsivo, formulários (`HookForm*`) e tabelas com busca do design system | sempre ligado |
| Admin | Gestão de usuários, impersonação, home com o valor recebido no mês, os planos mais vendidos e as últimas contratações | sempre ligado |
| Cobrança | Stripe Checkout com planos de assinatura, portal do cliente (cancelar, trocar cartão), compra avulsa, Pix e Boleto como pagamento assíncrono, acesso por plano na API e na tela, página de preços da landing lendo o catálogo, moeda por região e imposto automático como opção | `payments` no kickoff e as chaves da Stripe |
| Organizações (B2B) | Equipe com dono e membros, convite por e-mail, transferência de dono; dado de negócio escopado pela organização | `organizations` no kickoff |
| Notificações | Sino no painel com avisos do sistema | `notifications` (padrão ligado) |
| E-mail transacional | Resend: e-mails de conta, convite e formulário de contato | `emails` (padrão ligado) e chaves do Resend |
| Upload de arquivo | Cloud Storage do Firebase, avatar e foto de registro | `uploads` no kickoff; exige o plano Blaze, com gasto perto de zero num MVP |
| Landing | `apps/web`: marketing, preços, FAQ, contato, SEO técnico, analytics com consentimento | sempre ligado; GA4 por variável |
| Idiomas | pt-br, en e es, sem serviço de terceiros | sempre ligado |
| Operação | Limite de requisições e bloqueio de bot (Arcjet), coletor de erro (Sentry ou GlitchTip), trilha de auditoria, sessões, exclusão de conta | opcionais por variável |
| Molde de recurso | O CRUD de exemplo (`entity`, com foto e escopo por organização) e o `/new-crud`, que gera SDK, API, tela e textos de um recurso novo | sempre disponível |

## Construir: cabe no MVP e entra na soma

Estimativas para um dev com o pipeline do agent-board. Use o valor do meio quando não houver motivo para outro.

| O que | Dias | Observação |
| --- | --- | --- |
| Recurso de domínio novo (lista, formulário, regras simples) | 1 a 2 | um por entidade, pelo `/new-crud` |
| Página pública por link, sem login (orçamento, extrato, lista, convite) | 1 a 2 | também é canal: quem recebe o link vê o produto |
| Regra de negócio com estado (saldo, vencimento, status, cálculo) | 1 a 3 | por regra |
| Tarefa agendada (lembrete, envio numa data, rotina diária) | 2 a 3 | o core não tem agendador; Vercel Cron, que exige o plano Pro, mais uma rota protegida |
| Template de e-mail novo | 0,5 | por e-mail |
| Gerar PDF | 1 a 2 | biblioteca nova |
| Chamada a modelo de IA | 1 a 2 | e um custo por uso que o `/monetize` precisa cobrir |
| Importar CSV ou planilha | 1 a 2 | |
| Link `wa.me` com mensagem pronta | 0,5 | sem API do WhatsApp |

## Fora do core: pesa no tamanho ou mata no gate A

Cada item abaixo no fluxo principal do MVP põe a nota de Tamanho em 2 ou 1. Fora do fluxo principal, vai para
"fora do MVP".

- App nativo para iOS ou Android. O core é web responsivo.
- Tempo real: chat, edição ao vivo, presença.
- WhatsApp ou SMS por API (Meta Cloud API, Twilio): aprovação de modelo de mensagem e custo por envio.
- Pix fora da Stripe, com QR próprio e conciliação automática: exige integração com um PSP. O Pix pela Stripe
  já está pronto; o QR estático sem conciliação é 0,5 dia, mas a baixa vira manual.
- Divisão de pagamento e marketplace (Stripe Connect).
- Nota fiscal (NFS-e, NF-e).
- OCR e leitura de documento por foto.
- Integrações de terceiros: Open Finance, e-commerce, calendários, ERPs.
- Vídeo: gravação, streaming ou armazenamento de arquivos grandes.

## Como estimar o Tamanho do MVP

1. Liste as telas e as regras do fluxo principal, aquele sem o qual o cliente não paga.
2. Some os dias de "Construir". O que está em "Pronto" conta zero.
3. Converta: até 5 dias vale **5**; até 10 dias, **4**; até 15 dias, **3**; mais de 15 dias, ou um item de "Fora do
   core" contornável, **2**; um item de "Fora do core" sem contorno no fluxo principal, **1**.
4. Na evidência, escreva a conta, por exemplo: "2 recursos (3 dias) + página pública (1,5) + agendamento (2,5) = 7
   dias, nota 4".

## Custos que vêm com o core

Para o `/monetize`. Confira os valores na página de preços de cada serviço na data da consulta.

- Vercel Pro: US$ 20 por mês, exigido para uso comercial, um time para o portfólio inteiro.
- Firebase: plano Spark sem custo; Blaze só com upload, com gasto perto de zero num MVP.
- Stripe: taxa por transação, que muda com o método (cartão, Pix, Boleto).
- Resend: plano grátis com limite de envios por mês.
