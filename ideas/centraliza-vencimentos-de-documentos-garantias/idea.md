---
id: centraliza-vencimentos-de-documentos-garantias
title: Hora de Renovar
status: proposed
etapa: idea
veredito: continue
data: 2026-12-22
resumo: "Rascunho pronto, com uma pergunta aberta: quem é o cliente. A recomendação é vender para a empresa cujo produto ou serviço vence (extintor, certificado digital, dedetização), porque a versão para famílias já reprovou com nota 21 de 35."
---

# Hora de Renovar

> **Etapa:** Rascunhos (`/idea`) · **Resultado:** rascunho à espera de uma resposta · 2026-12-22
>
> Rascunho pronto, com uma pergunta aberta: quem é o cliente. A recomendação é vender para a empresa cujo produto ou
> serviço vence (extintor, certificado digital, dedetização), porque a versão para famílias já reprovou com nota 21
> de 35.
>
> **Próximo passo:** responder quem é o cliente. A Triagem dá a nota sobre a versão escolhida.

> Para pequenas empresas que vendem algo com data para vencer: avisa cada cliente antes da data, com o nome da
> empresa, e abre uma página em que ele pede a renovação.

"Hora de Renovar" é nome de trabalho. O nome visível sai da etapa Marca.

O pedido original é centralizar vencimentos de documentos, garantias, seguros e contratos e avisar o usuário a tempo
de "adquirir novamente seus produtos". Essa última parte admite mais de um cliente. O rascunho segue a leitura em que
o aviso serve para vender de novo; as outras duas estão em "Perguntas em aberto".

## Problema

Quem vende algo com validade depende de lembrar o cliente. A empresa de extintores precisa voltar a cada 12 meses,
que é o prazo de recarga dos aparelhos de água e de pó
([SíndicoNet](https://www.sindiconet.com.br/guias/introducao-manutencao-contra-incendios/para-condominio-manutencao-extintores),
consulta em 2026-12-22). O revendedor de certificado digital tem uma janela curta: a renovação abre 30 dias antes do
vencimento no A1 e 45 dias no A3, e depois da data só resta emitir outro
([TecnoSpeed](https://blog.tecnospeed.com.br/vencimento-certificado), consulta em 2026-12-22).

As datas ficam em planilha, agenda ou na memória. Num
[fórum de contadores](https://www.contabeis.com.br/forum/Legaliza%C3%A7%C3%A3o%20de%20Empresas/415115/como-voces-controlam-vencimento-de-alvara-avcb-de-varios-clientes-ao-mesmo-tempo/)
(julho de 2026, consulta em 2026-12-22), um escritório com mais de 500 clientes ativos conta que tem dois sistemas e
ainda prefere a planilha para alvarás e certificados. No mesmo tópico, outro contador diz que o sistema dele já avisa
e que nunca teve problema. A dor existe, mas não em todos.

Quando ninguém avisa, o cliente deixa vencer ou compra de quem ligou primeiro. A perda é o valor de cada renovação
que não voltou. Quantas se perdem por ano não tem fonte ainda, e a Triagem precisa procurar esse número.

## Público

Quem usa e quem paga é o dono de uma pequena empresa que vende um serviço ou produto com vencimento, de 100 a 2.000
clientes na carteira e sem sistema de gestão que faça o aviso. O primeiro nicho é o de manutenção de extintores.
Depois vêm revenda de certificado digital, controle de pragas e outras manutenções anuais.

Quem recebe o aviso é o cliente dessa empresa: o síndico, o lojista, o contador.

## Mercados-alvo

- **Português (Brasil e Portugal), ponto de partida.** O prazo anual cria a recorrência. No Brasil o cliente final
  responde pelo WhatsApp, então o e-mail sozinho pode não bastar. O pagamento da assinatura usa cartão, Pix ou Boleto
  pela Stripe.
- **Inglês (EUA, Reino Unido, Canadá e Austrália).** O problema é igual e o preço é maior, mas o Reino Unido já tem
  concorrente forte para aquecimento e gás. Na Inglaterra, o proprietário de imóvel alugado refaz a inspeção elétrica
  em geral a cada cinco anos, e a multa máxima subiu de £ 30 mil para £ 40 mil em novembro de 2025
  ([NRLA](https://www.nrla.org.uk/news/eicr-regulations-are-changing-what-do-i-need-to-know), consulta em 2026-12-22).
  A entrada seria por nichos fora do aquecimento.
- **Espanhol (México, Espanha, Colômbia, Argentina e Chile).** Na Espanha, o extintor passa por manutenção anual feita
  por empresa habilitada
  ([Diario de Avisos](https://diariodeavisos.elespanol.com/canariasenred/ripci-y-mantenimiento-de-extintores-las-claves-para-cumplir-las-normativas-de-seguridad/),
  fonte secundária, consulta em 2026-12-22). Uma busca por software de aviso para esse público em espanhol não trouxe
  produto específico, o que não prova que ele não exista.

## Solução

O menor produto:

- importar a carteira de uma planilha: cliente, contato, o que vence e quando;
- prazo de renovação por tipo de item (12 meses para recarga, por exemplo);
- e-mail automático ao cliente final 30, 15 e 3 dias antes, com o nome e o contato da empresa;
- página por link, sem login, em que o cliente pede a renovação, escolhe uma data ou diz que já renovou;
- lista do dia para a empresa, com um botão que abre o WhatsApp dela com a mensagem pronta;
- ao marcar como renovado, a próxima data é criada sozinha;
- painel com o que vence no mês, o que foi renovado e quanto isso somou.

Pela conta da [`core-stack.md`](../../.claude/core-stack.md): clientes e itens (3 dias), regra de prazo e situação
(1,5), agendador (2,5), página do cliente (1,5), importação (1,5), dois e-mails (1) e botão do WhatsApp (0,5) somam
11,5 dias.

Fica de fora: envio automático por WhatsApp ou SMS, leitura de documento por foto, ordem de serviço, nota fiscal,
rota de técnicos, cobrança do cliente final e app nativo.

## Por que agora

- O Brasil emitiu 11,7 milhões de certificados digitais em 2025, 9,03% a mais que em 2024
  ([ITI, relatório de gestão de 2025](https://www.gov.br/iti/pt-br/acesso-a-informacao/auditorias/relatorios-de-gestao/relatorio_de_gestao_2025.pdf),
  consulta em 2026-12-22). Todos têm validade, e a base que precisa renovar cresce junto.
- O Licenz, voltado a escritórios contábeis, abriu lista de espera com lançamento previsto para o início de 2027 e
  promete avisar o cliente do escritório ([Licenz](https://licenz.com.br/), consulta em 2026-12-22). Outra empresa
  apostou no mesmo mecanismo para um nicho vizinho.

São sinais de um mercado que cresce, não de uma urgência nova. A obrigação de recarregar extintor é antiga.

## Diferencial

A planilha e a agenda avisam o dono, e ele ainda precisa ligar para cada cliente. Aqui o aviso chega ao cliente final
sem o dono fazer nada, o pedido volta pela página e a empresa vê quanto as renovações renderam.

Contra quem já cobra, a aposta é o tamanho. No Gas Engineer Software e no Tradify, o aviso vem dentro de um sistema
completo de gestão de serviço, cobrado por usuário. O SocialHub faz o lembrete de retorno dentro de um CRM de
WhatsApp. Aqui a empresa sobe a planilha que já tem e continua trabalhando como antes.

O mecanismo em si não é inédito: o plano Pro do Gas Engineer Software já deixa o cliente agendar pelo link do
lembrete. Um concorrente com base instalada pode copiar o resto. O que se acumula com o uso é o histórico de cada
cliente e das renovações.

## Primeiros clientes

1. **Empresas de extintores.** O Inmetro contava 1.776 registros ativos de inspeção e manutenção em julho de 2025, com
   concentração no Sul e no Sudeste, e publica a base em dados abertos
   ([relatório do Inmetro](https://www.gov.br/inmetro/pt-br/assuntos/regulamentacao/avaliacao-de-resultado-regulatorio/2026/inspecao-tecnica-e-manutencao-de-extintores-de-incendio/sei_inmetro-2373600-relatorio-final.pdf),
   consulta em 2026-12-22). É uma lista nominal de quem tem o problema. Falta conferir se ela traz contato.
2. **Fórum Contábeis.** Contadores já discutem ali o controle de vencimentos, e muitos revendem ou acompanham
   certificado digital.
3. **O próprio aviso.** Cada mensagem leva a página a um síndico ou lojista, com a assinatura do produto no rodapé.
   Parte deles também vende algo que vence. É hipótese: ninguém mediu quantos virariam clientes.

## Vantagem de quem faz

Nenhuma informada no pedido. Se quem pediu conhece uma empresa de extintores, uma revenda de certificados ou uma
dedetizadora disposta a testar, isso muda a nota de Aquisição barata e vale escrever num comentário do card.

## Quem já cobra

Consulta em 2026-12-22. Câmbio de 21/12/2026: US$ 1 = R$ 5,68
([PTAX de venda](https://www.piranot.com.br/2026/12/21/noticias/economia/dolar-ptax-fecha-em-r-56759-nesta-segunda-feira-21-12-2026-veja-a/))
e £ 1 = R$ 7,20 ([Nomad](https://www.nomadglobal.com/cotacao/libra-esterlina-hoje)).

**Avisam o cliente final:**

| Produto | Preço | Onde não atende |
| --- | --- | --- |
| [Gas Engineer Software](https://www.gasengineersoftware.co.uk/pricing/) | aviso a partir do plano Core, £ 25 por usuário por mês (cerca de US$ 32) | feito para gás e aquecimento no Reino Unido |
| [Tradify](https://www.tradifyhq.com/uk/pricing) | aviso só no plano Plus, £ 44 por usuário por mês (cerca de US$ 56) | sistema completo para prestadores; só vi páginas em inglês |
| [Fergus](https://fergus.com/pricing/) | a partir de 53 dólares por mês, com aviso em todos os planos; a página não diz qual dólar | sistema completo para prestadores |
| [SocialHub](https://www.socialhub.pro/precos/) | a partir de R$ 299 por mês (cerca de US$ 53) | CRM de WhatsApp, exige montar a automação |
| [Licenz](https://licenz.com.br/) | R$ 99 a R$ 299 por mês (US$ 17 a US$ 53), preço de lançamento | só licenças e alvarás; ainda não abriu |

Uma avaliação do Tradify no [Capterra](https://www.capterra.com/p/152413/Tradify/reviews/) reclama do preço por
usuário, mas a nota geral é alta (4,7 de 5, em 152 avaliações, lidas no resultado da busca).

**Avisam só quem controla:** o [Expiration Reminder](https://www.expirationreminder.com/pricing) cobra de US$ 49 a
US$ 399 por mês, o [Remindax](https://www.remindax.com/pricing), de US$ 23 a US$ 239, e o
[Econsulte](https://econsulte.com/controle-certidoes-certificados), R$ 279,90 por filial.

**Resolve de graça:** planilha e agenda, que avisam só o dono. O Remindax tem plano grátis com 15 itens. O Licenz
promete um plano grátis com até 15 CNPJs e mensagens prontas para enviar pelo próprio WhatsApp, que é quase a lista do
dia desta ideia. Certificadoras também avisam o titular pelo e-mail cadastrado na emissão, o que enfraquece o nicho
de certificado digital.

## Monetização hipotética

Assinatura mensal por empresa, sem cobrar por usuário:

- grátis até 20 itens ativos, para testar com clientes reais;
- R$ 79 por mês no Brasil (cerca de US$ 14), ou R$ 948 no primeiro ano (US$ 167);
- US$ 29 por mês em inglês (cerca de R$ 165), ou US$ 348 no primeiro ano (R$ 1.975).

O cliente continua pagando porque há vencimentos todos os meses. O painel mostra o valor renovado, e é essa conta que
precisa superar a mensalidade. Tudo aqui é hipótese; a etapa Monetização valida.

## Avisos das lições

- **`substituto-gratis`:** está em todas as 19 ideias reprovadas do portfólio. A mais próxima desta versão é
  [Controle de vencimentos de NR e ASO](../vencimentos-sst-consultor/lesson.md) (23 de 35), em que a planilha
  resolvia. Para ter outro resultado, é preciso mostrar que o aviso direto ao cliente final traz renovação que a
  planilha não traz.
- **`ticket-baixo`:** a [Garantia Guardada](../garantia-guardada/lesson.md) reprovou com 21 de 35 cobrando R$ 29 por
  ano de famílias. A versão recomendada troca o comprador e o preço. A versão para famílias repete aquela ideia.
- **`mercado-cheio` e `copia-facil`:** a [Frota em Dia](../manutencao-de-frota/lesson.md) passou por um ponto e saiu
  como nicho demais, com um diferencial que concorrentes já tinham. Aqui o link de agendamento também já existe no
  Reino Unido. A Triagem precisa achar um nicho e um país em que ele não exista.
- **`sem-canal`:** a lição do [Lance Certo](../lance-certo/lesson.md) pede compradores com nome antes de construir. A
  base do Inmetro dá os nomes, mas não prova que alguém responda.
- **`confianca`:** a empresa sobe a lista de clientes numa marca nova. Só entram nome, contato e data, sem documento
  nem CPF.

## Perguntas em aberto

**Quem é o cliente?** Mudam com a resposta: Problema, Público, Solução, Diferencial, Primeiros clientes, Quem já cobra
e Monetização.

1. **Empresa que vende o que vence (recomendada).** É a versão escrita acima. A renovação é receita para quem paga, e
   os concorrentes em operação cobram a partir de cerca de US$ 32 por usuário por mês.
2. **Pequena empresa que controla os próprios vencimentos.** Alvará, seguro e contratos num só lugar, com aviso para a
   equipe. Há quem pague (Expiration Reminder, Remindax), mas o
   [Gestor de Contratos](https://gestaodecontratos.toriocode.com.br/) já cobra R$ 9,90 por mês com aviso por WhatsApp
   e tem plano grátis para até 5 contratos.
3. **Pessoa ou família.** É a leitura mais literal: a própria pessoa guarda as datas e compra de novo. Repete a
   Garantia Guardada, que reprovou. O [Novoto](https://apps.apple.com/br/app/novoto-guardar-nota-fiscal/id6742271998)
   avisa o fim da garantia de graça no Brasil e cobra R$ 96,90 por ano no Premium, e o
   [RemindMe](https://apps.apple.com/pt/app/remindme-datas-documentos/id6478255369) avisa a validade de documentos,
   com versão grátis. Nos EUA há quem pague: o [Trustworthy](https://www.trustworthy.com/pricing) cobra a partir de
   US$ 10 por mês, mas também tem plano grátis.
