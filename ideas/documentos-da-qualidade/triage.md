---
etapa: triage
veredito: continue
nota: 25
data: 2026-12-14
resumo: Aprovada, nota 25 de 35 (mínimo 25). A comissão ao consultor de ISO levou a Aquisição barata de 2 para 3, mas a nota está exatamente no corte. O conselho investiria com condições (média 4,3 de 10) e 2 de 20 compradores simulados comprariam.
---

# Triagem: Documentos da Qualidade

> **Etapa:** Triagem (`/triage`) · **Resultado:** Aprovada · 2026-12-14
>
> Aprovada, nota 25 de 35 (mínimo 25). A comissão ao consultor de ISO levou a Aquisição barata de 2 para 3, mas a
> nota está exatamente no corte. O conselho investiria com condições (média 4,3 de 10) e 2 de 20 compradores
> simulados comprariam.
>
> **Próximo passo:** o `/market` precisa provar o canal (um consultor real que aceite a comissão) e a aceitação
> do relatório por um auditor; sem isso, a nota 25 repousa em hipótese.

## Resultado

**Aprovada: nota 25 de 35 (mínimo 25).** Esta triagem rodou sobre a versão ajustada da ideia (`indicacao`, ver
`refine.md`): a PME continua a pagar US$ 39 por mês com leitores ilimitados, e o consultor de ISO que indicar a
empresa recebe comissão recorrente. A primeira triagem, sobre a ideia original, deu 24 de 35 e reprovou. A
diferença é um ponto, em Aquisição barata (de 2 para 3). Disposição a pagar segue em 3 e é onde a ideia é mais
frágil.

## Notas por critério

| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 4 | A ISO 9001 obriga o controle de informação documentada (cláusula 7.5) e o certificado costuma ser exigência de contrato; 18.536 certificados no Brasil e 41.616 na Espanha (ISO Survey 2024, citado no `idea.md`); ISO 9001:2026 publicada em 16/09/2026, com transição até 30/09/2029 ([DQS](https://www.dqsglobal.com/pt/explore/blog/transicao-iso-9001-2026), 2026-12-14). A norma exige controlar documentos, não usar software. Sem volume de busca com número. | Volume de busca com fonte, ou contagem de avaliações dos sistemas brasileiros. |
| Disposição a pagar | 3 | Portal ISO (R$ 283), Isodoc (R$ 290), Docnix (a partir de R$ 500) e QuicklyDoc (US$ 10.000 por ano) cobram pelo mesmo problema. Teste do substituto grátis: a pasta com planilha e o Google Forms cobrem a ciência por procedimento; o produto faz a mais o registro de aprovação por versão, o aviso de revisão e o relatório pronto, e não tem teto de acessos (o Portal ISO tem 5 simultâneos, segundo uma página de comparação de um concorrente, [Hackceleration](https://hackceleration.com/pt/labs/funcionalidades/sistema-de-gestao-da-qualidade-iso-9001), 2026-12-14). Isso é diferença argumentada, sem reclamação de cliente nem auditor dizendo que a planilha não passa. Painel: dos 18 compradores que não comprariam, 8 dizem que a planilha e o Drive bastam (hábito) e 2 acham caro. | Reclamação de cliente sobre teto de usuários, ou um auditor ou consultor dizendo que a planilha não passa. |
| Aquisição barata | 3 | Canal nomeado e alcançável: o consultor de ISO. O oHub diz listar 645 consultorias de ISO no Brasil ([oHub](https://www.ohub.com.br/empresas/consultoria-para-certificacao-iso/21), 2026-12-14, número da plataforma, de várias normas) e fornecedores do ramo pagam comissão recorrente a consultor: QMS2GO ([QMS2GO](https://qms2go.com/partners)) e MyActiv ([MyActiv](https://myactiv.co.uk/?p=273)), os dois em inglês. Não achei programa assim no Brasil, nem consultor que indique sistema de documentos. Os três membros do conselho duvidam da comissão: 25% de US$ 39 são cerca de US$ 10 por mês por empresa (R$ 55), muito menos que os US$ 490 a 1.990 do QMS2GO. Painel: dos 4 compradores que "seguem o consultor", 1 comprou, e cerca de 10 dos 18 que não comprariam citam o consultor como o que os faria mudar. Cauda longa: sem leitura confiável do ranking. | Um consultor real que aceite a comissão; um piloto com data; SERP de cauda longa com resultado fraco, conferida no Google. |
| Tamanho do MVP | 3 | Conta da `core-stack.md`: documentos e versões (recurso novo, 2 dias), aprovação por link (página pública, 1,5), ciência de leitura por link (página pública, 1,5), revisão agendada (tarefa agendada, 2,5), relatório de evidências (PDF, 1,5), três e-mails (1,5) e link de indicação com lista dos clientes indicados (1,5) = 12 dias. Organizações, notificações, e-mail e upload vêm prontos e contam zero. O painel do consultor com várias empresas soma mais 2 dias e fica fora. | Cortar a revisão agendada ou o PDF do primeiro lançamento (8 a 9,5 dias, nota 4). |
| Encaixe no portfólio | 4 | Stack do core, pt, es e en dentro do core, cobrança pela Stripe em reais e em dólar. Nenhum app do portfólio no ar. | Já é a nota máxima enquanto o portfólio não tem app no ar. |
| Potencial de receita | 5 | US$ 39 por mês, 12 meses: US$ 468 (R$ 2.672) por cliente no primeiro ano, no Brasil, o melhor mercado com concorrente de referência; com 25% de comissão sobre um cliente indicado, a receita líquida é de cerca de US$ 351 (R$ 2.004), ainda acima de US$ 200. Câmbio de US$ 1 = R$ 5,71 (2026-12-09, brapi, citado no `idea.md`). Na Espanha o mesmo preço fica abaixo do Kawak. O painel não confirma o preço: 3 dos 20 pedem plano anual ou pausa fora da auditoria, e a retenção depois da primeira auditoria não foi medida. | Preço validado com compradores reais; retenção depois da primeira auditoria. |
| Operação enxuta | 3 | Com 100 clientes: suporte por e-mail sobre a aceitação do relatório pelo auditor, ajuda para importar os documentos (a objeção mais repetida de quem não compra é migrar), pagamento mensal da comissão aos consultores (passo manual novo), cobrança automática pela Stripe e a rotina da revisão agendada. Estimo de 3 a 5 horas por semana. | Importação automática da pasta e da planilha; pagamento da comissão pela Stripe Connect, se o core vier a cobrir. |
| **Total** | **25/35** | No corte de 25; nenhum critério com nota 1. | |

## Checagem da Triagem

- [x] Conselho: a maioria não disse "não investiria": 3 de 3 investiriam, com condições (média 4,3 de 10: 4, 4 e 5).
- [x] Concorrente cobrando ou demanda de busca: Portal ISO, R$ 283 por mês ([Hackceleration](https://hackceleration.com/pt/labs/funcionalidades/sistema-de-gestao-da-qualidade-iso-9001), 2026-12-14).
- [x] MVP cabe no core em até 3 semanas: 12 dias pela conta da `core-stack.md`.
- [x] Área regulada: não se aplica (ver abaixo).

A checagem passa inteira, e a nota fica exatamente no mínimo. Qualquer evidência contrária ao canal derruba a ideia
para 24.

## Área regulada

Não se aplica. A ISO 9001 é norma voluntária de certificação, sem conselho profissional que regule o que se vende.
O produto guarda nome, e-mail e data de leitura de funcionários, dado pessoal comum: vale a LGPD (e o GDPR na
Espanha), com aviso de privacidade e exportação dos dados, itens que o core já cobre ou que o MVP inclui. A
comissão a consultor é relação comercial entre empresas, sem regra setorial. O produto não pode prometer que o
auditor aceita o relatório nem que a empresa será aprovada na certificação.

## Conselho

Os três membros investiriam, com condições, e nenhum disse "não investiria" (notas 4, 4 e 5; média 4,3, contra
5,7 na triagem da ideia original). Riscos levantados pelos três:

- **O substituto grátis.** A pasta e a planilha custam R$ 0 e o preço menor não é oferta. Dois membros pedem uma
  oferta empacotada ("pronto para a auditoria", com modelo, importação e relatório) e garantia.
- **A comissão não está provada.** 25% de US$ 39 é pouco, a hipótese vem de um concorrente com ticket 10 a 50
  vezes maior, e o fundador não tem consultor nenhum. Condição comum: 3 a 5 consultores reais aceitando antes de
  construir.
- **Falta quem tenha visto o relatório.** Nenhum auditor ou responsável de qualidade validou o formato.
- Um membro aponta o consultor sem painel no MVP, e a retenção entre auditorias, porque o valor aparece uma ou
  duas vezes por ano.

Detalhes e condições em `founder/board.md`.

## Concorrentes

Quem cobra o mesmo problema, de R$ 283 a R$ 597 por mês no Brasil; Kawak e Isolución a partir de US$ 238 e
US$ 280 por mês em espanhol; isoTracker e 1factory por usuário em inglês; QuicklyDoc por empresa, com usuários
ilimitados, a US$ 10.000 por ano. QMS2GO, ISO4docs e Conformio têm painel de consultor com várias empresas, e
QMS2GO e MyActiv pagam o consultor que indica; todos em inglês. Reclamações públicas sobre teto de usuários: não
achei (a única pista, no Reclame Aqui, é de outro produto e a página não abriu). Tabela em
`founder/competitors.md`.

## Mercados

| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | pt | Portal ISO, Isodoc, Docnix, Qualisys, Qualyteam, Qualiex | R$ 283 a R$ 597 por mês (US$ 50 a US$ 105) | 18.536 certificados; transição para a ISO 9001:2026; 645 consultorias de ISO no oHub | [Hackceleration](https://hackceleration.com/pt/labs/funcionalidades/sistema-de-gestao-da-qualidade-iso-9001), [oHub](https://www.ohub.com.br/empresas/consultoria-para-certificacao-iso/21), 2026-12-14 |
| Espanha, México, Colômbia, Argentina, Chile | es | Kawak, Isolución, ISOTools, Pensemos | a partir de US$ 238 e US$ 280 por mês, por módulo | 41.616 certificados só na Espanha; sem plano de autoatendimento de preço fixo | [Capterra](https://www.capterra.es/compare/211071/1026861/kawak/vs/isolucin-calidad), 2026-12-11 |
| EUA, Reino Unido | en | isoTracker, 1factory, QualityWeb 360, IMSXpress, QuicklyDoc, QMS2GO, MyActiv | US$ 13 por usuário a US$ 10.000 por ano | 28.783 e 32.988 certificados; mercado cheio | [Capterra](https://www.capterra.com/p/102348/isoTracker-Document-Control/), 2026-12-11 |

Os concorrentes brasileiros não vendem em espanhol, e os de língua inglesa não têm pt nem es. Na Espanha e na
América Latina o programa de comissão a consultor também não existe nos sistemas listados, e o diretório da
Advisera lista consultores em es: o `/market` confere se o canal funciona melhor lá do que no Brasil. O Pix não é
diferencial aqui, então não há equivalente local a buscar.

## Compradores simulados

**2 de 20 comprariam** (é teto, não previsão; a triagem da ideia original deu 0 de 20). Quem comprou: um que paga
por usuário no sistema atual e reclama disso, e um que "segue o consultor" e tratou a indicação como razão
suficiente. Por que os outros 18 não: 8 por hábito (a pasta e a planilha bastam, ou o consultor já cuida), 5 por
desconfiança da empresa, 3 por precisarem de não conformidades e auditoria interna no mesmo sistema e 2 por preço.
Objeções mais repetidas: "o auditor aceita ciência por link, sem assinatura ou login?" (cerca de 8), "meu
consultor tem de indicar e confirmar" (cerca de 10), "preciso dos outros módulos" (5) e plano anual ou pausa fora
da auditoria (5). O que viraria um "não": o consultor indicando, relatório que um auditor já aceitou, teste grátis
com importação e exportação dos documentos de volta.

## Riscos para as próximas etapas

- O `/market` precisa responder se o consultor de ISO indica ferramenta de documentos por uma comissão desse
  tamanho, achar o auditor que aceita o relatório e dizer em que mercado (pt ou es) o canal tem mais chance.
- O `/monetize` precisa testar o percentual de comissão contra o preço de US$ 39 (uma comissão de 40% ou o plano
  anual mudam a conta), o plano anual e se os módulos fora do escopo pesam.
- Se o `/market` não achar um consultor real disposto a indicar, a Aquisição volta a 2 e a nota a 24: o `/decide`
  revisa a nota com o que as etapas levantarem.
