---
etapa: simulate
veredito: continue
simulada: não
data: 2026-12-23
motivo: MiroFish fora do ar nesta máquina
resumo: "Aprovada, sem simulação: o MiroFish está fora do ar nesta máquina. A política pedia simular, porque a nota é 25 de 35 (mínimo 25). Seguem sem prova o porteiro aceitar a lista e o anfitrião pagar por ela."
---

# Simulação: Anfilista

> **Etapa:** Simulação (`/simulate`) · **Resultado:** Aprovada · 2026-12-23
>
> Aprovada, sem simulação: o MiroFish está fora do ar nesta máquina. A política pedia simular, porque a nota é 25 de 35
> (mínimo 25). Seguem sem prova o porteiro aceitar a lista e o anfitrião pagar por ela.
>
> **Próximo passo:** a Decisão julga o dossiê sem a reação simulada e usa as objeções dos 20 e dos 100 compradores
> simulados da Triagem e do Mercado.

## Por que não rodou

A ideia entrava na regra de simulação: a política manda simular quando a nota da triagem fica entre 25 e 28, e a
desta é 25. O cliente do MiroFish tentou `http://localhost:5001` e a conexão foi recusada. Pela política, a etapa
segue sem a simulação.

A pergunta já está em `simulation/requirement.md`. Com o MiroFish no ar, `/simulate guia-do-hospede` roda a
simulação com ela.

O `/decide` não recebe evidência nova de objeções nem de preço desta etapa, e a nota não muda aqui.

## Decisões tomadas sem você

- Pulei a simulação e não subi o Docker, como a política pede.
- Usei a faixa de nota da política (25 a 28). O texto do comando `/simulate` cita 18 a 20, que não bate com o corte
  de 25 e precisa de correção numa mudança própria.
