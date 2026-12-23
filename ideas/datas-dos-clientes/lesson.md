---
slug: datas-dos-clientes
nome: Datas dos Clientes
etapa: decide
veredito: kill
data: 2026-12-23
padroes: [substituto-gratis, copia-facil, sem-canal]
resumo: "A ideia passou na Triagem com 25 de 35, sem folga, e caiu para 24 na Decisão: o MVP desenhado soma 12,5 dias, não 8,5, e só 2 de 50 corretores simulados pagariam por aviso por e-mail."
---

# Datas dos Clientes: passar no mínimo não aguenta a conta real do MVP

> **Etapa:** Decisão (`/decide`) · **Resultado:** Reprovada · 2026-12-23
>
> A ideia passou na Triagem com 25 de 35, sem folga, e caiu para 24 na Decisão: o MVP desenhado soma 12,5 dias, não 8,5, e só 2 de 50 corretores simulados pagariam por aviso por e-mail.
>
> **Próximo passo:** o card espera a decisão. Três corretores com pré-pagamento trariam a ideia de volta.

## Decisão, 2026-12-23: a versão de renovação de apólice (Constaviso)

- **Por que falhou:** Tamanho do MVP caiu de 4 para 3 (registro, remetente, renovação e devolução de e-mail estavam subestimados ou fora da conta). Disposição a pagar ficou em 2: 2 de 50 comprariam no Brasil e 0 de 50 na Espanha.
- **Variantes testadas:** nenhuma nesta etapa. A versão julgada saiu da lapidação (`refine.md`).
- **O que teria mudado o resultado:** três corretores com pré-pagamento, ou um parecer dizendo quanto vale o registro do aviso.
- **Para a próxima ideia:** na Triagem, conte cada entidade pelo mínimo de 1 dia e inclua descadastro, exportação e retorno de e-mail devolvido quando o produto manda e-mail. Se a nota só passa sem folga, procure um comprador real antes de desenhar telas.

## Triagem, 2026-12-20: a ideia original, de cartão de aniversário

O público queria automatizar o WhatsApp, não o e-mail.

- **Por que falhou:** Disposição a pagar 2 (Brevo grátis; 15 de 20 simulados já mandam à mão no WhatsApp), Aquisição 3 (sem acesso a corretores, loop sem taxa medida), Potencial 3 (US$ 81 no limite, com o preço no teto do que o painel aceita).
- **Variantes testadas:** `corretor-renovacao` (24, renovação de apólice com preço de R$ 49), `whatsapp-credito` (18, WhatsApp por API fica fora do core), `mercado-es` (23), `plano-anual` (23) e a combinada (24). Nenhuma passou.
- **O que teria mudado o resultado:** corretores reais que paguem por aviso de renovação, ou um jeito de mandar no WhatsApp do próprio profissional sem API.
- **Para a próxima ideia:** antes de propor um produto que envia mensagem, confira em que canal o público já conversa com o cliente dele. Se for o WhatsApp e o produto manda por e-mail, o produto automatiza o canal errado.
