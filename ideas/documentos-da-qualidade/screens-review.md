---
etapa: screens
veredito: continue
data: 2026-12-17
resumo: Aprovada. As 8 telas do Versiona foram refeitas com visual de produto atual (Onest, raio de 12 px, bordas finas) e passaram na checagem das Telas. O MVP continua em 14,5 dias, dentro de 3 semanas, e a nota de Tamanho segue 3.
---

# Gate B: Versiona

> **Etapa:** Telas (`/screens`) · **Resultado:** Aprovada · 2026-12-17
>
> Aprovada. As 8 telas do Versiona foram refeitas com visual de produto atual (Onest, raio de 12 px, bordas finas) e
> passaram na checagem das Telas. O MVP continua em 14,5 dias, dentro de 3 semanas, e a nota de Tamanho segue 3.
>
> **Próximo passo:** a Simulação decide pela política se roda o MiroFish; a Decisão recebe as telas e a conta de
> tamanho para a nota final.

## Por que as telas foram refeitas

O pedido no card, em 2026-12-17, foi apagar as telas de 2026-12-14 e fazer outras, porque o desenho parecia de uma
página web antiga. A causa estava no tema: o Wayfind põe a Chivo Mono em todo o texto, bordas de 2 px em tinta e
nenhum raio, o que dá cara de terminal. As telas antigas saíram do repositório e foram desenhadas de novo com:

- a mesma paleta da Marca (cobalto `#2055E1` na ação principal e no que está vigente, âmbar para o que espera,
  tinta `#0A0D13` no texto) sobre papel `#F5F7FA` e superfícies quase brancas;
- Onest em todo o texto e Chivo Mono só nos códigos e nas versões (`PR-07`, `v4`), que é onde o monoespaçado ajuda
  a ler;
- raio de 12 px nos painéis e 8 px nos controles, bordas de 1 px, sombra leve, selos de estado em fundo claro.

O domínio, as rotas e o conteúdo das telas não mudaram. O bloco `brand` do `kickoff.json` passou a `font: Onest` e
`radius: md`, com o motivo na referência, e o `brand.md` registra o ajuste.

## Domínio e tamanho do MVP

O `kickoff.json` agora traz 6 entidades (Documento, Versão, Pessoa, Aprovação, Ciência de leitura e Indicação), 5
fluxos, começando pela primeira venda (do link do consultor ou da busca até a assinatura no fim do teste), e 11
regras. Recursos do core ligados: onboarding, cobrança, organizações (até 3 editores por empresa), notificações,
upload (os PDF dos procedimentos) e e-mail. Link de acesso e analytics ficam desligados: aprovadores e leitores
entram por link pessoal, sem conta.

Conta pela [`core-stack.md`](../../.claude/core-stack.md), refeita com o domínio desta etapa:

| Item | Tipo | Dias |
| --- | --- | --- |
| Documento e versões | recurso novo | 2 |
| Pessoas (funcionários por área) | recurso novo, simples | 1 |
| Aprovação por link | página pública | 1,5 |
| Ciência de leitura por link | página pública | 1,5 |
| Revisão periódica e lembrete de leitura | tarefa agendada | 2,5 |
| Informe para o auditor | gerar PDF | 1,5 |
| E-mails de aprovação, leitura e revisão | 3 templates | 1,5 |
| Link de indicação e lista das empresas indicadas | recurso novo | 1,5 |
| Importar a planilha da lista mestra | importar CSV ou planilha | 1,5 |
| **Total** | | **14,5** |

A Triagem tinha contado 12 dias. Entraram a importação da lista mestra, que o Mercado pediu e a Monetização pôs
no começo do teste, e a lista de pessoas, que a ciência de leitura precisa para dizer quem falta. Os 14,5 dias
ficam abaixo de 15, então a nota de Tamanho continua 3 e a nota total continua 25 de 35. Nenhum item de "fora do
core" entrou no fluxo principal: o envio por WhatsApp é manual (o responsável copia o link). A conta não caiu
para 1, então não houve versão alternativa a testar nesta etapa.

## Telas

| Tela | Arquivo | Print | Específico | Evidência | Estados | Conteúdo | Hierarquia | Limites | Resultado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Landing (`/es`) | [HTML](screens/es.html) | [PNG](screens/es.png) | Sim: o herói é a lista mestra de uma metalúrgica com "Faltan 12" e a revisão vencida; a seção da cláusula 7.5 responde às três perguntas do auditor | Pulada: sem chave do Uizze; anatomia da `hallmark` (Workbench) e copy do `seo.md` | Página estática, um estado | Sem depoimento, logo ou número inventado; 29 € e 290 € do `pricing.md` | Vence o título, com a lista ao lado | Só 1440 px; 390 px e os outros idiomas não renderizados | Aprovada |
| Lista maestra (`/documentos`) | [HTML](screens/documentos.html) | [PNG](screens/documentos.png) | Sim: uma linha por documento com versão vigente, barra de leitura e próxima revisão, que é o que a cláusula 7.5 pede | Pulada (sem chave) | Cheia, carregando, vazia (importar a planilha) e erro | 11 documentos de uma metalúrgica de La Rioja; 21 pendentes, iguais aos da ficha e do informe | Vence o resumo de pendentes, depois a tabela; a linha vencida em vermelho claro | 200 documentos não desenhados; a tabela pagina | Aprovada |
| Ficha do documento (`/documentos/[id]`) | [HTML](screens/documentos-id.html) | [PNG](screens/documentos-id.png) | Sim: quem falta ler a v4 ao lado de quem aprovou e do histórico | Pulada (sem chave) | Vigente com pendentes, carregando, versão em aprovação e erro | PR-07 com 37 de 49 lidos, aprovações com data e hora | Vence o título com a versão; a ação principal é subir versão | Pendentes paginados (5 de 12 na tela) | Aprovada |
| Nova versão (`/documentos/[id]/nueva-version`) | [HTML](screens/documentos-id-nueva-version.html) | [PNG](screens/documentos-id-nueva-version.png) | Sim: o painel "Lo que pasará" mostra 2 aprovadores, a vigência, 50 leitores e o lembrete em 7 dias antes do envio | Pulada (sem chave) | Preenchendo, enviando, erro de validação e arquivo grande demais | 41 + 4 + 5 = 50 leitores, as mesmas pessoas da empresa | Vence o botão "Enviar a aprobación" no resumo fixo | Pessoas avulsas, fora das áreas, não desenhadas | Aprovada |
| Aprovar versão (`/aprobar/[token]`) | [HTML](screens/aprobar-token.html) | [PNG](screens/aprobar-token.png) | Sim: aprovação sem conta, com o que mudou e quem mais aprova | Pulada (sem chave) | Pendente, aprovada, recusa sem comentário e link expirado | Andrés Sola aprovando a v5 de PR-07 | Vence o título, depois "Aprobar versión 5" | Só 390 px | Aprovada |
| Confirmar leitura (`/leer/[token]`) | [HTML](screens/leer-token.html) | [PNG](screens/leer-token.png) | Sim: o funcionário abre o PDF e confirma a versão 4 num toque | Pulada (sem chave) | Pendente, confirmada, versão substituída e erro ao abrir o arquivo | Rubén Garrido, Torno CNC 3, um dos 12 pendentes da ficha | Vence o PDF, depois "Confirmar lectura" | Só 390 px; leitor de tela não testado | Aprovada |
| Informe para el auditor (`/informe`) | [HTML](screens/informe.html) | [PNG](screens/informe.png) | Sim: a folha de evidências da cláusula 7.5 em prévia, com elaborou, aprovou e lidos por documento | Pulada (sem chave) | Pronto, gerando PDF, com pendentes e sem documentos vigentes | 10 vigentes, 244 de 265 lidos, iguais aos da lista mestra | Vencem os três totais, com os pendentes em âmbar escuro | O PDF em si não foi desenhado, só a prévia | Aprovada |
| Panel de socio (`/socios`) | [HTML](screens/socios.html) | [PNG](screens/socios.png) | Sim: link de indicação com a escolha entre 25% de comissão e 20% de desconto, e a comissão do mês | Pulada (sem chave) | Com indicações, carregando, sem indicações e erro | 87,00 € = 7,25 + 72,50 (anual) + 7,25, pela regra de 25% do `pricing.md` | Vence a comissão do mês no painel escuro | Tela de Pagos não desenhada | Aprovada |

As pessoas e as empresas são fictícias, com nomes espanhóis comuns; nenhum é de pessoa real conhecida.

## Design

- **hallmark:** paleta da Marca mantida e superfícies, fontes e raio ajustados a pedido (seção acima). Painel no
  escopo App screens, com barra superior de quatro destinos (três no painel do consultor); landing no shape
  Workbench, com a lista mestra construída no herói como assinatura. O `scaffold` gravou `tokens.css` e `base.css`
  em `screens/`, e todo `--color-*` e `--font-*` foi preenchido com a paleta e as fontes acima.
- **anti-ui-slop:** contrato por tela antes do HTML: o objeto que a tela é (a lista mestra, a lista de quem falta
  ler, a folha do auditor), a tarefa principal e os quatro estados de cada região que carrega dados. Tabela antes
  de cartão, controles padrão, nada de modal. Sem MCP do Uizze nesta execução, então nenhuma referência visual
  externa foi aberta.
- **frontend-design e ui-ux-pro-max:** controles de 40 px, filtro segmentado na lista, resumo fixo à direita na
  nova versão, escolha de aprovadores e áreas em cartões marcáveis, avatares com iniciais nas listas de pessoas.
- **design-taste-frontend:** copy da landing na voz de registro do `brand.md` ("Faltan 12 por leer la versión 4. Y
  sabes quiénes son."), sem prometer tranquilidade e sem dizer que o auditor aceita o relatório.
- **sloplint:** 0 `FAIL` e 0 `REFLEX` em aberto nas 8 telas. Corrigidos: espaçamentos fora dos tokens, branco puro
  (trocado por um branco puxado ao azul, `#FCFDFF`), uma versão dentro de um título e a frase do herói com 14
  palavras (agora 10). Avisos que ficam: o 23 (cor de destaque na barra de leitura, que é pequena e é o dado), o 3
  (três colunas iguais na faixa de estados, que não tem ícone), o F7 (pílula na barra de leitura e no selo de
  teste) e o F15 da landing (vãos de coluna diferentes entre herói, cláusula e preço).
- **Checagem final (anti-ui-slop e web-design-guidelines):** foco visível em todo controle, rótulo em todo campo,
  erro com `aria-invalid` e mensagem ligada, regiões carregando com `aria-busy`, barras de leitura com `aria-label`
  ("37 de 49 leídos"). Os primeiros prints mostraram os números da Onest em largura tabular separando os "1"
  (`1 1`); a largura tabular ficou só nos números grandes. A lista mestra e duas outras telas saíam cortadas
  embaixo e a landing tinha sobra; as alturas foram ajustadas e os prints tirados de novo.

## Fora do MVP

- Telas sem desenho nesta etapa, que saem do molde do core (`/new-crud` e o layout do painel): Personas (lista de
  funcionários por área), Ajustes, Pagos do consultor e a tela de importação passo a passo (o estado vazio da lista
  mestra mostra a entrada).
- Painel do consultor com as pendências de cada empresa (segunda fase).
- Não conformidades, indicadores, auditorias internas, calibração, fornecedores e riscos.
- Edição do documento dentro do app e assinatura com certificado digital.
- Envio do link por WhatsApp ou SMS por API.
