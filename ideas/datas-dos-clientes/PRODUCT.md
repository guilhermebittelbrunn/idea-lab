# Produto: Constaviso

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Ideia

**Constaviso**: Quem vence hoje, quem já foi avisado.

| | |
|---|---|
| Problema | O corretor de seguros autônomo guarda os vencimentos numa planilha ou agenda e depende de lembrar de avisar o segurado a tempo da renovação; se o aviso não sai, perde a renovação e fica sem registro de que assistiu o segurado. |
| Para quem | Corretor de seguros pessoa física, autônomo, com 100 a 500 apólices ativas, sem sistema de gestão ou com um que só lista vencimentos. Persona: corretor de 45 a 55 anos, carteira de auto, residencial e vida, que responde segurados pelo WhatsApp o dia todo e paga a assinatura quando vê prova de que o aviso renova apólices. |
| Proposta de valor | O segurado recebe um e-mail 60, 30 e 7 dias antes do vencimento, e o corretor vê todo dia com quem falta falar, com a mensagem do WhatsApp pronta. Cada aviso fica registrado com data e hora. |
| Modo do produto | `subscription` (`NEXT_PUBLIC_PRODUCT_MODE`) |
| Cobrança | Brasil (BRL, cartão pela Stripe): Essencial mensal R$ 49/mês (US$ 8,49), até 500 apólices e 1 usuário, com 30 dias grátis (cartão pedido no checkout, primeira cobrança no dia 31); Essencial anual R$ 490/ano (US$ 84,92), mesmos recursos, dois meses de desconto, sem teste. |
| Métrica de sucesso | Corretores que importam a carteira e continuam pagando depois da primeira cobrança (dia 31). Meta do ano 1: 30 pagantes. |
| Idioma padrão | `pt-br` (`NEXT_PUBLIC_DEFAULT_LOCALE`) |

### Fora do MVP

- Envio automático pelo WhatsApp (API paga)
- SMS e cartão impresso
- E-mail de aniversário com cartão (o aniversário aparece na lista do dia, com mensagem para o WhatsApp)
- Campanha de fim de ano
- Integração com seguradora, multicálculo ou sistema de gestão
- Equipe com mais de um usuário
- Escolher outros prazos além de 60, 30 e 7 dias
- Registro em PDF (sai em CSV)
- Interface em espanhol

### Concorrentes e referências

- Segfy Gestão (R$ 187/mês)
- Agger ONE (R$ 198/licença/mês)
- SeguroLink (R$ 105,76/mês)
- Agendor (grátis até 3 usuários; Pro R$ 59/usuário)
- Brevo (e-mail grátis)
- Planilha com alerta, Google Agenda e WhatsApp à mão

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
| Usuário | O corretor. Importa a carteira, fala com os segurados e consulta o registro. |
| Admin | Gerencia usuários e acompanha a operação, com as telas que o core já traz. |

## Regras de negócio

- Os avisos por e-mail saem às 8h de Brasília, 60, 30 e 7 dias antes do vencimento, todos os dias da semana.
- Cada apólice recebe no máximo um e-mail por prazo e por vencimento, mesmo que a tarefa rode duas vezes.
- Apólice que entra depois de um prazo não recebe o e-mail atrasado: segue para o próximo prazo.
- Importar a planilha de novo atualiza a apólice que já existe (mesmo número ou, sem número, mesmo segurado, ramo e seguradora) e não duplica.
- Renovar é trocar a data de vencimento: os três avisos voltam a contar para a data nova. Arquivar encerra os avisos.
- O plano Essencial aceita até 500 apólices ativas; arquivadas não contam.
- A lista do dia junta as apólices que chegaram hoje a 60, 30 ou 7 dias e os aniversários de hoje.
- No WhatsApp, o registro diz que o corretor abriu a conversa. O produto não sabe se a mensagem foi enviada e não afirma que foi.
- O registro guarda envio, devolução e abertura do link. Ninguém edita nem apaga uma linha à mão.
- Nenhum texto diz que o registro serve de prova ou protege de multa.
- Todo e-mail tem link de descadastro. O descadastro vale para o endereço, em todas as apólices do corretor, inclusive nas importadas depois.
- A exclusão a pedido do segurado apaga os dados pessoais dele e deixa no registro só data, prazo e resultado.
- A página do aviso mostra ramo, seguradora e vencimento. Não mostra CPF, placa, endereço nem valor.
- O link da página do aviso deixa de abrir 30 dias depois do vencimento.
- Sem assinatura ativa, os avisos param. O registro continua aberto para consulta e exportação.
