---
slug: lista-presentes-pix-sem-taxa
nome: Lista de presentes de casamento com Pix direto, sem taxa
etapa: triage
veredito: kill
data: 2026-12-08
padroes: [so-preco, ticket-baixo, operacao-manual, substituto-gratis]
---

# Lista de presentes com Pix direto: diferença só de preço e de trabalho manual não sustentam R$ 99 uma vez

- **Por que falhou:** Potencial de receita 2 (R$ 99 por casal, sem recompra) e Operação enxuta 2 (o casal confere cada Pix à mão, a objeção mais repetida do painel, 9 de 20). Disposição a pagar 3: o substituto grátis (chave Pix no convite, Quero de Casamento) cobre metade do trabalho.
- **Variantes testadas:** `assessor` (quem paga, 21): sem evidência de que assessora pague por software. `eventos` (onde vende, 19): chá de bebê tem lista grátis e ticket menor. `pague-ao-receber` (como cobra, 22): cobrança depende do casal confirmar o presente. `plano-completo` (o que soma, 22): mais escopo e preço sem tirar a baixa manual.
- **O que teria mudado o resultado:** uma forma de dar baixa no Pix sem intermediar dinheiro e sem PSP, ou uma pré-venda real acima de R$ 150 por casal com indicação de assessoras.
- **Para a próxima ideia:** produto que não toca no dinheiro e deixa a conferência para o cliente fica com Operação 2 e depende de um ticket acima de R$ 150 para compensar; confira primeiro se existe um jeito de automatizar a baixa dentro do core.

## Decisão (`/decide`), 2026-12-10: kill com 21/35

> **Etapa:** Decisão (`/decide`) · **Veredito:** kill · 2026-12-10
>
> Seguir depois do kill da triagem rendeu marca, telas e números, mas nenhuma etapa moveu Receita nem Operação: o
> que não muda a nota na triagem não muda depois.
>
> **Próximo passo:** pré-venda com assessoras ou baixa automática do Pix sem tocar no dinheiro trariam a ideia de volta.

- **Por que falhou:** Potencial de receita 2 (R$ 99, US$ 17,37, uma vez) e Operação enxuta 2 (o casal confere cada
  Pix no extrato) ficaram iguais da triagem à decisão; o Tamanho do MVP caiu de 4 para 3 com o domínio fechado (12
  dias). O `founder-plan` saiu "Not yet": 19 de 100 compradores simulados compram, e confiança na marca nova foi o
  primeiro motivo de recusa (35 de 81).
- **Variantes testadas:** nenhuma nova nesta etapa (política, seção 7); as quatro da triagem seguem valendo.
- **O que teria mudado o resultado:** uma pré-venda real com assessoras pagando por pacote (Receita 4) ou uma baixa
  automática do Pix sem intermediar dinheiro (Operação 3).
- **Para a próxima ideia:** seguir mesmo assim depois de um kill só vale quando a etapa seguinte pode mexer no critério
  que falhou; se o problema é ticket e trabalho manual, teste preço e automação antes de gastar Marca e Telas.
