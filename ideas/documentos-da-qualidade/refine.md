---
etapa: refine
data: 2026-12-14
resumo: A melhor versão subiu de 24 para 25 de 35 no ajuste da ideia: a PME segue pagando US$ 39 e o consultor de ISO que indica ganha comissão recorrente. Só a Aquisição barata subiu, de 2 para 3, com o diretório de consultorias e o programa de parceiros do QMS2GO como fonte.
---

# Lapidação: Documentos da Qualidade

> **Etapa:** Triagem (`/triage`, lapidação) · 2026-12-14
>
> A melhor versão subiu de 24 para 25 de 35 no ajuste da ideia: a PME segue pagando US$ 39 e o consultor de ISO
> que indica ganha comissão recorrente. Só a Aquisição barata subiu, de 2 para 3, com o diretório de consultorias
> e o programa de parceiros do QMS2GO como fonte.
>
> **Próximo passo:** a triagem inteira roda de novo sobre a versão escolhida (`indicacao`), com conselho,
> concorrentes e 20 compradores simulados. A nota que vale é a dessa triagem.

## Ponto de partida

Última triagem: 24 de 35, mínimo 25. A melhor versão alternativa, `consultor-es`, também deu 24. Os critérios
abaixo de 4 eram cinco; os dois mais baixos decidiram.

| Critério | Nota | O que faria subir |
| --- | --- | --- |
| Aquisição barata | 2 | Um canal alcançável até o consultor de ISO, com um exemplo de que consultor aceita ferramenta e comissão. |
| Disposição a pagar | 3 | Reclamação de cliente sobre o teto de usuários dos sistemas atuais, ou um auditor dizendo que a planilha não passa. |
| Tamanho do MVP | 3 | Cortar a revisão agendada ou o PDF do primeiro lançamento (de 10,5 para 8 dias). |
| Operação enxuta | 3 | Importação automática da pasta e da planilha. |
| Demanda | 4 | Volume de busca com fonte. |

## Fatos novos desta rodada

- **Teto de acessos no Portal ISO.** O Pacote Básico tem "10 usuários, 5 acessos simultâneos", e a página de
  comparação da Hack'celeration diz que o limite "aperta na semana da auditoria, quando todo mundo entra ao mesmo
  tempo" ([Hackceleration](https://hackceleration.com/pt/labs/funcionalidades/sistema-de-gestao-da-qualidade-iso-9001),
  lida em 2026-12-14). A fonte é um concorrente que vende outro sistema, não um cliente reclamando. Serve de
  evidência de que o teto existe e atrapalha na auditoria, mas não sobe Disposição a pagar: continua 3.
- **Consultor é comprador e é alcançável.** O QMS2GO paga participação recorrente enquanto o cliente indicado
  continuar ativo, e dá aos parceiros painéis de vários clientes ([QMS2GO](https://qms2go.com/partners),
  2026-12-14). O MyActiv tem nível de revendedor para consultores de ISO
  ([MyActiv](https://myactiv.co.uk/?p=273), 2026-12-14). No Brasil, o oHub diz listar 645 fornecedores de
  consultoria para certificação ISO ([oHub](https://www.ohub.com.br/empresas/consultoria-para-certificacao-iso/21),
  2026-12-14, número da própria plataforma, de várias normas) e o diretório da Advisera tem poucos consultores
  brasileiros ([Advisera](https://marketplace.advisera.com/brazil), 2026-12-14). Há onde achar o consultor; não
  há prova de que ele indique um sistema de documentos.
- **Programa de parceiros brasileiro.** Procurei e não achei nenhum programa de comissão para consultor de ISO
  em sistema de documentos no Brasil. Isso abre espaço para a oferta, mas também pode querer dizer que o consultor
  brasileiro não trabalha assim.
- **Cauda longa.** Na busca por "lista mestra de documentos modelo" e "control de documentos ISO 9001 plantilla",
  as primeiras páginas trazem kits pagos da Advisera, a Smartsheet (inglês), um modelo da OMS e teses
  universitárias; não apareceu uma ferramenta grátis dedicada em pt ou es
  ([busca em pt](https://advisera.com/9001academy/pt-br/knowledgebase/lista-de-documentos-obrigatorios-requeridos-pela-iso-90012015),
  [busca em es](https://www.smartsheet.com/content/document-control-templates), 2026-12-14). Isso é leitura de
  uma ferramenta de busca, não o ranking real do Google; não sobe nota.

## Rodadas

Notas na ordem: Demanda, Disposição a pagar, Aquisição, Tamanho do MVP, Encaixe, Receita, Operação.

| Rodada | Versão | O que muda | Nota estimada | O que subiu e a fonte |
| --- | --- | --- | --- | --- |
| 0 | `consultor-es` (ponto de partida) | consultor paga US$ 79, em pt e es | 3 3 3 3 4 5 3 = 24 | |
| 1 | `indicacao` | a PME paga US$ 39 e o consultor que indica ganha comissão recorrente; ciência sem teto de acessos; link de indicação e lista dos clientes indicados | 4 3 3 3 4 5 3 = 25 | Aquisição de 2 para 3: canal alcançável (oHub, Advisera) e consultor que aceita comissão (QMS2GO, MyActiv). Demanda volta a 4 porque quem paga é a PME, como na original. |
| 1 | `consultor-paga-es` | consultor paga US$ 79 por mês, lançamento em es | 3 3 3 3 4 5 3 = 24 | Aquisição 3 pelo mesmo canal; Demanda 3, porque nenhum dado diz quantos consultores pagariam. |
| 1 | `isca-lista-mestra` | modelo grátis da lista mestra em pt e es leva ao cadastro; a PME paga US$ 249 por ano | 4 3 2 3 4 5 3 = 24 | Nada sobe: a leitura da busca não é ranking e a isca não prova que alguém migra da planilha. |

A rodada subiu 1 ponto e a versão `indicacao` passa no corte e na checagem da Triagem (conselho a confirmar, MVP em
12 dias, concorrente cobrando, área não regulada), então a lapidação para na rodada 1.

## Versão escolhida

`indicacao`. Em relação à ideia original, muda **como cobra e quem indica**: a PME continua a pagar US$ 39 por mês
com leitores ilimitados, e o consultor de ISO que levar a empresa recebe comissão recorrente (hipótese de 25%, o
que o QMS2GO paga; o percentual fecha no `/monetize`). Soma ao MVP um link de indicação e a lista dos clientes
indicados, 1,5 dia a mais (12 dias no total). O painel completo do consultor com várias empresas continua fora do
primeiro lançamento.

Por quê: dos dois critérios mais baixos, só a Aquisição tinha evidência nova para subir. Ela não troca quem paga,
então preserva a Demanda 4 que as versões em que o consultor paga perdiam. A nota 25 está no corte exato e
repousa em um ponto. A prova de que o consultor brasileiro indica de verdade só vem com um consultor real, e os
20 compradores simulados da triagem vão testar se a comissão muda a decisão de quem segue o consultor.
