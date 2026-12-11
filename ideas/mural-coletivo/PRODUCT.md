# Produto: Ovacio

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Ideia

**Ovacio**: Everyone's note, delivered at once.

| | |
|---|---|
| Problema | Juntar recados de despedida e aniversário de um time híbrido hoje é cobrar cada colega por Slack ou e-mail e montar tudo à mão num Google Slides ou num cartão de papel; quando ninguém organiza, a pessoa fica sem nada. |
| Para quem | Nicho: empresas híbridas de 50 a 200 funcionários nos EUA e no Canadá sem ferramenta de reconhecimento paga. Persona: a pessoa de People Ops ou o líder que organiza o cartão, com a gerente de operações aprovando gasto novo. |
| Proposta de valor | Cada colega assina o mesmo cartão no próprio link, sem conta, e o Ovacio entrega tudo junto para a pessoa homenageada na data e hora marcadas, com lembrete para quem ainda não escreveu. |
| Modo do produto | `subscription` (`NEXT_PUBLIC_PRODUCT_MODE`) |
| Cobrança | EUA (USD): Grátis, um mural com até 10 recados em texto; Mural completo US$ 7 (compra única); Pacote de 5 murais US$ 25; Equipe US$ 149 por ano (até 100 pessoas, murais automáticos de aniversário e tempo de casa, teste de 30 dias sem cartão). Canadá (CAD): Mural completo C$ 9,99; Pacote de 5 C$ 34,99; Equipe C$ 209 por ano. |
| Métrica de sucesso | Murais pagos (avulso ou pacote) por semana e pessoas na lista de espera do plano Equipe nos primeiros 60 dias. |
| Idioma padrão | `en` (`NEXT_PUBLIC_DEFAULT_LOCALE`) |

### Fora do MVP

- GIF de banco externo, vídeo e áudio nos recados
- Integração com Slack, Teams e HRIS
- Cartão impresso, vale-presente e vaquinha
- App nativo
- Organizações com vários administradores
- Português e espanhol na interface de lançamento (o core já traz os idiomas; a tradução entra na expansão)

### Concorrentes e referências

- Kudoboard
- GroupGreeting
- Groupcards.io
- GroupTogether
- Thankbox

## Recursos do core usados

| Recurso | Ligado | Configuração |
|---------|--------|--------------|
| Onboarding (nome e idioma no primeiro acesso) | sim | ONBOARDING_ENABLED="false" desliga |
| Assinaturas com Stripe (planos, checkout, portal) | sim | STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, catálogo na Stripe |
| Organizações com membros e convites (B2B) | não | NEXT_PUBLIC_ORGANIZATION_MEMBERS_ENABLED="true" |
| Notificações no sino do painel | não | índices de notification e TTL em expiresAt |
| Upload de arquivos (Cloud Storage) | sim | bucket do Firebase Storage ativado |
| Login por link no e-mail | não | EMAIL_LINK_SIGN_IN_ENABLED="true" na api e "Link de e-mail" no console |
| E-mails transacionais (Resend) | sim | RESEND_TOKEN, RESEND_FROM |
| Google Analytics com consentimento | não | NEXT_PUBLIC_GA_MEASUREMENT_ID |

## Papéis

| Papel | O que faz |
|-------|-----------|
| Organizador | Cria murais, cola e-mails para o lembrete, modera os recados e paga o avulso, o pacote ou o plano Equipe. É o usuário com conta. |
| Admin | Gerencia usuários e acompanha vendas pelo admin do core. |

## Regras de negócio

- Grátis: um mural por conta com até 10 recados em texto e a marca Ovacio no rodapé da revelação; o 11º recado em diante fica guardado fora do mural, e o organizador é avisado, até o mural virar completo
- Mural completo (US$ 7 ou C$ 9,99): recados sem limite, uma foto por recado, PDF, lembrete e sem a marca
- Pacote de 5 (US$ 25 ou C$ 34,99): cinco créditos de mural completo, sem prazo de uso; um crédito por mural
- Equipe (US$ 149 ou C$ 209 por ano): murais completos sem limite, até 100 pessoas na lista, teste de 30 dias sem cartão; entra como pré-venda com lista de espera, e a criação automática é construída quando houver o primeiro comprador
- Quem recebe nunca vê o mural antes da hora: o link público de quem escreve não leva à revelação, e a revelação usa outro token, mandado só no e-mail de entrega
- A entrega sai na data e hora escolhidas, no fuso do organizador; a rotina agendada roda a cada 15 minutos
- Depois da entrega o link de escrever fecha e mostra que o mural já foi entregue
- Lembrete: um só por mural, 24 horas antes da entrega, só para convidados sem recado com o mesmo e-mail
- O organizador esconde e mostra qualquer recado; recado escondido não entra na revelação nem no PDF
- Na ocasião sympathy (luto) e farewell a interface não usa confete nem texto de festa, e o exemplo de recado muda
- Equipe: o mural é criado 7 dias antes do aniversário ou do tempo de casa (só anos completos) e convida todos da lista menos a pessoa
- Equipe: aniversário guardado sem o ano; pessoa desligada e lista de plano encerrado são apagadas em 30 dias
- Recados e fotos ficam guardados enquanto a conta do organizador existir; quem recebe pode baixar o PDF
