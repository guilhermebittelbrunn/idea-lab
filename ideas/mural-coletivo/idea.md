---
id: mural-coletivo
title: Mural Coletivo
status: proposed
etapa: idea
veredito: continue
data: 2026-12-10
resumo: Mural digital em grupo para despedida, aniversário e homenagem, entregue numa data marcada. O avulso é a porta de entrada; quem paga a conta é o plano anual de equipe que cria sozinho o mural de aniversário de cada pessoa. Lança em pt e es, onde não achamos concorrente dedicado.
---

# Mural Coletivo

> **Etapa:** Rascunhos (`/idea`) · **Veredito:** continue · 2026-12-10
>
> Mural digital em grupo para despedida, aniversário e homenagem, entregue numa data marcada. O avulso é a porta
> de entrada; quem paga a conta é o plano anual de equipe que cria sozinho o mural de aniversário de cada pessoa.
> Lança em pt e es, onde não achamos concorrente dedicado.
>
> **Próximo passo:** a Triagem precisa achar sinal de que RH e liderança pagam por isso em pt e es, e conferir se
> as plataformas de RH brasileiras já entregam o mural de aniversário de graça.

Para o colega, o líder ou o RH que quer juntar recados de muita gente para uma pessoa: cada um escreve no mesmo
link, e quem recebe ganha tudo de uma vez, na hora marcada.

"Mural Coletivo" é nome de trabalho. O nome visível sai do `/brand`.

## Problema

Alguém do time vai embora, faz aniversário, sai de licença-maternidade ou se aposenta. O recado coletivo hoje tem
três formas, e todas falham em algum ponto:

- o cartão de papel que roda pela sala, que não chega a quem trabalha remoto;
- a enxurrada de mensagens no grupo do WhatsApp, que some no meio das outras conversas e não fica guardada;
- o vídeo ou o cartão montado à mão no Canva, em que o organizador cobra cada colega, junta os textos e diagrama
  tudo sozinho.

Em time remoto ou híbrido, o mais comum é não acontecer nada. Uma pesquisa da GroupTogether com mais de 1.100
profissionais achou 85% em regime híbrido ou remoto
([HR Dive](https://www.hrdive.com/press-release/20260824-how-remote-and-hybrid-teams-are-staying-connected-in-2026/),
consulta em 2026-12-10). O guia de comemorações da Sólides recomenda ao RH um calendário de aniversários e um
mural, físico ou virtual, com espaço para os colegas deixarem recados
([Sólides](https://solides.com.br/blog/aniversario-de-funcionario/), consulta em 2026-12-10). A empresa quer o
ritual, mas alguém precisa lembrar da data e fazer o trabalho.

A frequência depende do tamanho do time. Numa empresa de 100 pessoas há cerca de 100 aniversários por ano, mais
as saídas, as promoções e os tempos de casa. O custo de cada ocasião é uma ou duas horas do organizador e, quando
ninguém organiza, a pessoa homenageada que fica sem nada.

## Público

Quem usa sem pagar: quem escreve o recado (de 10 a 50 pessoas por mural) e quem recebe.

Quem paga, em duas frentes:

- **o organizador avulso**, colega, líder ou amigo, que paga por mural quando quer os recursos completos. O foco
  é a ocasião de trabalho (despedida, aniversário, promoção, licença, aposentadoria, luto de um colega). Ocasião
  pessoal, como aniversário de amigo, funciona igual e não exige nada a mais, mas não guia o produto;
- **o RH ou a liderança** de empresas de 20 a 500 pessoas, que paga o plano anual de equipe para que nenhum
  aniversário ou tempo de casa passe em branco.

O pedido já diz que a receita vem do plano de equipe e que o avulso é porta de entrada. Esta é a leitura adotada.

## Mercados-alvo

- **Português (Brasil e Portugal), para lançar.** As buscas por cartão ou mural coletivo de despedida trazem
  textos prontos (Pensador, Meu Tudo) e modelos do Canva para preencher sozinho, e nenhum produto em que várias
  pessoas escrevem no mesmo cartão
  ([Pensador](https://www.pensador.com/despedida_dos_colegas/),
  [Canva](https://www.canva.com/pt_br/cartoes/modelos/despedidas/), consulta em 2026-12-10). O risco local são as
  plataformas de RH (Sólides, Runa, redes sociais corporativas como a da Senior) que já têm comunicados e
  aniversariantes do mês; a Triagem confere se alguma faz o mural com entrega.
- **Espanhol (México, Espanha, Colômbia, Argentina e Chile), para lançar.** A busca por "tarjeta grupal" de
  despedida devolve os modelos do Canva de cada país e listas de frases
  ([Canva México](https://canva.com/es_mx/tarjetas/plantillas/despedida/),
  [Crehana](https://www.crehana.com/business/descargables/mensajes-despedida-de-trabajo/), consulta em
  2026-12-10). Nenhum produto dedicado apareceu.
- **Inglês (EUA, Reino Unido, Canadá e Austrália), como expansão.** O mercado tem Kudoboard e GroupGreeting com
  avaliações boas: o Kudoboard tem 4,9 de 707 avaliações no
  [Capterra](https://capterra.com/p/182991/Kudoboard/) e plano Business de US$ 299 por ano
  ([G2](https://www.g2.com/products/kudoboard/pricing)), consultas em 2026-12-10. O Kudoboard não tem interface
  em português nem em espanhol: a central de ajuda dele manda usar a tradução do navegador
  ([Kudoboard](https://support.kudoboard.com/hc/en-us/articles/47482394029843-Can-Kudoboard-be-translated),
  consulta em 2026-12-10). Entrar em inglês é competir num mercado cheio, por isso fica para depois.

O problema é o mesmo nos três idiomas. O que muda é o pagamento (Pix no Brasil, MB Way em Portugal, cartão e OXXO
no México, cartão no resto, todos pela Stripe) e a forma de comprar do RH: a empresa pode exigir nota fiscal no Brasil
e CFDI no México, o que o `/monetize` precisa conferir. A lista de aniversários é dado pessoal de funcionário,
coberto pela LGPD no Brasil e pelo GDPR em Portugal e na Espanha; o produto guarda só nome, e-mail e dia e mês do
aniversário, sem o ano.

## Solução

O menor produto que resolve:

1. **Criar o mural em um minuto:** para quem é, a ocasião, a data e hora de entrega e um tema visual. O
   organizador recebe um link para mandar no grupo.
2. **Página pública do recado:** quem abre o link escreve o texto e pode pôr uma foto, sem criar conta. Vê os
   recados dos outros, mas a pessoa homenageada não vê nada antes da hora.
3. **Lembrete:** o organizador cola os e-mails dos colegas e o produto lembra quem ainda não escreveu, um dia
   antes da entrega.
4. **Entrega agendada:** na data marcada, quem recebe ganha um e-mail com o link da página de revelação, que pode
   guardar ou baixar em PDF.
5. **Moderação mínima:** o organizador apaga qualquer recado antes da entrega.
6. **Plano de equipe:** o RH sobe uma planilha com nome, e-mail, aniversário e data de admissão. Uma semana antes
   de cada data, o produto cria o mural, convida o time da pessoa e entrega no dia, sem ninguém precisar lembrar.

Fica de fora do MVP: GIF de banco externo, vídeo e áudio nos recados, integração com Slack e Teams, cartão
impresso, vale-presente e vaquinha em dinheiro, importação automática do sistema de RH e aplicativo nativo. Vídeo
é armazenamento caro e fora do core; vaquinha mexe com dinheiro de terceiros.

## Por que agora

O trabalho híbrido e remoto virou o padrão para quem trabalha em escritório (85% dos 1.100 profissionais da
pesquisa da GroupTogether, citada acima), e o cartão que roda pela sala não alcança metade do time. O relatório
de reconhecimento da O.C. Tanner de 2026 recomenda que líderes marquem aniversários, tempos de casa e momentos da
vida da pessoa, e não só as entregas
([Workhuman](https://www.workhuman.com/blog/virtual-employee-appreciation-ideas/) e
[O.C. Tanner](https://www.octanner.com/articles/virtual-employee-appreciation-ideas), consulta em 2026-12-10). Em
inglês, esse hábito já tem produto pago; em português e espanhol, ainda é feito no Canva e no WhatsApp.

## Diferencial

Contra o WhatsApp, o produto entrega tudo junto, numa data marcada, numa página que fica guardada. Contra o Canva,
ninguém precisa juntar e diagramar os recados: cada pessoa escreve no próprio link. Contra o Padlet grátis, que
nasceu para sala de aula, há entrega agendada, revelação só na hora e lembrete para quem não escreveu.

Contra o Kudoboard e o GroupGreeting, a interface e o suporte em português e espanhol, com Pix e meios de
pagamento locais, numa região onde eles não atendem no idioma.

Para o RH, a automação dos aniversários e tempos de casa: o mural de cada pessoa nasce sozinho a partir da
planilha, e ninguém precisa lembrar da data. Nenhum dos substitutos grátis faz isso. O que se acumula com o uso é
a lista de datas da empresa e o histórico de murais de cada pessoa.

Preço menor que o Kudoboard é consequência, não o diferencial.

## Primeiros clientes

- **Loop do produto.** Cada mural é aberto por 10 a 50 pessoas, que escrevem o recado e veem "crie o seu" no fim
  da página. Quem recebe também vira organizador da próxima ocasião. Esse é o canal principal do avulso.
- **Busca orgânica.** "Mensagem de despedida colega de trabalho", "cartão de despedida", "mensaje de despedida
  compañero de trabajo" e "tarjeta de despedida" têm na primeira página só listas de frases e modelos do Canva.
  Uma página de frases com o botão "juntar os recados do time num mural" concorre ali sem anúncio.
- **RH no LinkedIn.** Comunidades de gente e cultura e de endomarketing em pt e es. O plano de equipe nasce do
  avulso: o organizador que usou num aniversário leva o produto para o RH.

O caminho até o RH ainda é hipótese: é o canal B2B que a Triagem precisa nomear (veja "Avisos das lições").

## Monetização hipotética

- **Grátis:** um mural com até 10 recados, só texto, com a marca do produto.
- **Mural avulso:** recados sem limite, fotos, PDF, tema e lembretes. Cerca de R$ 19 (uns US$ 4) em pt e es, e
  US$ 7 em inglês. Compra única por ocasião.
- **Plano de equipe anual:** murais sem limite e a automação de aniversários e tempos de casa. R$ 590 por ano
  (uns US$ 110) em pt e es; US$ 149 em inglês, abaixo dos US$ 299 do Kudoboard Business.

A receita que paga a conta é o plano de equipe, que renova todo ano porque os aniversários voltam todo ano. O
avulso sozinho é ticket baixo. Câmbio aproximado; o `/monetize` confere preço e câmbio com fonte.

## Avisos das lições

- **`substituto-gratis`** (as oito ideias do portfólio). WhatsApp, Canva e Padlet grátis cobrem o mural em si. O
  que esta ideia precisa mostrar é que a entrega agendada, a revelação e a automação de aniversários valem
  dinheiro para alguém. Sem isso, Disposição a pagar fica em 2. Risco novo aqui: as plataformas de RH
  brasileiras (Sólides, Runa) podem já ter mural de aniversariantes dentro do plano que a empresa paga.
- **`ticket-baixo`** (`garantia-guardada`, `a-ideia-e-fazer-uma`). O avulso de R$ 19 repete o padrão. A ideia
  só escapa se o plano de equipe tiver sinal de compra em pt ou es.
- **`sem-canal`** (`assinaturas-em-dia`, cuja variante `saas-equipe` reprovou por não ter canal B2B nomeado). O
  loop do mural alcança organizadores, não necessariamente o RH. A Triagem precisa de um canal nomeado para chegar
  a quem compra o plano de equipe, ou de evidência de que organizador vira cliente de equipe.
- **`copia-facil`** (seis ideias). O Kudoboard pode lançar português e espanhol quando quiser. O que segura é a
  lista de datas e o histórico de murais da empresa, que só existem depois de uso; a Triagem avalia se isso basta.
- **`mercado-cheio`** vale para o inglês, não para pt e es. Por isso o inglês é expansão.

## Perguntas em aberto

Nenhuma para quem pediu. O nome visível sai no `/brand`, e o público está definido pelo pedido.
