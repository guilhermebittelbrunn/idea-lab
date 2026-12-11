---
slug: livro-de-memorias
nome: Livro de Memórias
etapa: triage
veredito: pivot
data: 2026-12-10
padroes: [copia-facil, ticket-baixo, confianca, mercado-cheio, terceiro-faz-o-trabalho]
resumo: Presente anual cujo valor depende de outra pessoa responder toda semana, num mercado onde o concorrente grande já fala português, fica a um ponto do corte e não passa.
---

# Livro de Memórias: o comprador paga pelo esforço de um terceiro

> **Etapa:** Triagem (`/triage`) · **Veredito:** pivot · 2026-12-10
>
> Presente anual cujo valor depende de outra pessoa responder toda semana, num mercado onde o concorrente grande já fala português, fica a um ponto do corte e não passa.
>
> **Próximo passo:** a variante `teste-3-respostas` segue por decisão do board; o `/market` e o `/monetize` medem a taxa de resposta. Sem esse dado, a ideia só avança com dado de taxa de resposta de contadores reais (um piloto de 8 a 12 semanas) e com um diferencial que o MyStories não copie em semanas.

- **Por que falhou:** Receita 3 (compra única de US$ 38,6, sem dado de renovação), Aquisição 3 (o loop do leitor é desenho sem conversão medida) e Disposição a pagar 3 (o diferencial para o livro de R$ 49,90 só tem o painel como fonte). Total 24/35. No painel, 11 dos 18 que não compram temem pagar o ano adiantado.
- **Variantes testadas:** `teste-3-respostas` (como cobra), 24, empata com a original e resolve a confiança, mas não sobe nota nenhuma; `livro-impresso` (o que soma), 21, falta preço de impressão em reais e a Operação cai; `portugal-primeiro` (onde vende), 20, pt-PT é fora do core; `ilpi` (quem paga), 12, venda B2B sem evidência.
- **O que teria mudado o resultado:** um piloto com famílias reais mostrando que a maioria dos contadores ainda responde na semana 12, ou um preço de ticket maior com impressão incluída e custo conhecido, ou um canal que provasse a conversão do leitor em comprador.
- **Para a próxima ideia:** antes de escrever o rascunho, confira o concorrente grande no idioma do mercado (aqui, a ajuda do MyStories em pt-BR) e, quando o produto cobra do comprador por algo que outra pessoa precisa fazer toda semana, desenhe o teste antes do pagamento.

Padrão novo, `terceiro-faz-o-trabalho`: quem paga não é quem faz o trabalho do qual o valor depende, e o produto não tem como forçar a participação.

## Decisão (`/decide`), 2026-12-11: Reprovada, nota 23 de 35 (mínimo 25)

O teste grátis que respondeu à maior objeção dos compradores custou um ponto de Tamanho do MVP, e a ideia saiu da
Decisão pior do que entrou na Triagem.

- **Por que falhou:** Tamanho do MVP caiu de 4 para 3 (8,5 para 12,5 dias com a cobrança na 3ª resposta, o
  reembolso proporcional e o envio por `wa.me`, `screens-review.md`). Receita 3 (US$ 38,56 uma vez), Aquisição 3
  (sem volume de busca e loop sem conversão, `seo.md`) e Disposição a pagar 3 (diferença para o livro de papel sem
  fonte de fora) não subiram em nenhuma etapa. O plano fecha: US$ 31,38 de margem por venda e 1,34 vendas por mês
  pagam a infra.
- **Versões alternativas testadas:** nenhuma nova; a vigente (`teste-3-respostas`) já era a melhor do
  `variants.md`.
- **O que teria mudado o resultado:** um MVP menor (sem reembolso proporcional, que o teste já cobre) e um piloto
  com famílias reais mostrando a taxa de resposta na semana 12 e um leitor virando comprador.
- **Para a próxima ideia:** cada proteção que a cobrança ganha (teste, reembolso, garantia) entra na conta do
  Tamanho do MVP; some a conta antes de escolher a versão na Triagem, não depois das Telas.
