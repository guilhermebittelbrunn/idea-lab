---
slug: datas-dos-clientes
nome: Datas dos Clientes
etapa: triage
veredito: kill
data: 2026-12-20
padroes: [substituto-gratis, copia-facil, sem-canal]
resumo: "O profissional já manda o parabéns no WhatsApp e o Brevo grátis manda o e-mail: 0 de 20 compradores simulados pagariam por um cartão automático por e-mail."
---

# Datas dos Clientes: o público quer automatizar o WhatsApp, não o e-mail

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-20
>
> O profissional já manda o parabéns no WhatsApp e o Brevo grátis manda o e-mail: 0 de 20 compradores simulados pagariam por um cartão automático por e-mail.
>
> **Próximo passo:** o card espera a decisão. O que traria a ideia de volta é um piloto com corretores que mostre pagamento por aviso de renovação.

- **Por que falhou:** Disposição a pagar 2 (Brevo grátis; 15 de 20 simulados já mandam à mão no WhatsApp), Aquisição 3 (sem acesso a corretores, loop sem taxa medida), Potencial 3 (US$ 81 no limite, com o preço no teto do que o painel aceita).
- **Variantes testadas:** `corretor-renovacao` (24, renovação de apólice com preço de R$ 49), `whatsapp-credito` (18, WhatsApp por API fica fora do core), `mercado-es` (23), `plano-anual` (23) e a combinada (24). Nenhuma passou.
- **O que teria mudado o resultado:** corretores reais que paguem por aviso de renovação, ou um jeito de mandar no WhatsApp do próprio profissional sem API.
- **Para a próxima ideia:** antes de propor um produto que envia mensagem, confira em que canal o público já conversa com o cliente dele. Se for o WhatsApp e o produto manda por e-mail, o produto automatiza o canal errado.
