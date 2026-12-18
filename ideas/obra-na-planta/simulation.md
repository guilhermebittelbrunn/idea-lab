---
etapa: simulate
veredito: continue
simulada: não
data: 2026-12-17
motivo: MiroFish fora do ar nesta máquina
resumo: Simulação não feita: o MiroFish estava fora do ar nesta máquina. A ideia entraria na simulação porque a triagem não achou concorrente direto pago. A Decisão segue sem essa evidência.
---

# Simulação: Obra na Planta (ObraLupa)

> **Etapa:** Simulação (`/simulate`) · **Resultado:** Aprovada, sem simulação · 2026-12-17
>
> Simulação não feita: o MiroFish estava fora do ar nesta máquina. A ideia entraria na simulação porque a triagem não achou concorrente direto pago. A Decisão segue sem essa evidência.
>
> **Próximo passo:** o `/decide` julga o dossiê sem a simulação. Se quiser a reação simulada antes, suba o MiroFish e rode `/simulate obra-na-planta --force`.

## Por que ia simular

A nota da triagem (25 de 35) está fora da faixa de 18 a 20, e não há concorrente pago com preço para formar mediana. Mas o `founder/competitors.md` só lista substitutos grátis e indiretos (calculadoras, apps de construtoras, advogados), sem concorrente direto: a ideia abre uma categoria, e isso manda simular (política, seção 6).

## Por que não simulou

O `scripts/mirofish/simulate.mjs` saiu com código 2: `http://localhost:5001` recusou a conexão. A política (seção 6) manda pular e seguir, porque a simulação é evidência extra e não pode travar o card. Nada foi subido por conta própria.

## O que a Decisão deve levar em conta

Sem simulação, as objeções que valia testar continuam as do `market.md` e do `pricing.md`: pagar sem garantia, o advogado que cobra só no êxito (52 de 100 no painel) e a indenização que só é paga na entrega. Nenhum critério do scorecard muda por esta etapa.

## Decisões tomadas sem você

- Pular a simulação com `simulada: não`, como a política manda para MiroFish fora do ar. Veredito `continue`, porque a etapa não acrescentou evidência contra a ideia.
