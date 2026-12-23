---
etapa: simulate
veredito: continue
simulada: não
data: 2026-12-23
motivo: MiroFish fora do ar nesta máquina
resumo: "Aprovada: simulação pulada, porque o MiroFish está fora do ar nesta máquina. Segue a nota 26 de 35 (mínimo 25) da Decisão anterior, sem a evidência extra de objeções simuladas."
---

# Simulação: SingMyLove

> **Etapa:** Simulação (`/simulate`) · **Resultado:** Aprovada · 2026-12-23
>
> Aprovada: simulação pulada, porque o MiroFish está fora do ar nesta máquina. Segue a nota 26 de 35 (mínimo 25) da
> Decisão anterior, sem a evidência extra de objeções simuladas.
>
> **Próximo passo:** a Decisão lê o dossiê sem a simulação. As objeções e o preço vêm dos compradores simulados do
> Mercado e da Monetização.

## Por que a etapa rodou

A nota da triagem foi 25 de 35, dentro da faixa de 25 a 28 em que a política manda simular. A simulação valia o tempo.

## O que aconteceu

O `scripts/mirofish/simulate.mjs` não conseguiu falar com `http://localhost:5001` (conexão recusada, código de saída
2). Pela política (seção 6), a etapa não sobe o Docker por conta própria e termina com sucesso. Nenhuma rodada foi
executada, então não há `report.md` nem `run.json`.

A pergunta da simulação já está em [`simulation/requirement.md`](simulation/requirement.md), com o nome e o preço
atuais. Para rodar depois: `docker compose -f tools/mirofish/docker-compose.yml up -d` e, em seguida,
`/simulate musica-de-presente --force`.

## Decisões tomadas sem você

- Pular a simulação em vez de travar o card, como a política manda.
