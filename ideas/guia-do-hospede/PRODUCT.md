# Produto: Anfilista

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Ideia

**Anfilista**: A lista da portaria pronta antes do hóspede chegar.

| | |
|---|---|
| Problema | O anfitrião de temporada em prédio com portaria repete a cada reserva o Wi-Fi, o código da porta e as regras, e monta à mão a lista de nomes, documentos e placa que o porteiro exige; um nome errado barra o hóspede na entrada. |
| Para quem | Nicho: anfitrião de 2 a 20 imóveis de temporada em apartamento com portaria, no Airbnb ou no Booking, sem PMS. Persona: dono de 2 ou 3 apartamentos em capital ou cidade de praia, que já foi chamado pela portaria por nome faltando na lista; ele paga e decide sozinho, e o porteiro ou o síndico aprova o formato da lista. |
| Proposta de valor | O hóspede preenche nomes, documento e placa num link; a lista sai no formato do prédio e vai ao porteiro pelo WhatsApp, e o mesmo link vira o guia da casa, com o código da porta liberado só no dia. |
| Modo do produto | `subscription` (`NEXT_PUBLIC_PRODUCT_MODE`) |
| Cobrança | Brasil (BRL, cartão pela Stripe), assinatura mensal por faixa de imóveis, com teste grátis de 30 dias e anual com dois meses de desconto: - Grátis: 1 imóvel, só o guia da casa, com rodapé da marca - Essencial: R$ 19/mês (R$ 190/ano), 1 imóvel, pré-check-in, lista da portaria, código liberado no dia, sem rodapé - Anfitrião: R$ 39/mês (R$ 390/ano), até 3 imóveis - Gestor: R$ 99/mês (R$ 990/ano) até 10 imóveis; R$ 179/mês de 11 a 20 Modelo escolhido no /monetize em 2026-12-18. |
| Métrica de sucesso | Reservas com lista enviada à portaria por anfitrião pagante por mês; primeira meta: 10 anfitriões pagantes com pelo menos 2 listas enviadas cada no primeiro mês. |
| Idioma padrão | `pt-br` (`NEXT_PUBLIC_DEFAULT_LOCALE`) |

### Fora do MVP

- Integração com Airbnb, Booking ou PMS (a reserva é criada à mão)
- Foto do documento do hóspede (upload)
- Tradução do guia por IA
- PDF da lista
- Apagamento agendado por Vercel Cron
- Envio ao SES.Hospedajes, ao SIBA ou à FNRH
- Fechadura inteligente, upsell, mensagens automáticas e app nativo
- WhatsApp por API: o envio é pelo link wa.me

### Concorrentes e referências

- HotelGestão (R$ 99/mês até 3 imóveis, pré-check-in)
- Hospeda (pré-check-in e guia; preço a confirmar)
- Hospedei (R$ 39/mês, guia digital)
- Hostfully Guidebooks (guia grátis)
- Touch Stay (US$ 99/ano por imóvel)
- Smoobu (guia dentro do PMS)
- Stays com Igoove (portaria integrada, contratada pelo condomínio)
- Google Forms ou Jotform com WhatsApp (grátis)

## Recursos do core usados

| Recurso | Ligado | Configuração |
|---------|--------|--------------|
| Onboarding (nome e idioma no primeiro acesso) | sim | ONBOARDING_ENABLED="false" desliga |
| Assinaturas com Stripe (planos, checkout, portal) | sim | STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, catálogo na Stripe |
| Organizações com membros e convites (B2B) | não | NEXT_PUBLIC_ORGANIZATION_MEMBERS_ENABLED="true" |
| Notificações no sino do painel | sim | índices de notification e TTL em expiresAt |
| Upload de arquivos (Cloud Storage) | não | bucket do Firebase Storage ativado |
| Login por link no e-mail | não | EMAIL_LINK_SIGN_IN_ENABLED="true" na api e "Link de e-mail" no console |
| E-mails transacionais (Resend) | sim | RESEND_TOKEN, RESEND_FROM |
| Google Analytics com consentimento | não | NEXT_PUBLIC_GA_MEASUREMENT_ID |

## Papéis

| Papel | O que faz |
|-------|-----------|
| Anfitrião | Assina o plano, cadastra imóveis e prédios, cria reservas e manda a lista à portaria. |
| Admin | Gerencia usuários e acompanha planos e contratações no admin do core. |
| Hóspede (sem conta) | Abre o link da reserva, preenche o pré-check-in e lê o guia da casa. Não tem login. |

## Regras de negócio

- O link da reserva não pede conta; o token é aleatório e o link deixa de abrir o pré-check-in depois do check-out
- Wi-Fi e código da porta aparecem só a partir do horário de liberação do dia do check-in (fuso de São Paulo) e somem às 12h do dia do check-out
- A lista da portaria leva só os campos do modelo do prédio, na ordem dele, e sai pelo link wa.me para o WhatsApp da portaria; o anfitrião confere antes de enviar
- Número de hóspedes entre 1 e a capacidade do imóvel; CPF validado pelos dígitos
- O produto não pede foto nem cópia de documento
- Dados dos hóspedes são apagados ao tocar em Encerrar estadia ou no primeiro acesso ao painel depois do check-out mais o prazo do imóvel (padrão 7 dias, máximo 30)
- Planos limitam imóveis: Grátis 1 imóvel só com o guia e o rodapé da marca; Essencial 1 imóvel; Anfitrião até 3; Gestor até 10 (R$ 99) ou de 11 a 20 (R$ 179)
- Teste grátis de 30 dias com todos os recursos do plano Anfitrião; sem cartão no teste, a conta volta ao plano Grátis
- O hóspede recebe um aviso no sino do anfitrião quando termina o pré-check-in
