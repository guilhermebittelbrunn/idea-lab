---
id: documentos-da-qualidade
title: Documentos da Qualidade
status: proposed
etapa: idea
veredito: continue
data: 2026-12-11
resumo: Versão ajustada para a nova Triagem. Controle de documentos da ISO 9001 para PMEs, a US$ 39 por mês com leitores ilimitados, e o consultor de ISO que indica ganha comissão recorrente. A mudança ataca o canal, a nota mais baixa da triagem anterior.
---

# Documentos da Qualidade

> **Etapa:** Rascunhos (`/idea`), ajustado na Triagem · **Resultado:** versão `indicacao`, sem nota (a nota sai na nova triagem) · 2026-12-14
>
> Controle de documentos da ISO 9001 para PMEs, a US$ 39 por mês com leitores ilimitados, e o consultor de ISO
> que indica ganha comissão recorrente. No Brasil, sistemas completos custam R$ 283 a R$ 290 por mês, então o
> preço sozinho não diferencia.
>
> **Próximo passo:** a Triagem confere se a comissão muda a decisão de quem segue o consultor e se o consultor
> de ISO indica ferramenta aos clientes.

Versão `indicacao`, vinda do ajuste da ideia (`refine.md`). O que mudou em relação ao rascunho de 2026-12-11: o
consultor que levar uma empresa ganha comissão recorrente, a ciência de leitura não tem teto de acessos
simultâneos e o MVP ganha um link de indicação. A PME continua a pagar.

> Para o responsável pela qualidade de uma PME certificada na ISO 9001: cada procedimento com a versão vigente,
> quem aprovou e quem leu, e o relatório que o auditor pede pronto em um clique, sem pagar por usuário nem por
> módulos que a empresa não usa.

"Documentos da Qualidade" é nome de trabalho. O nome visível sai do `/brand`.

## Problema

A ISO 9001 obriga a empresa a controlar a informação documentada (cláusula 7.5): cada procedimento precisa ter
versão vigente identificada, aprovação registrada antes do uso, distribuição a quem trabalha com ele e revisão
quando muda. Na auditoria anual de manutenção, o auditor pede essas provas por amostragem.

Na PME, os documentos ficam numa pasta compartilhada e a "lista mestra" numa planilha. Versão antiga impressa
continua no chão de fábrica, a aprovação é um e-mail perdido ou uma assinatura em papel, e ninguém sabe quem
leu o procedimento novo. Na semana da auditoria, o responsável pela qualidade monta as evidências à mão. Uma não
conformidade pode atrasar ou suspender o certificado, e o certificado costuma ser exigência de contrato com
clientes grandes.

A frequência é contínua (todo procedimento novo ou alterado passa pelo ciclo) e o pico é anual, na auditoria.
Em 2026 e 2027 há um pico a mais: a transição para a ISO 9001:2026 (ver "Por que agora").

## Público

- **Quem paga:** a PME certificada ou em certificação (indústria metalmecânica, distribuição, logística,
  serviços), na pessoa do responsável pela qualidade, que costuma acumular a função com outras.
- **Quem usa sem pagar:** os funcionários, que leem o procedimento e dão ciência pelo link; os aprovadores
  (gerentes, diretoria), que aprovam com um clique.
- **Quem indica:** o consultor de ISO, que implanta e mantém o sistema em várias PMEs e precisa das mesmas
  evidências em todas.

## Mercados-alvo

Números de certificados ISO 9001 válidos em 2024 pelo ISO Survey
([infográfico da Global Standards](https://www.globalstd.com/wp-content/uploads/2025/10/Infografia-ISO-Survey-2024_EN.pdf),
consulta em 2026-12-11).

- **Português, primeiro.** Brasil com 18.536 certificados. A Qualyteam e a Qualiex vendem o sistema inteiro por
  proposta, e há sistemas com preço público (Portal ISO, Isodoc) que já cobrem documentos junto com outros
  módulos. Cobrança pela Stripe em reais. Portugal entra com o mesmo idioma; os números de lá ficam para o
  `/market`.
- **Espanhol, em seguida.** Espanha com 41.616 certificados, o sexto país do mundo, mais que o dobro do Brasil.
  ISOTools (Espanha) e Kawak (Colômbia) vendem por proposta ou a partir de cerca de US$ 220 por mês. México,
  Colômbia, Argentina (9.247) e Chile completam o idioma. A lei não muda: a norma é a mesma em todos os países.
  Muda o meio de pagamento (cartão e SEPA na Espanha, cartão e OXXO no México), o que o `/market` confere.
- **Inglês, depois.** EUA com 28.783 e Reino Unido com 32.988 certificados, mas isoTracker, 1factory, IMSXpress e
  dezenas de ferramentas já atendem esse público em inglês. Fica como expansão, não sai da lista.

## Solução

O menor produto que resolve:

- Documentos com versões; cada versão guarda quem elaborou, quem aprovou e quando entrou em vigor.
- Aprovação com um clique por aprovador, por link no e-mail.
- Distribuição por link e ciência de leitura por funcionário ("li e entendi"), sem login e sem licença por
  leitor, com o relatório de quem leu e quem falta.
- Revisão periódica agendada, com aviso ao dono do documento.
- Lista mestra gerada sozinha e relatório de evidências para a auditoria.
- Link de indicação do consultor e a lista dos clientes indicados, cada um com o estado da conta (ativa,
  cancelada) e o valor da comissão do mês. Sem teto de acessos simultâneos: 80 funcionários podem abrir o
  procedimento ao mesmo tempo.

Fica de fora: o painel do consultor com as pendências de aprovação, leitura e revisão de cada empresa (segunda
fase), não conformidades, indicadores, auditorias internas, calibração, fornecedores e riscos (os outros
módulos de um sistema de gestão da qualidade completo), edição do documento dentro do app (o arquivo continua
sendo feito no Word ou no Google Docs) e assinatura com certificado digital.

## Por que agora

A ISO 9001:2026 foi publicada em 16 de setembro de 2026, e as empresas certificadas têm três anos, até setembro
de 2029, para migrar; depois disso os certificados da versão 2015 deixam de valer
([LRQA](https://www.lrqa.com/en-us/latest-news/iso-90012026-is-live-the-transition-period-has-begun/);
[NSF](https://www.nsf.org/knowledge-library/iso-90012026-published-on-september-16-2026-what-quality-leaders-need-to-know),
consulta em 2026-12-11). Migrar quer dizer revisar o manual e os procedimentos, aprovar as versões novas e
mostrar ao auditor que as pessoas foram informadas. Os 1,47 milhão de certificados ISO 9001 válidos em 2024 vão
passar por um ciclo inteiro de revisão, aprovação e ciência até 2029, e é nesse ciclo que a planilha deixa a
empresa sem registro de quem aprovou e de quem leu.

## Diferencial

- **Contra a pasta compartilhada e a planilha (grátis):** a pasta guarda o arquivo, mas não registra quem
  aprovou cada versão, não mostra quem leu e não lembra a revisão. É exatamente o que o auditor pede. Um Google
  Forms por procedimento resolve a ciência, mas vira um formulário por documento e por versão, sem ligação com a
  lista mestra. O SharePoint tem histórico de versões e, com Power Automate, aprovação; a ciência de leitura
  exige um complemento pago, como o Read and Understood, que cobra a partir de £ 250 por mês por site
  ([Read and Understood](https://steve-dawkins-yq0b.squarespace.com/read-and-understood-site-pricing), cópia da
  página de preços, consulta em 2026-12-11).
- **Contra os sistemas completos:** eles cobram por usuário, por módulo ou com teto de usuários (o Portal ISO
  inclui 10 usuários; o 1factory exige no mínimo 10 a US$ 20 cada). A ciência de leitura de 80 funcionários do
  chão de fábrica estoura esse teto, ou fica de fora e volta para o papel. Aqui o leitor é ilimitado e não
  precisa de conta.
- **Contra o teto de acessos:** o Portal ISO inclui "10 usuários, 5 acessos simultâneos", e uma página de
  comparação diz que o limite aperta na semana da auditoria, quando todo mundo entra ao mesmo tempo
  ([Hackceleration](https://hackceleration.com/pt/labs/funcionalidades/sistema-de-gestao-da-qualidade-iso-9001),
  consulta em 2026-12-14). A fonte é um concorrente, não um cliente reclamando.
- **Para o consultor:** QMS2GO, ISO4docs e Conformio têm painel de vários clientes, só em inglês. Em pt e es, a
  oferta é a indicação com comissão: o consultor leva a empresa e recebe enquanto ela assinar.

O preço mais baixo não entra como diferencial: no Brasil, a diferença para o Portal ISO é de R$ 60 por mês, e o
Portal ISO entrega mais módulos. O que a Triagem precisa confirmar é se a ciência de leitura sem limite de
leitores e o painel do consultor pesam mais que os módulos que ficam de fora.

## Primeiros clientes

1. **Consultores de ISO como indicadores, com comissão recorrente** (hipótese de 25%, igual ao que o QMS2GO
   paga a quem indica; o percentual fecha no `/monetize`). Cada consultor mantém o sistema de várias PMEs; um
   consultor que adota traz de 5 a 20 empresas. O oHub diz listar 645 fornecedores de consultoria para
   certificação ISO no Brasil, número da própria plataforma e de várias normas
   ([oHub](https://www.ohub.com.br/empresas/consultoria-para-certificacao-iso/21), consulta em 2026-12-14), e o
   diretório da Advisera lista consultores em pt e es. Hipótese que a Triagem testa: o consultor aceita indicar
   ferramenta por comissão. Não achei programa de parceiros desse tipo no Brasil.
2. **Busca de cauda longa** em pt e es: "lista mestra de documentos modelo", "controle de documentos ISO 9001
   planilha", "control de documentos ISO 9001 plantilla", "ISO 9001 2026 transição documentos". Um modelo grátis
   da lista mestra para baixar leva ao cadastro.
3. **Loop do produto:** cada funcionário e cada aprovador que recebe o link vê o produto. Numa PME com 50
   funcionários, cada procedimento novo leva o nome do produto a 50 pessoas, e algumas trabalham ou vão
   trabalhar em outras empresas certificadas. O auditor também vê o relatório de evidências.

## Vantagem de quem faz

Nenhuma informada no pedido. Não há acesso conhecido a consultores de ISO, a uma certificadora ou a uma base de
PMEs certificadas.

## Quem já cobra

Consultas em 2026-12-11. Valores em dólar com câmbio de US$ 1 = R$ 5,71 (2026-12-09,
[brapi](https://brapi.dev/news/dolar-recua-0-28-a-r-5-709-antes-de-decisoes-do-e438a3af)).

| Produto | Mercado | Preço | Fonte |
| --- | --- | --- | --- |
| Portal ISO | Brasil | R$ 283 por mês (US$ 50), 6 módulos, até 10 usuários | [Hackceleration](https://hackceleration.com/pt/labs/funcionalidades/sistema-de-gestao-da-qualidade-iso-9001) |
| Isodoc | Brasil | R$ 290 por mês (US$ 51) | [Hackceleration](https://hackceleration.com/pt/labs/funcionalidades/sistema-de-gestao-da-qualidade-iso-9001) |
| Qualisys | Brasil | R$ 597 por mês (US$ 105) | [Hackceleration](https://hackceleration.com/pt/labs/funcionalidades/sistema-de-gestao-da-qualidade-iso-9001) |
| Qualyteam, Qualiex | Brasil | por proposta, sistema completo | [Capterra](https://www.capterra.com/p/192780/Qualyteam/), [Software Advice](https://www.softwareadvice.com/product/451427-Qualiex/) |
| Kawak | Colômbia e América Latina | cerca de US$ 220 a US$ 238 por mês | [Software Advice](https://www.softwareadvice.com/manufacturing/kawak-profile/), [SoftwareFinder](https://softwarefinder.com/hr/kawak) |
| ISOTools | Espanha | por proposta | [G2](https://www.g2.com/products/isotools/pricing) |
| isoTracker | inglês | US$ 13,40 por usuário por mês, por módulo; pacote inicial de 6 usuários a US$ 762 por ano | [Hackceleration](https://hackceleration.com/pt/labs/funcionalidades/software-iso-9001), [Capterra](https://www.capterra.com/p/102348/isoTracker-Document-Control/) |
| 1factory | inglês | US$ 20 por usuário por mês, mínimo 10, anual | [Hackceleration](https://hackceleration.com/pt/labs/funcionalidades/software-iso-9001) |
| QualityWeb 360 | inglês | a partir de US$ 65 por mês | [Software Advice](https://www.softwareadvice.com/product/461315-QUALITYWEB-360/) |
| IMSXpress | inglês | a partir de US$ 49 por mês | [Software Advice](https://www.softwareadvice.com/compliance/imsxpress-iso-9001-profile/) |

Onde não atuam: os brasileiros não vendem em espanhol; o ISOTools vende por proposta e o Kawak começa perto de
US$ 220 por mês, um preço de empresa média; os de língua inglesa não têm português nem espanhol. Nenhum dos listados cobra
por empresa com leitores ilimitados num plano de autoatendimento.

**De graça:** pasta compartilhada (Google Drive, OneDrive), a planilha "lista mestra" e um Google Forms para a
ciência. O SharePoint com Power Automate faz versão e aprovação para quem já paga o Microsoft 365, sem a ciência
de leitura.

## Monetização hipotética

- **Quem paga:** a PME, uma assinatura por empresa, com leitores e aprovadores ilimitados.
- **Quanto:** US$ 39 por mês (R$ 223). No primeiro ano, US$ 468 (R$ 2.672).
- **Por que renova:** a assinatura vale enquanto a empresa mantiver o certificado, e a auditoria de manutenção
  é anual. A transição para a versão 2026 dá motivo para entrar agora.
- **Comissão:** o consultor que indicar recebe parte da assinatura enquanto a empresa pagar (hipótese de 25%,
  cerca de US$ 9,75 por mês sobre US$ 39). Com a comissão, a receita líquida por cliente indicado no primeiro ano
  é de cerca de US$ 351 (R$ 2.004).
- **Expansão possível, sem evidência ainda:** um plano para o consultor, com várias empresas no mesmo painel.

O `/monetize` valida o preço por mercado. No Brasil, R$ 223 fica perto do Portal ISO (R$ 283), que entrega mais
módulos; na Espanha e na América Latina, o mesmo valor fica bem abaixo do Kawak.

## Avisos das lições

- **`substituto-gratis`** (as oito ideias do portfólio, e a mais parecida é `vencimentos-sst-consultor`: "a
  obrigação legal prova que o problema existe, não que alguém paga quando a planilha basta"). Esta ideia precisa
  mostrar o que a planilha não faz: aprovação registrada por versão, ciência de leitura por funcionário e aviso
  de revisão. A Triagem deve testar se o comprador simulado vê isso como diferente da pasta com Google Forms.
- **`so-preco`** (`caderneta-fiado-pix`, `orcamento-por-link`). No Brasil, Portal ISO e Isodoc cobram R$ 283 e
  R$ 290 por um sistema completo. Cobrar R$ 223 por menos não convence. O argumento tem de ser leitores
  ilimitados e o painel do consultor; se a Triagem não achar prova de que o teto de usuários incomoda, a ideia
  repete este padrão no Brasil, e a Espanha passa a ser o mercado de lançamento.
- **`sem-canal`** (`a-ideia-e-criar-uma`, `assinaturas-em-dia`, `caderneta-fiado-pix`). O consultor de ISO é o
  canal nomeado, como era o técnico de SST em `vencimentos-sst-consultor`, que acabou com 0 de 20 no painel. A
  Triagem precisa de evidência de que o consultor indica ferramenta ao cliente (um programa de parceiros de um
  concorrente, por exemplo).
- **`copia-facil`** (seis ideias). Versão, aprovação e ciência são funções simples, e qualquer concorrente
  as copia. A proteção possível está no canal dos consultores e no painel com várias empresas.

## Perguntas em aberto

Nenhuma para quem acompanha. O nome de trabalho fica até o `/brand`, e o público está definido no pedido: a PME
paga, o consultor indica.
