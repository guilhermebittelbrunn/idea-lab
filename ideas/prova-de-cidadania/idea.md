---
id: prova-de-cidadania
title: Prova de Cidadania
status: proposed
etapa: idea
veredito: continue
data: 2026-12-11
resumo: Rascunho pronto para a Triagem. Treino da prova cívica de 2025 e da entrevista de naturalização dos EUA, explicado em espanhol e português, de US$ 4,99 a US$ 29,99. O mercado já tem dezenas de apps, vários com espanhol e entrevista por IA.
---

# Prova de Cidadania

> **Etapa:** Rascunhos (`/idea`) · **Resultado:** Rascunho pronto · 2026-12-11
>
> Rascunho pronto para a Triagem. Treino da prova cívica de 2025 e da entrevista de naturalização dos EUA, explicado em espanhol e português, de US$ 4,99 a US$ 29,99. O mercado já tem dezenas de apps, vários com espanhol e entrevista por IA.
>
> **Próximo passo:** a Triagem precisa achar o que este app faz que Citizen Now, Citizenry e CitizensPrep não fazem, ou reprovar por mercado cheio.

Para o residente permanente nos EUA que fala espanhol ou português: um app web que treina a prova cívica de 2025, a
leitura e a escrita em inglês e a entrevista com o oficial, com cada pergunta explicada na língua materna e a resposta
que o oficial aceita em inglês. Numa segunda fase, o mesmo motor serve ao CCSE, a prova de cultura da nacionalidade
espanhola.

"Prova de Cidadania" é nome de trabalho. O nome visível sai do `/brand`.

## Problema

O pedido de naturalização (formulário N-400) custa US$ 710 de taxa online, cerca de R$ 4.057
([CitizenPath](https://citizenpath.com/form-n-400-guide/n-400-filing-fee/), consultado em 2026-12-11). Na entrevista,
o oficial faz até 20 perguntas de um banco de 128, e o candidato precisa acertar 12; quem reprova refaz a parte em que
falhou. Essa é a versão de 2025, que vale para pedidos feitos a partir de 20/10/2025
([Federal Register](https://www.federalregister.gov/documents/2025/09/18/2025-18050/notice-of-implementation-of-2025-naturalization-civics-test),
2026-12-11). A prova é em inglês para quase todos; só quem se enquadra nas exceções de idade e tempo de residência
pode fazê-la na própria língua ([USAHello](https://usahello.org/citizenship/prepare/citizenship-test-questions/),
2026-12-11).

Quem tem o inglês como segunda língua costuma decorar as respostas sem entender a pergunta e trava quando o oficial
sai da lista e pergunta sobre o que a pessoa escreveu no próprio N-400. Acontece uma vez por pessoa, mas o custo de
errar é a taxa, meses de espera e uma nova entrevista.

## Público

Residentes permanentes nos EUA que falam espanhol ou português e já pediram ou vão pedir a naturalização, e os
cônjuges deles, que costumam pedir junto. Quem paga é o próprio candidato. Na fase 2, latino-americanos na Espanha que
pedem a nacionalidade por residência e precisam passar no CCSE.

## Mercados-alvo

O produto se vende onde está a prova, não onde o candidato nasceu.

- **EUA, falantes de espanhol (lançamento provável).** É onde está a maior parte da oferta concorrente com tradução:
  vários apps já trazem as 128 perguntas em espanhol (ver "Quem já cobra"). Cobrança em dólar pela Stripe, com cartão.
- **EUA, falantes de português (lançamento provável).** Pouca oferta: entre os apps encontrados, só o Citizen Pro diz
  ter português. Existe material grátis em português da USAHello e da MAPS, uma organização da comunidade lusófona em
  Massachusetts ([USAHello pt-br](https://usahello.org/pt-br/citizenship/prepare/citizenship-test-questions/);
  [MAPS, perguntas do N-400 em português](https://maps-inc.org/wp-content/uploads/2025/11/USCIS-N400-QUESTIONS-PORTUGUESE.pdf),
  2026-12-11).
- **Inglês.** A interface em inglês serve a quem prefere estudar na língua da prova. Canadá, Reino Unido e Austrália
  têm provas próprias e ficam fora: são outro conteúdo, e o Citizen Now já tem versões para Canadá e Austrália
  ([App Store](https://apps.apple.com/us/app/-/id6743446104), 2026-12-11).
- **Espanha (fase 2).** CCSE com 300 questões e inscrição de €85, manual incluído
  ([parainmigrantes.info](https://www.parainmigrantes.info/inscripcion-examen-nacionalidad-ccse/)). O mercado é fraco
  para cobrar: o app oficial do Instituto Cervantes é grátis e simula a prova, e os apps pagos cobram €4,99 uma vez
  ([Google Play](https://play.google.com/store/apps/details?id=com.ccsetest.app), 2026-12-11).
- **Brasil, Portugal, México, Colômbia, Argentina e Chile ficam de fora.** O comprador mora no país da prova; nesses
  países o produto não tem prova para treinar. Portugal pede prova de língua para a nacionalidade, que é outro
  produto; a Triagem pode conferir se a lei de lá passou a pedir prova cívica.

## Solução

1. Banco das 128 perguntas de 2025, com a data da versão, cada uma explicada em espanhol ou português e com as
   respostas aceitas em inglês, em áudio.
2. Simulado no formato da entrevista: até 20 perguntas, para em 12 certas ou 9 erradas, resposta falada ou escrita.
3. Leitura e ditado em inglês com a voz do navegador e correção na hora.
4. Simulação da entrevista: a pessoa preenche um resumo curto das próprias respostas do N-400 (endereços, trabalho,
   viagens, estado civil) e o app faz as perguntas que o oficial faria sobre elas, em inglês, com a explicação na
   língua materna.
5. Pacote por família: o cônjuge entra com desconto.

Fica de fora: preencher o N-400, opinar sobre elegibilidade, indicar advogado e qualquer pergunta da parte 9 do N-400
(antecedentes) que exija orientação jurídica. O app treina a prova; não dá conselho de imigração. O CCSE é a fase 2,
depois de a fase 1 vender.

## Por que agora

A prova voltou à versão longa em 20/10/2025: de 100 perguntas, 10 sorteadas e 6 certas para 128 perguntas, até 20
sorteadas e 12 certas ([Federal Register](https://www.federalregister.gov/documents/2025/09/18/2025-18050/notice-of-implementation-of-2025-naturalization-civics-test)).
Parte do banco é nova ou foi reescrita, então o material antigo deixou de servir.

O volume é alto, mas está caindo. Foram cerca de 818.500 naturalizações no ano fiscal de 2024
([USCIS](https://uscis.gov/sites/default/files/document/fact-sheets/USCIS-Celebrates-Constitution-Day-and-Citizenship-Day-2024-Fact-Sheet.pdf)).
Em 2025 os pedidos subiram até 169.159 em outubro, mês da prova nova, e caíram para 41.478 em novembro; as aprovações
mensais chegaram a 32.862 em janeiro de 2026, o menor número desde que o USCIS mede
([NPR, 2026-04-13](https://www.npr.org/2026/04/13/g-s1-117050/us-trump-immigration-2025-naturalizations-citizenship-drop)).
A Triagem precisa contar com um mercado menor que o de 2024.

## Diferencial

O diferencial que o pedido traz não é exclusivo. A entrevista simulada sobre o próprio N-400 já existe: o CitizensPrep
personaliza o treino a partir de uma foto do N-400, o Citizenry tem entrevista em vídeo com IA no plano Pro, e o USCIS
Naturalize simula a entrevista inteira, com a parte 9
([CitizensPrep](https://apps.apple.com/app/id6784765499); [Citizenry](https://apps.apple.com/us/app/id6451455299);
[USCIS Naturalize](https://apps.apple.com/si/app/id6754857751), 2026-12-11). Tradução para o espanhol das 128 perguntas
também é comum.

O que sobra, e que a Triagem precisa testar:

- **Português de verdade.** Explicação de cada pergunta em português, não só tradução, para um público que quase só tem
  PDF grátis. É uma diferença que qualquer concorrente copia se o mercado valer a pena.
- **Web, sem instalar.** Os concorrentes são apps de celular; o link abre no navegador e pode ser mandado pelo
  WhatsApp ou por uma organização comunitária. Vale só se o canal comunitário existir.
- **Pacote do casal.** Nenhum concorrente encontrado vende por família.

Contra o grátis (listas e simulados do USCIS, PDFs da USAHello em espanhol e português, quiz da Univision): o grátis
não simula a entrevista sobre as respostas da pessoa nem corrige a escrita. Contra os pagos, a diferença acima é
pequena.

## Primeiros clientes

- Busca em espanhol e português ("preguntas de ciudadanía 2025", "entrevista de cidadania americana"). A primeira
  página já tem USAHello, Univision e jornais com as 128 perguntas de graça, então a busca leva a conteúdo, e a venda
  depende de converter quem chega pela página da pergunta.
- Organizações comunitárias que já fazem material para o N-400, como a MAPS, e grupos de imigrantes no Facebook.
- Loop: o convite ao cônjuge ou familiar e o certificado de "aprovado" compartilhável depois da cerimônia.

Tudo isso é hipótese. Nenhuma organização foi contatada.

## Vantagem de quem faz

Nenhuma verificável. Falar português ajuda a revisar o conteúdo, mas não é algo que um concorrente não consiga
contratar.

## Quem já cobra

Consultado em 2026-12-11. Preços das lojas americanas; mudam por país e com o tempo.

| Produto | Preço | Espanhol | Português | Entrevista simulada |
| --- | --- | --- | --- | --- |
| [Citizen Now](https://apps.apple.com/app/id1492938869) | US$ 3,99 por mês ou US$ 19,99 vitalício, com anúncios no grátis | não confirmado | não | simulador cívico com IA; N-400 em módulo à parte |
| [Citizenry](https://apps.apple.com/us/app/id6451455299) | Pro a US$ 14,99 por mês ou US$ 39,99 vitalício ([listagem](https://appshunter.io/ios/citizenry-us-citizenship/id6451455299)) | sim | não encontrado | vídeo com IA no Pro |
| Citizen Pro (App Store; o endereço exato da listagem fica para a Triagem confirmar) | US$ 24,99 por ano | sim | sim, entre 10 idiomas | por voz |
| [US Citizenship Test - 2025](https://apps.apple.com/us/app/id1615982636) | US$ 3,99 por semana, US$ 9,99 por mês ou US$ 24,99 premium | sim | não | não |
| [Civics Prepper](https://apps.apple.com/ug/app/civics-prepper/id6468666521) | US$ 0,99 por mês ou US$ 7,99 por ano | sim | não | não |
| [CitizensPrep](https://apps.apple.com/app/id6784765499) | IA paga depois do teste grátis; preço não publicado | não confirmado | não | IA com perguntas da foto do N-400 |
| [CitizenPath](https://citizenpath.com/form-n-400-guide/form-n-400-application-naturalization/) | US$ 199 pelo pacote de preenchimento do N-400 | | | não; é preenchimento, outro produto |

Contei mais de dez outros apps com as 128 perguntas na App Store, em inglês e espanhol, quase todos com plano pago
([busca na App Store](https://apps.apple.com/app/id6772082716), 2026-12-11). Avaliações ruins encontradas: um usuário do
Citizenry diz que a entrevista simulada parou de funcionar depois de uma atualização.

De graça: as listas, os flashcards e os simulados do USCIS para a versão de 2025; o PDF das 128 perguntas em espanhol
e em português da [USAHello](https://usahello.org/wp-content/uploads/2025/10/128-Civics-Questions-and-Answers-Spanish.pdf);
o [quiz da Univision](https://syndicator2.univision.com/univision-news/immigration/new-us-citizenship-test-free-quiz-english-and-spanish)
(feito para a versão de 2020); e, para o CCSE, o app do Instituto Cervantes.

## Monetização hipotética

Compra única por processo, com extras no checkout. Câmbio de R$ 5,714 por dólar
([SpaceMoney, 2026-12-09](https://www.spacemoney.com.br/economia/dolar-hoje/dolar-recua-cautela-pacote-fiscal/)).

| Item | US$ | R$ |
| --- | --- | --- |
| Simulado das 128 perguntas explicado | 4,99 | 28,51 |
| Treino completo (cívica, leitura e escrita) | 19,99 | 114,22 |
| Treino completo e entrevista sobre o próprio N-400 | 29,99 | 171,36 |
| Extra: cônjuge ou familiar | 9,99 | 57,08 |
| Extra: vocabulário difícil do N-400 | 4,99 | 28,51 |
| Extra: "segunda chance", mais 90 dias para quem reprova e reagenda | 4,99 | 28,51 |
| CCSE, fase 2: simulado das 300 questões explicado | €19,99 | a converter no `/monetize` |

No plano completo com cônjuge e vocabulário, a receita fica perto de US$ 45 (R$ 257) por família. O mais comum deve
ficar entre US$ 20 e US$ 30, porque o Citizen Now vende o vitalício a US$ 19,99 e o Citizenry a US$ 39,99. É compra
única abaixo de US$ 30 para a maioria: o cliente não paga de novo, porque a naturalização acontece uma vez. A receita a
mais vem do cônjuge e de quem reprova e reagenda, não de recompra. O `/monetize` valida.

## Avisos das lições

- **`mercado-cheio`** (Marca Vigiada, Orçamento por Link, Aulas em Pacote): há mais de dez apps pagos com as 128
  perguntas e pelo menos quatro com entrevista por IA. A Marca Vigiada reprovou com "preço de paridade e diferença não
  provada". Esta ideia precisa mostrar uma diferença que os concorrentes não têm; o português e o pacote do casal são
  os candidatos.
- **`substituto-gratis`** (as nove ideias do portfólio): USCIS, USAHello e Univision dão as perguntas, em espanhol e
  português, de graça. O que o grátis não faz é a entrevista sobre o N-400 e a correção da escrita, mas isso os pagos
  já fazem.
- **`ticket-baixo`** (Garantia Guardada, Cápsula do Tempo): a compra é única e o preço de mercado do vitalício fica
  entre US$ 20 e US$ 40. O pedido estimou Potencial de receita 3 com o pacote completo; com a mediana dos concorrentes,
  pode cair para 2.
- **`copia-facil`**: um concorrente com base instalada põe português no app em semanas.
- **`confianca`** (Leitor de Cláusulas): o resumo do N-400 tem endereço, trabalho, viagens e estado civil, dado sensível
  dado a uma marca nova. O MVP deve guardar o mínimo e deixar a pessoa apagar tudo.
- **Área regulada:** treino de prova não é prática jurídica, mas o app não pode preencher o N-400, opinar sobre
  elegibilidade nem tratar da parte 9 como orientação. A Triagem confere as regras de prática não autorizada de
  advocacia de imigração nos EUA.
- Lição da Marca Vigiada: contar quantos serviços existem e o preço de entrada de cada um antes de seguir. Está feito
  na tabela de "Quem já cobra". A estimativa de 28 de 35 do pedido não considerou esses concorrentes.
