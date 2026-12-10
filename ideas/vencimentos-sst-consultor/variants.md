# Variantes: controle de vencimentos de NR e ASO para consultor de SST

## Triagem

| id | Eixo | O que muda | Nota | Passa? |
| --- | --- | --- | --- | --- |
| original | | painel de vencimentos para o consultor, R$ 79 por mês | 23/35 | não |
| empresa-direta | quem paga | a própria empresa pequena assina, sem consultor, R$ 49 por mês | 22/35 | não |
| hotmart | onde vende | vende como assinatura mensal na Hotmart, a R$ 39 por mês | 24/35 | não |
| gratis-ate-2 | como cobra | R$ 39 até 10 empresas, grátis até 2 empresas | 23/35 | não |
| relatorio-com-marca | o que soma | o centro vira o relatório e o link de conformidade com a marca do consultor | 24/35 | não |

Notas por critério, na ordem Demanda, Disposição a pagar, Aquisição, MVP, Encaixe, Receita, Operação.

## empresa-direta
**Eixo quem paga.** A empresa de 20 a 100 funcionários assina direto. Notas: 4, 2, 2, 4, 4, 4, 2 = 22.
Demanda segue pela obrigação legal. Disposição a pagar fica em 2: o painel mostra que a clínica parceira já avisa
o ASO e seis dizem que o cliente não paga a mais. Aquisição em 2: dono de pequena empresa é um público disperso,
sem canal nomeado nas fontes. MVP sem o multiempresa cabe em cerca de 10 dias. Operação em 2: suporte a leigos.
R$ 49 × 12 = R$ 588. Falha por aquisição e operação.

## hotmart
**Eixo onde vende.** Assinatura mensal na Hotmart, onde a Conecta Gestão Pro e planilhas de NR já vendem
([hotmart.com](https://hotmart.com/pt-br/marketplace/produtos/conecta-gestao-pro-sistema-sst-com-ia-acesso-mensal/T105866250R), 2026-12-08).
Notas: 4, 3, 3, 3, 4, 4, 3 = 24. Disposição a pagar em 3: um concorrente cobra mensal e o produto envia o alerta
por e-mail sem o consultor conferir. Aquisição em 3 pelo marketplace. Receita: R$ 39 × 12 = R$ 468, antes da taxa
da plataforma. Fica a 1 ponto do corte, sem prova de que a planilha seja trocada por R$ 39.

## gratis-ate-2
**Eixo como cobra.** R$ 39 até 10 empresas e grátis até 2, o que o painel pediu. Notas: 4, 3, 3, 3, 4, 3, 3 = 23.
O plano grátis dilui a receita média por cliente e traz suporte sem pagamento. Não resolve a objeção de confiança.

## relatorio-com-marca
**Eixo o que soma.** O produto passa a vender o entregável: relatório mensal e link de leitura para o dono da
empresa, com a marca do consultor e a data da última atualização de cada validade. É a versão mais forte do
conselho. Notas: 4, 3, 3, 3, 4, 4, 3 = 24.
- Disposição a pagar 3: o consultor deixa de montar o relatório à mão (trabalho que sai das costas dele), e a
  Conecta Gestão Pro já vende relatórios em PDF. Não há fonte de que o dono da empresa pague a mais.
- Aquisição 3: o link mostra o produto ao dono da empresa, que não é consultor; o loop é fraco.
- MVP 3: a página pública por link (1,5 dia) entra no lugar do PDF; continua em 14 dias.
- Receita 4: R$ 59 × 12 = R$ 708.
- Precisa ser verdade: consultores usam o relatório para renovar contrato e aceitam pagar R$ 59 por ele.

## Escolha
Nenhuma passou. A melhor é `relatorio-com-marca`, em empate com `hotmart`, desempatada pelo conselho, que a
apontou como a versão mais forte; ambas ficam com 24 de 35, a 1 ponto do corte. Todas esbarram no mesmo ponto: o
consultor tem planilha grátis e nenhuma fonte mostra que ele ou o cliente pague pelo que o produto faz a mais. O
conselho não rodou de novo para a variante, porque ela não chegou ao corte.
