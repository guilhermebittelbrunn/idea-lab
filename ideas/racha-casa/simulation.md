---
etapa: simulate
veredito: continue
simulada: não
data: 2026-12-10
motivo: MiroFish fora do ar nesta máquina
resumo: Simulação pulada porque o MiroFish não respondeu em localhost:5001. A ideia passava no critério de preço (R$ 9,90 acima da mediana dos concorrentes), então o `/decide` segue sem essa evidência extra.
---

# Simulação: Racha Casa

> **Etapa:** Simulação (`/simulate`) · **Veredito:** continue · 2026-12-10
>
> Simulação pulada porque o MiroFish não respondeu em localhost:5001. A ideia passava no critério de preço (R$ 9,90 acima da mediana dos concorrentes), então o `/decide` segue sem essa evidência extra.
>
> **Próximo passo:** o `/decide` avalia o dossiê sem simulação. Para simular depois, suba o MiroFish (`docker compose -f tools/mirofish/docker-compose.yml up -d`) e rode `/simulate racha-casa --force`.

## Por que a etapa pulou
A política (seção 6) manda simular quando o preço fica acima da mediana dos concorrentes. Aqui o plano Casa custa R$ 9,90; entre os concorrentes com preço conhecido (Tricount e Splid grátis, Splitwise Pro a partir de R$ 9,90, Settle Up R$ 24,90) a mediana é cerca de R$ 5, então a simulação valia. O `scripts/mirofish/simulate.mjs` saiu com "MiroFish is not running: http://localhost:5001 did not answer (ECONNREFUSED)". A política manda pular nesse caso, sem subir o Docker e sem travar o card.

## Execução
Nenhuma rodada, nenhuma ação, sem `run.json` nem `report.md`.

## Decisões tomadas sem você
- Pular a simulação e terminar com `success`, como manda a política (seção 6) quando o MiroFish está fora do ar. Regra: `policy`.
