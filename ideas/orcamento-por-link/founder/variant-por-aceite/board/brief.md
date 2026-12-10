# Brief do conselho: Orçamento por Link, cobrado por orçamento aceito

# Orçamento por Link, cobrado por orçamento aceito (variante)

- What it is: web app responsivo em que o prestador autônomo monta o orçamento no celular, manda um link pelo WhatsApp, o cliente aceita na página (nome, data e hora) e o recibo com Pix copia e cola estático e PDF sai do orçamento aceito.
- Who it is for: prestadores autônomos e MEIs que atendem pessoa física em casa (eletricista, pintor, técnico, marceneiro, limpeza especializada, fotógrafo). Quem usa é quem paga; o cliente final só abre o link.
- What it sells, at what price: sem mensalidade e sem limite de orçamentos. Criar, enviar e acompanhar orçamento é grátis. O prestador paga R$ 2,90 só quando o cliente aceita um orçamento (cobrado por Pix ou cartão via Stripe, em lote mensal, e o lembrete e o recibo vêm incluídos no aceite). Sem renovação automática.
- Where and how: Brasil, português, online. Cadastro mínimo (nome, chave Pix, logo opcional); o primeiro orçamento sai em poucos minutos; lembrete para o prestador voltar a falar com quem não respondeu.
- Budget and constraints: MVP sobre o core, até 3 semanas, mais cobrança por uso (Stripe, medido por aceite). Fora do MVP: nota fiscal, ordem de serviço, agenda, financeiro, equipe, cobrança integrada a banco, app nativo. Concorrentes: Fechou (grátis 30 por mês, Pro R$ 39,90), Fazer Orçamento (R$ 39), Meu Ajudante (R$ 34,90), Orçafy (R$ 39,90), Orçamento Perfeito (a partir de R$ 29,99).

## Contexto levantado (consulta em 2026-12-05 e 2026-12-08)
- Concorrentes diretos cobram de R$ 29,99 a R$ 39,90 por mês; o Fechou dá 30 orçamentos grátis por mês com aceite, lembrete, Pix e recibo.
- Painel simulado de 20 prestadores sobre a versão com mensalidade de R$ 19,90: 1 comprou. Motivos que mais se repetiram: o WhatsApp e o PDF já resolvem, já existe app grátis com 30 orçamentos, o cliente pessoa física pode não abrir link, mensalidade pesa em mês fraco, o Pix não confirma pagamento. Três compradores disseram que mudariam de ideia com cobrança só por orçamento aceito.
- O app não confirma o pagamento do Pix do cliente ao prestador: o recibo é gerado a pedido do prestador.
- Limite honesto: o aceite é registrado pelo app, mas a cobrança de R$ 2,90 depende de o prestador manter a conta com cartão ou Pix cadastrado; não há como cobrar quem deixa de usar depois de aceitar.
