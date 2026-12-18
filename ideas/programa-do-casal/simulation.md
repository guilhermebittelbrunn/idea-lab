---
etapa: simulate
veredito: continue
simulada: não
data: 2026-12-18
motivo: MiroFish fora do ar nesta máquina
resumo: "Simulação pulada: o MiroFish está fora do ar nesta máquina. A ideia passa nos critérios da política (nota 25 de 35), então a decisão segue com as evidências do painel de compradores e do mercado."
---

# Simulação: Prometemos (programa para noivos)

> **Etapa:** Simulação (`/simulate`) · **Resultado:** Pulada · 2026-12-18
>
> Simulação pulada: o MiroFish está fora do ar nesta máquina. A ideia passa nos critérios da política (nota 25 de 35),
> então a decisão segue com as evidências do painel de compradores e do mercado.
>
> **Próximo passo:** a Decisão julga a ideia sem a simulação, com as objeções e o preço que o painel de 100 compradores
> do Mercado já levantou.

## Por que não rodou

A política (seção 6) manda simular com nota da triagem entre 25 e 28, e esta ideia tem 25. O script
`scripts/mirofish/simulate.mjs` saiu com código 2: `http://localhost:5001` recusou a conexão. Pela mesma seção, a etapa
não sobe o Docker por conta própria e não trava o card, porque a simulação é evidência extra.

Para rodar depois, com o MiroFish no ar: `docker compose -f tools/mirofish/docker-compose.yml up -d` e
`/simulate programa-do-casal --force`.

## Decisões tomadas sem você

- Usei o critério da política (nota de 25 a 28) e não o do texto do comando (18 a 20), porque a política vale onde as
  duas divergem. Regra: `policy`.
- Pulei a simulação e terminei com sucesso, sem pedir que alguém suba o Docker. Regra: `policy`.
