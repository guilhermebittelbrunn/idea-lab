---
etapa: screens
veredito: continue
data: 2026-12-17
resumo: Aprovada. As sete telas foram refeitas com visual de app atual (fundo claro, cantos arredondados, sem caixa alta), todas aprovadas no gate B e sem FAIL no sloplint. A nota segue em 25 de 35, no mínimo, com o MVP em 13,5 dias.
---

# Gate B: ObraLupa

> **Etapa:** Telas (`/screens`) · **Resultado:** Aprovada · 2026-12-17
>
> Aprovada. As sete telas foram refeitas com visual de app atual (fundo claro, cantos arredondados, sem caixa alta), todas aprovadas no gate B e sem FAIL no sloplint. A nota segue em 25 de 35, no mínimo, com o MVP em 13,5 dias.
>
> **Próximo passo:** a Simulação decide pela política se roda o MiroFish; a Decisão revisa o scorecard com Tamanho 3 e a nota total de 25.

Esta é a segunda rodada. O pedido no card foi apagar as telas de 2026-12-11 e fazer novas, porque o tema Formwork
(fundo cinza de concreto, títulos em Oswald caixa alta, cantos retos e sombras duras) parecia uma página web antiga.
Os HTML e prints antigos foram removidos. O domínio, as entidades e a lista de telas não mudaram; mudou o desenho.

| Tela | Arquivo | Print | Específico | Evidência | Estados | Conteúdo | Hierarquia | Limites | Resultado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Landing | [index.html](screens/index.html) | [index.png](screens/index.png) | sim: o cartão do contrato com a dívida e a linha do tempo do contrato, da assinatura ao 1% ao mês | brand.md e hallmark (fluxo de página); sem Uizze | só tem o estado padrão | contrato marcado como exemplo, sem depoimento nem número de clientes | o título e o cartão de R$ 2.656,80 | sem foto; só 1440 | aprovada |
| Página do empreendimento | [e-slug.html](screens/e-slug.html) | [e-slug.png](screens/e-slug.png) | sim: os 81 dias de atraso do prédio na régua da tolerância | régua igual à do painel | em atraso, no prazo, na tolerância, não encontrado | prédio, construtora e datas fictícios, coerentes entre as telas | o "81 dias de atraso" | só 390 | aprovada |
| Cadastro do contrato | [app-contratos-novo.html](screens/app-contratos-novo.html) | [app-contratos-novo.png](screens/app-contratos-novo.png) | sim: o prédio já vem do link do grupo e o índice é escolhido entre INCC-DI e INCC-M | padrão de formulário do core | preenchendo, erro de validação, salvando | valores do contrato de exemplo | o botão "Salvar e ver o prazo", fixo embaixo | só 390 | aprovada |
| Painel do contrato | [app-contratos-id.html](screens/app-contratos-id.html) | [app-contratos-id.png](screens/app-contratos-id.png) | sim: a dívida que cresce R$ 32,80 por dia e a régua tolerância contra atraso | escopo App screens da hallmark | em atraso, na tolerância, carregando, erro | R$ 2.656,80 bate com a conta do art. 43-A | o valor devido no primeiro cartão | só 390; tema escuro não desenhado | aprovada |
| Parcelas | [app-contratos-id-parcelas.html](screens/app-contratos-id-parcelas.html) | [app-contratos-id-parcelas.png](screens/app-contratos-id-parcelas.png) | sim: a coluna da diferença entre a conta pelo INCC e o boleto | tabela do core, filtros na URL | com diferença, vazio, índice atrasado, carregando | valores corrigidos de exemplo, não a série real do INCC | o "1 boleto acima da conta" e a linha marcada | só 390 | aprovada |
| Carta da indenização | [app-contratos-id-carta.html](screens/app-contratos-id-carta.html) | [app-contratos-id-carta.png](screens/app-contratos-id-carta.png) | sim: o começo da carta do próprio comprador, com a conta da lei | Stripe Checkout do core para a compra | liberada para compra, comprada, ainda na tolerância, pagamento recusado | a tabela mês a mês soma R$ 2.656,80 em 81 dias | o valor devido acima do botão de R$ 179 | só 390 | aprovada |
| Admin: índices e avisos | [admin-indices.html](screens/admin-indices.html) | [admin-indices.png](screens/admin-indices.png) | sim: o mês do INCC que as parcelas esperam, com quantas estão provisórias | admin do core | tudo em dia, busca com erro, vazio, carregando | variações do INCC de exemplo | a linha de dezembro aguardando o DI e a próxima busca | só 1440 | aprovada |

As telas usam o mesmo contrato de exemplo da rodada anterior: Residencial Vila Ipê, apto 1204, da Moradia Prime
Incorporações, em Campinas. A data de hoje nas telas passou a ser 17/12/2026. A conta da indenização segue o art. 43-A:
1% ao mês sobre R$ 98.400,00 pagos, pro rata de 30 dias, de 28/09/2026 a 17/12/2026, dá 81 dias e R$ 2.656,80
(R$ 32,80 por dia).

## Design

- **hallmark:** `scaffold --brand --scope app` com o `tokens.css` preenchido. O nome, a tinta `#111114`, o laranja
  `#f65311` e a Archivo vêm da Marca. O fundo passou para `#f6f5f2`, os cantos para 10 e 16 px, os títulos para
  Archivo em caixa normal com espaçamento justo e as sombras para leves. O ajuste está registrado no `brand.md` e no
  bloco `brand` do `kickoff.json`. As telas do app usam barra superior e abas segmentadas (Resumo, Parcelas, Carta),
  com tabelas antes de cartões. A landing segue o fluxo de página: hero com o produto montado, a linha do tempo do
  contrato, preço em duas colunas e a faixa escura.
- **anti-ui-slop:** o contrato de estados de cada tela está na coluna "Estados", e cada estado aparece desenhado
  abaixo do principal. Cada tela tem um objeto que só este produto teria: a régua, a coluna da diferença, a carta ou o
  mês do índice. O Uizze não estava disponível, então a etapa não usou referências externas.
- **design-taste-frontend:** a copy fala como o comprador e com número: "Mais R$ 32,80 a cada dia sem as chaves",
  "Você só paga se a obra atrasar", "Não indicamos advogado nem prometemos processo".
- **frontend-design e ui-ux-pro-max:** o laranja ficou só no atraso, no valor que cresce e na compra da carta. O
  botão principal é de tinta. Os alvos têm 44 px no celular, os números usam algarismos tabulares e as bordas de
  campo usam `#8a8780` (3,6:1).
- **sloplint:** 0 FAIL nas sete telas. Corrigido: "INCC-DI" no seletor contado como rótulo em caixa alta (virou
  `<abbr>`, por ser a sigla do índice), branco puro trocado por `#fffefb`, espaçamentos fora da escala de 4 px e
  número grande sem algarismo tabular. Ficaram como WARN: duas receitas de botão cheio (tinta e laranja), porque a
  compra da carta é a única ação em laranja, e o parágrafo do hero com 17 palavras. Dispensado no carimbo da
  landing: a medida de 24ch na faixa escura e de 30ch nas legendas da linha do tempo.
- **web-design-guidelines:** todo campo tem rótulo, o erro está ligado ao campo por `aria-describedby`, os grupos
  do formulário têm `role="group"` com título, o foco aparece em todos os controles, os filtros das parcelas guardam
  o estado na URL, a régua tem `role="img"` com texto e o carregamento usa `aria-busy`.

## Tamanho do MVP

Não mudou nesta rodada: Contrato e Parcela (3 dias) + Empreendimento com a página pública (1,5) + regra de correção
pelo índice (2) + regra da indenização e liberação da carta (1,5) + tarefa agendada para o índice e os avisos (2,5) +
PDF da carta (1,5) + três modelos de e-mail (1,5) = 13,5 dias, nota 3. Fica abaixo de três semanas e sem item fora
do core.

## Limites

- Os prints saíram pelo `scripts/screens/capture.mjs` com o `chrome-headless-shell` do Playwright em `CHROME_PATH`,
  porque o Brave desta máquina trava em modo headless.
- O sloplint rodou só a parte estática. A parte com render precisa do `puppeteer-core`, que não está instalado.
- O tema escuro e os idiomas en e es não foram desenhados. O lançamento é só no Brasil, em pt-BR.

## Fora do MVP

- Leitura do boleto ou do contrato por foto (OCR).
- A conta da taxa de evolução de obra da Caixa, para o MCMV financiado.
- Avisos por WhatsApp via API; o link do prédio vai pelo próprio comprador.
- A tela da lista de contratos, para quem tem mais de um imóvel; no MVP o comprador cai direto no painel do contrato.
- México e Espanha.
