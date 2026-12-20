---
id: roteiro-do-cerimonial
title: Roteiro do Cerimonial
status: proposed
etapa: idea
veredito: continue
data: 2026-12-20
resumo: "Painel da cerimonialista para tocar vários casamentos: checklist, fornecedores com parcelas, a lista de parcelas a vencer de todos os eventos e o cronograma do dia num link por fornecedor, com aviso de mudança pelo WhatsApp. R$ 79 por mês (US$ 15,80), pausável nos meses sem evento."
---

# Roteiro do Cerimonial

> **Etapa:** Rascunhos (`/idea`) · **Resultado:** rascunho pronto para a triagem · 2026-12-20
>
> Painel da cerimonialista para tocar vários casamentos: checklist, fornecedores com parcelas, a lista de parcelas a vencer de todos os eventos e o cronograma do dia num link por fornecedor, com aviso de mudança pelo WhatsApp. R$ 79 por mês (US$ 15,80), pausável nos meses sem evento. O planning.wedding é grátis, mas só compartilha o projeto inteiro e não lista parcelas entre eventos.
>
> **Próximo passo:** a Triagem roda de novo sobre esta versão lapidada e confere se a diferença para o planning.wedding grátis basta para a cerimonialista pagar.

Versão lapidada em 2026-12-20 (versão B do `refine.md`): sai o portal do casal, entram o link por fornecedor só com o que é dele, a lista de parcelas entre eventos, o aviso de mudança pelo WhatsApp e a assinatura pausável. A versão anterior está no git.

"Roteiro do Cerimonial" é nome de trabalho. O nome visível sai da Marca (`/brand`) e precisa funcionar em espanhol.

Para quem organiza casamentos por profissão e toca vários ao mesmo tempo, um painel por evento com checklist,
fornecedores e parcelas, e o cronograma do dia num link que cada fornecedor abre sem cadastro e sempre na versão
atual.

## Problema

Cada casamento tem de 10 a 20 fornecedores, parcelas com vencimento ao longo de meses, um checklist que começa um
ano antes e um cronograma minuto a minuto no dia. A cerimonialista guarda isso em planilha, em PDF e num grupo de
WhatsApp por evento, e costuma ter vários eventos abertos ao mesmo tempo.

Dois pontos doem mais:

- **Cronograma desatualizado.** O roteiro muda na véspera (horário da cerimônia, entrada dos padrinhos, troca de
  fornecedor), e o DJ, o buffet e o fotógrafo ficam com PDFs de datas diferentes. O erro aparece no dia, na frente
  dos convidados.
- **Parcela esquecida.** O casal paga os fornecedores em parcelas, e a cerimonialista é quem acompanha. Uma parcela
  que passa do vencimento vira cobrança do fornecedor e desgaste com o casal, que pagou de R$ 2.000 a R$ 5.000 pela
  assessoria ([Cronoshare](https://www.cronoshare.com.br/quanto-custa/cerimonialista-casamento), consulta em
  2026-12-20).

A frequência é a do trabalho dela: toda semana, em cada evento aberto, e de novo nos dias que antecedem cada
casamento.

## Público

**Quem paga:** a cerimonialista, assessora de casamento ou wedding planner autônoma, ou uma equipe pequena (2 a 5
pessoas), que faz de alguns a dezenas de eventos por ano. Também atende festas de 15 anos e eventos sociais
parecidos.

**Quem usa de graça:** os fornecedores, que abrem o cronograma do dia por um link próprio, sem criar conta. O casal
fica com o projeto que a cerimonialista já divide hoje; o portal dele não está no MVP.

Fica fora o casal que organiza o próprio casamento: ele tem app grátis em toda parte (Casamentos.com.br, Zola,
iCasei) e não paga mensalidade.

## Mercados-alvo

Os três idiomas do core, com português e espanhol na frente, como o pedido sugere:

- **Português (Brasil e Portugal).** É onde o pedido nasceu e onde a cerimonialista é profissão comum. No Brasil já
  existe o Assessoria VIP, citado pela Casar.com como principal plataforma de gestão do setor
  ([ABC da Comunicação](https://www.abcdacomunicacao.com.br/casar-com-confirma-jaeder-barreto-como-palestrante-do-vip-day/),
  consulta em 2026-12-20). Cobrança em cartão e Pix pela Stripe; em Portugal, cartão e MB Way.
- **Espanhol (México, Espanha, Colômbia, Argentina e Chile).** A organizadora de bodas ("wedding planner",
  "organizadora de bodas") existe igual. A busca achou o Wedinest (Barcelona, sem preço publicado) e ferramentas em
  inglês; não achou um concorrente pago com força em espanhol. A Triagem confere. Cobrança em cartão; no México,
  OXXO pela Stripe.
- **Inglês (EUA, Reino Unido, Canadá e Austrália).** O problema é o mesmo, mas o mercado tem Aisle Planner,
  HoneyBook, Dubsado, Planning Pod e DeskWedding. Fica por último, como expansão, e não sai da lista.

## Solução

O menor produto que resolve:

- **Evento a partir de modelo.** Casamento ou 15 anos, com a data; o checklist vem montado em meses antes do evento
  e a cerimonialista ajusta.
- **Fornecedores com parcelas.** Contato, categoria, valor total, parcelas com vencimento e quem paga (casal ou
  assessoria). Uma tela junta as parcelas que vencem nos próximos dias, de todos os eventos.
- **Cronograma do dia por link, um por fornecedor.** Lista de horários com responsável. Cada fornecedor recebe um
  link (ou QR code) que mostra só o cronograma, sem orçamento nem pagamentos do casal, com destaque para o que é
  dele e para o que mudou desde a última vez que abriu.
- **Aviso de mudança pelo WhatsApp.** Quando o horário muda, um botão abre o WhatsApp de cada fornecedor afetado
  com o link e a mensagem pronta (link `wa.me`, sem integração paga). O envio é da cerimonialista, não do produto.
- **Assinatura pausável.** Ela pausa a cobrança nos meses sem evento.
- **Conta da cerimonialista** com vários eventos ativos e e-mail de acesso.

Fica de fora no MVP: portal do casal (o planning.wedding já dá, de graça), proposta comercial e contrato da
cerimonialista, cobrança do casal, lista de convidados e RSVP, mapa de mesas, site do casamento e lembretes
agendados por e-mail ou WhatsApp (segunda versão).

## Por que agora

- O dinheiro de software para wedding planner já circula em dólar: Aisle Planner, HoneyBook e DeskWedding cobram de
  US$ 19 a US$ 75 por mês ([DeskWedding na Capterra](https://www.capterra.com/p/10034835/DeskWedding),
  [Aisle Planner](https://www.aisleplanner.com/pricing), consulta em 2026-12-20), e as ferramentas fortes são em
  inglês.
- No Brasil, a ferramenta citada pelo setor é um app de iPhone e iPad (o Assessoria VIP aparece "projetado para iPad,
  não verificado para macOS" na [App Store](https://apps.apple.com/us/app/id1486018283), consulta em 2026-12-20). A
  cerimonialista com Android ou que trabalha no computador fica sem opção nativa.
- O fornecedor de evento já vive no celular e no WhatsApp: um link que abre no navegador chega a ele sem pedir que
  instale nada.

Não há mudança de lei ou de tecnologia que obrigue a troca; o "agora" é a lacuna de idioma e de plataforma.

## Diferencial

O produto concorre com três coisas, e o que ele faz que cada uma não faz:

- **Planilha, PDF e WhatsApp.** O cronograma é um só, e o link de cada fornecedor mostra a versão atual com o que
  mudou. As parcelas de todos os eventos aparecem numa lista por vencimento, em vez de espalhadas por planilhas.
- **planning.wedding (grátis para profissionais).** Entrega checklist, orçamento, fornecedores, cronograma e
  projeto compartilhado com o casal, sem mensalidade ([planning.wedding](https://planning.wedding/software-for-professionals),
  consulta em 2026-12-20). O link dele cobre o projeto inteiro e não seções
  ([portal do casal](https://planning.wedding/wedding-planner-client-portal)): quem o recebe vê também o orçamento e
  os pagamentos, então o fornecedor recebe o cronograma em PDF ou Excel, que envelhece na primeira mudança. O
  orçamento registra pagamentos e vencimentos por projeto, e as páginas lidas não citam uma lista de parcelas a
  vencer entre projetos nem lembrete. É ausência nas páginas, não teste do produto por dentro.
- **Assessoria VIP e Aisle Planner.** O Assessoria VIP é app de iPhone e iPad, em português; o produto é web e roda
  em qualquer aparelho. O Aisle Planner é em inglês e começa em US$ 54,99 por mês.

Preço menor não é o diferencial: o que pesa é o link por fornecedor sem o dinheiro do casal, o aviso de mudança e as
parcelas por vencimento entre eventos. A Triagem confere se o Assessoria VIP já faz isso.

## Primeiros clientes

- **Diretórios com contato público.** O Casamentos.com.br lista cerimonialistas por estado, com perfil e contato
  ([Casamentos.com.br](https://www.casamentos.com.br/fornecedores), consulta em 2026-12-20); o mesmo grupo tem
  Bodas.net (Espanha), Bodas.com.mx e sites irmãos em outros países. Dá para abordar os primeiros 100 um a um, com
  um teste grátis de um evento.
- **Loop do produto.** Cada casamento manda o link do cronograma a 10 a 20 fornecedores. DJ, decorador, buffet e
  fotógrafo trabalham com várias cerimonialistas e veem o produto em uso; o rodapé do link diz com o que foi feito.
  É hipótese: a Triagem estima quantos fornecedores viram indicação.
- **Comunidades.** Grupos de cerimonialistas no Instagram e no Facebook e os cursos de formação de assessoria, onde
  a dúvida "como vocês organizam o cronograma" se repete.

## Vantagem de quem faz

Nenhuma registrada no pedido. Quem pediu não citou acesso a cerimonialistas, a uma associação do setor ou a
fornecedores de evento.

## Quem já cobra

| Produto | Preço | Onde não atua | Fonte (consulta em 2026-12-20) |
| --- | --- | --- | --- |
| Aisle Planner | US$ 54,99/mês (Sales Essentials) a US$ 74,99/mês (até 15 projetos); 30 dias de teste, sem plano grátis | Só inglês | [aisleplanner.com/pricing](https://www.aisleplanner.com/pricing) |
| Assessoria VIP | US$ 10,99, 20,99 e 26,99/mês (Básico, Intermediário, Avançado) | Só iPhone e iPad; 7 avaliações na loja dos EUA | [App Store](https://apps.apple.com/us/app/id1486018283) |
| DeskWedding | US$ 29, 39 e 59/mês | Inglês | [Capterra](https://www.capterra.com/p/10034835/DeskWedding) |
| HoneyBook, Dubsado | US$ 19 a 79/mês e US$ 20 a 40/mês, segundo comparativo da Plutio | CRM e contrato, não cronograma do dia; inglês | [Plutio](https://www.plutio.com/solutions/wedding-planners) |
| planning.wedding | Grátis para profissionais (até 4 cronogramas por projeto); Premium US$ 29 por projeto (US$ 9 a partir do terceiro); perfil profissional US$ 19/mês; white-label US$ 120/mês | Link do projeto inteiro, sem link por fornecedor; sem lista de parcelas entre projetos nas páginas lidas | [planning.wedding](https://planning.wedding/software-for-professionals) |

A página de preços do planning.wedding mostra os três: uso grátis, perfil profissional a US$ 19 por mês e white-label a
US$ 120 por mês ([preços](https://planning.wedding/pricing), consulta em 2026-12-20).

**De graça:** planilha, Google Docs, ClickUp e Airtable com modelos de casamento, os apps dos noivos (Casamentos.com.br,
WeddingHappy, Zola) e o próprio planning.wedding. Os apps dos noivos são feitos para um casamento só; o
planning.wedding é o substituto grátis que conta, e o diferencial acima responde a ele.

## Monetização hipotética

- **Quem paga:** a cerimonialista, por assinatura mensal.
- **Quanto:** R$ 79 por mês (US$ 15,80 pelo câmbio de R$ 5,008 da [Suno](https://www.suno.com.br/analitica/moedas),
  2026-10-07), com até 10 eventos ativos, e a assinatura pode ser pausada nos meses sem evento. Plano grátis com 1
  evento ativo, para a cerimonialista testar num casamento real. Em espanhol, cerca de US$ 15 a US$ 19 por mês, na faixa do Assessoria VIP intermediário.
- **Frequência:** mensal. Ela paga de novo porque sempre tem evento aberto: o casamento seguinte já está no
  checklist antes de o anterior acontecer.
- **Conta grosseira:** 8 meses pagos a R$ 79 dão R$ 632, cerca de US$ 126 por cliente no primeiro ano, sem contar
  desistência. O `/monetize` valida o
  preço e o limite de eventos.

## Avisos das lições

- **`substituto-gratis`** (todas as 19 ideias do portfólio; mais perto desta, `lance-certo` e `appcc-digital`). O
  `lance-certo` reprovou porque o rascunho disse que o substituto não fazia o que o plano grátis dele fazia. Aqui o
  substituto grátis é o planning.wedding, que já tem cronograma, fornecedores e projeto com o casal. A ideia precisa
  mostrar na Triagem, lendo o produto e não só a página de venda, que ele não tem parcelas com vencimento nem link
  vivo por fornecedor, e que a cerimonialista paga por essas duas coisas.
- **`mercado-cheio`** (11 ideias, entre elas `manutencao-de-frota` e `appcc-digital`). No inglês o mercado está
  cheio; no Brasil há o Assessoria VIP. A ideia precisa de um mercado onde ninguém atenda bem no idioma e na
  plataforma (o espanhol é o candidato), com o concorrente conferido por país, como manda a política (seção 10).
- **`so-preco`** (`obra-em-fotos`, `vigilancia-de-marca` e outras). Contra o Aisle Planner, o preço ajuda, mas não
  basta; o que sustenta a troca é o idioma e o link do fornecedor.
- **`copia-facil`** (13 ideias). O planning.wedding ou o Assessoria VIP podem pôr parcelas e link por fornecedor em
  semanas. O que se acumula com o uso são os modelos de checklist e de cronograma da cerimonialista e a rede de
  fornecedores que já abriu o link; a Triagem diz se isso basta.

O pedido também cita uma ideia `planejamento-musical-dj`, que não existe em `ideas/`. Se ela chegar ao board, as
duas podem virar um produto só para fornecedores de evento; por ora esta segue sozinha.
