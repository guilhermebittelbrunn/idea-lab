---
etapa: simulate
veredito: continue
simulada: não
data: 2026-12-14
motivo: MiroFish fora do ar nesta máquina
resumo: "Simulação não feita: o MiroFish está fora do ar nesta máquina. A ideia segue com a nota 25 de 35 da triagem e sem a evidência extra de objeções simuladas."
---

# Simulação: Canticor

> **Etapa:** Simulação (`/simulate`) · **Resultado:** Pulada · 2026-12-14
>
> Simulação não feita: o MiroFish está fora do ar nesta máquina. A ideia segue com a nota 25 de 35 da triagem e
> sem a evidência extra de objeções simuladas.
>
> **Próximo passo:** a Decisão lê o dossiê sem a simulação. As objeções e o preço vêm do painel de compradores do
> Mercado e da Monetização.

## Por que a etapa rodou

A nota da triagem foi 25, dentro da faixa de 25 a 28 em que a política manda simular. A simulação valia o tempo.

## O que aconteceu

O `scripts/mirofish/simulate.mjs` não conseguiu falar com `http://localhost:5001` (conexão recusada). Pela
política (seção 6), a etapa não sobe o Docker por conta própria e termina com sucesso. Para rodar depois:
`docker compose -f tools/mirofish/docker-compose.yml up -d` e, em seguida, `/simulate musica-de-presente --force`.

## Decisões tomadas sem você

- Pular a simulação em vez de travar o card, como a política manda.
