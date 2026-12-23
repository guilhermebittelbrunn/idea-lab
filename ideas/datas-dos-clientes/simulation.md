---
etapa: simulate
veredito: continue
simulada: não
data: 2026-12-23
motivo: MiroFish fora do ar nesta máquina
resumo: "Aprovada, nota 25 de 35 (mínimo 25). A simulação cabia pela nota no limite, mas não rodou: o MiroFish estava fora do ar nesta máquina. Nenhuma evidência nova sobre objeções ou preço."
---

# Simulação: Datas dos Clientes (Constaviso)

> **Etapa:** Simulação (`/simulate`) · **Resultado:** Aprovada · 2026-12-23
>
> Aprovada, nota 25 de 35 (mínimo 25). A simulação cabia pela nota no limite, mas não rodou: o MiroFish estava fora do ar nesta máquina. Nenhuma evidência nova sobre objeções ou preço.
>
> **Próximo passo:** a Decisão julga a ideia com o que o dossiê já tem.

## Por que não rodou

Pela [política](../../.claude/idea-policy.md) (seção 6), nota de triagem entre 25 e 28 pede simulação, e esta ideia tem 25. O script `scripts/mirofish/simulate.mjs` saiu com código 2: `http://localhost:5001` não respondeu (ECONNREFUSED). A política manda pular nesse caso, porque a simulação é evidência extra.

A pergunta preparada está em [`simulation/requirement.md`](simulation/requirement.md). Para rodar depois, suba o MiroFish (`docker compose -f tools/mirofish/docker-compose.yml up -d`) e dispare a etapa de novo.

## O que a Decisão continua sem saber

A nota e o veredito não mudaram. Seguem valendo os riscos que o painel de compradores já apontou (`market.md`):

- o aviso sai por e-mail e o segurado responde no WhatsApp (cerca de 27 de 50);
- subir a planilha a cada apólice nova (cerca de 25 de 50);
- só 2 de 50 compraram no Brasil.

A Decisão também precisa pesar o tamanho: as Telas somaram 10 dias de MVP, o teto da nota 4 (`screens-review.md`).

## Decisões tomadas sem você

- **Pular a simulação** porque o MiroFish estava fora do ar (política, seção 6). O Docker não foi iniciado.
- **Critério para simular:** o texto do comando `/simulate` fala em nota de 18 a 20, faixa que não bate com a escala de 35. Segui a política, que diz de 25 a 28.
