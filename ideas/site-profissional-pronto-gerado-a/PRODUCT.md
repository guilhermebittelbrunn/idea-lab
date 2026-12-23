# Produto: Retratelia

> Gerado pelo kickoff (`pnpm kickoff`) a partir de `kickoff.json`. Edite pelo formulário; mudanças feitas direto neste arquivo se perdem no próximo salvamento.

## Ideia

**Retratelia**: Só entra a foto que a cliente autorizou.

| | |
|---|---|
| Problema | Maquiadora publica o rosto da cliente para conseguir trabalho, sem registro de que a foto foi autorizada nem jeito de tirar do portfólio se a cliente voltar atrás. |
| Para quem | Maquiadoras autônomas de noivas e festas no Brasil que vendem pelo Instagram e fecham pelo WhatsApp. |
| Proposta de valor | A maquiadora manda um link no WhatsApp, a cliente escolhe foto a foto o que pode aparecer e onde, e o portfólio publica só isso. Se a cliente volta atrás, a foto sai do portfólio na hora e a maquiadora recebe a lista do que apagar nas redes. |
| Modo do produto | `subscription` (`NEXT_PUBLIC_PRODUCT_MODE`) |
| Cobrança | Brasil (lançamento), assinatura mensal no cartão, sem fidelidade: Grátis: até 3 trabalhos e 5 autorizações no total, portfólio com a marca do produto. Pago, R$ 39,90 por mês (US$ 7,05): trabalhos e autorizações sem limite, PDF dos termos, sem a marca do produto, devolução em 30 dias. |
| Métrica de sucesso | De cada 10 links enviados, quantos a cliente responde; e quantas maquiadoras com 3 trabalhos passam para o plano pago. |
| Idioma padrão | `pt-br` (`NEXT_PUBLIC_DEFAULT_LOCALE`) |

### Fora do MVP

- Domínio próprio
- Agenda, contrato de serviço e pagamento da cliente
- Apagar posts do Instagram ou do TikTok pelo sistema: quem apaga é a maquiadora
- Autorização de menor de idade: o MVP bloqueia e avisa
- Vídeo
- Texto de portfólio gerado por IA
- Frase ou depoimento da cliente no portfólio
- Lembrete automático para a cliente que não respondeu
- Plano de equipe para estúdio ou salão
- Fotógrafos, cabeleireiros e outros ofícios
- Inglês e espanhol na página da cliente: dependem da regra de imagem de cada país

### Concorrentes e referências

- Agendiva
- Mekan Foto
- ZapSign
- Modelos grátis de termo de autorização

## Recursos do core usados

| Recurso | Ligado | Configuração |
|---------|--------|--------------|
| Onboarding (nome e idioma no primeiro acesso) | sim | ONBOARDING_ENABLED="false" desliga |
| Assinaturas com Stripe (planos, checkout, portal) | sim | STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, catálogo na Stripe |
| Organizações com membros e convites (B2B) | não | NEXT_PUBLIC_ORGANIZATION_MEMBERS_ENABLED="true" |
| Notificações no sino do painel | sim | índices de notification e TTL em expiresAt |
| Upload de arquivos (Cloud Storage) | sim | bucket do Firebase Storage ativado |
| Login por link no e-mail | não | EMAIL_LINK_SIGN_IN_ENABLED="true" na api e "Link de e-mail" no console |
| E-mails transacionais (Resend) | sim | RESEND_TOKEN, RESEND_FROM |
| Google Analytics com consentimento | não | NEXT_PUBLIC_GA_MEASUREMENT_ID |

## Papéis

| Papel | O que faz |
|-------|-----------|
| Usuário | Maquiadora: cadastra trabalhos, manda o link e publica o portfólio. |
| Admin | Gerencia usuários e acompanha assinaturas pelas telas que o core já traz. |
| Cliente (sem conta) | Pessoa fotografada: responde e muda a resposta pelo link que recebeu. |

## Regras de negócio

- Nenhuma foto nasce autorizada: na página da cliente, todas as opções começam desmarcadas.
- A autorização vale por foto e por lugar: portfólio, Instagram e TikTok, cada um marcado à parte.
- O portfólio público mostra só a foto com o lugar Portfólio autorizado; quem publica é a resposta da cliente, não a maquiadora.
- Não autorizar nenhuma tem o mesmo destaque visual que enviar as escolhas, e as duas respostas encerram o pedido.
- A cliente responde sem criar conta, declara ter 18 anos ou mais e escreve o próprio nome. Quem se declara menor não consegue autorizar.
- O mesmo link serve para mudar a resposta depois, sem prazo. Retirar o lugar Portfólio tira a foto da página pública na hora.
- Quando a cliente retira Instagram ou TikTok, a maquiadora recebe aviso no painel e por e-mail com a lista do que apagar, e marca cada item como apagado.
- Cada resposta grava um registro novo e imutável com data, nome, fotos, lugares e versão do texto do termo; o anterior continua no histórico.
- Trocar ou acrescentar foto depois da resposta exige novo pedido só para a foto nova.
- Plano grátis: até 3 trabalhos e 5 autorizações no total, com a marca Retratelia no portfólio. Uma autorização é um pedido respondido por uma cliente; mudar ou retirar a resposta não conta outra.
- O limite do grátis impede criar trabalho e enviar pedido novo; nunca impede a cliente de responder ou retirar uma autorização já pedida.
- Plano pago, R$ 39,90 por mês: trabalhos e autorizações sem limite, PDF do termo e portfólio sem a marca. Quem cancela volta aos limites do grátis e mantém os registros.
- O portfólio não mostra o nome da cliente.
- O produto não promete proteção contra processo. O texto do termo precisa de revisão de advogado antes do lançamento.
