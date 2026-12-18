---
etapa: simulate
veredito: continue
simulada: não
data: 2026-12-17
motivo: MiroFish fora do ar nesta máquina
resumo: Simulação pulada: o MiroFish não estava no ar nesta máquina. A nota 25 de 35 pedia a simulação, mas ela é evidência extra e a Decisão segue com o painel de 100 compradores do Mercado.
---

# Simulação: Versiona

> **Etapa:** Simulação (`/simulate`) · **Resultado:** Pulada · 2026-12-17
>
> Simulação pulada: o MiroFish não estava no ar nesta máquina. A nota 25 de 35 pedia a simulação, mas ela é
> evidência extra e a Decisão segue com o painel de 100 compradores do Mercado.
>
> **Próximo passo:** o `/decide` usa o painel do Mercado e a Triagem. As duas dúvidas abertas continuam sendo o
> consultor que aceita a comissão e o auditor que aceita o relatório.

## Por que pulou

A política (seção 6) manda simular com nota entre 25 e 28, e a Triagem deu 25. Foi tentado o
`scripts/mirofish/simulate.mjs`, que não achou o MiroFish em `http://localhost:5001` (conexão recusada, saída 2).
Pela política, a etapa não sobe o Docker nem pede a ninguém que suba, e termina com sucesso.

Para rodar depois: `docker compose -f tools/mirofish/docker-compose.yml up -d` e
`node scripts/mirofish/simulate.mjs --idea documentos-da-qualidade --rounds 10`.

## Decisões tomadas sem você

- A faixa de nota do `simulate.md` (18 a 20) difere da política (25 a 28). Valeu a política, que é a fonte, e a
  nota 25 pedia a simulação.
- Sem o MiroFish, o veredito fica `continue` e nenhum critério do scorecard muda.
