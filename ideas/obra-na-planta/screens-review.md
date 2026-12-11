---
etapa: screens
veredito: continue
data: 2026-12-11
resumo: Aprovada. Sete telas desenhadas no tema Formwork, todas aprovadas no gate B e sem FAIL no sloplint. A recontagem do MVP deu 13,5 dias (antes eram 10), e a nota de Tamanho cai de 4 para 3, o que deixa a ideia em 25 de 35, no mínimo.
---

# Gate B: ObraLupa

> **Etapa:** Telas (`/screens`) · **Resultado:** Aprovada · 2026-12-11
>
> Aprovada. Sete telas desenhadas no tema Formwork, todas aprovadas no gate B e sem FAIL no sloplint. A recontagem do MVP deu 13,5 dias (antes eram 10), e a nota de Tamanho cai de 4 para 3, o que deixa a ideia em 25 de 35, no mínimo.
>
> **Próximo passo:** a Simulação decide pela política se roda o MiroFish; a Decisão revisa o scorecard com Tamanho 3 e a nota total de 25.

| Tela | Arquivo | Print | Específico | Evidência | Estados | Conteúdo | Hierarquia | Limites | Resultado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Landing | [index.html](screens/index.html) | [index.png](screens/index.png) | sim: a placa com a dívida da construtora e o "1%" da lei | tema Formwork e brand.md; sem Uizze | só tem o estado padrão | contrato de exemplo marcado como exemplo, sem depoimento nem número de clientes | o título e a placa de R$ 2.460,00 | sem foto; só 1440 | aprovada |
| Página do empreendimento | [e-slug.html](screens/e-slug.html) | [e-slug.png](screens/e-slug.png) | sim: os dias de atraso do prédio, que é o que o grupo discute | tema e régua do painel | em atraso, no prazo, na tolerância, não encontrado | prédio, construtora e datas fictícios, coerentes entre as telas | o "75 dias de atraso" | só 390 | aprovada |
| Cadastro do contrato | [app-contratos-novo.html](screens/app-contratos-novo.html) | [app-contratos-novo.png](screens/app-contratos-novo.png) | sim: o prédio já vem escolhido pelo link e cada campo diz onde está no contrato | padrão de formulário do core | preenchendo, erro de validação, salvando | valores do contrato de exemplo | o botão "Salvar e ver o prazo" | só 390 | aprovada |
| Painel do contrato | [app-contratos-id.html](screens/app-contratos-id.html) | [app-contratos-id.png](screens/app-contratos-id.png) | sim: a régua tolerância contra atraso e a indenização acumulada | tema Formwork | em atraso, na tolerância, carregando, erro | 75 dias e R$ 2.460,00 batem com a conta do art. 43-A | a placa com a dívida | só 390; tema escuro não desenhado | aprovada |
| Parcelas | [app-contratos-id-parcelas.html](screens/app-contratos-id-parcelas.html) | [app-contratos-id-parcelas.png](screens/app-contratos-id-parcelas.png) | sim: a coluna da diferença entre a conta pelo INCC e o boleto | tabela do core | com diferença, vazio, índice atrasado, carregando | valores corrigidos de exemplo, não são a série real do INCC | o resumo "1 boleto acima da conta" e a linha marcada | só 390 | aprovada |
| Carta da indenização | [app-contratos-id-carta.html](screens/app-contratos-id-carta.html) | [app-contratos-id-carta.png](screens/app-contratos-id-carta.png) | sim: o começo da carta do próprio comprador, com a conta da lei | Stripe Checkout do core para a compra | liberada para compra, comprada, ainda na tolerância, pagamento recusado | tabela mês a mês soma R$ 2.460,00 em 75 dias | o valor devido acima do botão de R$ 179 | só 390 | aprovada |
| Admin: índices e avisos | [admin-indices.html](screens/admin-indices.html) | [admin-indices.png](screens/admin-indices.png) | sim: o mês do INCC que as parcelas esperam e a busca no SGS | admin do core | tudo em dia, busca com erro, vazio | variações do INCC de exemplo | a linha de dezembro aguardando o DI | só 1440 | aprovada |

As telas usam um contrato de exemplo: Residencial Vila Ipê, apto 1204, da Moradia Prime Incorporações, em Campinas.
O prédio e a construtora são inventados, e as variações do INCC na tela de parcelas e no admin são valores
plausíveis, não a série publicada. A conta da indenização segue a regra do art. 43-A: 1% ao mês sobre R$ 98.400,00
pagos, por 75 dias contados de 28/09/2026 a 11/12/2026, dá R$ 2.460,00.

## Design

- **hallmark:** tema da marca (Formwork, versão cast), com o `tokens.css` preenchido com a paleta e as fontes do
  `brand.md`. As telas do painel seguem o escopo App screens, com barra superior, tabelas antes de cartões e uma placa
  por tela. A landing usa o fluxo de página: hero com a placa do contrato, a sequência de três passos, o "1%" da lei,
  o preço em duas placas e a faixa escura. Sem foto, porque não há material real da obra.
- **anti-ui-slop:** o contrato de cada tela está na coluna "Estados" e foi desenhado abaixo do estado principal. Cada
  tela tem um objeto que só este produto teria: a régua, a coluna da diferença ou a carta. O Uizze não estava
  disponível, então a etapa não usou referências externas.
- **design-taste-frontend:** a copy fala como o comprador: "A construtora deve até hoje", "Você só paga se atrasar",
  "Não indicamos advogado nem prometemos processo".
- **frontend-design e ui-ux-pro-max:** alvos de 44 px no celular, números em Archivo Narrow tabular, a cor de erro
  escurecida para `#5a0f08` (passa 4,5:1 sobre o cinza) e o botão desativado com borda tracejada em vez de cor clara.
- **sloplint:** 0 FAIL nas sete telas. Corrigidos: travessão no título, linha de apoio contada como eyebrow, legenda
  de formulário em caixa alta, borda do campo com erro mudando de espessura e unidade do número em caixa alta. Ficou
  um WARN 25 dispensado no carimbo da landing: as duas frases em display têm medida de 28ch de propósito.
- **web-design-guidelines:** todo campo tem rótulo, o erro está ligado ao campo por `aria-describedby`, o foco
  aparece em todos os controles, os filtros das parcelas guardam o estado na URL e o estado de carregamento usa
  `aria-busy`.

## Tamanho do MVP, recontado

Contrato e Parcela, dois recursos (3 dias) + Empreendimento com a página pública (1,5) + regra de correção pelo
índice (2) + regra da indenização e liberação da carta (1,5) + tarefa agendada para o índice e os avisos (2,5) + PDF
da carta (1,5) + três modelos de e-mail (1,5) = 13,5 dias, nota 3. A triagem tinha contado 10 dias, sem os e-mails e
com as duas regras juntas. Fica abaixo de três semanas e sem item fora do core, então não há variante a testar. A
nota total cai de 26 para 25 de 35, que é o mínimo. A Decisão confere essa conta.

## Limites

- Os prints saíram pelo `agent-browser`. O `scripts/screens/capture.mjs` achou só o Brave nesta máquina, e o Brave em
  modo headless travou sem gerar o PNG.
- O sloplint rodou só a parte estática; a parte com render precisa do `puppeteer-core`, que não está instalado.
- O tema escuro e os idiomas en e es não foram desenhados. O lançamento é só no Brasil, em pt-BR.

## Fora do MVP

- Leitura do boleto ou do contrato por foto (OCR).
- A conta da taxa de evolução de obra da Caixa, para o MCMV financiado.
- Avisos por WhatsApp via API; o link do prédio vai pelo próprio comprador.
- A tela da lista de contratos, para quem tem mais de um imóvel; no MVP o comprador cai direto no painel do contrato.
- México e Espanha.
