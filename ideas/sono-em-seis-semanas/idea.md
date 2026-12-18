---
id: sono-em-seis-semanas
title: Sono em 6 Semanas
status: proposed
etapa: idea
veredito: continue
data: 2026-12-17
resumo: "Programa de 6 semanas de hábitos de sono com diário e janela de sono ajustada toda semana, em espanhol e português. No Brasil, o Vigilantes do Sono já vende o mesmo a R$ 249 por ano, com registro na Anvisa; a lacuna confirmada é o espanhol."
---

# Sono em 6 Semanas

> **Etapa:** Rascunhos (`/idea`) · **Resultado:** Aprovada · 2026-12-17
>
> Programa de 6 semanas de hábitos de sono com diário e janela de sono ajustada toda semana, em espanhol e
> português. No Brasil, o Vigilantes do Sono já vende o mesmo a R$ 249 por ano, com registro na Anvisa; a lacuna
> confirmada é o espanhol.
>
> **Próximo passo:** a Triagem confere se um programa com restrição de sono cabe na exceção de bem-estar da
> RDC 657/2022 ou se é dispositivo médico, como o concorrente brasileiro registrou o dele, e se existe programa
> pago em espanhol.

Para o adulto que demora a dormir ou acorda de madrugada e não volta a dormir: um diário de sono de 30 segundos
por manhã e um programa de 6 semanas que ajusta a janela de sono toda semana, com uma lição curta por dia.

"Sono em 6 Semanas" é nome de trabalho. O nome visível sai do `/brand`, e precisa funcionar em espanhol também.

## Problema

Quem dorme mal há semanas tenta chá, melatonina, meditação e, no fim, remédio. As diretrizes médicas põem a
terapia cognitivo-comportamental para insônia (TCC-I) como primeira opção para insônia crônica, antes do remédio
([Infocop, guia do Consejo General de la Psicología de España, 2026-03](https://www.infocop.es/wp-content/uploads/2026/03/Guia-Practica-TCCIC.pdf),
consulta em 2026-12-17). O acesso é o gargalo: há poucos profissionais formados em TCC-I, a consulta é cara e o
programa leva de 6 a 8 semanas.

O problema é frequente. No Vigitel 2025, 31,7% dos adultos das capitais brasileiras relataram pelo menos um
sintoma de insônia e 20,2% dormiam menos de 6 horas
([IstoÉ Dinheiro](https://istoedinheiro.com.br/saiba-como-melhorar-a-qualidade-do-sono),
[Medicina S/A](https://medicinasa.com.br/mulheres-insonia-ms/), consulta em 2026-12-17). O custo é dia seguinte
pior, gasto com remédio e suplemento e, para quem chega ao remédio, o risco de dependência dos hipnóticos.

## Público

Adultos de 25 a 60 anos que dormem mal há semanas ou meses, sem apneia diagnosticada. Quem paga é a própria
pessoa.

Ficam fora do programa, pela triagem inicial, e são mandados ao médico: quem tem sinais de apneia, gestantes,
motoristas profissionais, quem trabalha em turno e quem tem bipolaridade ou epilepsia. Para essas pessoas a
restrição de sono não é indicada sem acompanhamento.

Médicos e psicólogos do sono não pagam: recebem acesso grátis para acompanhar o paciente que consentir, e são
canal. O público não tem duas leituras plausíveis; a variante "o profissional paga" fica para a Triagem testar no
eixo quem paga, já que o concorrente brasileiro tem uma plataforma para médicos.

## Mercados-alvo

- **Espanhol: Espanha, México, Colômbia, Argentina, Chile e o público hispânico dos EUA.** É onde a lacuna está
  confirmada: os programas pagos de TCC-I digital (Sleep Reset, Stellar Sleep, Sleepio) e os grátis do governo
  americano (CBT-i Coach e Insomnia Coach) só existem em inglês, e duas buscas em espanhol não acharam um programa
  pago com diário e janela de sono (consulta em 2026-12-17). Na Espanha cobra-se em euro, com cartão e Bizum; no
  México, cartão e OXXO pela Stripe. O GDPR trata dado de saúde como categoria especial na Europa.
- **Português: Brasil e Portugal.** No Brasil, o Vigilantes do Sono já vende um programa baseado em TCC com
  diário de sono a R$ 249 por ano, com teste grátis de 7 dias, e diz ter o protocolo aprovado pela Anvisa
  ([site, página de planos](https://vigilantesdosono.com/comecar/planos/), consulta em 2026-12-17). O Brasil
  deixa de ser mercado vazio: entra como mercado de concorrente que cobra, e a Triagem precisa achar o que o
  Vigilantes não faz. Portugal não aparece nas páginas do Vigilantes; o `/market` confere se ele atende lá.
- **Inglês: fora.** O pedido pede português e espanhol, e o motivo se sustenta: o mercado em inglês tem
  programas pagos premiados (Sleep Reset, Stellar Sleep, Sleepio), apps novos todo ano (Rest, Quitude) e dois
  apps grátis do governo dos EUA. O público hispânico dos EUA entra pelo espanhol.

## Solução

O menor produto que resolve, em web responsivo (o core não tem app nativo):

1. **Triagem inicial.** Questionário de contraindicações: sinais de apneia (ronco alto, pausas na respiração,
   sonolência ao dirigir), gestação, motorista profissional, trabalho em turno, bipolaridade, epilepsia. Quem
   marca algum recebe a orientação de procurar o médico e não entra na restrição de sono.
2. **Diário de sono de 30 segundos.** Toda manhã: hora de deitar, quanto demorou a dormir, despertares, hora de
   acordar e de levantar. O app calcula tempo na cama, tempo dormido e eficiência do sono. O diário é grátis.
3. **Janela de sono semanal.** Uma vez por semana, o app propõe a janela da semana seguinte a partir da média do
   diário: aumenta 15 minutos quando a eficiência passa de 85% e reduz quando fica abaixo, nunca abaixo de 5 horas.
4. **Uma lição por dia em 6 semanas.** 42 lições curtas em texto: horários fixos, cama só para dormir, o que fazer
   ao acordar de madrugada, pensamentos na hora de dormir, cafeína, álcool e telas, manutenção depois do programa.
   Conteúdo revisado por um profissional do sono.
5. **Lembrete por e-mail.** De manhã, para o diário; à noite, com a janela do dia.
6. **Link para o profissional.** Com o consentimento da pessoa, um link de leitura com o diário e a janela, para o
   médico ou psicólogo acompanhar entre consultas.

Fica de fora do MVP: app nativo e notificação push, integração com relógio e anel (Apple Health, Fitbit, Oura),
chatbot, áudio e meditação, plano para empresas e qualquer diagnóstico.

Conta do tamanho pela [`core-stack.md`](../../.claude/core-stack.md): triagem inicial como recurso com regra (1,5
dia) + diário e cálculo da eficiência (2) + janela semanal (1,5) + 42 lições como conteúdo agendado (2) +
lembrete agendado (2,5) + link de leitura para o profissional (1,5) = 11 dias, nota 3 em Tamanho do MVP. A conta
do pedido (8 dias) não tinha a triagem inicial nem o link do profissional. Sem o link do profissional, ficam 9,5
dias e nota 4, mas o canal dos profissionais perde a ferramenta. Escrever e revisar as lições em dois idiomas não
é código e fica fora da conta, mas pesa no prazo do lançamento.

## Por que agora

- **A TCC-I digital virou o padrão nos países ricos.** O SleepioRx, versão automatizada da Big Health, teve
  eficácia mantida por seis meses num ensaio publicado em 2026
  ([psiquiatria.com, 2026-02](https://psiquiatria.com/trastornos-del-sueno/dormir-mejor-sin-terapeuta-la-terapia-digital-que-combate-el-insomnio/),
  consulta em 2026-12-17), e a Sleep Foundation recomenda apps pagos de TCC-I a quem tem insônia. Nada disso
  chegou ao espanhol.
- **A Espanha publicou em 2026 uma guia prática de TCC-I** com o Consejo General de la Psicología, que chama a
  TCC-I de tratamento de primeira linha
  ([Infocop, 2026-03](https://www.infocop.es/wp-content/uploads/2026/03/Guia-Practica-TCCIC.pdf), consulta em
  2026-12-17). Os profissionais espanhóis estão sendo orientados a indicar a técnica e não têm programa digital
  em espanhol para mandar ao paciente.
- **No Brasil, o Vigitel 2025** deu número público ao problema (31,7% com sintoma de insônia), o que gera notícia
  e busca. O mesmo dado mostra que o espaço já tem um concorrente local, o Vigilantes do Sono, que existe desde
  2020.

## Diferencial

A alternativa de hoje é meditação e sons (Calm, Headspace, apps em português), chá e melatonina, um PDF de
higiene do sono ou, para quem lê inglês, os programas americanos. O que o produto faz que essas alternativas não
fazem:

- **Em espanhol, a técnica que os programas pagos americanos vendem:** diário com cálculo de eficiência e janela
  de sono ajustada toda semana. Calm e Headspace não têm diário nem janela; o CBT-i Coach grátis tem, mas só em
  inglês e pensado para quem já está em terapia.
- **Triagem inicial que tira do programa quem não pode fazer restrição de sono.** É o que separa um programa
  responsável de um artigo de blog com as mesmas regras.
- **No Brasil, contra o Vigilantes do Sono, o diferencial ainda não existe.** Ele já tem diário, programa baseado
  em TCC, plataforma para médicos e o mesmo preço (R$ 249 por ano). Preço igual ou menor não é diferencial. O que
  pode separar os dois, e que a Triagem precisa conferir nas avaliações e no app dele: programa com começo e fim
  em 6 semanas e pagamento único, em vez de assinatura anual com cobrança automática depois do teste; janela de
  sono explícita (as páginas lidas do Vigilantes não falam em restrição nem em janela); e Portugal.

## Primeiros clientes

- **Busca de cauda longa em espanhol:** "me despierto de madrugada y no puedo volver a dormir", "cómo regular el
  sueño", "diario de sueño", "restricción del sueño", "terapia para el insomnio sin pastillas". A primeira página
  tende a ser de portais de saúde e clínicas, que respondem com texto. O diário grátis com o cálculo da eficiência
  é a página que entra nessas buscas.
- **Profissionais do sono.** Psicólogos e médicos que recomendam TCC-I e não têm programa em espanhol para o
  paciente fazer entre as consultas. Recebem o link de acompanhamento grátis. A guia espanhola de 2026 é a porta
  para chegar aos psicólogos de lá.
- **Busca em português:** "acordo de madrugada e não durmo mais", "como regular o sono", "higiene do sono", com
  notícias do Vigitel como gancho. Aqui o Vigilantes do Sono disputa os mesmos termos.

## Vantagem de quem faz

Nenhuma informada no pedido: sem acesso declarado a profissionais do sono, a clínicas ou a uma comunidade de quem
dorme mal. Um psicólogo ou médico do sono que aceite revisar o conteúdo e indicar o programa seria a vantagem
mais útil, e é o que a Triagem deve procurar.

## Quem já cobra

| Produto | Preço | Onde não atua | Fonte (consulta em 2026-12-17) |
| --- | --- | --- | --- |
| Vigilantes do Sono (Brasil) | R$ 249 por ano (cerca de US$ 47), teste grátis de 7 dias; plano para médicos e para empresas | espanhol; Portugal não aparece no site | [vigilantesdosono.com/comecar/planos](https://vigilantesdosono.com/comecar/planos/); [Exame, 2021-02-25](https://exame.com/pme/startup-que-ajuda-brasileiros-a-dormir-melhor-recebe-aporte-milionario/) |
| Sleep Reset (EUA) | US$ 229,99 a 299,99 pelo programa | só inglês | [App Store](https://apps.apple.com/us/app/sleep-reset-cbt-for-insomnia/id1529321947) |
| Stellar Sleep (EUA) | cerca de US$ 60 por mês (TechCrunch, 2024); a Sleep Foundation cita cerca de US$ 63 | só inglês | [TechCrunch, 2024-02-06](https://techcrunch.com/2024/02/06/stellar-sleep-app-chronic-insomnia); [Sleep Foundation](https://sleepfoundation.org/best-sleep-app) |
| Sleepio (Big Health, Reino Unido e EUA) | grátis pelo NHS em partes do Reino Unido; versão com receita nos EUA | só inglês | [App Store](https://apps.apple.com/gb/app/sleepio/id1538191784) |

**Grátis:** o CBT-i Coach e o Insomnia Coach, do Departamento de Veteranos dos EUA, têm diário e janela de sono,
só em inglês ([VA](https://mobile.va.gov/app/cbt-i-coach); [App Store](https://apps.apple.com/cl/app/insomnia-coach/id1341944736));
guias de TCC-I em PDF em espanhol, da AASM e da guia espanhola, que explicam a técnica sem calcular nada; e os apps
de meditação e sons em português e espanhol.

O Vigilantes do Sono é o concorrente que muda a ideia. O pedido dizia que não há programa digital estruturado em
português; há, ao mesmo preço, desde 2020. A página da App Store dele não abriu (404), então o número de
avaliações e as reclamações ficam para a Triagem.

## Monetização hipotética

O diário de sono é grátis. O programa de 6 semanas é pagamento único: € 69 na Espanha (cerca de US$ 79, câmbio
aproximado do pedido), US$ 79 para o público hispânico dos EUA, um preço local no México e no resto da América
Latina que o `/monetize` define, e R$ 249 no Brasil (cerca de US$ 47, câmbio de R$ 5,30 do pedido). Depois do
programa, a manutenção (diário e revisão mensal da janela) sai por cerca de R$ 9,90 ou € 3,90 por mês.

Na régua da política, US$ 79 por cliente no primeiro ano fica na faixa de nota 3 em Potencial de receita, no
melhor mercado (Espanha ou EUA hispânico). O preço do Brasil empata com a assinatura anual do Vigilantes, o que
deixa o Brasil sem vantagem de preço. É hipótese; o `/monetize` valida.

## Avisos das lições

- **`area-regulada`** (nenhuma ideia reprovou por ele ainda): o concorrente brasileiro registrou o protocolo na
  Anvisa (o rodapé do site cita o registro 81915610002, não conferido na base da Anvisa). A RDC 657/2022 exclui
  "software para bem-estar", mas a restrição de sono é uma técnica de tratamento de insônia, e a política (seção 8)
  não aceita variante que dependa de interpretar a regra a favor. A Triagem precisa de fonte que diga de que lado
  fica um programa de hábitos com janela de sono, no Brasil, na Espanha (MDR europeu) e no México (Cofepris). Se
  for dispositivo médico, a ideia sai do core.
- **`mercado-cheio`** e a lição da Marca Vigiada (o rascunho disse que não havia concorrente e a triagem achou
  seis): o pedido dizia que não havia programa em português, e há. Antes de pontuar, a Triagem procura nas lojas
  de apps do México e da Espanha por "insomnio", "sueño" e "TCC-I", e lê as avaliações do Vigilantes.
- **`so-preco`** (Fiado em Dia, Orçamento por Link, Marca Vigiada, Obra em Fotos): no Brasil, contra o Vigilantes,
  a ideia hoje só tem pagamento único no lugar de assinatura. A diferença precisa estar no produto.
- **`substituto-gratis`** (todas as ideias do portfólio): o CBT-i Coach é grátis e completo, mas em inglês; os PDFs
  de higiene do sono são grátis em espanhol. O que o produto faz que eles não fazem é calcular e ajustar a janela
  toda semana, em espanhol, e barrar quem tem contraindicação.
- **`copia-facil`** (lição dos Certificados Verificáveis: "modelo de norma e tradução são conteúdo"): 42 lições em
  espanhol são conteúdo que o Vigilantes, o Sleep Reset ou a Big Health traduzem em semanas se o mercado
  aparecer. A Triagem conta isso no risco.
- **`confianca`** (Leitor de Cláusulas, Inventário em Ordem): dado de sono e de saúde mental é dado sensível (LGPD,
  art. 11; GDPR, art. 9). A página precisa dizer onde os dados ficam e quem vê, e o link do profissional só abre
  com consentimento.

## Perguntas em aberto

Nenhuma para quem acompanha o board. O nome visível sai do `/brand` e o público está definido no pedido. Ficam
para a Triagem: se a restrição de sono num app é bem-estar ou dispositivo médico em cada mercado; se existe
programa pago em espanhol; o que o Vigilantes do Sono não faz, pelas avaliações dele; e se um profissional do
sono aceita revisar e indicar.
