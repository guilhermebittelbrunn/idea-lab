# Produto: Racha Casa

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Ideia

**Racha Casa**: Cada um com a sua parte. E o Pix pronto.

| | |
|---|---|
| Problema | Quem divide a casa refaz o rateio todo mês numa planilha ou no bloco de notas, manda no grupo do WhatsApp e cobra quem esqueceu; a conta de luz muda e o Splitwise grátis limita as despesas por dia. |
| Para quem | Quem organiza as contas de uma casa dividida no Brasil: o jovem de 18 a 35 anos que monta a planilha todo mês numa república ou apartamento com 3 a 6 pessoas. Persona: Bruna, 24, divide apartamento com 3 pessoas, é quem faz a conta e cobra no grupo. |
| Proposta de valor | Lança as contas fixas uma vez, o rateio se refaz todo mês, e cada morador recebe um link com quanto deve, para quem e o Pix copia e cola pronto. |
| Modo do produto | `subscription` (`NEXT_PUBLIC_PRODUCT_MODE`) |
| Cobrança | Brasil (lançamento), em reais: Grátis: um grupo, rateio igual, por porcentagem ou por renda, fechamento do mês corrente e Pix copia e cola de cada morador. Casa: R$ 9,90 (cerca de US$ 1,74) por mês, assinado por quem organiza e lançado como conta fixa no rateio da casa; inclui marcar quem pagou, lembrete por WhatsApp (wa.me) e e-mail, histórico, exportação em CSV e mais de um grupo. |
| Métrica de sucesso | Casas que fecham o segundo mês seguido no app, e a conversão delas para o plano Casa. |
| Idioma padrão | `pt-br` (`NEXT_PUBLIC_DEFAULT_LOCALE`) |

### Fora do MVP

- Confirmar o Pix sozinho (exige um PSP; a baixa é manual)
- Lembrete automático agendado e WhatsApp por API (o lembrete é um botão com link wa.me e e-mail)
- Leitura de nota fiscal ou de boleto por foto
- Viagens e eventos com várias moedas
- App nativo
- Conta de login para cada morador (o morador usa o link)

### Concorrentes e referências

- Splitwise
- Tricount
- Settle Up
- Splid
- Splitty
- DivideAe
- Planilha e WhatsApp (substituto)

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
| Organizador | Cria a casa, cadastra os moradores, lança as contas, fecha o mês e assina o plano Casa. É o usuário com conta. |
| Morador | Não tem conta: abre o link próprio, vê a parte dele no mês e copia o Pix de quem vai receber. |
| Admin | Gerencia usuários e acompanha assinaturas e operação. |

## Regras de negócio

- Plano grátis: uma casa e só o mês aberto. O plano Casa (R$ 9,90/mês) libera histórico, exportação em CSV, marcar quem pagou, lembrete e mais de uma casa.
- Ao assinar o plano Casa, o app lança uma conta fixa "Plano Racha Casa" de R$ 9,90, paga pelo organizador e rachada igual; o organizador pode tirar essa conta do rateio.
- Conta fixa se repete: ao abrir um mês, o app copia as contas fixas ativas com o último valor; o organizador ajusta o valor quando a conta chega.
- Conta variável vale só para o mês em que foi lançada.
- Rateio igual divide o valor pelo número de moradores que participam da conta.
- Rateio por porcentagem exige que as porcentagens dos participantes somem 100%.
- Rateio por renda divide proporcional à renda informada; se algum participante não tem renda, o modo fica bloqueado até ela ser preenchida.
- Exceção: o morador tirado de uma conta não paga nada dela, e a parte dele se redistribui entre os outros pelo mesmo modo.
- Os centavos que sobram do arredondamento ficam com quem pagou a conta.
- Saldo do morador no mês = o que ele pagou menos a parte que lhe cabe; a soma dos saldos é zero.
- Fechar o mês gera o menor número de transferências que zera os saldos (no máximo moradores menos um), casando o maior devedor com o maior credor.
- Cada transferência leva um Pix copia e cola estático (BR Code do Banco Central) com a chave de quem recebe e o valor; quem recebe sem chave Pix cadastrada gera transferência sem código e um aviso ao organizador.
- O app nunca confirma o Pix: a transferência só vira paga quando o organizador marca (plano Casa).
- Mês fechado não aceita conta nova; reabrir apaga as transferências e as marcações daquele mês.
- O link do morador usa um código aleatório, não pede login, mostra só a parte dele e pode ser trocado pelo organizador; morador removido perde o link.
- Uma casa tem de 2 a 12 moradores ativos.
