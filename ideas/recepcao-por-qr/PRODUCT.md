# Produto: Visiporta

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Ideia

**Visiporta**: Registro de visitas que o seu DPO aceita.

| | |
|---|---|
| Problema | Escritórios e coworkings pequenos registram visitantes num caderno ou numa planilha: o anfitrião não sabe que a visita chegou, o termo fica sem assinatura, os nomes ficam à vista do visitante seguinte e, quando o DPO, o jurídico ou um simulado de evacuação pergunta, ninguém prova quem entrou nem quem ainda está no prédio. |
| Para quem | Escritório ou coworking de 10 a 50 pessoas, na Espanha e no Brasil, que recebe clientes e prestadores todos os dias e já foi cobrado por DPO, jurídico ou auditoria sobre o registro de visitas. Persona: a office manager ou responsável administrativa que escolhe e paga a ferramenta no cartão da empresa, sem pedir aprovação de TI. |
| Proposta de valor | O visitante lê o QR, assina o termo no próprio celular e o anfitrião é avisado por e-mail; a recepção vê quem está no prédio agora e os registros se apagam no prazo que a empresa define. Sem tablet na recepção. |
| Modo do produto | `subscription` (`NEXT_PUBLIC_PRODUCT_MODE`) |
| Cobrança | Espanha: Sede, € 29 por mês ou € 290 por ano, por sede, sem imposto. Brasil: Sede, R$ 149 por mês ou R$ 1.490 por ano, por sede, sem imposto. Anual com dois meses de desconto. 30 dias de teste sem cartão; cancelamento a qualquer momento pelo portal da Stripe. Um plano só no MVP; sede extra e plano com integrações ficam para depois. |
| Métrica de sucesso | Sedes que registram ao menos 20 visitas nos 30 dias de teste e assinam no fim dele; meta do primeiro trimestre: 40 sedes pagantes. |
| Idioma padrão | `es` (`NEXT_PUBLIC_DEFAULT_LOCALE`) |

### Fora do MVP

- Impressão de crachá, tablet ou quiosque de recepção, integração com catraca ou fechadura, aviso por Slack, Teams ou WhatsApp, foto e documento do visitante, várias sedes num painel e equipe com vários usuários por sede.

### Concorrentes e referências

- Vizito (€ 29,95 por sede e mês, QR e termo, sem exclusão de registros)
- Villo (US$ 15 a US$ 20 por mês, QR e termo, em inglês)
- InstaCheckin (grátis numa sede; termo e pré-registro no pago, a partir de US$ 49)
- Kisi (Basic grátis; termo no Pro, a partir de US$ 199)
- SwipedOn (US$ 55 a US$ 169 por mês)
- Envoy (a partir de US$ 131 por mês)
- IRIGuest, SignInSafe, Lobbipad, Archie (Espanha e México)
- TimeTec VMS e Visitor PASS (grátis, Brasil)
- HID Visitor Manager, Wise Offices e Senior (prédios e grandes empresas, Brasil)
- Caderno, Google Forms e planilha

## Recursos do core usados

| Recurso | Ligado | Configuração |
|---------|--------|--------------|
| Onboarding (nome e idioma no primeiro acesso) | sim | ONBOARDING_ENABLED="false" desliga |
| Assinaturas com Stripe (planos, checkout, portal) | sim | STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, catálogo na Stripe |
| Organizações com membros e convites (B2B) | não | NEXT_PUBLIC_ORGANIZATION_MEMBERS_ENABLED="true" |
| Notificações no sino do painel | não | índices de notification e TTL em expiresAt |
| Upload de arquivos (Cloud Storage) | não | bucket do Firebase Storage ativado |
| Login por link no e-mail | não | EMAIL_LINK_SIGN_IN_ENABLED="true" na api e "Link de e-mail" no console |
| E-mails transacionais (Resend) | sim | RESEND_TOKEN, RESEND_FROM |
| Google Analytics com consentimento | não | NEXT_PUBLIC_GA_MEASUREMENT_ID |

## Papéis

| Papel | O que faz |
|-------|-----------|
| Responsável pela sede | Office manager ou recepção: cria a sede, cadastra anfitriões e termos, pré-registra visitas, vê quem está dentro, exporta a lista e paga a assinatura. |
| Visitante | Sem conta: lê o QR, preenche os dados, assina o termo no celular e registra a saída pelo link do e-mail. |
| Anfitrião | Sem conta: só recebe o aviso por e-mail quando a visita chega. |
| Admin | Dono do produto: gerencia usuários, cobrança e suporte pelo admin do core. |

## Regras de negócio

- Nome e e-mail do visitante são obrigatórios; empresa e telefone só se a sede ligar o campo. Nada de documento nem foto.
- O aviso de dados (quem trata, finalidade, prazo, como pedir exclusão) aparece antes da assinatura e não pode ser desligado.
- Uma visita sem termo assinado não entra em 'Dentro agora'.
- Cada visita guarda a versão do termo que foi assinada; editar o termo cria uma versão nova e não muda as visitas antigas.
- A visita é apagada (com a assinatura) quando passa o prazo de guarda da sede, contado da entrada. Prazo de 7 a 730 dias.
- Quem não marcou saída sai na hora de saída automática da sede, com a saída marcada como automática.
- O link de saída vale uma vez e só até a saída; depois mostra que a saída já foi registrada.
- O e-mail ao visitante leva só a cópia do termo, o link de saída e o nome do produto no rodapé; o e-mail dele não é usado para mais nada.
- O produto não diz que a assinatura vale como prova em juízo nem que deixa a empresa em conformidade; diz que registra data, hora e o texto mostrado.
- Sem assinatura ativa depois dos 30 dias, o QR mostra 'registro indisponível, fale com a recepção' e o painel fica só para leitura e exportação.
- Uma assinatura cobre uma sede; o MVP tem uma sede por conta.
