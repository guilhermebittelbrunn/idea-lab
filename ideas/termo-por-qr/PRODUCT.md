# Produto: Inkfirma

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Ideia

**Inkfirma**: A ficha do cliente, assinada no celular e achada em segundos.

| | |
|---|---|
| Problema | O estúdio de tatuagem, piercing ou micropigmentação precisa guardar o termo de consentimento e a anamnese de cada cliente, que a vigilância sanitária cobra na ficha; o papel se perde, vem sem a assinatura do responsável do menor e não prova qual texto a pessoa leu. |
| Para quem | Dono de estúdio de tatuagem, piercing ou micropigmentação com 2 a 6 profissionais, num município em que a vigilância já pede o termo anexado à ficha, que decide e paga sozinho; o tatuador solo é público secundário. O cliente assina no celular sem pagar. |
| Proposta de valor | O cliente assina a ficha de consentimento e de saúde no próprio celular pelo QR do balcão, o menor assina com o responsável, e cada ficha fica presa à versão do texto aceita, com data, hora e PDF, num arquivo por cliente que se acha em segundos e se exporta para a fiscalização. |
| Modo do produto | `subscription` (`NEXT_PUBLIC_PRODUCT_MODE`) |
| Cobrança | Assinatura mensal por tamanho do estúdio, com 30 dias de teste e plano anual de dez mensalidades. Brasil (BRL): Solo R$ 29/mês ou R$ 290/ano (1 profissional); Estúdio R$ 39/mês ou R$ 390/ano (2 a 6 profissionais). Espanha (EUR, expansão): Solo € 12/mês; Estúdio € 19/mês, sem IVA. EUA e Austrália (USD, expansão): Solo US$ 19/mês; Estúdio US$ 29/mês. |
| Métrica de sucesso | Estúdios pagantes com pelo menos 30 fichas assinadas no mês; meta de 7 estúdios pagantes (equilíbrio) em 90 dias. |
| Idioma padrão | `pt-br` (`NEXT_PUBLIC_DEFAULT_LOCALE`) |

### Fora do MVP

- Aviso de vencimento (a ficha é por visita), agenda e CRM de estúdio, livro de registro autenticado pela vigilância, assinatura com certificado ICP-Brasil, nota fiscal, modelos jurídicos por estado, app nativo, WhatsApp por API.

### Concorrentes e referências

- InkDesk
- Tattoo Studio Pro
- TatTool
- Vagaro
- Tattoo Studio System
- Ink on Sky Pro
- Tattoogenda
- Google Forms, Jotform e papel (substitutos grátis)

## Recursos do core usados

| Recurso | Ligado | Configuração |
|---------|--------|--------------|
| Onboarding (nome e idioma no primeiro acesso) | sim | ONBOARDING_ENABLED="false" desliga |
| Assinaturas com Stripe (planos, checkout, portal) | sim | STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, catálogo na Stripe |
| Organizações com membros e convites (B2B) | sim | NEXT_PUBLIC_ORGANIZATION_MEMBERS_ENABLED="true" |
| Notificações no sino do painel | sim | índices de notification e TTL em expiresAt |
| Upload de arquivos (Cloud Storage) | não | bucket do Firebase Storage ativado |
| Login por link no e-mail | não | EMAIL_LINK_SIGN_IN_ENABLED="true" na api e "Link de e-mail" no console |
| E-mails transacionais (Resend) | sim | RESEND_TOKEN, RESEND_FROM |
| Google Analytics com consentimento | sim | NEXT_PUBLIC_GA_MEASUREMENT_ID |

## Papéis

| Papel | O que faz |
|-------|-----------|
| Dono do estúdio | Assina o plano, edita a ficha, imprime o QR, convida a equipe, consulta e exporta o arquivo de clientes. |
| Profissional | Membro do estúdio (plano Estúdio): vê as fichas, preenche tinta e lote e baixa o PDF; não edita a ficha nem exporta. |
| Cliente (sem conta) | Abre a ficha pelo QR, responde a anamnese e assina no celular; não tem login. |
| Admin | Gerencia estúdios e assinaturas e acompanha a operação. |

## Regras de negócio

- Editar o texto da ficha cria uma versão nova; uma versão que já tem assinatura nunca muda.
- Cada ficha assinada guarda a versão aceita, data, hora com fuso, IP, aparelho e o hash do texto, e não pode ser editada depois de assinada; só os campos do tatuador (tinta, lote, procedimento, profissional) aceitam edição, com registro de quem e quando.
- Cliente com menos de 18 anos pela data de nascimento só tem a ficha concluída com a assinatura do responsável legal (nome, CPF ou documento, parentesco); até lá a ficha fica "Aguardando responsável".
- O responsável pode assinar no mesmo aparelho ou por um link próprio que expira em 48 horas.
- Anamnese com resposta de risco (anticoagulante, gravidez, doença de pele, alergia a pigmento) marca a ficha com um alerta para o profissional ver antes de começar; o produto não bloqueia o atendimento.
- A ficha fica guardada pelo prazo de guarda do estúdio (3 anos por padrão, configurável de 1 a 10); depois do prazo ela sai do arquivo e o estúdio recebe aviso 30 dias antes.
- O cliente pode pedir a exclusão dos dados; a ficha é apagada antes do prazo só por ação do dono, que registra o motivo.
- O estúdio é uma organização do core: o plano Solo tem só o dono, e o Estúdio aceita até 6 membros com acesso próprio (convite por e-mail); o número de fichas por mês não tem limite.
- Só o dono edita a ficha, publica versão, exporta e apaga ficha; o profissional vê as fichas e preenche tinta e lote.
- Sem assinatura ativa, a página pública continua recebendo fichas por 7 dias e depois mostra que o estúdio está com a ficha digital pausada; o arquivo continua legível e exportável.
- O texto inicial da ficha é um exemplo; o dono confirma que revisou o texto antes de publicar a primeira versão.
- A página da ficha mostra "feito com Inkfirma" no rodapé em todos os planos.
