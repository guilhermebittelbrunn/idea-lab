---
etapa: simulate
veredito: continue
simulada: não
data: 2026-12-14
motivo: MiroFish fora do ar nesta máquina
resumo: "Simulação não feita: o MiroFish estava fora do ar nesta máquina. A ideia entra na faixa que a política manda simular (nota 25 de 35), mas a falta da simulação não trava o card; a Decisão segue com o painel de 100 compradores."
---

# Simulação: Recepção por QR (Visiporta)

> **Etapa:** Simulação (`/simulate`) · **Resultado:** Aprovada · 2026-12-14
>
> Simulação não feita: o MiroFish estava fora do ar nesta máquina. A ideia entra na faixa que a política manda simular (nota 25 de 35), mas a falta da simulação não trava o card; a Decisão segue com o painel de 100 compradores.
>
> **Próximo passo:** a Decisão julga com o dossiê que existe, sem evidência de simulação. Para ter a simulação, suba o MiroFish e rode `/simulate recepcao-por-qr --force`.

## Por que a simulação valia

A nota da triagem foi 25 de 35, dentro da faixa de 25 a 28 da seção 6 da política. O preço (€ 29 e R$ 149, perto de US$ 31,61 e US$ 26,09) fica abaixo da mediana dos concorrentes (cerca de US$ 49), e a triagem achou concorrentes diretos, então esses dois gatilhos não valeram.

## Execução

O script `scripts/mirofish/simulate.mjs` saiu com código 2: `http://localhost:5001` recusou a conexão. A etapa não sobe o Docker, porque a simulação é evidência extra. A pergunta já está pronta em `simulation/requirement.md`, em inglês, e serve para rodar depois sem refazer o passo.

Não há `report.md` nem `run.json`.

## Decisões tomadas sem você

- Simular pela faixa da política (25 a 28), e não pela faixa de 18 a 20 que o texto do comando traz: a política manda, e a nota 25 é o mínimo de aprovação.
- Pular a simulação com `simulada: não`, como manda a seção 6 da política.
