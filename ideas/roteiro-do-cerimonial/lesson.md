---
slug: roteiro-do-cerimonial
nome: Roteiro do Cerimonial
etapa: triage
veredito: kill
data: 2026-12-20
padroes: [substituto-gratis, mercado-cheio, copia-facil]
resumo: "Painel para o profissional que revende o serviço ao casal parece ter cliente que paga, mas o plano grátis de um concorrente que já atende em vários idiomas segura Disposição a pagar em 2."
---

# Roteiro do Cerimonial: a página de venda do concorrente grátis não prova o que ele não faz

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-20
>
> Painel para o profissional que revende o serviço ao casal parece ter cliente que paga, mas o plano grátis de um concorrente que já atende em vários idiomas segura Disposição a pagar em 2.
>
> **Próximo passo:** confirmar por dentro do produto grátis e com cerimonialistas reais o que ele não faz; sem isso, a ideia não volta.

- **Por que falhou:** Disposição a pagar 2 de 5 (o planning.wedding grátis já tem link ao vivo, vencimentos no orçamento e cronograma, em 38 idiomas; 0 de 20 compradoras simuladas pagariam). Demanda, Aquisição e o tamanho de receita ficaram em 3 e 4 sem folga: 24 de 35, a 1 ponto do corte.
- **Variantes testadas:** `es-mexico` (24: o concorrente grátis também fala espanhol), `fornecedor-paga` (22: sem demanda achada), `por-evento` (23: perde receita), `whatsapp-importacao` (23: MVP maior) e `combinada` (23).
- **O que teria mudado o resultado:** confirmar, com uma conta de teste do concorrente grátis, que ele não junta parcelas entre eventos nem avisa o fornecedor da mudança, e achar dez cerimonialistas que pagariam por isso.
- **Para a próxima ideia:** antes de escrever "o grátis não faz X", abra o produto grátis e teste X; a página de venda lista o que ele faz, não o que falta. Quando o cliente é um profissional que revende o serviço, procure o plano grátis dele no idioma de cada mercado antes de achar que o idioma é lacuna.

## Atualização (2026-12-20): a ideia voltou e passou
Depois da lapidação (`refine.md`), a triagem sobre a versão nova deu 25 de 35 e aprovou a ideia sem folga. O que mudou o resultado foi a regra desta lição aplicada: a página do planning.wedding foi lida por inteiro (não só a de venda) e afirma que o link do projeto cobre o projeto inteiro, o que abriu a diferença do link restrito por fornecedor. A lista de parcelas entre eventos segue sendo ausência em página de venda. Se a conta de teste mostrar que o concorrente já faz essa lista, a ideia volta a reprovar.
