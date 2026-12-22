---
id: guarda-em-dia
title: Guarda em Dia
status: proposed
etapa: idea
veredito: continue
data: 2026-12-10
resumo: "App de coparentalidade para pais separados (calendário com trocas, despesas com comprovante e saldo, recados que ninguém apaga, relatório em PDF), lançado em espanhol. Risco principal: o OurFamilyWizard ganhou app em espanhol em fevereiro de 2026."
---

# Guarda em Dia

> **Etapa:** Rascunhos (`/idea`) · **Veredito:** continue · 2026-12-10
>
> App de coparentalidade para pais separados (calendário com trocas, despesas com comprovante e saldo, recados
> que ninguém apaga, relatório em PDF), lançado em espanhol. Risco principal: o OurFamilyWizard ganhou app em
> espanhol em fevereiro de 2026.
>
> **Próximo passo:** a Triagem confere se o produto faz algo que o OurFamilyWizard em espanhol, o AppClose grátis
> e o app do TJPR não fazem, e se o canal dos mediadores existe de fato na Espanha e no México.

> Para pais separados com guarda compartilhada que discutem por WhatsApp: um só lugar para o calendário de
> convivência, as despesas dos filhos com comprovante e saldo, e os recados, com um relatório datado que o
> advogado ou o mediador consegue ler.

"Guarda em Dia" é nome de trabalho. O nome visível sai do `/brand`, que precisa achar um nome que funcione em
espanhol e inglês, já que o lançamento proposto não é em português.

## Problema

Depois da separação, os pais com guarda compartilhada precisam combinar, toda semana, de quem é cada dia, quem
leva ao médico, quem paga a excursão da escola. Quando há conflito, essa conversa acontece no WhatsApp: mensagens
são apagadas, áudios viram briga e ninguém lembra quem pagou o quê.

A despesa extraordinária (escola, médico, material, atividade) é o assunto que mais gera discussão. A divisão
costuma seguir a proporção fixada no acordo ou na sentença, e o reembolso depende de uma foto de recibo perdida
no celular ([Serasa](https://www.serasa.com.br/blog/despesas-filhos-pais-separados/), consultado em 2026-12-10).
Troca de fim de semana combinada por mensagem vira "eu nunca concordei com isso" meses depois.

O custo aparece de três jeitos: dinheiro que um dos pais adianta e não recebe, horas de advogado gastas para
reconstruir o que aconteceu, e uma audiência em que cada lado chega com prints soltos que o outro contesta. O
problema se repete por anos, enquanto os filhos forem menores.

## Público

Pais e mães separados com guarda compartilhada e filhos menores, com conflito suficiente para que um registro
organizado faça diferença: os que já discutem dinheiro e troca de dias, ou que estão num processo ou numa
mediação. Pais que se entendem bem também usam um calendário compartilhado, mas tendem a ficar no Google Agenda
grátis.

Quem paga é cada pai ou mãe, por assinatura própria, ou um deles pelos dois. Quem indica são o advogado de
família e o mediador: eles não pagam, mas ganham um registro que poupa horas de trabalho e podem recomendar a
ferramenta no acordo de convivência.

## Mercados-alvo

O pedido inverte a ordem padrão da política e explica por quê: espanhol primeiro, inglês depois, português por
último.

- **Espanhol (lançamento): Espanha, México, Colômbia, Argentina e Chile.** Na Espanha, a guarda compartilhada
  chegou a 50,8% dos divórcios com filhos em 2025 ([El Debate sobre a estatística do INE](https://www.eldebate.com/sociedad/20260723/divorcios-bajan-27-2025-custodia-compartida-supera-primera-vez-50-casos-hijos_442887.html),
  julho de 2026) e a 49,7% em 2024, com 82.991 divórcios naquele ano ([INE](https://ine.es/dyngs/Prensa/es/ENSD2024.htm)).
  A lei espanhola já usa o termo "gastos extraordinarios", o que facilita a busca. O reembolso entre os pais sai
  por Bizum na Espanha e por SPEI no México; o app só registra o pagamento, não o processa. Concorrentes locais:
  [Family Bridge](https://apps.apple.com/ar/app/family-bridge-coparentalidad/id6751374426), 2ForKids e NIDDO
  ([Merca2, fevereiro de 2026](https://www.merca2.es/2026/02/19/familias-app-nido-2353361/)). E o OurFamilyWizard
  lançou o app em espanhol em fevereiro de 2026 ([Newswire](https://www.newswire.com/news/ourfamilywizard-expands-access-to-spanish-language-co-parenting-tools-22726449)),
  o que enfraquece o argumento do pedido de que ele é "pensado para os EUA" (veja "Avisos das lições").
- **Inglês (segundo passo): EUA, Reino Unido, Canadá e Austrália.** É o mercado com mais disposição a pagar
  comprovada: o OurFamilyWizard cobra de US$ 99 a US$ 199 por pai por ano e tem 4,5 estrelas em 30,2 mil
  avaliações na App Store, com uso muitas vezes determinado pelo juiz ([App Store](https://apps.apple.com/us/app/id497405393);
  [The Pricer](https://www.thepricer.org/how-much-does-ourfamilywizard-cost/)). Também é o mais cheio:
  TalkingParents, Custody X Change e o AppClose, que é grátis.
- **Português (expansão): Brasil e Portugal.** No Brasil, o TJPR oferece de graça o app Guarda no Celular
  ([Tribuna PR](https://www.tribunapr.com.br/noticias/parana/tjpr-aplicativo-guarda-no-celular-pais-filhos/)) e
  há apps como Compartilhando a Guarda e 2ForKids ([Migalhas](https://www.migalhas.com.br/depeso/449526/coordenacao-parental-digital-a-tecnologia-contra-o-conflito)).
  O português fica para depois de medir o efeito do app grátis do tribunal. Portugal não foi olhado ainda; o
  `/market` decide se entra junto com o Brasil.

## Solução

O menor produto que resolve, sem chat ao vivo:

1. Convite do outro pai ou mãe por link, com a família (filhos, proporção das despesas, regra de convivência)
   montada pelos dois.
2. Calendário de convivência com o padrão do acordo (semanas alternadas, 2-2-3, fins de semana alternados) e
   pedidos de troca de dia que o outro aceita ou recusa, com histórico.
3. Despesas com foto do comprovante, categoria (ordinária ou extraordinária), divisão pela proporção combinada e
   saldo de quem deve a quem. Cada despesa pode ser aceita ou contestada, e o reembolso feito fora do app é
   marcado como pago.
4. Mural de recados em que nada se apaga nem se edita; cada recado mostra quando foi enviado e quando foi lido.
5. Relatório em PDF por período, com data e hora de cada registro, para o advogado ou o mediador.

Fica de fora do MVP: chat em tempo real (fora do core), pagamento entre os pais pelo app (exigiria Stripe
Connect), filtro de tom das mensagens com IA, acesso próprio para advogado ou mediador, app nativo, integração
com o Google Agenda e qualquer orientação jurídica.

O app também não promete que o relatório vale como prova. Quem decide isso é o juiz de cada caso; o produto só
garante que o registro não foi alterado depois de feito.

## Por que agora

- **Espanha empurrou as famílias para a mediação.** Desde 3 de abril de 2025, a Lei Orgânica 1/2025 exige ter
  tentado um meio adequado de solução de controvérsias (MASC), como a mediação, antes da maior parte das ações
  civis, e os juízes de família de Madrid aprovaram critérios para aplicar a regra a processos de família
  ([ICAM](https://web.icam.es/los-jueces-de-familia-de-madrid-aprueban-criterios-sobre-el-requisito-de-procedibilidad-de-la-lo-1-2025/);
  [El Derecho](https://elderecho.com/los-masc-en-procedimientos-judiciales-de-familia-tras-la-entrada-en-vigor-de-la-ley-organica-1-2025-de-2-de-enero-de-medidas-en-materia-de-eficiencia-del-servicio-publico-de-justicia),
  consultados em 2026-12-10). Mais casos passam por mediador, que é justamente o parceiro que o pedido quer como
  canal. Há uma proposição de lei de setembro de 2026 para tirar parte das medidas de família dessa exigência
  ([Congreso, BOCG](https://www.congreso.es/public_oficiales/L15/CONG/BOCG/B/BOCG-15-B-362-1.PDF)); a Triagem
  confere se ela avançou.
- **A guarda compartilhada virou a regra na Espanha**, passando de metade dos divórcios com filhos em 2025 (INE,
  acima). Mais guarda compartilhada significa mais trocas de dias e mais despesas para dividir.
- **O México está migrando para o Código Nacional de Procedimientos Civiles y Familiares**, com prazo de entrada
  em vigor em todos os estados até 1º de abril de 2027 e notícia de prorrogação para 2030 ainda não confirmada
  ([Justia México](https://mexico.justia.com/federales/codigos/codigo-nacional-de-procedimientos-civiles-y-familiares/transitorios);
  [Tiempo](https://www.tiempo.com.mx/nacional/diputados-posponen-codigo-nacional-de-procedimientos-civiles-y-familiares-2030/)).
  É sinal fraco: mostra que os processos de família estão mudando, não que alguém vai pedir um app.

## Diferencial

O que o WhatsApp e o Google Agenda não fazem: guardar um registro que nenhum dos dois consegue apagar, ligar cada
despesa ao comprovante e à proporção do acordo, mostrar o saldo de quem deve a quem e transformar tudo num
relatório datado. É por isso que o OurFamilyWizard cobra até US$ 199 por pai e cresce por indicação de juízes e
advogados.

Contra o OurFamilyWizard e os outros apps pagos, o pedido apostava em idioma e preço. Com o app dele em espanhol
desde fevereiro de 2026, sobra preço, e preço sozinho não é diferencial (padrão `so-preco`). O que pode
diferenciar, e que a Triagem precisa confirmar com os concorrentes abertos:

- **Despesa pela regra local.** A separação entre gasto ordinário e extraordinário, a proporção da pensão e o
  fluxo de "aceito / contesto" seguem como a lei espanhola e a mexicana tratam o assunto, e o relatório sai no
  formato e no idioma que o mediador e o juizado de lá leem.
- **Feito para quem indica.** Um link de convite do mediador ou do advogado já cria a família com a regra de
  convivência do acordo; o profissional não precisa ensinar o app ao casal.
- **Preço local na moeda do país**, com os dois pais pagando menos que um único plano do OurFamilyWizard.

Se a Triagem achar que o OurFamilyWizard em espanhol, o Family Bridge ou o NIDDO já fazem os dois primeiros
itens, a ideia fica só com preço.

## Primeiros clientes

- **Loop do produto.** O app só funciona com os dois pais: cada cadastro manda um convite ao outro. O limite é
  que o pai que não quer registro pode recusar o convite; o loop só é forte quando um acordo ou um mediador pede
  o uso.
- **Mediadores e advogados de família na Espanha.** Com a mediação prévia exigida pela LO 1/2025, os mediadores
  recebem mais casais. Os colégios de advogados (ICAM em Madrid, ICAB em Barcelona) e os registros de mediadores
  são listas públicas para abordar. O OurFamilyWizard cresceu nos EUA com juízes e advogados recomendando o app no
  acordo, segundo o próprio pedido; a Triagem procura a fonte.
- **Busca.** Termos em espanhol como "app coparentalidad", "custodia compartida app" e "gastos extraordinarios
  hijos divorcio". O volume e quem ocupa a primeira página ficam para o `/seo`.

## Monetização hipotética

Assinatura anual por pai ou mãe: cerca de US$ 60 a 80 nos países de língua espanhola (algo como R$ 330 a R$ 440,
câmbio aproximado) e US$ 99 nos EUA, abaixo do plano básico do OurFamilyWizard. Um dos pais pode pagar pelos dois.
Como a guarda dura enquanto os filhos são menores, a assinatura tem motivo para renovar ano após ano. Com os dois
pais pagando, a família rende de US$ 120 a US$ 160 por ano em espanhol. O `/monetize` confere preço, câmbio e
se um plano grátis limitado ajuda o convite do segundo pai a virar pagamento.

## Avisos das lições

Nenhuma ideia do portfólio trata de coparentalidade. Seis padrões do [`LESSONS.md`](../LESSONS.md) aparecem aqui:

- **`substituto-gratis`** (as oito ideias mortas, por exemplo Fiado em Dia e Controle de vencimentos de NR). O
  WhatsApp e o Google Agenda são grátis, o AppClose é grátis em inglês e o app do TJPR é grátis no Brasil. A
  ideia precisa mostrar o que faz a mais: o registro que não se apaga e o saldo de despesas, que o WhatsApp não
  dá. Contra o AppClose, a Triagem confere se ele já faz isso de graça.
- **`mercado-cheio`** (Orçamento por Link, Aulas em Pacote). Em inglês há quatro concorrentes com muitas
  avaliações, e em espanhol já há OurFamilyWizard, Family Bridge, 2ForKids e NIDDO. A lição do Orçamento por Link
  vale aqui: abra o plano de cada um antes de chamar um mercado de livre.
- **`so-preco`** (Fiado em Dia, Orçamento por Link). Com o OurFamilyWizard em espanhol, "mais barato" não basta.
  A ideia precisa provar a despesa pela regra local ou o convite pelo mediador.
- **`sem-canal`** (Assinaturas em Dia, Fiado em Dia). O canal proposto é bom no papel, mas o loop depende de o
  outro pai aceitar. A Triagem precisa de um sinal de que mediadores na Espanha ou no México recomendam apps hoje.
- **`confianca`** (Leitor de Cláusulas, Cápsula do Tempo). Dados de filhos menores e de um conflito familiar vão
  para uma marca nova. O produto precisa de uma resposta pública sobre onde os dados ficam e quem pode vê-los.
- **`area-regulada`**. Dados de menores (LGPD e GDPR) e a fronteira com orientação jurídica. O produto não pode
  prometer valor de prova nem aconselhar. Se houver indicação remunerada de advogados, a Triagem confere se as
  regras dos colégios de advogados permitem.

O `ticket-baixo`, que matou cinco ideias, não deve pesar: a assinatura anual de US$ 60 a 80 por pai, por vários
anos, fica acima do corte de US$ 30 por cliente no primeiro ano.
