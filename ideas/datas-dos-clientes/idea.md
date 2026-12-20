---
id: datas-dos-clientes
title: Datas dos Clientes
status: proposed
etapa: idea
veredito: continue
data: 2026-12-20
resumo: "Rascunho pronto para a Triagem: cartão de aniversário e de fim de ano com a marca do negócio, enviado sozinho por e-mail e com a lista do dia para o WhatsApp, a R$ 39 por mês (US$ 81 no ano). O risco é o Brevo grátis, que já manda e-mail de aniversário a até 2.000 contatos."
---

# Datas dos Clientes

> **Etapa:** Rascunhos (`/idea`) · **Resultado:** rascunho pronto para a Triagem · 2026-12-20
>
> Rascunho pronto para a Triagem: cartão de aniversário e de fim de ano com a marca do negócio, enviado sozinho por e-mail e com a lista do dia para o WhatsApp, a R$ 39 por mês (US$ 81 no ano). O risco é o Brevo grátis, que já manda e-mail de aniversário a até 2.000 contatos.
>
> **Próximo passo:** a Triagem confere se alguém paga por isso em português ou espanhol, já que o Brevo grátis e os sistemas de clínica e de corretor fazem parte do trabalho, e se o cartão aberto pelo cliente traz novos negócios.

"Datas dos Clientes" é nome de trabalho. O nome visível sai da Marca (`/brand`) e precisa funcionar em português e espanhol.

A ideia veio de uma proposta da aba Descobertas, que juntou dois pacotes de modelos de R$ 19 (mensagem de aniversário para clientes e cartão de Natal personalizado). O modelo se vende uma vez e o Canva dá de graça; o que o negócio pagaria todo mês é não precisar lembrar.

## Problema

Quem vive de relacionamento (corretor de imóveis e de seguros, contador, dentista, clínica de estética, salão, personal) sabe que um cartão no aniversário traz o cliente de volta, mas o envio depende de alguém lembrar. A data está no cadastro ou numa planilha, o cartão é montado no Canva e mandado um por um. No fim de ano o trabalho se repete com a lista inteira, de uma vez. Na semana apertada, o cartão não sai.

Com 500 clientes, são uns dez aniversários por semana, mais a campanha de dezembro. O custo é o tempo da secretária ou do dono e o contato perdido: o blog do Simples Dental recomenda que a secretária mande as mensagens de aniversário à mão ([Simples Dental](https://www.simplesdental.com/blog/?p=2640), consulta em 2026-12-20). Não achei número com fonte de quanto o cartão traz de volta; os fornecedores de WhatsApp falam em recompra de 12% a 18%, sem prova independente ([SocialHub](https://www.socialhub.pro/blog/disparo-aniversario-whatsapp-campanha-recompra/), consulta em 2026-12-20).

## Público

Profissional autônomo ou pequeno negócio com 100 a 2.000 clientes cadastrados, que vende de novo ao mesmo cliente ou vive de indicação. Quem paga é o negócio; quem recebe o cartão é o cliente dele, sem conta e sem login.

Para os primeiros clientes, o foco é o corretor de imóveis e o de seguros: são autônomos, não têm um sistema de gestão que já mande o cartão (os sistemas de salão e de clínica já trazem parte disso, ver "Quem já cobra") e a data que importa vai além do aniversário (compra do imóvel, renovação da apólice).

## Mercados-alvo

- **Português, primeiro o Brasil.** Cobrança por cartão e Pix pela Stripe. O WhatsApp é onde o cliente responde, e o app grátis do WhatsApp Business não manda mensagem por data, só saudação e ausência ([SleekFlow](https://sleekflow.io/pt-br/blog/mensagem-aniversario-whatsapp-clientes), consulta em 2026-12-20).
- **Português de Portugal.** O Sage 50 da versão 2025 já manda mensagem de aniversário para quem usa o programa de faturação ([Sage](https://communityhub.sage.com/pt/sage-50cloud-portugal/f/novidades/237825/sage-50---novidades-versao-2025-01)), e a Yotru vende cartão impresso por correio a partir de € 2,19 a unidade ([Yotru](https://yotru.com/pt/solucoes/cartao-aniversario-clientes), consulta em 2026-12-20). Cobrança em euro pela Stripe; o GDPR vale para a lista de clientes.
- **Espanhol (México, Espanha, Colômbia, Argentina, Chile).** A AgendaPro, forte em salões e clínicas da América Latina, cita o aniversário do cliente entre os gatilhos de mensagem automática ([AgendaPro](https://agendapro.com/blog/automatizacion-con-whatsapp/), consulta em 2026-12-20). Para profissionais fora desses sistemas (corretor, contador), não achei produto em espanhol que monte e mande o cartão. O WhatsApp pesa igual ao Brasil.
- **Inglês fica fora do lançamento**, como o pedido diz: há opções baratas e em inglês (BirthdayBot a US$ 5 por mês, eCardWidget, CardClan, Hallmark Business), e o atalho do WhatsApp conta menos nos EUA. Fica como mercado de expansão, sem diferencial hoje.

## Solução

O menor produto que resolve:

1. importar clientes por planilha (nome, e-mail, telefone, aniversário e outras datas com nome livre, como "compra do imóvel" ou "renovação da apólice");
2. modelos de cartão com o logo e as cores do negócio, abertos numa página por link, sem login;
3. envio automático por e-mail na data, com o link do cartão;
4. lista do dia no painel, com um botão `wa.me` por cliente e a mensagem pronta com o link do cartão, para quem prefere o WhatsApp;
5. campanha de fim de ano: a lista inteira, numa data marcada, com um cartão próprio.

Fica de fora: WhatsApp por API (fora do core; a mensagem de marketing custa US$ 0,0625 por envio no Brasil desde a cobrança por mensagem de julho de 2025, segundo [Wati](https://www.wati.io/pt-br/blog/precos-da-plataforma-do-whatsapp-business/), consulta em 2026-12-20), SMS, cartão impresso, integração com CRM e com sistemas de agenda, cupom e programa de fidelidade.

Conta do Tamanho do MVP pela [`core-stack.md`](../../.claude/core-stack.md): importar planilha 1,5 + clientes e datas 1,5 + modelos de cartão com logo 1,5 + página pública do cartão 1,5 + tarefa agendada 2,5 + template de e-mail 0,5 + lista do dia com `wa.me` 0,5 + campanha de fim de ano 1 = 10,5 dias. Nota 4. O upload do logo usa o Cloud Storage do core, que pede o plano Blaze, e o agendador pede o Vercel Pro; os dois entram no custo do `/monetize`, junto com o volume de e-mail de uma campanha de fim de ano (2.000 envios num dia passam do plano grátis do Resend).

## Por que agora

Duas mudanças tornam o atalho manual do WhatsApp a saída barata. A Meta passou a cobrar por mensagem entregue em julho de 2025, e a mensagem de marketing é a categoria mais cara (US$ 0,0625 no Brasil, fonte acima): mandar 500 cartões automáticos por WhatsApp custa uns US$ 31 por ano só de tarifa, antes do provedor. E o Mailchimp tirou a automação do plano grátis: segundo a TechRadar, desde janeiro de 2026 o plano grátis tem 250 contatos e as automações ficaram só para quem paga ([TechRadar](https://www.techradar.com/reviews/mailchimp), consulta em 2026-12-20). Quem montava o e-mail de aniversário de graça ali perdeu essa saída.

## Diferencial

O substituto grátis mais forte não é o Google Agenda com o Canva, como o pedido supunha: é o Brevo. O plano grátis guarda até 100 mil contatos, deixa até 2.000 entrarem em automações e manda 300 e-mails por dia, com o selo "Sent with Brevo" ([Brevo](https://help.brevo.com/hc/en-us/articles/208580669), consulta em 2026-12-20), e tem interface em português e espanhol. Com um campo de data e um fluxo montado à mão, ele manda o e-mail de aniversário.

O que o produto faz e o Brevo não faz:

- **Cartão pronto com a marca, sem montar nada.** O negócio sobe a planilha e o logo e escolhe um modelo; no Brevo, ele precisa criar o campo de data, o fluxo e o e-mail, e o resultado é um e-mail de marketing, não um cartão aberto num link.
- **A lista do dia para o WhatsApp.** O Brevo manda WhatsApp só pela API paga; aqui o profissional abre a lista, toca no botão e manda do próprio número, onde o cliente responde.
- **Datas além do aniversário, com nome.** Compra do imóvel, renovação da apólice, primeira consulta: cada uma vira um motivo de contato no ano.

Contra os sistemas que já trazem aniversário (iClinic no plano Plus, AgendaPro, WebSics para corretor de seguros, Sage 50 em Portugal), a diferença é servir a quem não usa nenhum deles ou usa um que só lista os aniversariantes. O iClinic, por exemplo, manda um e-mail de aniversário de texto ([iClinic](https://intercom.help/iclinic-bc30384852a6/pt-BR/articles/5189794-como-configurar-o-e-mail-de-aniversariante)); o WebSics mostra o relatório de aniversariantes na tela inicial ([App Store](https://apps.apple.com/ba/app/websics/id768294408)). Consultas em 2026-12-20.

O que ainda não está provado: que o profissional pague R$ 39 por mês pelo cartão pronto e pela lista do WhatsApp quando o Brevo faz o e-mail de graça. Sem concorrente pago em português ou espanhol para o mesmo público, a Disposição a pagar tende a ficar em 2 ou 3 na Triagem.

## Primeiros clientes

- **Loop do cartão.** Cada cartão é uma página com a marca do negócio e um "feito com" no rodapé, aberta pelo cliente. Parte desses clientes também tem negócio (o cliente do contador é dono de empresa). É hipótese: não há taxa de conversão medida.
- **Comunidades de corretores.** Grupos de corretores de imóveis e de seguros no Facebook, no Instagram e nos sindicatos (CRECI, Sincor). Canal nomeado, mas sem contato feito.
- **Busca de cauda longa.** "mensagem de aniversário para clientes", "cartão de fim de ano para clientes", "felicitación de cumpleaños para clientes". A primeira página é de blogs de fornecedores de WhatsApp (Zenvia, SleekFlow, AiSensy, SocialHub), não de um produto que faça o cartão (busca em 2026-12-20). Uma página com modelos grátis, que leva ao envio automático, pode competir ali.

## Vantagem de quem faz

Nenhuma informada. Sem acesso a corretores, contadores ou clínicas, a Aquisição depende do loop do cartão e da busca.

## Quem já cobra

Consultas em 2026-12-20.

| Produto | Preço | O que faz | Onde não atua |
| --- | --- | --- | --- |
| [BirthdayBot](https://birthdaybot.io/pricing) | A partir de US$ 5/mês | Cartão de aniversário automático | Só inglês, foco em equipe |
| [eCardWidget](https://ecardwidget.com/?p=242888) | Grátis até 5 cartões/mês; US$ 30/mês com 200 | Cartão digital agendado para clientes | Só inglês, sem WhatsApp |
| [CardClan](https://www.getapp.com/customer-management-software/a/cardclan) | A partir de US$ 9,99/usuário/mês | Cartão em vídeo e envio em massa por CSV | Só inglês; não achei automação por data |
| [Hallmark Business](https://hallmarkbusiness.com/automatic-mailings) | US$ 2,13 a 3,67 por cartão impresso | Cartão impresso automático | Só EUA |
| [Yotru](https://yotru.com/pt/solucoes/cartao-aniversario-clientes) | € 2,19 a 3,29 por cartão, sem IVA | Cartão impresso por correio, com API | Impresso; Portugal e EUA |
| [Happy Birthday Email](https://apps.shopify.com/happy-birthday-email?locale=es) (Shopify) | US$ 10 e 20/mês | E-mail de aniversário com cupom | Só loja Shopify |
| [Feliz Cumple](https://apps.shopify.com/birthday-app) (Shopify) | Até US$ 40/mês | Saudação de aniversário com cupom | Só loja Shopify |
| [iClinic](https://intercom.help/iclinic-bc30384852a6/pt-BR/articles/5189794-como-configurar-o-e-mail-de-aniversariante) | Plano Plus | E-mail de aniversário ao paciente | Só para quem usa o sistema |
| [SendPulse](https://sendpulse.com/br/pricing/messengers?country=BR) | A partir de R$ 76/mês, no anual | Mensageria com automação | Ferramenta genérica, sem cartão |

O que resolve de graça:

- **Brevo**, plano grátis: e-mail de aniversário automático para até 2.000 contatos em automações, 300 e-mails por dia ([Brevo](https://help.brevo.com/hc/en-us/articles/208580669)).
- **Nuvem Marketing**, para quem tem loja na Nuvemshop: automação de aniversário por e-mail ([Nuvemshop](https://atendimento.nuvemshop.com.br/pt_BR/configuracao-inicial/como-configurar-um-automation-de-aniversario)).
- **Google Agenda, Canva e WhatsApp**, à mão.

## Monetização hipotética

Paga o negócio, por assinatura mensal: R$ 39 por mês até 500 clientes cadastrados (US$ 6,76), e um plano maior, por volta de R$ 79, até 2.000. Em 12 meses, o plano de entrada rende R$ 468 (US$ 81); o maior, R$ 948 (US$ 164). Na Espanha e em Portugal, perto de € 7 e € 14 por mês. Câmbio: US$ 1 = R$ 5,77 em 2026-12-16 ([Brasil 61](https://brasil61.com/n/preco-do-dolar-fecha-em-r-5-77-e-euro-encerra-a-r-6-15-bras2617642)); o pedido usava R$ 5,008 de outubro e chegava a US$ 94 no ano.

O motivo para pagar todo mês é que os aniversários caem o ano inteiro: o cartão sai toda semana, e parar de pagar é parar de mandar. A campanha de fim de ano concentra o valor em dezembro, o que traz o risco de o cliente assinar em novembro e cancelar em janeiro. O `/monetize` decide se o plano anual com desconto entra já no lançamento.

US$ 81 fica no começo da faixa de Potencial de receita 4 (de US$ 80 a US$ 200 por cliente no primeiro ano). Com câmbio um pouco mais alto, cai para 3.

## Avisos das lições

- **`substituto-gratis`** (todas as 19 ideias do portfólio). O Brevo grátis entrega o e-mail de aniversário. A Triagem precisa mostrar que o cartão pronto e a lista do WhatsApp valem R$ 39 por mês para quem tem o Brevo à mão; sem isso, a Disposição a pagar fica em 2, como no APPCC Digital, que passou no limite com 2 e caiu na etapa seguinte.
- **`copia-facil`** (13 ideias). iClinic, AgendaPro, WebSics e Sage 50 já guardam a data do cliente e podem pôr um cartão com logo em semanas. O que se acumula com o uso aqui é pouco: a lista de datas, que a planilha também guarda.
- **Mural Coletivo** (reprovada na Decisão em 2026-12-11, nota 23 de 35, dossiê só no git). Era cartão coletivo para colegas, outro público, mas caiu por algo parecido: a automação de aniversário que sustentava o plano pago já existia em apps do Slack e no Gusto, e só 1 de 50 compradores simulados quis o plano de equipe. Aqui o rascunho já nomeia os substitutos; a Triagem precisa achar comprador para a assinatura, não para o cartão avulso.
- **`sem-canal`** (7 ideias). As comunidades de corretores são canal nomeado, mas ninguém do lado de quem pediu tem acesso a elas. O Lance Certo reprovou com Aquisição 2 por isso.
- **`ticket-baixo`** não se aplica: a troca do pacote de R$ 19 pela assinatura é justamente o que a ideia propõe.
