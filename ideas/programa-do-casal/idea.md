---
id: programa-do-casal
title: Programa do Casal
status: proposed
etapa: idea
veredito: continue
data: 2026-12-18
resumo: "Aprovada: programa de 8 semanas para casais em português e espanhol. O Paired cobra no Brasil (a partir de R$ 199,90 por ano) e no México sem falar nenhum dos dois idiomas e já revela as respostas juntas; a diferença é o idioma, o tema por semana e o combinado registrado."
---

# Programa do Casal

> **Etapa:** Rascunhos (`/idea`) · **Resultado:** Aprovada · 2026-12-18
>
> Programa de 8 semanas para casais em português e espanhol. O Paired cobra no Brasil (a partir de R$ 199,90 por
> ano) e no México sem falar nenhum dos dois idiomas e já revela as respostas juntas; a diferença é o idioma, o tema
> por semana e o combinado registrado.
>
> **Próximo passo:** a Triagem confere, app por app, se algum app em português ou espanhol já vende um programa
> com combinado, e se o casal brasileiro paga por isso quando o Paired e os jogos de perguntas têm plano grátis.

Para casais que moram juntos e brigam sempre pelos mesmos assuntos: um programa web de 8 semanas, um tema por
semana, com uma pergunta por dia respondida em separado e revelada quando os dois respondem, e uma conversa de 20
minutos no fim da semana que termina num combinado escrito.

"Programa do Casal" é nome de trabalho. O nome visível sai do `/brand` e precisa funcionar em português e em
espanhol.

## Problema

Casais brigam pelos mesmos assuntos (dinheiro, divisão de tarefas, a família de cada um) e só conversam a fundo
quando a briga já começou. A conversa calma, com tempo e um roteiro, quase nunca acontece, porque ninguém quer
puxar o assunto. Terapia de casal resolve, mas é cara e um dos dois costuma resistir a ir.

O custo aparece no fim da linha. Em 2023 o Brasil registrou 440.827 divórcios, o maior número desde 2009, e em
2024 foram 428.301
([IBGE, Estatísticas do Registro Civil, divulgada em 2025-12-10](https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2012-agencia-de-noticias/noticias/45423-numero-de-divorcios-cai-em-2024-apos-tres-anos-de-alta.html);
[IBDFAM](https://ibdfam.org.br/noticias/divorcios-caem-e-casamentos-sobem-em-2024-aponta-ibge), consulta em
2026-12-18). O número não mede a briga do dia a dia, que é o problema do produto; mostra que a conversa que não
aconteceu tem um preço alto para quem chega ao fim.

## Público

Casais de 25 a 45 anos, juntos há mais de 2 anos, morando juntos ou noivos. Quem paga costuma ser a pessoa mais
interessada em conversar; a assinatura vale para os dois, e o parceiro entra pelo convite sem pagar.

O público tem uma leitura só. Casal em crise aguda, com violência ou à beira da separação, não é público: o app diz
isso na entrada e indica procurar um profissional.

## Mercados-alvo

- **Português (Brasil primeiro, depois Portugal).** O Paired vende na loja brasileira por R$ 79,90 por mês e de
  R$ 199,90 a R$ 499,90 por ano, com 146 avaliações e nota 4,8, mas o app só fala inglês, francês e alemão. Uma
  das avaliações em destaque pede "Portuguese language as an option"
  ([App Store Brasil](https://apps.apple.com/br/app/id1469609343?l=pt-br), consulta em 2026-12-18). Os apps em
  português que aparecem na busca são jogos de perguntas (Casal: Perguntas & Dicas, Couples Connect) ou
  ferramentas de uma parte só do problema: o Cumbuca para conta conjunta e o Taskbuddy para tarefas. Pagamento
  por cartão e Pix pela Stripe. Portugal entra junto pelo idioma; o `/market` confere se o Paired vende lá em euro.
- **Espanhol (México e Espanha).** O Paired cobra no México de MXN 299 por mês a MXN 1.799 por ano, sem espanhol,
  e as avaliações de lá pedem "Please support Spanish"
  ([App Store México](https://apps.apple.com/mx/app/id1469609343), consulta em 2026-12-18). O Evergreen vende na
  Espanha, em euro, só em inglês, e uma avaliação reclama: "Solo está en inglés"
  ([App Store Espanha](https://apps.apple.com/es/app/id1573360122), consulta em 2026-12-18). Em espanhol existem
  jogos de perguntas com assinatura (PillowTalk a US$ 29,99 por ano, askBae, JustUs, PairTalk) e programas
  vendidos na Hotmart, como o "Pareja Imparable", de 6 sessões com reunião semanal, e o "Finanzas Cómplices"
  ([Hotmart](https://hotmart.com/es/marketplace/productos/pareja-imparable-los-habitos-que-convierten-una-relacion-en-un-equipo-que-construye-una-vida-mejor/T104850917A),
  consulta em 2026-12-18). Na Espanha, cartão e Bizum; no México, cartão e OXXO pela Stripe.
- **Inglês: expansão, fora do lançamento.** O Lasting (25 mil avaliações, nota 4,7, só inglês, de US$ 11,99 a
  US$ 89,99), o Paired e o Evergreen já atendem bem quem lê inglês
  ([Lasting na App Store](https://apps.apple.com/app/id1225049619), consulta em 2026-12-18). O idioma fica para
  depois, porque ali a ideia não tem a lacuna do idioma.

O problema é igual nos três mercados. O que muda é o concorrente: no inglês há três programas pagos, no
português e no espanhol há o Paired sem o idioma e jogos de perguntas.

## Solução

O menor produto que resolve, em web responsivo (o core não tem app nativo):

1. **Casal pareado.** Quem assina cria o espaço do casal e convida o parceiro por e-mail; o parceiro entra sem
   pagar. Usa as organizações do core, com dois membros.
2. **Programa de 8 semanas.** Um tema por semana: dinheiro, divisão de tarefas, família de cada um, intimidade,
   conflitos, planos, e duas semanas de abertura e de fechamento. Uma pergunta ou exercício curto por dia.
3. **Resposta em separado, revelada junto.** Cada um responde sem ver a resposta do outro; as duas aparecem quando
   os dois responderam.
4. **Conversa da semana e combinado.** No fim da semana, um roteiro de 20 minutos montado com as respostas dos
   dois, e um campo para registrar o que combinaram (quem faz o quê, quanto guardar, como avisar). Os combinados
   ficam numa lista que o casal revisa nas semanas seguintes.
5. **Exercícios práticos de dinheiro e de tarefas.** A lista de tarefas da casa com quem faz cada uma, e as metas
   de dinheiro do casal, como recursos do próprio programa.
6. **Lembrete por e-mail** quando a pergunta do dia sai e quando o parceiro já respondeu.

Fica de fora do MVP: app nativo e push, chat entre os dois, IA que comenta as respostas, sessões com terapeuta,
controle financeiro (saldo, contas, integração com banco) e qualquer promessa de terapia.

Conta do tamanho pela [`core-stack.md`](../../.claude/core-stack.md): casal pareado pelas organizações do core (0) +
programa, semanas e dia a dia como recurso de domínio com conteúdo agendado (2) + resposta em separado e revelação
como regra com estado (2) + conversa da semana e combinados como recurso (1,5) + lista de tarefas e metas como
recurso (1,5) + lembrete agendado (2,5) = 9,5 dias, nota 4 em Tamanho do MVP. A conta do pedido (8 dias) não tinha
os exercícios de dinheiro e de tarefas como recurso próprio. O presente (código de 8 semanas comprado por outra
pessoa) soma 1,5 dia de página de resgate e passa de 10; fica para depois do lançamento. Escrever 56 exercícios e 8
roteiros em dois idiomas não é código e fica fora da conta, mas pesa no prazo.

## Por que agora

- **O Paired cobra em reais e em pesos sem falar português nem espanhol.** As avaliações nas duas lojas pedem o
  idioma (consulta em 2026-12-18). É o sinal mais direto de que há quem pague e não é atendido.
- **Programas de casal pagos já vendem em espanhol e em português fora das lojas de apps.** Na Hotmart há
  programas com reunião semanal do casal e finanças a dois em espanhol, e cursos de dinheiro para casais em
  português ([Hotmart, "Casamento Milionário"](https://hotmart.com/pt-br/marketplace/produtos/casamentomilionario-com/P55673650C),
  consulta em 2026-12-18). Mostra que o casal paga por um método com começo e fim; o formato de curso em vídeo não
  faz o casal responder nem registrar nada.
- **Os divórcios no Brasil subiram três anos seguidos até 2023**, o maior número desde 2009 (IBGE, acima). Não
  cria o produto, mas mantém o assunto na imprensa e na busca.

## Diferencial

Hoje o casal tem três saídas em português e espanhol: um jogo de perguntas grátis, o Paired em inglês ou um curso
em vídeo. O que o produto faz que elas não fazem:

- **Contra os jogos de perguntas grátis** (Casal: Perguntas & Dicas, Couples Connect, Duet, PairTalk): o jogo traz
  pergunta solta, sem sequência e sem saída. O programa leva o assunto da semana até uma conversa com roteiro e um
  combinado escrito, que volta nas semanas seguintes.
- **Contra o Paired:** o idioma. A revelação das respostas não é diferencial, porque o Paired já faz isso ("unlock
  your partner's responses"), e ele também tem "guided journeys" no Premium, sem duração declarada nem combinado
  registrado ([App Store Brasil](https://apps.apple.com/br/app/id1469609343?l=pt-br), consulta em 2026-12-18). O
  que sobra é o combinado escrito e o programa com tema e fim, além do idioma.
- **Contra os cursos da Hotmart:** o curso explica; o programa faz os dois responderem em separado e anotarem o
  que decidiram.
- **Contra o ChatGPT:** o chatbot responde a quem pergunta, sozinho. Não faz o parceiro responder sem ver a
  resposta do outro, não marca a conversa da semana e não guarda o combinado.

## Primeiros clientes

- **Loop do produto:** quem assina convida o parceiro, que entra sem pagar e vê o produto inteiro. O loop fecha no
  casal; não chega a outros casais sozinho.
- **Busca de cauda longa em português e espanhol:** "perguntas para casal", "como conversar sobre dinheiro com o
  parceiro", "divisão de tarefas da casa casal", "preguntas para parejas", "cómo hablar de dinero en pareja". A
  página de cada tema traz a lista de perguntas da semana como amostra grátis. O `/seo` confere quem ocupa a
  primeira página.
- **Presente**, depois do lançamento: o programa como presente de noivado, de casamento ou de aniversário de
  namoro, com o Dia dos Namorados (12 de junho no Brasil) e San Valentín (14 de fevereiro) como datas de campanha.

## Vantagem de quem faz

Nenhuma informada no pedido: sem acesso declarado a terapeutas de casal, a influenciadores de relacionamento ou a
uma comunidade de casais. Um terapeuta de casal que revise o conteúdo e indique o programa seria a vantagem mais
útil, e é o que a Triagem deve procurar.

## Quem já cobra

| Produto | Preço | Onde não atua | Fonte (consulta em 2026-12-18) |
| --- | --- | --- | --- |
| Paired | Brasil: R$ 79,90 por mês, R$ 199,90 a R$ 499,90 por ano. México: MXN 299 por mês, MXN 899 a 1.799 por ano. Uma assinatura vale para os dois | português e espanhol (só inglês, francês e alemão) | [App Store Brasil](https://apps.apple.com/br/app/id1469609343?l=pt-br); [App Store México](https://apps.apple.com/mx/app/id1469609343) |
| Lasting (Talkspace) | US$ 11,99 a US$ 89,99 (Premium e Plus) | só inglês | [App Store](https://apps.apple.com/app/id1225049619); [ChoosingTherapy](https://www.choosingtherapy.com/lasting-app-review/) |
| Evergreen | € 9,99 a € 51,99 na loja da Espanha | só inglês | [App Store Espanha](https://apps.apple.com/es/app/id1573360122) |
| PillowTalk (perguntas, espanhol) | US$ 4,99 por mês, US$ 29,99 por ano | jogo de perguntas, sem programa | [App Store](https://apps.apple.com/us/app/pillowtalk-%D1%80%D0%BE%D0%B7%D0%BC%D0%BE%D0%B2%D0%B8-%D0%B4%D0%BB%D1%8F-%D0%BF%D0%B0%D1%80/id6740539774?l=es-MX) |
| Programas na Hotmart (espanhol e português) | pagamento único, preço por produto | curso em vídeo, sem resposta dos dois nem registro | [Pareja Imparable](https://hotmart.com/es/marketplace/productos/pareja-imparable-los-habitos-que-convierten-una-relacion-en-un-equipo-que-construye-una-vida-mejor/T104850917A); [Casamento Milionário](https://hotmart.com/pt-br/marketplace/produtos/casamentomilionario-com/P55673650C) |

**Grátis:** o plano grátis do Paired dá uma pergunta por dia, com revelação, em inglês. Em português e espanhol,
jogos de perguntas com plano grátis e compra no app: Casal: Perguntas & Dicas, Couples Connect, Duet, PairTalk e
Parejas: Preguntas y Relación ([busca na App Store em espanhol](https://apps.apple.com/pe/app/parejas-preguntas-y-relaci%C3%B3n/id6747509578),
consulta em 2026-12-18; os dois apps em português vêm do pedido, consultados em 2026-12-17). E o ChatGPT, que
gera perguntas para casal em qualquer idioma. Os preços do Lasting variam entre fontes: a App Store lista de
US$ 11,99 a US$ 89,99 e o ChoosingTherapy fala em US$ 29,99 por mês.

## Monetização hipotética

Assinatura para o casal, que libera os dois: R$ 24,90 por mês ou R$ 199 por ano no Brasil (cerca de US$ 37 a 39,
câmbio a conferir no `/monetize`), € 49 por ano na Espanha e um preço em pesos no México, abaixo dos MXN 899 do
Paired. O preço anual do Brasil empata com o plano anual mais barato do Paired (R$ 199,90), então o preço não é
diferencial; o idioma e o combinado é que precisam vender.

Depois das 8 semanas, o motivo para renovar é um segundo programa (filhos, mudança de casa, casamento) e a revisão
dos combinados. Isso ainda não existe no MVP; sem ele, a assinatura anual vira compra de 2 meses. O presente de 8
semanas a R$ 99 (cerca de US$ 19) fica abaixo de US$ 30 e só faz sentido como porta para a assinatura.

Na régua da política, US$ 37 a 57 por casal no primeiro ano fica na faixa de nota 3 em Potencial de receita, com a
Espanha como melhor mercado. É hipótese; o `/monetize` valida.

## Avisos das lições

- **`substituto-gratis`** (todas as 19 ideias do portfólio): jogos de perguntas grátis em português e espanhol, o
  plano grátis do Paired e o ChatGPT. A lição da APPCC Digital diz que nota no limite com Disposição a pagar 2 não
  sustenta as etapas seguintes. Aqui há concorrente cobrando no mesmo mercado (o Paired, em reais e pesos), o que
  tira o teto automático de 2, mas a Triagem precisa de prova de que alguém paga pelo combinado e pelo programa, e
  não só pela pergunta do dia.
- **`copia-facil`** (lição dos Certificados Verificáveis: "tradução é conteúdo"): o Paired já tem revelação
  conjunta e jornadas guiadas, e traduzir para português e espanhol leva semanas para quem já vende nos dois
  países. Se o Paired traduzir, sobra o combinado registrado. A Triagem conta isso no risco e procura o que se
  acumula com o uso (a lista de combinados do casal ao longo dos programas).
- **`mercado-cheio`** (lição da Marca Vigiada: o rascunho disse que não havia concorrente e a Triagem achou seis):
  as buscas deste rascunho acharam pelo menos sete apps de perguntas para casal em espanhol, alguns com
  assinatura. A Triagem abre cada um e confere se algum já tem programa por semana e combinado.
- **`confianca`** (Leitor de Cláusulas, Inventário em Ordem): a semana de intimidade guarda respostas sobre vida
  sexual, que é dado sensível pela LGPD (art. 5º, II) e pelo GDPR (art. 9º). A página precisa dizer onde as
  respostas ficam, que só o casal vê, e como apagar tudo quando o casal se separa.
- **`area-regulada`** (Sono em 6 Semanas): o produto não pode se vender como terapia de casal nem prometer salvar
  a relação. A Triagem confere se o conteúdo escrito por alguém sem registro de psicólogo pode usar "programa" e
  "exercício" sem esbarrar nas regras do conselho, e se é preciso um profissional revisor.

## Perguntas em aberto

Nenhuma para quem acompanha o board. O nome visível sai do `/brand` e o público está definido no pedido. Ficam para
a Triagem: se algum app em português ou espanhol já vende programa com combinado; se o casal paga pelo combinado
quando há jogo grátis; o que acontece se o Paired traduzir; e se um terapeuta de casal aceita revisar e indicar.
