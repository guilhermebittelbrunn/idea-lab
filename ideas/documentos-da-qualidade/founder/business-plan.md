# Documentos da Qualidade (nome de trabalho) · Business plan

**Verdict: Not yet**

- ✓ Each empresa-mês earns $20.56 before fixed costs (65% contribution).
- ✓ Year 1 operating profit: $1,009.
- ✗ 0 of 100 simulated buyers buy (0%, the bar is 25%).

| key number | |
| --- | ---: |
| Price | $31.61 a empresa-mês |
| Profit margin at plan | 61% per empresa-mês |
| Break-even | 2 empresa-mêss a day |
| Year 1 operating profit | $1,009 |
| Startup spend | $412 |
| Cash needed before it pays for itself | $453 |
| Startup money earned back | month 10 |
| Buyer panel | 0 buy · 100 pass |

## The idea

- What it is: assinatura web só para o controle de documentos da ISO 9001 (cláusula 7.5): versão vigente, aprovação por link, ciência de leitura por funcionário sem teto de acessos simultâneos, revisão agendada, lista mestra e relatório de evidências para a auditoria.
- Who it is for: o responsável pela qualidade de uma PME certificada ou em certificação na ISO 9001 (indústria, distribuição, logística, serviços), que costuma acumular a função. O consultor de ISO que mantém várias PMEs indica a ferramenta e ganha comissão recorrente por cada empresa que assinar.
- What it sells, at what price: assinatura por empresa a US$ 39 por mês (R$ 223), com leitores e aprovadores ilimitados e sem login para ler; US$ 468 no primeiro ano. Concorrentes: Portal ISO R$ 283 por mês (6 módulos, 10 usuários e 5 acessos simultâneos), Isodoc R$ 290, Kawak cerca de US$ 220, isoTracker US$ 13,40 por usuário por módulo, 1factory US$ 20 por usuário (mínimo 10), QuicklyDoc (leitores ilimitados) US$ 10.000 por ano.
- Where and how: online, em pt primeiro, depois es e en. Chega por consultores de ISO que indicam com comissão recorrente (hipótese de 25%, o que o QMS2GO paga), pela busca de cauda longa ("lista mestra de documentos modelo", "control de documentos ISO 9001 plantilla") e pelo loop do link enviado a funcionários e aprovadores.
- Budget and constraints: MVP em até 3 semanas sobre o core (documentos e versões, aprovação, ciência de leitura, revisão agendada, link de indicação do consultor). Fora do MVP: painel do consultor com várias empresas, não conformidades, indicadores, auditorias internas, editor de documento, assinatura digital com certificado. Sem acesso conhecido a consultores de ISO nem a certificadoras. Contexto: ISO 9001:2026 publicada em 16/09/2026, transição de três anos.

## Summary

Versiona é o controle de documentos da ISO 9001 para a pequena e média empresa: cada procedimento com a versão
vigente, quem aprovou e quem leu, e o relatório para o auditor pronto em um clique. O lançamento é na Espanha, a
€ 29 por mês ou € 290 por ano por empresa, com leitores ilimitados, e o consultor de ISO que indica recebe 25% enquanto
a empresa pagar.

### Veredito do plano: Not yet

O `compile.py` dá "Not yet" por um único número: 0 de 100 compradores simulados comprariam, contra um mínimo de 25%.
Os outros dois números passam:

- **Margem por empresa e mês:** US$ 20,56 (65%), já com a comissão do consultor em todas as vendas (`cfo.md`).
- **Ponto de equilíbrio:** 2 empresas pagantes cobrem US$ 41 fixos por mês, Vercel Pro incluída.
- **Ano 1:** lucro operacional de US$ 1.009 sobre US$ 2.308 de receita, com uma rampa de 1 a 14 empresas que é chute.

O painel é de compradores simulados e os números são projeções. Cliente e orçamento reais é que confirmam. Nada
aqui é conselho financeiro, jurídico ou tributário.

### Onde o painel e o conselho concordam

Os dois apontam as mesmas duas dúvidas: se o auditor aceita a ciência por link e o relatório (63 de 100 citam), e se
um consultor indica a ferramenta por cerca de US$ 7,90 por mês por empresa. Os três membros do conselho investiriam
com condições, e a condição comum é ter de 3 a 5 consultores reais aceitando antes de construir. Onde discordam: o
conselho vê o preço baixo como problema de oferta, e o painel espanhol acha € 29 aceitável (faixa de € 9,91 a
€ 39,97).

### Maior risco

Ninguém comprar porque a planilha "já passa" na auditoria. O que fazer: antes da primeira linha de código, mostrar a
prévia do relatório a um auditor e a três consultores na Espanha e só seguir se pelo menos um consultor aceitar
indicar.

### O que precisa para começar

US$ 453 de caixa até o produto se pagar, quase tudo a revisão jurídica dos termos, do contrato de tratamento de dados
e do contrato de parceria (`cfo.md`). O MVP leva 14,5 dias pela conta do core (`screens-review.md`).

### O que fazer nesta semana

Mandar a prévia do relatório e o link do programa de parceiros a cinco consultores da rede da LRQA e do diretório da
Advisera na Espanha, e anotar quantos respondem.

## What the board said

**Voto:** 3 fund if (investiriam com condições), 0 fund, 0 pass. Média 4,3 de 10 (Offers 4, Monopoly 4, Product 5).

### Riscos levantados por mais de um membro

1. **Substituto grátis.** A pasta no Drive, a planilha e o Google Forms custam zero; o preço de US$ 39 não é oferta (Offers, Monopoly, Product).
2. **Canal do consultor sem prova.** A comissão de 25% sobre US$ 39 rende cerca de US$ 10 por mês por empresa, a hipótese vem do QMS2GO (ticket US$ 490 a 1.990) e não há consultor conhecido (Offers, Monopoly, Product).
3. **Relatório de evidências nunca visto por um auditor** (os três).

### Condições (lista para as etapas seguintes)

- [ ] 3 a 5 consultores reais aceitam indicar com a comissão proposta, antes de construir (`/market`, `/monetize`).
- [ ] Pelo menos 5 compradores reais pagam ou pré-pagam; 0 de 20 na simulação anterior só se reverte com dado real (`/market`).
- [ ] Um auditor ou responsável de qualidade valida o formato do relatório de evidências (`/market`).
- [ ] Oferta empacotada "pronta para a auditoria" (modelo, importação, relatório) e garantia ligada ao primeiro ciclo (`/monetize`).
- [ ] Teste de preço em dois níveis (US$ 39 e US$ 79) e da comissão (`/monetize`).
- [ ] Primeiro uso em menos de 10 minutos, com importação e lista mestra pronta (`/screens`).
- [ ] Uma razão de uso entre auditorias, como lembrete de revisão e pendências de ciência (`/screens`).
- [ ] Escopo congelado na cláusula 7.5 até um cliente pagar.

### A versão mais forte que o conselho enxerga

Um pacote "pronto para a auditoria" vendido a PMEs que seguem o consultor, com o consultor como vendedor e o relatório validado por um auditor. O conselho vê o canal e a prova de aceitação como as duas coisas que a ideia ainda não tem; sem elas, é preço contra planilha grátis. Os membros divergem em um ponto: o Product vê o consultor sem painel como falha do produto, o Monopoly vê o problema na falta de ativo acumulado, e o Offers na falta de garantia.

## The competition

Consulta em 2026-12-11, atualizada em 2026-12-14 para a versão `indicacao`. A tabela completa está em `competitors.csv`. Preços de diretórios de software (Capterra, Software Advice, Hackceleration) e das páginas dos fornecedores; podem estar defasados.

### Quem cobra, do mais direto ao menos

| Produto | Mercado | Preço | Observação |
| --- | --- | --- | --- |
| Portal ISO | Brasil, pt | R$ 283 por mês (US$ 50) | 6 módulos, até 10 usuários |
| Isodoc | Brasil, pt | R$ 290 por mês (US$ 51) | gestão documental por lista mestra |
| Docnix | Brasil, pt | a partir de R$ 500 por mês | só documentos |
| Qualisys | Brasil, pt | R$ 597 por mês (US$ 105) | |
| Qualyteam, Qualiex | Brasil, pt | por proposta | sistema completo, com consultoria |
| Kawak, Isolución | América Latina, es | a partir de US$ 238 e US$ 280 por mês | por módulo |
| ISOTools, Pensemos | Espanha e Colômbia, es | por proposta | |
| isoTracker | inglês | US$ 13,40 por usuário por mês | 4,6 de 5 em 16 avaliações |
| QuicklyDoc | inglês | US$ 10.000 por ano (Starter) | **usuários ilimitados**; confirmação de leitura no plano Team |
| QMS2GO | inglês | US$ 490 a US$ 1.990 por mês | edição para consultores e 25% recorrente a quem indica |
| ISO4docs | inglês | não achei | feito para quem gerencia vários clientes |

Câmbio de US$ 1 = R$ 5,71 (2026-12-09, brapi, citado no `idea.md`).

Faixa para o item mais parecido (só documentos, pt): R$ 283 a R$ 500 por mês. A ideia cobra R$ 223, 21% abaixo do Portal ISO.

### O que o `idea.md` afirmava e a pesquisa corrigiu

- "Nenhum cobra por empresa com leitores ilimitados." O **QuicklyDoc** cobra por empresa com usuários ilimitados, mas a US$ 10.000 por ano na página dele. Não atende em pt nem es. Ele prova que o modelo existe e que o preço de US$ 39 não tem concorrente direto, mas também que um concorrente sabe fazer isso.
- "Não aparece painel com várias empresas." Aparece: **QMS2GO** (edição para consultores, painéis agregados), **ISO4docs** e **Conformio** da Advisera (para ISO 27001). Todos em inglês, nenhum em pt ou es.
- Consultor como canal: a Advisera mantém programa e diretório gratuito de consultores, em pt e es, e o QMS2GO paga 25% recorrente. Isso mostra que fornecedores veem o consultor como canal. Não mostra que o consultor indica ferramenta de controle de documentos: não achei isso em nenhuma fonte.

### Reclamações dos clientes

Sem volume público. Nas buscas no Reclame Aqui e nas avaliações do Capterra não apareceu reclamação sobre teto de usuários ou cobrança por leitor dos sistemas brasileiros. O isoTracker tem 16 avaliações, nenhuma sobre preço por usuário nos trechos lidos. Tema fraco, sem contagem.

### Mapa

Eixos: preço fixo por empresa e idioma local.

- Preço fixo baixo e pt ou es: ninguém (a ideia).
- Preço fixo alto e en: QuicklyDoc.
- Por usuário ou por módulo, pt: Portal ISO, Isodoc, Qualisys, Docnix.
- Por proposta, pt ou es: Qualyteam, Qualiex, ISOTools, Pensemos.
- Por módulo em dólar, es: Kawak, Isolución.

### A lacuna

Existe uma casa vazia: autoatendimento, preço fixo, pt e es, só documentos. Pelo que o painel disse, ela não está vazia por esquecimento: os compradores simulados dizem que a pasta e a planilha cobrem o que o auditor pede (veja o `triage.md`).

### Quem copia mais rápido

Portal ISO ou Isodoc lançando um plano só de documentos; o QuicklyDoc traduzindo e cortando o preço. Versão, aprovação e ciência são funções simples. Nada no produto se acumula com o uso, exceto o histórico de aprovações da empresa.

### Atualização de 2026-12-14 (versão com comissão ao consultor)

- **Teto de acessos no Portal ISO:** o Pacote Básico traz "10 usuários, 5 acessos simultâneos" e a Hack'celeration diz que o limite aperta na semana da auditoria ([Hackceleration](https://hackceleration.com/pt/labs/funcionalidades/sistema-de-gestao-da-qualidade-iso-9001), 2026-12-14). Quem diz é um concorrente; não achei reclamação de cliente.
- **Quem paga comissão a consultor:** QMS2GO (participação recorrente enquanto o cliente indicado ficar ativo, com painéis de vários clientes, [QMS2GO](https://qms2go.com/partners)) e MyActiv (nível de revendedor para consultores de ISO, [MyActiv](https://myactiv.co.uk/?p=273)). Os dois só em inglês. Nenhum programa assim no Brasil nas buscas, em nenhum dos sistemas brasileiros listados acima.
- **Onde achar o consultor no Brasil:** o oHub diz listar 645 consultorias para certificação ISO (número da plataforma, de várias normas) e o diretório da Advisera lista poucos consultores brasileiros ([oHub](https://www.ohub.com.br/empresas/consultoria-para-certificacao-iso/21), [Advisera](https://marketplace.advisera.com/brazil), 2026-12-14).
- Reclamação sobre teto de usuários no Reclame Aqui: a página que parecia tratar do caso (BSoft Sistemas, 10 usuários cadastrados e 5 acessos simultâneos) não abriu (HTTP 403) e é de outro produto; não conta como evidência.

## The buyer panel

**0 buy · 100 pass** (0% buy) out of 100 simulated buyers. Seed 516080, so the same cards can be dealt again.

These are simulated buyers, not customers. Use this to find objections and weak spots, then confirm the big ones with real people before you spend.

### By segment

| group | buyers | buy rate |
| --- | ---: | ---: |
| Brasil: gerente administrativo que também cuida da qualidade | 15 | 0% |
| Espanha: responsable de calidad en pyme industrial | 22 | 0% |
| Brasil: analista ou coordenador de qualidade em indústria | 23 | 0% |
| Espanha: gerente o administrativo que también lleva la calidad | 15 | 0% |
| Brasil: dono ou diretor de PME de serviços ou logística | 13 | 0% |
| Espanha: dueño o director de pyme de servicios o logística | 12 | 0% |

### By buying behaviour

| group | buyers | buy rate |
| --- | ---: | ---: |
| Planilheiro | 25 | 0% |
| Pesquisa preço | 15 | 0% |
| Segue o consultor | 20 | 0% |
| Desconfia de produto novo | 15 | 0% |
| Sem tempo | 13 | 0% |
| Já usa sistema completo | 12 | 0% |

### By income

| group | buyers | buy rate |
| --- | ---: | ---: |
| under $14,000 | 33 | 0% |
| $21,000 and up | 34 | 0% |
| $14,000 to $21,000 | 33 | 0% |

### Why they pass

| reason | buyers | in their words |
| --- | ---: | --- |
| trust | 38 | "Não compro de um sistema que não conheço, ainda mais com o consultor ganhando comissão para me indicar. Antes de pagar, quero saber quem é a empresa por trás e se o certificador aceita esse registro eletrônico como evidência." (P004) · "Ahora mismo no la compraría. Antes de pagar nada necesito que mi consultor confirme que el auditor acepta los informes de esta herramienta, y que la indique él, no un anuncio." (P006) |
| habit | 36 | "Minha lista mestra está no Excel e as pastas no Drive, e o auditor não reclamou. Só mudo de ferramenta se ele reclamar, e pagar R$ 223 por mês por algo que eu já faço não resolve nenhum problema que eu tenho hoje." (P001) · "Já guardo os procedimentos no Drive e a lista mestra na planilha, e o meu consultor de ISO costuma cuidar disso. Não vejo o que este sistema resolve que eu não resolva já sem gastar mais." (P002) |
| need | 17 | "Eu já pago um sistema de qualidade e o meu problema não é só o controle de documentos: preciso de não conformidades e auditoria interna no mesmo lugar. Se eu trocar por uma ferramenta que só faz documentos, vou ter dois sistemas para o mesmo trabalho." (P008) · "Eu já guardo os procedimentos no Drive e a lista mestra na planilha, e funciona para a auditoria. Não vejo o que um sistema pago resolve que isso não resolva, e R$ 223 por mês é dinheiro que não sai da minha conta sem uma dor clara." (P013) |
| price | 7 | "Eu já controlo os procedimentos numa planilha e no Google Forms, e isso é de graça. Pagar R$ 223 por mês por uma coisa que eu faço hoje sem custo não faz sentido para o meu orçamento de analista." (P029) · "Já tenho a planilha e o Google Forms, e eles resolvem de graça. Só uso a ferramenta na semana da auditoria, então pagar R$ 223 por mês todo mês não se justifica para mim." (P032) |
| timing | 2 | "Uso a ferramenta uma semana por ano, na auditoria. Pagar todo mês o ano inteiro por isso não faz sentido para o meu orçamento, que é apertado." (P048) · "Eu só abro a ferramenta na semana da auditoria, que é uma vez por ano. Pagar € 36 por mês para usar isso uma semana por ano não faz sentido para mim, e a minha empresa também não tem orçamento sobrando para isso agora." (P050) |

### Why they buy

| reason | buyers | in their words |
| --- | ---: | --- |

### What would flip a no

- Se o auditor apontar falta de controle de versão ou de evidência de leitura e a planilha não der conta, eu olho de novo. Se o próprio consultor exigir a ferramenta, também.
- Uma lista clara dos módulos com preço fechado e um período de teste em que eu importe os meus próprios procedimentos e veja a lista mestra e o relatório de auditoria saírem certos.
- Se o próprio consultor me pedisse para trocar e a empresa bancasse o custo mensal.
- Uma confirmação por escrito da certificadora de que aceita os registros, mais a identificação da empresa (CNPJ e clientes de referência).
- Se a auditoria de certificação ou renovação estiver perto e o consultor não conseguir entregar a lista mestra e as evidências de leitura a tempo.
- Que mi consultor me confirme por escrito que el certificador acepta los registros de esta herramienta y que el precio no sube por su comisión.
- Que el auditor o la certificadora confirmen por escrito que aceptan el registro y los informes, y que pueda ver la empresa detrás con referencias de otras PYMEs certificadas.
- Ter não conformidades e auditoria interna no mesmo sistema, com preço por empresa que seja menor do que o que eu pago hoje.
- Ver o auditor da certificadora aceitar os registros desse sistema numa auditoria de verdade, e um preço anual ou por uso que faça sentido para quem audita só uma vez por ano.
- Que el certificador o el auditor confirme por escrito que acepta el registro, y que la empresa tenga nombre y trayectoria conocida.
- Um período de teste com a minha própria lista de documentos da ISO 9001, sem cartão, e a confirmação de que o consultor não ganha nada que saia do meu bolso.
- Se o auditor da certificadora exigir um sistema de controle de documentos ou se a empresa me der verba para isso, e se a ferramenta importar a minha lista mestra do Excel sem retrabalho.

100 buyers gave all four price answers. Run founder-pricing's van_westendorp.py on the answers folder.

## The offer

Montada a partir das objeções do painel completo (`panel/results.md`, 100 compradores) e do modelo recomendado
(assinatura por empresa, mensal ou anual).

### Problemas no caminho da compra e o que a oferta faz com cada um

| Problema do comprador | Quantos no painel | O que entra na oferta |
| --- | --- | --- |
| Não sei se o auditor aceita o registro de leitura por link | 63 de 100 | Garantia: se o auditor registrar não conformidade no controle de documentos por causa do registro do produto, a empresa recebe de volta o que pagou nos últimos 3 meses. Modelo do relatório de evidências na página de preços, para o responsável mostrar ao auditor antes de assinar. |
| A planilha e o Drive já resolvem | 53 de 100 | Teste grátis de 30 dias que começa importando a planilha da lista mestra, para a pessoa ver os próprios documentos com versão, aprovador e leitura. |
| Medo de perder os documentos e trabalho de migrar | 23 e 31 de 100 | Exportação completa (arquivos, versões e registros de leitura) a qualquer momento, inclusive depois de cancelar: a conta fica em modo arquivo, só leitura, por 12 meses sem custo. Dados da Espanha guardados na UE. |
| Pagar o ano inteiro por algo que só abro na auditoria | 20 de 100 | Plano mensal sem fidelidade. O anual sai com dois meses de desconto para quem já decidiu. |
| O consultor ganha comissão, a indicação não é neutra | 27 de 100 | A comissão aparece na página de preços. O consultor pode trocá-la por 20% de desconto para o cliente. |
| Preciso de não conformidades no mesmo sistema | 28 de 100 | Fica de fora do MVP; a página diz isso. Esse grupo não é o alvo. |

### Planos

| Plano | Preço na Espanha | Preço no Brasil | O que inclui |
| --- | --- | --- | --- |
| Teste | grátis por 30 dias | grátis por 30 dias | Tudo do plano Empresa, com importação da lista mestra |
| Empresa | € 29 por mês ou € 290 por ano | R$ 149 por mês ou R$ 1.490 por ano | Documentos e versões ilimitados, leitores e aprovadores ilimitados, até 3 editores, revisão agendada, relatório de evidências, 10 GB de arquivos |
| Arquivo | grátis, por 12 meses depois do cancelamento | grátis | Só leitura e exportação |
| Parceiro (consultor) | grátis | grátis | Link de indicação, lista das empresas indicadas e comissão de 25% enquanto a empresa pagar, ou 20% de desconto para o cliente |

### O que não entra

Painel do consultor com as pendências de cada empresa, mais de 3 editores, mais de uma planta. Ficam para a
expansão (`pricing.md`).

## The numbers

### Nota do CFO

Unidade: uma empresa paga por um mês. O script mede volume "por dia"; aqui `days_per_month` é 1, então onde o relatório diz "a day" leia "empresas pagantes no mês".

- **Margem:** cada empresa deixa US$ 20,56 por mês (65%) depois da comissão de 25% ao consultor, da Stripe, do Resend e do Firebase. A comissão é a maior linha de custo (US$ 7,90), e a conta supõe que toda empresa chega por indicação. Sem comissão, a margem por empresa passa de US$ 28.
- **Ponto de equilíbrio:** 2 empresas pagantes cobrem os US$ 41 fixos (Vercel Pro, Resend Pro e domínio).
- **Linha a vigiar:** o preço. Com preço 10% menor, o lucro do ano 1 cai de US$ 1.009 para US$ 778; com volume 20% menor, para US$ 709.
- **Caixa:** US$ 453 antes de se pagar, quase tudo a revisão jurídica dos termos, do DPA e do contrato de parceria. Volta no mês 10.
- **Três formas de melhorar:** (1) uma conta da Stripe na UE tira cerca de US$ 2 de taxa por empresa e abre o débito SEPA; (2) o plano anual de € 290 adianta 10 meses de caixa e tira o risco de cancelamento depois da auditoria; (3) pagar a comissão só nos primeiros 12 meses de cada empresa, e não para sempre, devolve US$ 7,90 por mês a partir do segundo ano.
- **Rampa:** 1 a 14 empresas em 12 meses. É chute conservador: no painel de 100, ninguém comprou, e o canal do consultor não tem prova.

Brasil em `cfo-br.md`: R$ 149 (US$ 26,09), US$ 17,95 por empresa (69%), equilíbrio em 3 empresas, ano 1 de US$ 406 com rampa mais lenta, e o gasto inicial não volta no ano 1.

Os números são simulações com custos públicos e estimativas marcadas (fontes em `cfo-sources.md`). Um contador deve conferir impostos (IVA na Espanha, ISS e PIS/COFINS no Brasil) e a conta da Stripe antes de qualquer cobrança.


Every number below comes from the input file. Nothing is looked up or guessed.

### One empresa-mês

| line | per empresa-mês |
| --- | ---: |
| Price | $31.61 |
| Comissão de 25% ao consultor que indicou (conservador: toda empresa indicada) | -$7.90 |
| Stripe, cartão europeu cobrado de conta brasileira (estimativa: 3,99% + 2% internacional + 2% conversão + R$ 0,39) | -$2.60 |
| Stripe Billing (0,7% do valor cobrado) | -$0.22 |
| Resend, ~200 e-mails por empresa e mês a US$ 0,90 por mil | -$0.18 |
| Firebase Blaze, Firestore e Storage de ~2 GB de documentos (estimativa) | -$0.15 |
| **Contribution** (what each empresa-mês leaves to pay the fixed costs) | **$20.56** (65%) |

### The margin that matters

Fixed costs: $41 a month (Vercel Pro $20, Resend Pro (50 mil e-mails) $20, Domínio .com (US$ 12 por ano) $1).

- **Break-even: 2 empresa-mêss a day.** Below that you lose money every month.
- **Profit margin at your plan** (30 a day): **61%** of every sale, after every cost.

### Year 1, month by month

| month | empresa-mêss a day | revenue | profit | cumulative (after $412 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 1 | $32 | -$20 | -$432 |
| 2 | 1 | $32 | -$20 | -$453 |
| 3 | 2 | $63 | $0 | -$453 |
| 4 | 3 | $95 | $21 | -$432 |
| 5 | 4 | $126 | $41 | -$391 |
| 6 | 5 | $158 | $62 | -$329 |
| 7 | 6 | $190 | $82 | -$247 |
| 8 | 7 | $221 | $103 | -$144 |
| 9 | 8 | $253 | $123 | -$20 |
| 10 | 10 | $316 | $165 | $144 |
| 11 | 12 | $379 | $206 | $350 |
| 12 | 14 | $443 | $247 | $597 |

- **Year 1 operating profit: $1,009** on $2,308 of revenue.
- After the $412 startup spend: $597.
- Startup money earned back: month 10.
- Cash you need before it pays for itself: **$453**.

### What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 61% | 2 | $1,009 |
| Price -10% | 56% | 3 | $778 |
| Volume -20% | 60% | 2 | $709 |
| Unit costs +15% | 55% | 3 | $888 |

No red flags in these numbers. They are only as good as the inputs: check every cost against a real quote.

## Marketing

Resumo para a etapa de SEO; o plano completo está em `../seo.md`.

### Posicionamento recomendado

Para el responsable de calidad de una pyme con ISO 9001 que controla los procedimientos en carpetas y hojas de
cálculo, Documentos de Calidad es el control de documentos que guarda quién aprobó cada versión y quién la leyó, a
precio fijo y con lectores ilimitados, a diferencia de los sistemas de calidad completos que cobran por módulo.

Apoio do painel: a objeção "a planilha já resolve" aparece em 53 de 100 respostas, e a dúvida de o auditor aceitar
o registro em 63 (`panel/results.md`). A frase responde à primeira e não promete a segunda.

### Canais

1. **Busca de cauda longa em espanhol**, com o modelo grátis da lista mestra como porta.
2. **Consultores de ISO**, por mensagem direta com o link de indicação (hipótese, sem consultor consultado).
3. **LinkedIn em espanhol**, com o tema da transição para a ISO 9001:2026.

Fora: anúncio pago (CAC máximo de US$ 82 não sustenta teste sem conversão conhecida) e feiras.

### Números a vigiar por semana

- Downloads do modelo grátis por visitante da página.
- Testes de 30 dias começados e quantos importam a lista mestra.
- Consultores que abrem o link de indicação e quantas empresas trazem.

Mude algo se, depois de 4 semanas, o modelo tiver menos de 20 downloads ou nenhum consultor tiver respondido.

### CAC máximo

US$ 82 na Espanha e US$ 72 no Brasil: um terço da margem de 12 meses (`numbers.json`: US$ 20,56 por mês).
Detalhe em `../seo.md`.

## Not done yet

- Pricing: run /founder-pricing
- Brand: run /founder-brand
- Operations: run /founder-ops
- Launch plan: run /founder-launch

_The panel is simulated buyers and the numbers are projections from your inputs. Confirm demand with real customers and costs with real quotes before you spend. Not financial, legal or tax advice._
