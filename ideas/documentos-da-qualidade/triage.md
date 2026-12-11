---
etapa: triage
veredito: kill
nota: 24
data: 2026-12-11
motivo: Nota 24 de 35, um ponto abaixo do corte; 0 de 20 compradores simulados comprariam e o canal do consultor não tem prova. Nenhuma das cinco versões alternativas passou (todas 24).
resumo: Reprovada, nota 24 de 35 (mínimo 25). O conselho investiria com condições, mas 0 de 20 compradores simulados comprariam e não há prova de que o consultor de ISO indique a ferramenta. Cinco versões alternativas também ficaram em 24.
---

# Triagem: Documentos da Qualidade

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-11
>
> Reprovada, nota 24 de 35 (mínimo 25). O conselho investiria com condições, mas 0 de 20 compradores simulados
> comprariam e não há prova de que o consultor de ISO indique a ferramenta. Cinco versões alternativas também
> ficaram em 24.
>
> **Próximo passo:** quem acompanha decide entre descartar, ajustar a ideia para tentar passar (recomendado, nota
> de 21 a 24 e sem ajuste anterior), seguir mesmo assim ou seguir com a melhor versão alternativa.

## Resultado

**Reprovada: nota 24 de 35 (mínimo 25).** Faltou 1 ponto. Os dois critérios que seguram a nota são Aquisição
barata (2) e Disposição a pagar (3): não há prova de que o consultor, o canal da ideia, indique ferramenta, e o
painel simulado diz que a pasta com planilha já passa na auditoria. O mercado existe e o MVP cabe no core; o que
falta é motivo comprovado para a empresa largar a planilha e um caminho até ela.

## Notas por critério

| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 4 | A ISO 9001 obriga o controle de informação documentada (cláusula 7.5) e o certificado é exigência de contrato; há 18.536 certificados no Brasil e 41.616 na Espanha (ISO Survey 2024, citado no `idea.md`); a ISO 9001:2026 saiu em 16/09/2026 ([DQS](https://www.dqsglobal.com/pt/explore/blog/transicao-iso-9001-2026), 2026-12-11), com revisão descrita como evolutiva. A obrigação é de controlar documentos, não de usar software: a própria norma não exige sistema. Não achei volume de busca com número. | Volume de busca por "controle de documentos ISO 9001" com fonte, ou contagem de avaliações dos sistemas brasileiros. |
| Disposição a pagar | 3 | Portal ISO (R$ 283), Isodoc (R$ 290), Docnix (a partir de R$ 500) e o QuicklyDoc (US$ 10.000 por ano) cobram pelo mesmo problema. Teste do substituto grátis: a pasta com planilha e o Google Forms cobrem a ciência por procedimento, e o que o produto faz a mais é o registro de aprovação por versão, o aviso de revisão e o relatório pronto, trabalho que o cliente deixa de fazer; isso é a diferença, mas só está argumentada, não provada. Não achei reclamação pública sobre teto de usuários. Painel: 9 dos 20 compradores acham US$ 39 já caro. | Reclamação de cliente de um sistema por teto de usuários; ou um auditor ou consultor dizendo que a planilha não passa. |
| Aquisição barata | 2 | O canal nomeado é o consultor de ISO, sem prova: nas buscas não achei consultor que indique software de documentos nem programa de parceiros de software para consultor no Brasil. Fornecedores veem o consultor como canal (QMS2GO paga 25% recorrente; a Advisera mantém diretório de consultores em pt e es), mas isso vale para quem já tem a oferta, e o consultor pode preferir uma ferramenta que paga comissão. A busca de cauda longa é ocupada por sites grandes (Advisera, Senior, Sienge, Smartsheet) e o loop do link chega a funcionários e aprovadores, que não compram. Sem vantagem de quem faz: nenhum acesso a consultores. | Um consultor real que aceite testar, ou um programa de parceiros brasileiro com comissão; SERP de cauda longa com resultado fraco. |
| Tamanho do MVP | 3 | Conta da `core-stack.md`: documentos e versões (recurso novo, 2 dias) + aprovação por link (página pública, 1,5) + ciência de leitura por link (página pública, 1,5) + revisão agendada (tarefa agendada, 2,5) + relatório de evidências (PDF, 1,5) + 3 e-mails (1,5) = 10,5 dias, nota 3. Organizações, notificações, e-mail e upload vêm prontos e contam zero. O painel do consultor soma 2 dias e fica fora desta conta. | Cortar a revisão agendada ou o PDF do primeiro lançamento levaria a 8 dias (nota 4). |
| Encaixe no portfólio | 4 | Stack do core, pt, es e en dentro do core e cobrança pela Stripe em reais e em dólar. O portfólio não tem app no ar. | Nota máxima enquanto o portfólio não tem app no ar. |
| Potencial de receita | 5 | US$ 39 por mês, 12 meses: US$ 468 (R$ 2.672) por cliente no primeiro ano, no melhor mercado (Brasil, onde há preço de concorrente de referência), acima de US$ 200. O painel não confirma esse preço: 9 dos 20 acham US$ 39 já caro, e não há retenção medida depois da primeira auditoria. | Preço validado com compradores reais; retenção depois da primeira auditoria. |
| Operação enxuta | 3 | Com 100 clientes: suporte por e-mail sobre a aceitação do relatório pelo auditor, ajuda para importar os documentos de cada cliente (a maior objeção do painel é migrar), cobrança automática pela Stripe e a rotina diária da revisão agendada. Estimo de 3 a 5 horas por semana. | Importação automática da pasta ou da planilha para cortar a ajuda manual. |
| **Total** | **24/35** | Abaixo do corte de 25 por um ponto; nenhum critério com nota 1. | |

## Checagem da Triagem

- [x] Conselho: a maioria não disse "não investiria": 3 de 3 investiriam, com condições (média 5,7 de 10).
- [x] Concorrente cobrando ou demanda de busca: Portal ISO, R$ 283 por mês ([Hackceleration](https://hackceleration.com/pt/labs/funcionalidades/sistema-de-gestao-da-qualidade-iso-9001), 2026-12-11).
- [x] MVP cabe no core em até 3 semanas: 10,5 dias pela conta da `core-stack.md`.
- [x] Área regulada: não se aplica (ver abaixo).

A checagem passa inteira. A reprovação vem só da nota (24 de 35).

## Área regulada

Não se aplica. A ISO 9001 é norma voluntária de certificação, sem conselho profissional que regule o que se vende. O produto guarda nome, e-mail e data de leitura de funcionários, dado pessoal comum, não sensível: vale a LGPD (e o GDPR na Espanha), com aviso de privacidade e exportação dos dados, itens que o core já cobre ou que o MVP inclui. O produto não pode prometer que o auditor aceita o relatório nem que a empresa será aprovada na certificação.

## Conselho

Os três membros investiriam, com condições, e nenhum disse "não investiria". Riscos levantados por mais de um: canal do consultor sem prova, falta de alguém que tenha mostrado o relatório a um auditor, diferencial de preço fácil de copiar (cita o QuicklyDoc) e retenção depois da auditoria. Detalhes e condições em `founder/board.md`.

## Concorrentes

Quem cobra o mesmo problema, de R$ 283 a R$ 597 por mês no Brasil; Kawak e Isolución a partir de US$ 238 e US$ 280 por mês em espanhol; isoTracker e 1factory por usuário em inglês. Duas correções ao `idea.md`: o QuicklyDoc cobra por empresa com usuários ilimitados (US$ 10.000 por ano na página dele), e o QMS2GO, o ISO4docs e o Conformio têm painel para consultor com várias empresas. Os dois só atendem em inglês. Reclamações públicas sobre teto de usuários: não achei. Tabela em `founder/competitors.md`.

## Mercados

| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | pt | Portal ISO, Isodoc, Docnix, Qualisys, Qualyteam, Qualiex | R$ 283 a R$ 597 por mês (US$ 50 a US$ 105) | 18.536 certificados; transição para a ISO 9001:2026 | [Hackceleration](https://hackceleration.com/pt/labs/funcionalidades/sistema-de-gestao-da-qualidade-iso-9001), 2026-12-11 |
| Espanha, México, Colômbia, Argentina, Chile | es | Kawak, Isolución, ISOTools, Pensemos | a partir de US$ 238 e US$ 280 por mês, por módulo | 41.616 certificados só na Espanha; sem plano de autoatendimento de preço fixo | [Capterra](https://www.capterra.es/compare/211071/1026861/kawak/vs/isolucin-calidad), 2026-12-11 |
| EUA, Reino Unido | en | isoTracker, 1factory, QualityWeb 360, IMSXpress, QuicklyDoc, QMS2GO | US$ 13 por usuário a US$ 10.000 por ano | 28.783 e 32.988 certificados; mercado cheio | [Capterra](https://www.capterra.com/p/102348/isoTracker-Document-Control/), 2026-12-11 |

Os concorrentes brasileiros não vendem em espanhol, e os de língua inglesa não têm pt nem es. A lacuna de idioma e preço fixo existe; o painel mostra que ela não basta por si só. O Pix não é diferencial aqui, então não há equivalente local a buscar.

## Compradores simulados

**0 de 20 comprariam** (é teto, não previsão). Por que não: 9 por hábito (a pasta do Drive e a lista mestra em planilha "passam na auditoria", e migrar dá trabalho), 6 por desconfiança (não conhecem a empresa; temem perder os documentos) e 5 por preço (R$ 223 por mês o ano todo para usar na semana da auditoria). Objeções mais repetidas: "o auditor aceita ciência por link, sem assinatura ou login?" (cerca de 8), "preciso de não conformidades e auditoria interna no mesmo sistema" (cerca de 6) e "quero importar meus documentos do Drive". O que viraria um "não": relatório que um auditor já aceitou, teste grátis com importação, plano anual ou pago só nos meses de auditoria, e o consultor indicando.

## Riscos para as próximas etapas

Se a ideia seguir: o `/market` precisa responder se o consultor de ISO indica ferramenta de documentos e achar o auditor que aceita o relatório; o `/monetize` precisa testar o plano anual e o plano por consultor contra o preço de US$ 39.
