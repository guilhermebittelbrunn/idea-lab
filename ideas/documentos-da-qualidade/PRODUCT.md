# Produto: Versiona

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Ideia

**Versiona**: Cada procedimiento vigente, aprobado y leído.

| | |
|---|---|
| Problema | A PME certificada na ISO 9001 controla procedimentos numa pasta compartilhada e numa planilha, sem registro de quem aprovou cada versão nem de quem leu, e monta as provas à mão na semana da auditoria. |
| Para quem | Pyme industrial ou de serviços com ISO 9001 e de 30 a 100 funcionários, na Espanha; a pessoa é o responsável pela qualidade (muitas vezes também administrativo), que acumula funções, usa planilha e Drive, e recebe indicação de um consultor externo de ISO. |
| Proposta de valor | A versão vigente de cada procedimento, quem aprovou e quem leu, com o relatório para o auditor pronto em um clique, por um preço fixo por empresa e leitores ilimitados. |
| Modo do produto | `subscription` (`NEXT_PUBLIC_PRODUCT_MODE`) |
| Cobrança | Espanha (lançamento): plano Empresa a € 29 por mês ou € 290 por ano, com 30 dias grátis; leitores e aprovadores ilimitados, até 3 editores. Brasil (expansão): plano Empresa a R$ 149 por mês ou R$ 1.490 por ano, com 30 dias grátis. Arquivo grátis por 12 meses depois de cancelar (só leitura e exportação). Parceiro (consultor de ISO) grátis: 25% de comissão recorrente ou 20% de desconto para o cliente indicado. |
| Métrica de sucesso | Empresas pagantes depois dos 30 dias de teste; sinal intermediário: procedimentos com ciência de leitura completa na primeira semana. |
| Idioma padrão | `es` (`NEXT_PUBLIC_DEFAULT_LOCALE`) |

### Fora do MVP

- Painel do consultor com as pendências de cada empresa (segunda fase)
- Não conformidades, indicadores, auditorias internas, calibração, fornecedores e riscos
- Edição do documento dentro do app (o arquivo continua no Word ou no Google Docs)
- Assinatura com certificado digital
- Envio por WhatsApp ou SMS por API

### Concorrentes e referências

- Kawak (a partir de US$ 238 por mês, por módulo)
- Isolución Calidad (a partir de US$ 280 por mês)
- ISOTools e Pensemos (por proposta)
- Portal ISO, Isodoc, Docnix e Qualisys (Brasil, R$ 283 a R$ 597 por mês)
- isoTracker e 1factory (por usuário, em inglês)
- QuicklyDoc (US$ 10.000 por ano, usuários ilimitados, em inglês)
- Pasta compartilhada, planilha e Google Forms (grátis)

## Recursos do core usados

| Recurso | Ligado | Configuração |
|---------|--------|--------------|
| Onboarding (nome e idioma no primeiro acesso) | sim | ONBOARDING_ENABLED="false" desliga |
| Assinaturas com Stripe (planos, checkout, portal) | sim | STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, catálogo na Stripe |
| Organizações com membros e convites (B2B) | sim | NEXT_PUBLIC_ORGANIZATION_MEMBERS_ENABLED="true" |
| Notificações no sino do painel | sim | índices de notification e TTL em expiresAt |
| Upload de arquivos (Cloud Storage) | sim | bucket do Firebase Storage ativado |
| Login por link no e-mail | não | EMAIL_LINK_SIGN_IN_ENABLED="true" na api e "Link de e-mail" no console |
| E-mails transacionais (Resend) | sim | RESEND_TOKEN, RESEND_FROM |
| Google Analytics com consentimento | não | NEXT_PUBLIC_GA_MEASUREMENT_ID |

## Papéis

| Papel | O que faz |
|-------|-----------|
| Responsável pela qualidade | Dono da conta da empresa. Cadastra documentos, sobe versões, escolhe aprovadores e leitores, gera o relatório e paga a assinatura. Até 3 editores por empresa (membros da organização). |
| Consultor parceiro | Consultor de ISO com conta própria e plano Parceiro grátis. Vê o link de indicação, as empresas indicadas, o estado de cada conta e a comissão do mês. |
| Admin | Equipe do Versiona: gerencia usuários, empresas, parceiros e o pagamento das comissões. |

## Regras de negócio

- Uma versão só fica vigente depois que todos os aprovadores escolhidos aprovam; uma recusa devolve a versão a rascunho, com o comentário.
- Ao entrar em vigor, a versão nova substitui a anterior, que passa a obsoleta e continua no histórico, só para leitura.
- Cada documento tem no máximo uma versão vigente e um código único na empresa (ex.: PR-07).
- Aprovadores e leitores não têm conta: cada um recebe um link pessoal, que vale só para aquela versão e expira em 30 dias ou quando a versão é substituída.
- A ciência de leitura registra pessoa, versão, data, hora e IP, e não pode ser apagada nem editada.
- Leitores e aprovadores são ilimitados; editores são no máximo 3 por empresa no plano Empresa.
- A revisão periódica é calculada a partir da data de vigência mais o período do documento (padrão 12 meses); o dono recebe aviso 30 dias antes e no dia do vencimento.
- O relatório de evidências mostra, para cada documento vigente, a versão, quem elaborou, quem aprovou e quando, e a ciência de leitura (lidos e pendentes) na data escolhida.
- No teste de 30 dias, tudo do plano Empresa fica liberado; ao fim, sem assinatura, a conta passa a Arquivo (só leitura e exportação) por 12 meses.
- A indicação vale quando a empresa entra pelo link do consultor e paga a primeira fatura; o consultor recebe 25% de cada fatura paga enquanto a empresa assinar, ou a empresa recebe 20% de desconto, conforme a escolha do consultor no link.
- A exportação completa (arquivos e registros em CSV) fica disponível a qualquer momento, inclusive no Arquivo.
