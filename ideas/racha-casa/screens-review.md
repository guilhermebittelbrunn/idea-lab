---
etapa: screens
veredito: continue
data: 2026-12-08
---

# Gate B: Racha Casa

As oito telas estão no `kickoff.json` e no [`DESIGN-PROMPT.md`](DESIGN-PROMPT.md). O design ainda não voltou do
Claude Design, então nenhuma tela passou pelo gate. A tabela abaixo é preenchida quando os arquivos chegarem em
`screens/`.

| Tela | Arquivo | Específico | Evidência | Estados | Conteúdo | Hierarquia | Limites | Resultado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Criar a casa | pendente | | | | | | | aguardando design |
| Painel do mês | pendente | | | | | | | aguardando design |
| Contas do mês | pendente | | | | | | | aguardando design |
| Lançar conta | pendente | | | | | | | aguardando design |
| Moradores | pendente | | | | | | | aguardando design |
| Fechamento do mês | pendente | | | | | | | aguardando design |
| Parte do morador | pendente | | | | | | | aguardando design |
| Histórico | pendente | | | | | | | aguardando design |

## Tamanho do MVP com o domínio fechado

A triagem contou 10 dias e deu nota 4. Com as entidades, fluxos e regras desta etapa, a conta pela
[`core-stack.md`](../../.claude/core-stack.md) fica assim:

| Item | Dias |
| --- | --- |
| Casa, Morador e Conta pelo `/new-crud` | 4 |
| Contas fixas copiadas ao abrir o mês, sem agendador | 1,5 |
| Rateio igual, por porcentagem e por renda, com exceção por morador | 2 |
| Fechamento com o menor número de transferências | 1,5 |
| Página pública do morador por link | 1,5 |
| Pix copia e cola estático (BR Code) | 0,5 |
| Marcar transferência paga | 0,5 |
| Lembrete por link `wa.me` | 0,5 |
| Template de e-mail do lembrete | 0,5 |
| Histórico e exportação em CSV | 1 |
| Plano Casa lançado como conta fixa | 0,5 |
| **Total** | **14** |

São 14 dias, dentro das 3 semanas do gate. A nota de Tamanho cai de 4 para 3, porque entraram no plano Casa
coisas que a triagem não somou: marcar pago, lembrete, e-mail e CSV. Com isso, a nota do scorecard iria de 24
para 23. O veredito da triagem já era `kill` sobreposto por quem arrastou o card, então a mudança não reabre o
gate A, mas o `/decide` deve usar 23.

Nenhum item de "fora do core" entrou no fluxo principal. A baixa do Pix é manual, e o lembrete é um botão, sem
agendador e sem API do WhatsApp.

## Decisões de domínio

- A casa é uma entidade própria do organizador, não a organização do core. O morador não tem conta: ele usa o
  link da própria parte. Assim `organizations` fica desligado, e ninguém precisa se cadastrar para pagar.
- `notifications` foi desligado. O sino do painel não serve ao fluxo principal; o lembrete sai por WhatsApp e
  e-mail.
- O lembrete é manual, disparado pelo organizador no fechamento. O lembrete automático exigiria Vercel Cron (2 a
  3 dias) e fica fora do MVP.

## Fora do MVP

- Tela própria de planos: a assinatura usa a página de preços e o checkout da Stripe que o core já tem, com a
  chamada para o plano dentro do Fechamento e do Histórico.
- Seletor e gestão de várias casas além do seletor no Painel do mês.
- Lembrete automático agendado e WhatsApp por API.
- Confirmação automática do Pix.
- Conta de login para o morador e convite por e-mail.
- Leitura de conta por foto, viagens com várias moedas e app nativo.
