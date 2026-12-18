# Produto: Prometemos

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Ideia

**Prometemos**: Combinem antes do sim.

| | |
|---|---|
| Problema | Quem vai se casar planeja a festa e quase não conversa sobre dinheiro, divisão da casa, família de cada um e filhos; essas conversas aparecem na primeira briga. |
| Para quem | Nicho: a pessoa que puxa os assuntos num casal noivo, com casamento marcado nos próximos 2 a 12 meses, de 25 a 40 anos, no Brasil e em Portugal. Persona: noiva de 31 anos que organiza a festa, quer conversar sobre dinheiro e casa antes do casamento, tem o parceiro focado em fornecedores e decide a compra sozinha, com o parceiro entrando pelo convite. |
| Proposta de valor | Seis semanas, cinco minutos por dia: cada um responde em separado, as respostas aparecem quando os dois respondem, e no fim de cada semana o casal anota o que combinou sobre dinheiro, casa, família e filhos. |
| Modo do produto | `subscription` (`NEXT_PUBLIC_PRODUCT_MODE`) |
| Cobrança | Brasil: Programa dos Noivos, compra única de R$ 199 por casal (cartão pela Stripe; Pix se a conta for liberada), depois de uma semana de teste grátis feita pelos dois. Portugal: € 39 por casal, cartão pela Stripe. O parceiro entra pelo convite sem pagar. Presente por link fica fora do MVP. |
| Métrica de sucesso | Casais que pagam depois da semana grátis: meta de 2 vendas por mês para o equilíbrio e de 20% dos casais que terminam a semana 1. |
| Idioma padrão | `pt-br` (`NEXT_PUBLIC_DEFAULT_LOCALE`) |

### Fora do MVP

- Presente por link e cotas de convidados
- Lista de tarefas da casa e metas de dinheiro
- App nativo e push
- Chat entre o casal
- IA que comenta as respostas
- Terapeuta ou qualquer promessa de terapia
- Certificado para a paróquia
- Editor de conteúdo no admin (as 42 perguntas e os 6 roteiros entram por seed)

### Concorrentes e referências

- Cursos de noivos da Igreja e da Hotmart (Casais Restaurados, Casamento: Aí vou eu!, Estamos Noivos, e Agora?)
- CoupleZing, Namoridos, Nurtr e Paired (apps de casal)
- Listas de perguntas grátis e ChatGPT
- Mrs & Mrs, Prepare/Enrich e Ascension Press (inglês)

## Recursos do core usados

| Recurso | Ligado | Configuração |
|---------|--------|--------------|
| Onboarding (nome e idioma no primeiro acesso) | sim | ONBOARDING_ENABLED="false" desliga |
| Assinaturas com Stripe (planos, checkout, portal) | sim | STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, catálogo na Stripe |
| Organizações com membros e convites (B2B) | sim | NEXT_PUBLIC_ORGANIZATION_MEMBERS_ENABLED="true" |
| Notificações no sino do painel | não | índices de notification e TTL em expiresAt |
| Upload de arquivos (Cloud Storage) | não | bucket do Firebase Storage ativado |
| Login por link no e-mail | não | EMAIL_LINK_SIGN_IN_ENABLED="true" na api e "Link de e-mail" no console |
| E-mails transacionais (Resend) | sim | RESEND_TOKEN, RESEND_FROM |
| Google Analytics com consentimento | não | NEXT_PUBLIC_GA_MEASUREMENT_ID |

## Papéis

| Papel | O que faz |
|-------|-----------|
| Noivo ou noiva | Cria o espaço do casal ou entra pelo convite; responde, lê as revelações e registra combinados. Quem criou o espaço é o dono e paga. |
| Admin | Acompanha casais, compras e reembolsos; o conteúdo do programa entra por seed. |

## Regras de negócio

- A resposta de um nunca aparece para o outro antes de os dois responderem a mesma pergunta; nem o admin lê respostas.
- A semana 1 é grátis; as semanas 2 a 6 só abrem com a compra paga (compra avulsa da Stripe: R$ 199 no Brasil, € 39 em Portugal).
- O parceiro entra pelo convite sem pagar; o espaço do casal tem exatamente dois membros.
- Uma pergunta nova por dia, a partir do aceite do convite; o dia seguinte só abre quando os dois responderam o anterior.
- Pix pendente deixa o acesso em "pagamento pendente"; o acesso libera só no webhook de pagamento confirmado.
- A semana 5 só abre com o consentimento dos dois; um "prefiro pular" pula a semana sem dizer quem pulou.
- Combinado só entra na página Combinados depois que o outro confirma.
- Qualquer um dos dois pode apagar o espaço do casal; o apagamento remove respostas, combinados e consentimentos.
- O convite expira em 14 dias; o dono pode reenviar.
- Reembolso integral em até 7 dias depois da compra (direito de arrependimento, CDC art. 49).
- A entrada e o rodapé dizem que o programa não é terapia e indicam procurar um profissional em caso de violência ou crise.
