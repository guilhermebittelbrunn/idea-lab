---
etapa: simulate
veredito: continue
simulada: não
data: 2026-12-11
motivo: MiroFish fora do ar nesta máquina
resumo: Simulação não feita: o MiroFish está fora do ar nesta máquina. A nota da triagem (25 de 35, mínimo 25) pedia a simulação, mas ela é evidência extra; a Decisão segue sem ela.
---

# Simulação: Termo por QR (Inkfirma)

> **Etapa:** Simulação (`/simulate`) · **Resultado:** Aprovada, sem simulação · 2026-12-11
>
> Simulação não feita: o MiroFish está fora do ar nesta máquina. A nota da triagem (25 de 35, mínimo 25) pedia a simulação, mas ela é evidência extra; a Decisão segue sem ela.
>
> **Próximo passo:** a Decisão lê o dossiê sem a simulação. As objeções e o preço já vêm do painel completo de 100 compradores do `market.md` e do `pricing.md`.

## Por que a simulação valia

A política (seção 6) manda simular com nota entre 25 e 28, e a triagem deu 25. O produto também abre uma
categoria em português, sem concorrente direto com preço publicado.

## O que aconteceu

O `scripts/mirofish/simulate.mjs` não achou o MiroFish em `http://localhost:5001` (conexão recusada, código de
saída 2). Pela política, a etapa pula, registra o motivo e termina com sucesso. Não subi o Docker nem pedi que
alguém subisse. Para rodar depois: `docker compose -f tools/mirofish/docker-compose.yml up -d` e
`/simulate termo-por-qr --force`.

## Decisões tomadas sem você

- Pular a simulação com o MiroFish fora do ar, como manda a seção 6 da política. O veredito fica `continue`.
