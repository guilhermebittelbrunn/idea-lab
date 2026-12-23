---
id: centraliza-vencimentos-de-documentos-garantias
title: Hora de Renovar
status: proposed
etapa: idea
veredito: continue
data: 2026-12-22
resumo: "Rascunho pronto para a Triagem. Público definido: usuário final e pequeno empresário na mesma conta, com os vencimentos da casa e da empresa. Risco principal: apps grátis ou de até US$ 4 por mês já avisam; a diferença proposta é pedir preço aos fornecedores na hora de renovar."
---

# Hora de Renovar

> **Etapa:** Rascunhos (`/idea`) · **Resultado:** rascunho pronto · 2026-12-22
>
> Rascunho pronto para a Triagem. Público definido: usuário final e pequeno empresário na mesma conta, com os
> vencimentos da casa e da empresa. Risco principal: apps grátis ou de até US$ 4 por mês já avisam; a diferença
> proposta é pedir preço aos fornecedores na hora de renovar.
>
> **Próximo passo:** a Triagem dá a nota e testa se alguém paga por essa diferença.

> Para quem cuida dos vencimentos da casa e do próprio negócio: reúne as datas de documentos, garantias, seguros e
> contratos, avisa antes e ajuda a pedir preço para renovar ou comprar de novo.

"Hora de Renovar" é nome de trabalho. O nome visível sai da etapa Marca. Todas as páginas citadas foram consultadas em
2026-12-22.

**O que mudou nesta versão.** A primeira versão vendia para a empresa cujo serviço vence, como a de extintores. Quem
pediu a ideia respondeu em 2026-12-22 que o público é "um misto de pequenas empresas com usuário final" e que não
pensou nela para uma empresa de extintor. Aquela versão saiu do rascunho e não deve voltar como alternativa sem um
fato novo.

## Problema

A mesma pessoa controla o seguro do carro, a garantia da geladeira, o passaporte, o alvará da loja, o certificado
digital e o contrato do sistema de caixa. Cada data está num lugar: e-mail, gaveta, agenda, cabeça.

Esquecer custa de dois jeitos:

- **Deixar vencer.** No seguro do carro, quem renova com mais de 60 dias de atraso costuma perder uma classe de bônus,
  e a perda cresce até zerar depois de 330 dias. A regra varia por seguradora
  ([DOK Despachante](https://www.despachantedok.com.br/blog/seguro/classe-bonus-seguro), atualizado em março de 2026).
  O certificado digital vencido não se renova, só se emite outro
  ([TecnoSpeed](https://blog.tecnospeed.com.br/vencimento-certificado)).
- **Renovar sem olhar.** O contrato se renova sozinho e a pessoa perde a chance de negociar. O Reclame Aqui tem queixas
  assim contra empresas que vendem para pequenos negócios, como esta sobre um
  [sistema de vendas](https://www.reclameaqui.com.br/nectar-crm/renovacao-automatica-de-contrato-sem-aviso-e-falta-de-suporte-da-software_bSu0kXkm1ei_sWYU/).
  Li só o título, no resultado da busca, porque a página não abriu.

Cada item vence uma vez por ano ou menos. O problema só fica frequente para quem junta muitos, e é por isso que casa e
empresa somadas importam. Quantos itens uma pessoa dessas tem, e quanto perde por ano, ainda não tem fonte.

## Público

Dois perfis usam o mesmo produto:

1. **Dono de pequeno negócio, MEI ou autônomo**, sem equipe administrativa, que também cuida dos vencimentos da casa.
   É quem tem mais itens e o melhor motivo para pagar.
2. **Usuário final sem empresa**, que cuida das contas da família. Usa só a parte da casa, no plano grátis ou no mais
   barato.

Quem usa é quem paga. O primeiro perfil guia as decisões do produto, porque a versão só para famílias já reprovou como
[Garantia Guardada](../garantia-guardada/lesson.md).

Há sinal de que as duas vidas se misturam: em 2025, 61% dos donos de pequenos negócios pagaram despesas da empresa com
a conta pessoal ([Sebrae](https://agenciasebrae.com.br/cultura-empreendedora/61-dos-empreendedores-brasileiros-fazem-pagamentos-da-empresa-com-a-conta-pessoal/),
janeiro de 2026). Isso mostra mistura de dinheiro. Que a pessoa queira ver os vencimentos juntos é hipótese.

## Mercados-alvo

- **Português (Brasil e Portugal), ponto de partida.** O Novoto já avisa garantia e seguro no Brasil. O pedido de preço
  passa pelo WhatsApp, e a assinatura pode ser paga com cartão, Pix ou Boleto pela Stripe.
- **Inglês (EUA, Canadá, Austrália e Reino Unido).** É onde o preço é maior e onde há mais concorrentes. O Reino Unido é
  o mais difícil dos quatro: o app Renewal, do Go.Compare, já avisa o seguro e traz cotação de graça, e a partir de
  janeiro de 2027 quem vende assinatura ao consumidor terá de mandar lembretes
  ([Lewis Silkin](https://www.lewissilkin.com/insights/2026/09/15/key-takeaways-the-subscription-shake-up-are-you-ready-for-january-2027-102o14n),
  setembro de 2026).
- **Espanhol (México, Espanha, Colômbia, Argentina e Chile).** O problema é o mesmo. Uma busca por app que juntasse casa
  e trabalho autônomo não trouxe produto local, só os de fora. O ExpiNotif já tem versão em espanhol.

Mudam em cada país os documentos sugeridos no cadastro e o meio de pagamento.

## Solução

O menor produto:

- cadastro de um item em poucos campos: o que é, quando vence, quanto custou, quem vendeu e se é da casa ou da empresa;
- lista inicial com os itens mais comuns de cada lado, para a pessoa só preencher as datas;
- painel com o que vence nos próximos meses, junto ou separado por casa e empresa;
- e-mail 60, 30 e 7 dias antes; em contrato com aviso prévio, a contagem parte da data-limite para cancelar;
- cópia do aviso para outra pessoa (cônjuge, sócio, funcionário), sem ela precisar de conta;
- botão **"pedir preço"**: gera um link que a pessoa manda pelo próprio WhatsApp ou e-mail a quem vendeu e a outros
  fornecedores que ela conhece;
- página do link, sem login, em que o fornecedor responde com valor e condição;
- comparação das respostas com o valor pago da última vez;
- ao marcar como renovado, o próximo vencimento e o novo preço ficam no histórico.

Pela conta da [`core-stack.md`](../../.claude/core-stack.md): itens (1,5 dia), pedidos e respostas (1), regra de datas e
situação (1,5), agendador (2,5), página do fornecedor (1,5), dois e-mails (1) e link do WhatsApp (0,5) somam 9,5 dias.

Fica de fora: guardar o arquivo do documento, leitura por foto, importação do e-mail, aviso automático por WhatsApp ou
SMS, app nativo, contas separadas por funcionário, loja própria e indicação de fornecedor. Sem o arquivo, a pessoa não
entrega documento nem CPF a uma marca nova. Em compensação, perde-se algo que o Novoto oferece.

O app também não vende seguro nem recebe comissão por ele: no Brasil, a comissão só pode ir para corretor habilitado
([Lei 4.594/1964](https://www.planalto.gov.br/ccivil_03/Leis/l4594.htm)). A pessoa fala com o corretor que já escolheu.

## Por que agora

- O Brasil chegou a 24,6 milhões de pequenos negócios ativos no terceiro trimestre de 2026, 553,6 mil a mais que um ano
  antes ([Sebrae](https://agenciasebrae.com.br/dados/numero-de-pequenos-negocios-em-atividade-no-brasil-cresce-e-alcanca-246-milhoes/)).
- O Reino Unido passou a tratar a renovação sem aviso como problema de lei, com regra válida a partir de janeiro de 2027.

Há um movimento contrário. A CNH de bons condutores passou a se renovar sozinha pelo app do governo em 2026
([Agência Gov](https://agenciagov.ebc.com.br/noticias/202603/bom-condutor-mais-de-1-milhao-de-motoristas-tiveram-a-cnh-renovada-automaticamente)),
e outros documentos podem seguir o mesmo caminho. Seguro, garantia e contrato, que envolvem compra, têm mais futuro aqui
do que documento público. Nada disso cria uma urgência nova.

## Diferencial

O aviso sozinho não diferencia: a agenda do celular faz de graça, e pelo menos três apps já atendem casa e trabalho.
A aposta está no que acontece depois do aviso, que é a parte do pedido sobre "adquirir novamente".

- **O aviso termina numa compra.** A pessoa pede preço aos fornecedores dela, compara com o que pagou e decide. Nas
  páginas que abri do Expiry Manager, do Novoto, do Gestor de Contratos e do ExpiNotif, nenhuma cita pedido de preço a
  fornecedores.
- **Vale para qualquer item.** O Renewal traz cotação, mas dos seguros e serviços ligados ao carro e à casa que ele
  cobre. Aqui entra também a manutenção do ar-condicionado ou o contrato do sistema da loja.
- **O histórico de preço se acumula.** Depois de um ano, a pessoa vê quanto cada renovação subiu.

Falta provar que o fornecedor responde pela página em vez de responder no WhatsApp. Se ele responder na conversa, a
pessoa precisa digitar o preço, e a diferença para uma planilha diminui.

## Primeiros clientes

1. **O link de pedido de preço.** Cada pedido leva a página a corretor, técnico ou lojista, que muitas vezes também tem
   um pequeno negócio com vencimentos próprios. A página convida o fornecedor a usar o app. Ninguém mediu quantos
   aceitariam.
2. **Contadores.** Eles atendem MEI e pequena empresa e já discutem controle de vencimento no
   [Fórum Contábeis](https://www.contabeis.com.br/forum/Legaliza%C3%A7%C3%A3o%20de%20Empresas/415115/como-voces-controlam-vencimento-de-alvara-avcb-de-varios-clientes-ao-mesmo-tempo/).
   Podem repassar o app ao cliente. Nenhum foi consultado.
3. **Busca por planilha.** Uma planilha grátis de vencimentos da casa e da empresa, com convite para o app. A
   [Hashtag Treinamentos](https://www.hashtagtreinamentos.com/prazos-e-vencimentos-no-excel) já ocupa esse tema com um
   modelo próprio, sinal de que há procura e também disputa.

## Vantagem de quem faz

Nenhuma informada no pedido. Um contador, uma associação comercial ou um grupo de MEIs disposto a testar mudaria a nota
de Aquisição barata. Se houver, vale escrever num comentário do card.

## Quem já cobra

Câmbio de 21/12/2026: US$ 1 = R$ 5,68
([PTAX de venda](https://www.piranot.com.br/2026/12/21/noticias/economia/dolar-ptax-fecha-em-r-56759-nesta-segunda-feira-21-12-2026-veja-a/)).

**Atendem casa e trabalho, os mais próximos:**

| Produto | Preço | O que falta em relação a esta ideia |
| --- | --- | --- |
| [Expiry Manager](https://www.expirymanager.com/pricing) | grátis até 12 itens; US$ 4 por mês sem limite; US$ 6 por mês para até 5 pessoas | site só em inglês, nas páginas que abri; não cita pedido de preço |
| [Novoto](https://apps.apple.com/br/app/novoto-guardar-nota-fiscal/id6742271998) | grátis; R$ 96,90 por ano (US$ 17) no Premium | foco em nota fiscal, garantia, seguro e benefício de cartão; não cita contrato nem alvará |
| [ExpiNotif](https://apps.apple.com/us/app/id6450213138) | US$ 0,69 por mês ou US$ 6,99 por ano | só aviso; já tem português e espanhol |

**Atendem um dos lados:**

| Produto | Preço | Para quem |
| --- | --- | --- |
| [Gestor de Contratos](https://gestaodecontratos.toriocode.com.br/) | grátis até 5 contratos; R$ 9,90 por mês (US$ 1,74) até 25, com aviso por WhatsApp | empresas, só contratos |
| [Expiration Reminder](https://www.expirationreminder.com/pricing) | US$ 49 a US$ 399 por mês | empresas com equipe |
| [Trustworthy](https://www.trustworthy.com/pricing) | grátis; US$ 10 a US$ 40 por mês, no plano anual | famílias |

**Resolve de graça:** agenda do celular e planilha; os planos grátis acima; e, no Reino Unido, o
[Renewal](https://apps.apple.com/gb/app/id1562164202), com nota 4,8 em 582 avaliações. Certificadoras
também avisam o titular pelo e-mail cadastrado na emissão.

Não procurei reclamações de clientes desses apps. O ExpiNotif tem uma avaliação e o Novoto tem 14, então o público que
paga hoje por esse tipo de app parece pequeno.

## Monetização hipotética

| Plano | Para quem | Brasil | Inglês | Primeiro ano |
| --- | --- | --- | --- | --- |
| Grátis | testar, até 10 itens | R$ 0 | US$ 0 | zero |
| Casa | usuário final, itens sem limite | R$ 9,90 por mês (US$ 1,74) | US$ 4 por mês (R$ 23) | US$ 21 no Brasil; US$ 48 em inglês |
| Casa e Empresa | dono de pequeno negócio, com pedido de preço | R$ 19,90 por mês (US$ 3,50) | US$ 9 por mês (R$ 51) | US$ 42 no Brasil; US$ 108 em inglês |

Em inglês, o plano maior custa mais que o dobro do Premium do Expiry Manager e só se sustenta se o pedido de preço
fizer a pessoa economizar mais que a mensalidade. A cobrança se repete porque casa e empresa juntas têm renovações
espalhadas pelo ano. Tudo é hipótese; a etapa Monetização valida.

## Avisos das lições

- **`substituto-gratis`:** está nas 19 ideias reprovadas do portfólio e é o maior risco aqui. Se a Triagem não achar
  sinal de que o pedido de preço vale dinheiro, Disposição a pagar fica em 2 de 5 no máximo.
- **Versão parecida já testada.** A Triagem de [Assinaturas em Dia](../assinaturas-em-dia/variants.md) avaliou renovações
  de MEI e autônomo (certificado, domínio e seguro) e deu 20 de 35: o aviso já vinha grátis e não havia diferencial. A
  lição foi que quem precisa cadastrar tudo à mão não paga. Esta ideia mantém o cadastro à mão.
- **`ticket-baixo`:** a [Garantia Guardada](../garantia-guardada/lesson.md) fez 21 de 35, porque ninguém paga anuidade
  por um evento raro. Aqui, somar casa e empresa precisa dar uso o ano todo.
- **`mercado-cheio` e `copia-facil`:** o Expiry Manager já cobre os dois públicos e pode acrescentar o pedido de preço em
  pouco tempo. O histórico de preço ajuda a segurar o cliente, mas só depois do primeiro ano.
- **`sem-canal`:** a lição do [Lance Certo](../lance-certo/lesson.md) pede compradores com nome antes de construir. Ainda
  não há nenhum.

Para ter outro resultado, a ideia precisa mostrar três coisas: que a pessoa tem itens suficientes para voltar todo mês,
que o fornecedor responde pelo link e que comparar preços economiza mais do que a assinatura custa.
