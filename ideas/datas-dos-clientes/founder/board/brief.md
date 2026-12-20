# Datas dos Clientes (nome de trabalho)

- What it is: um serviço web que avisa sozinho o segurado de um corretor de seguros, 60, 30 e 7 dias antes do vencimento da apólice, com o logo do corretor e uma página por link sem login, e guarda o registro de cada aviso (data, hora, se o link foi aberto). O corretor também ganha a lista do dia, com um botão `wa.me` por segurado e a mensagem pronta, para mandar do próprio WhatsApp. Avisa também o aniversário do segurado.
- Who it is for: corretor de seguros pessoa física, autônomo, com 100 a 500 apólices ativas, sem sistema de gestão ou com um que só lista vencimentos. Quem paga é o corretor; quem recebe o aviso é o segurado.
- What it sells, at what price: assinatura de R$ 49 por mês (US$ 8,49) até 500 apólices; US$ 102 no primeiro ano. Cancela quando quiser.
- Where and how: online, em português do Brasil. Aquisição por comunidades e canais de corretores (grupo de WhatsApp do CQCS, sindicatos como o Sincor) e busca de cauda longa ("planilha de vencimento de apólice"). Entrega por e-mail e painel web; o corretor importa a planilha uma vez.
- Budget and constraints: MVP de 8,5 dias sobre o next-boilerplate (Next.js, Firebase, Stripe, Resend), sem anúncio pago, sem WhatsApp por API, sem integração com seguradora. Quem fundou não tem acesso a corretores.
- Concorrência já levantada: substitutos grátis são o Brevo (e-mail automático até 2.000 contatos) e o Agendor grátis (contatos e tarefas; e-mail com modelo só no Pro, R$ 59 por usuário). Sistemas de corretor: Segfy Gestão R$ 187/mês, Agger ONE R$ 198 por licença, SeguroLink R$ 105,76. Planilha com alerta e WhatsApp à mão. A Lei 14.430/22 inclui entre as atribuições do corretor a assistência ao segurado na renovação, com possível dever de indenizar por omissão.

## Pitch que o comprador vê
Datas dos Clientes, um serviço que avisa seus segurados da renovação da apólice sem você precisar lembrar, e guarda a prova de que você avisou.
Você sobe a planilha de apólices uma vez (segurado, telefone, e-mail, ramo, seguradora e vencimento). Faltando 60, 30 e 7 dias, o segurado recebe um e-mail com o seu logo e um link para a página da apólice. Você ganha a lista do dia, com um botão que abre o seu WhatsApp com a mensagem pronta, e o registro de cada aviso: data, hora e se o segurado abriu o link. O aniversário do segurado também vai na lista.
Preço: R$ 49 por mês até 500 apólices, cancela quando quiser.
Existem ferramentas grátis (como o Brevo e o plano grátis do Agendor) e sistemas de gestão para corretor de R$ 105 a R$ 198 por mês; este serviço faz só o aviso de renovação, com registro, por menos da metade do preço de um sistema.

## Contexto extra
Esta é a versão lapidada da ideia. A versão anterior (cartão de aniversário e de fim de ano para qualquer profissional, R$ 39 por mês) reprovou: 0 de 20 compradores simulados pagariam, porque já mandam o parabéns no WhatsApp e o Brevo grátis manda o e-mail. O conselho anterior (2 investiriam com condições, 1 não) apontou o Brevo grátis, a falta de acesso aos corretores e a falta de prova de que alguém paga. Esta versão muda o comprador (só corretor de seguros), o motivo (renovação de apólice, dever do corretor pela Lei 14.430/22) e o que soma (registro de cada aviso).
Fontes: CQCS 2026-06-22 (Lei 14.430/22 e responsabilidade na renovação); Hackceleration 2026-12-20 (preços Segfy R$ 187, Agger ONE R$ 198, SeguroLink R$ 105,76, Agendor grátis e Pro R$ 59); 85.209 corretores pessoa física ativos (CQCS, 2026-07-22).
