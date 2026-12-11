---
etapa: simulate
veredito: continue
simulada: não
data: 2026-12-11
motivo: MiroFish fora do ar nesta máquina
resumo: Simulação não feita: o MiroFish estava fora do ar nesta máquina. A nota da triagem (25 de 35, mínimo 25) pedia a simulação; o dossiê segue sem essa evidência extra.
---

# Simulação: Ovacio

> **Etapa:** Simulação (`/simulate`) · **Resultado:** Aprovada (simulação pulada) · 2026-12-11
>
> Simulação não feita: o MiroFish estava fora do ar nesta máquina. A nota da triagem (25 de 35, mínimo 25) pedia a simulação; o dossiê segue sem essa evidência extra.
>
> **Próximo passo:** a Decisão (`/decide`) revisa a nota com o painel de compradores do `/market` e do `/monetize`, sem reação de multidão simulada.

> Reação de agentes simulados pelo MiroFish. Não mede demanda: serve para objeções e linguagem.

## Por que a simulação valia

A triagem deu 25 de 35 à versão `ingles-primeiro`, no corte, e a política (seção 6) manda simular nessa faixa. As perguntas em aberto são se o RH paga US$ 149 por ano (só 1 de 50 no painel do `/market`) e que objeção segura o avulso de US$ 7.

## Execução

O `node scripts/mirofish/simulate.mjs --idea mural-coletivo --rounds 10 --timeout 220` saiu com código 2: `http://localhost:5001` recusou a conexão. Conforme a política, a etapa não sobe o Docker e não trava o card. A pergunta ficou pronta em [`simulation/requirement.md`](simulation/requirement.md), em inglês, para rodar depois com `docker compose -f tools/mirofish/docker-compose.yml up -d` e o mesmo comando.

Não há `report.md` nem `run.json`.

## Decisões tomadas sem você

- Pular a simulação com o motivo "MiroFish fora do ar nesta máquina" e seguir com `continue` (política, seção 6).
- Guardar o `requirement.md` mesmo sem rodar, para a simulação poder ser refeita sem reescrever a pergunta.
