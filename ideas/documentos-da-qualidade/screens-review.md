---
etapa: screens
veredito: continue
data: 2026-12-14
resumo: Aprovada. As 8 telas do Versiona passaram na checagem das Telas, com a lista mestra como painel de partidas no tema Wayfind. O MVP soma 14,5 dias pela conta do core, dentro de 3 semanas, e a nota de Tamanho segue 3.
---

# Gate B: Versiona

> **Etapa:** Telas (`/screens`) · **Resultado:** Aprovada · 2026-12-14
>
> Aprovada. As 8 telas do Versiona passaram na checagem das Telas, com a lista mestra como painel de partidas no
> tema Wayfind. O MVP soma 14,5 dias pela conta do core, dentro de 3 semanas, e a nota de Tamanho segue 3.
>
> **Próximo passo:** a Simulação decide pela política se roda o MiroFish; a Decisão recebe as telas e a conta de
> tamanho para a nota final.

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
| Landing (`/es`) | [HTML](screens/es.html) | [PNG](screens/es.png) | Sim: o herói é a lista mestra de uma metalúrgica, com PR-07 em âmbar e "Faltan 12 por leer"; um concorrente não teria a ciência de leitura sem conta nem o preço por empresa | Pulada: sem chave do Uizze nem do ThinkUI; a anatomia vem da `hallmark` (Workbench) e da copy do `seo.md` | Página estática; tem um estado só | Sem depoimento, logo ou número inventado; preço de € 29 e € 290 do `pricing.md` | Vence o título com a lista ao lado | Só 1440 px; 390 px e os outros idiomas não renderizados | Aprovada |
| Lista maestra (`/documentos`) | [HTML](screens/documentos.html) | [PNG](screens/documentos.png) | Sim: painel de partidas com versão em placa, lidos e pendentes e a revisão vencida em âmbar, que é o que a cláusula 7.5 pede | Pulada (sem chave); padrão de painel de partidas do tema Wayfind | Cheia, carregando, vazia (importar a planilha) e erro | 11 documentos de uma metalúrgica de La Rioja; os números fecham com a ficha e o informe (21 pendentes) | Vence a faixa de tinta com os pendentes do dia, depois a tabela | Excesso (200 documentos) não desenhado; a tabela pagina | Aprovada |
| Ficha do documento (`/documentos/[id]`) | [HTML](screens/documentos-id.html) | [PNG](screens/documentos-id.png) | Sim: a versão vigente como placa, quem falta ler, quem aprovou e o histórico de versões | Pulada (sem chave) | Vigente com pendentes, carregando, versão em aprovação e erro | PR-07 com 37 de 49 lidos, aprovações datadas, motivo da mudança | Vence a placa v4 e o título; a ação principal é subir versão | Lista de pendentes paginada (5 de 12 na tela) | Aprovada |
| Nova versão (`/documentos/[id]/nueva-version`) | [HTML](screens/documentos-id-nueva-version.html) | [PNG](screens/documentos-id-nueva-version.png) | Sim: o painel "Lo que pasará" mostra o caminho da versão (2 aprovadores, vigência, 50 leitores, lembrete em 7 dias) | Pulada (sem chave) | Preenchendo, enviando, erro de validação e arquivo grande demais | Áreas e pessoas da mesma empresa; 41 + 4 + 5 = 50 leitores | Vence o painel de tinta com o botão de envio | Seleção de pessoas avulsas, fora das áreas, não desenhada | Aprovada |
| Aprovar versão (`/aprobar/[token]`) | [HTML](screens/aprobar-token.html) | [PNG](screens/aprobar-token.png) | Sim: aprovação sem conta, com o que mudou e quem mais aprova | Pulada (sem chave) | Pendente, aprovada, recusa sem comentário e link expirado | Andrés Sola aprovando a v5 de PR-07 | Vence a placa v5, depois o botão Aprobar | Só 390 px | Aprovada |
| Confirmar leitura (`/leer/[token]`) | [HTML](screens/leer-token.html) | [PNG](screens/leer-token.png) | Sim: o funcionário do chão de fábrica abre o PDF e confirma a versão 4 num toque | Pulada (sem chave) | Pendente, confirmada, versão substituída e erro ao abrir o arquivo | Rubén Garrido, Torno CNC 3, um dos 12 pendentes da ficha | Vence a placa v4, depois Confirmar lectura | Só 390 px; leitor de tela não testado | Aprovada |
| Informe para el auditor (`/informe`) | [HTML](screens/informe.html) | [PNG](screens/informe.png) | Sim: a folha de evidências da cláusula 7.5, com elaborou, aprovou e lidos por documento | Pulada (sem chave) | Pronto, gerando PDF, com pendentes e sem documentos vigentes | 10 vigentes, 244 de 265 lidos, iguais aos da lista mestra | Vencem os totais na faixa de tinta e os pendentes em âmbar | O PDF em si não foi desenhado, só a prévia | Aprovada |
| Panel de socio (`/socios`) | [HTML](screens/socios.html) | [PNG](screens/socios.png) | Sim: link de indicação com a escolha entre 25% de comissão e 20% de desconto, e a comissão do mês | Pulada (sem chave) | Com indicações, carregando, sem indicações e erro | 87,00 € = 7,25 + 72,50 (anual) + 7,25; regra de 25% do `pricing.md` | Vence a comissão do mês na placa de tinta | Tela de Pagos não desenhada | Aprovada |

As pessoas e as empresas são fictícias, com nomes espanhóis comuns; nenhum é de pessoa real conhecida.

## Design

- **hallmark:** tema da Marca (Wayfind, colourway `platform`): papel `#EDF0F4`, tinta `#0A0D13`, cobalto `#2055E1` para
  o que está vigente e a ação principal, âmbar `#F4B522` só em números sobre tinta ou como fundo de linha atrasada,
  Chivo Mono em tudo, raio 0, bordas de 2 px. Painel no escopo App screens, com barra superior de quatro destinos;
  landing no shape Workbench, com a lista mestra construída no herói como assinatura. O `scaffold` gravou
  `tokens.css` e `base.css` em `screens/`.
- **anti-ui-slop:** contrato por tela antes do HTML: o objeto que a tela é (painel de partidas, placa de versão,
  folha do auditor), a tarefa principal e os quatro estados de cada região que carrega dados. Playbook `operate`:
  tabela antes de cartão, controles padrão, nada de modal. Sem MCP do Uizze nesta execução, então nenhuma
  referência visual externa foi aberta.
- **frontend-design e ui-ux-pro-max:** densidade de tabela no painel (controles de 40 px, linhas de 44 px ou
  mais), uma coluna nos formulários, resumo fixo à direita na nova versão.
- **design-taste-frontend:** copy da landing na voz de registro do `brand.md` ("Faltan 12 personas por leer la
  versión 4."), sem promessa de tranquilidade e sem afirmar que o auditor aceita o relatório.
- **sloplint:** 0 `FAIL` nas 8 telas. Corrigidos na primeira rodada: espaçamentos fora dos tokens, travessão no
  título, falta de `meta description`, rótulos de botão sem `nowrap`, duas larguras de container e três vãos de
  coluna diferentes na landing, e 466 palavras na landing (cortadas para menos de 450). Fica um aviso, o 23 (número
  grande na cor de destaque), em cinco telas: dispensado, porque o tema Wayfind manda números em âmbar sobre tinta e
  essa é a placa que a Marca escolheu. Nenhum `REFLEX` em aberto; o 64 (mono em rótulos) foi dispensado no carimbo,
  porque o mono é o material do tema.
- **Checagem final (anti-ui-slop e web-design-guidelines):** foco visível em todo controle, inclusive nas células
  de área e de modalidade, que escondem o input (foco no rótulo com `:focus-within`); rótulos em todos os campos;
  erro com `aria-invalid` e mensagem ligada; regiões carregando com `aria-busy`; contraste da paleta conferido no
  `brand.md` (cobalto sobre papel 5,3:1, âmbar sobre tinta 10,6:1). Os prints mostraram o título da landing
  quebrando "procedimiento" no meio, a tabela do herói vazando do quadro, o rodapé esticando a marca, as células
  de área escolhidas sem divisão e três telas cortadas embaixo; tudo corrigido e fotografado de novo. Também foi
  trocada uma empresa do painel do consultor, que aparecia ativa lá e em teste no painel da própria empresa.

## Fora do MVP

- Telas sem desenho nesta etapa, que saem do molde do core (`/new-crud` e o layout do painel): Personas (lista de
  funcionários por área), Ajustes, Pagos do consultor e a tela de importação passo a passo (o estado vazio da lista
  mestra mostra a entrada).
- Painel do consultor com as pendências de cada empresa (segunda fase).
- Não conformidades, indicadores, auditorias internas, calibração, fornecedores e riscos.
- Edição do documento dentro do app e assinatura com certificado digital.
- Envio do link por WhatsApp ou SMS por API.
