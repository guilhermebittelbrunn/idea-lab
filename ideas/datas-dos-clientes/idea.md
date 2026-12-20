---
id: datas-dos-clientes
title: Datas dos Clientes
status: proposed
etapa: idea
veredito: continue
data: 2026-12-20
resumo: "Versão lapidada: aviso de renovação de apólice (60, 30 e 7 dias antes) e de aniversário para corretor de seguros autônomo, com registro de cada aviso e lista do dia no WhatsApp do corretor, a R$ 49 por mês (US$ 102 no ano)."
---

# Datas dos Clientes

> **Versão lapidada em 2026-12-20**, da versão `A` do `refine.md`: a ideia original (cartão de aniversário e de fim de ano para qualquer profissional, R$ 39) reprovou com nota 23 de 35.
>
> **Etapa:** Rascunhos (`/idea`), reescrito pela lapidação · **Resultado:** versão pronta para a Triagem · 2026-12-20
>
> Aviso de renovação de apólice (60, 30 e 7 dias antes) e de aniversário para corretor de seguros autônomo, com registro de cada aviso e lista do dia no WhatsApp do corretor, a R$ 49 por mês (US$ 102 no ano).
>
> **Próximo passo:** a Triagem confere se o corretor sem sistema de gestão paga R$ 49 por um aviso de renovação com registro, quando o Brevo e o Agendor grátis existem.

"Datas dos Clientes" é nome de trabalho. O nome visível sai da Marca (`/brand`) e precisa funcionar em português e espanhol.

A ideia veio de uma proposta da aba Descobertas (pacotes de modelos de aniversário e de cartão de Natal, R$ 19 cada). A primeira triagem mostrou que o público manda o parabéns à mão no WhatsApp e que o Brevo grátis manda o e-mail. O que o corretor de seguros tem de diferente é uma data que vale dinheiro e que a lei trata como dever dele: a renovação da apólice.

## Problema

O corretor de seguros autônomo guarda os vencimentos numa planilha, na agenda ou no sistema da seguradora, e a renovação depende de ele lembrar de avisar o segurado a tempo. Se o aviso não sai, o segurado fica sem cobertura ou muda de corretor. A Lei 14.430/22 incluiu entre as atribuições do corretor a assistência ao segurado na renovação; a omissão pode gerar dever de indenizar e responsabilização administrativa e cível, com multa de R$ 30.000 a R$ 1.000.000 pela Resolução CNSP 382/2020 ([CQCS](https://cqcs.com.br/noticia/falta-de-assistencia-na-renovacao-pode-responsabilizar-corretores/), 2026-06-22, consulta em 2026-12-20). Há quem discorde: a Agger diz que, na maioria dos contratos, a renovação é do segurado ([Agger](https://www.agger.com.br/?p=634)); o que o corretor não tem hoje é um registro de que avisou.

O sistema de gestão resolve, mas custa de R$ 105,76 a R$ 198 por mês por usuário ([Hackceleration](https://hackceleration.com/pt/labs/funcionalidades/sistema-gestao-corretora-seguros), 2026-12-20), e muitos corretores autônomos seguem na planilha.

## Público

Corretor de seguros pessoa física, autônomo, com 100 a 500 apólices ativas e sem sistema de gestão, ou com um que só lista os vencimentos. O Brasil tem 85.209 corretores pessoa física ativos ([CQCS](https://cqcs.com.br/noticia/mercado-alcanca-marca-inedita-de-85-mil-corretores-pessoas-fisicas/), 2026-07-22). Quem paga é o corretor; quem recebe o aviso é o segurado, sem conta e sem login.

## Mercados-alvo

- **Português, Brasil.** Cobrança por cartão e Pix pela Stripe. O WhatsApp é onde o segurado responde; o app grátis do WhatsApp Business não manda mensagem por data.
- **Espanhol (Espanha, México e outros).** Fica como expansão: o aviso de renovação 60 dias antes é ponto de retenção da correduría e e-mail em massa e WhatsApp vêm à parte nos CRMs ([Clientify](https://clientify.com/blog/crm/mejores-crm-corredurias-seguros), 2026-12-20), mas não há acesso a corredores e a regra legal é outra. A versão `corretor-renovacao-es` do `variants.md` não passou do 24.
- **Português de Portugal e inglês** ficam fora do lançamento.

## Solução

O menor produto que resolve:

1. importar apólices por planilha (nome do segurado, telefone, e-mail, ramo, seguradora, data de vencimento e aniversário);
2. aviso automático por e-mail 60, 30 e 7 dias antes do vencimento, com o logo do corretor e um link para uma página da apólice, sem login;
3. lista do dia no painel, com um botão `wa.me` por segurado e a mensagem pronta, para mandar do WhatsApp do próprio corretor;
4. registro de cada aviso (data e hora de envio, se o link foi aberto), exportável, como prova de assistência na renovação;
5. aviso de aniversário do segurado, com um cartão simples.

Fica de fora: WhatsApp por API (fora do core; US$ 0,0625 por mensagem de marketing no Brasil, [Wati](https://www.wati.io/pt-br/blog/precos-da-plataforma-do-whatsapp-business/), 2026-12-20), SMS, cartão impresso, integração com seguradoras ou com o multicálculo, e a campanha de fim de ano, que sai do primeiro lançamento.

Conta do Tamanho do MVP pela [`core-stack.md`](../../.claude/core-stack.md): importar planilha 1,5 + apólices e datas 1,5 + página pública do aviso com o logo 1,5 + tarefa agendada 2,5 + template de e-mail 0,5 + lista do dia com `wa.me` 0,5 + registro de avisos 0,5 = 8,5 dias. Nota 4. O agendador pede o Vercel Pro e o upload do logo usa o Cloud Storage do core (plano Blaze); os dois entram no custo do `/monetize`.

## Diferencial

Os substitutos grátis são o Brevo (até 2.000 contatos em automações, 300 e-mails por dia, [Brevo](https://help.brevo.com/hc/en-us/articles/208580669)) e o plano grátis do Agendor (contatos, tarefas e funil, até 3 usuários; o envio de e-mail com modelo só entra no Pro, a R$ 59 por usuário, [Agendor](https://agendor.com.br/planos-precos), 2026-12-20). Nenhum dos dois guarda o registro de cada aviso de renovação enviado, com data, hora e abertura do link.

O que o produto faz a mais:

- **Registro do aviso de renovação**, que serve de prova de que o corretor assistiu o segurado.
- **Aviso 60, 30 e 7 dias antes**, sem montar fluxo nem campo de data.
- **Lista do dia para o WhatsApp do corretor**, onde o segurado responde, sem API e sem custo por mensagem.

Contra Segfy (R$ 187), Agger ONE (R$ 198 por licença) e SeguroLink (R$ 105,76), a diferença é o preço, menos da metade, e o recorte: só renovação e aniversário, para quem não precisa de gestão completa.

O que ainda não está provado: que o corretor sem sistema pague R$ 49 por mês por isso. A versão `corretor-renovacao` da triagem anterior ficou com Disposição a pagar 2: 4 dos 8 corretores do painel já usavam sistema que lista datas.

## Primeiros clientes

- **Comunidades e canais de corretores.** O CQCS administra o grupo de WhatsApp Bom Dia Seguro (mais de 4 mil profissionais em 2019, [CQCS](https://cqcs.com.br/noticia/corretores-podem-participar-de-grupo-exclusivo-sobre-seguros-no-whatsapp/)), e a Fenacor diz que cerca de 85% dos corretores usam redes sociais com clientes. Sindicatos (Sincor) e canais de conteúdo também. Canal nomeado, sem contato feito.
- **Busca de cauda longa.** "planilha de vencimento de apólice", "aviso de renovação de seguro para cliente", "como avisar cliente que a apólice vai vencer".
- **Loop do aviso.** A página do aviso leva um "feito com" no rodapé. O segurado quase nunca é corretor, então o loop é fraco: não conta como evidência.

## Vantagem de quem faz

Nenhuma informada. Quem fundou não tem acesso a corretores.

## Quem já cobra

Consultas em 2026-12-20.

| Produto | Preço | O que faz | Onde não atua |
| --- | --- | --- | --- |
| [Segfy Gestão](https://hackceleration.com/pt/labs/funcionalidades/sistema-gestao-corretora-seguros) | R$ 187/mês, 1 usuário | Gestão de corretora com multicálculo | Sistema completo, não só avisos |
| [Agger ONE](https://hackceleration.com/pt/labs/funcionalidades/sistema-gestao-corretora-seguros) | R$ 198/licença/mês | Gestão e multicálculo | Idem |
| [SeguroLink](https://hackceleration.com/pt/labs/funcionalidades/sistema-gestao-corretora-seguros) | R$ 105,76/mês, 1 usuário, contrato de 12 meses | Gestão de corretora | Idem |
| [Agendor](https://agendor.com.br/planos-precos) | Grátis até 3 usuários; Pro R$ 59/usuário | CRM com tarefas; automação de renovação por e-mail e WhatsApp, segundo a página para corretoras | Não é só para seguros; e-mail com modelo só no Pro |
| [BirthdayBot](https://birthdaybot.io/pricing) | A partir de US$ 5/mês | Cartão de aniversário automático | Só inglês |
| [eCardWidget](https://ecardwidget.com/?p=242888) | US$ 30/mês com 200 cartões | Cartão digital agendado | Só inglês |

O que resolve de graça: Brevo, Agendor grátis, planilha com alerta de vencimento (Excel ou Google Sheets), Google Agenda e WhatsApp à mão.

## Monetização hipotética

Paga o corretor, por assinatura mensal: R$ 49 por mês até 500 apólices (US$ 8,49). Em 12 meses, R$ 588, ou US$ 102 (câmbio R$ 5,77 em 2026-12-16, [Brasil 61](https://brasil61.com/n/preco-do-dolar-fecha-em-r-5-77-e-euro-encerra-a-r-6-15-bras2617642)). Plano para corretora pequena (3 usuários) fica para o `/monetize` testar. A renovação cai o ano inteiro, então o aviso sai toda semana e parar de pagar é parar de ter o registro; o plano anual com desconto também fica para o `/monetize`.

## Avisos das lições

- **`substituto-gratis`**: o Brevo grátis e o Agendor grátis existem; o que a versão tem a mais é o registro do aviso. A Triagem precisa ver se o painel valoriza isso.
- **`copia-facil`**: Segfy, Agger e Agendor podem pôr um registro de avisos em semanas. O que se acumula com o uso: o histórico de avisos do corretor.
- **`sem-canal`**: o canal é nomeado, mas ninguém do lado de quem pediu tem porta aberta. Aquisição fica em 3 sem piloto.
- **Lição da triagem anterior:** o público quer automatizar o WhatsApp, não o e-mail. A versão manda o aviso por e-mail e deixa o WhatsApp na lista do dia, do número do próprio corretor.
