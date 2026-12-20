---
etapa: triage
veredito: kill
nota: 23
data: 2026-12-20
motivo: Nota 23 de 35. Nenhum dos 20 compradores simulados pagaria R$ 39 por mês, porque mandam a mensagem à mão no WhatsApp e o Brevo grátis já manda o e-mail; a melhor versão alternativa fez 24.
resumo: "Reprovada: nota 23 de 35 (mínimo 25). Nenhum dos 20 compradores simulados pagaria: já mandam a mensagem no WhatsApp com o nome deles, e o Brevo grátis manda o e-mail (Disposição a pagar 2). Melhor versão alternativa: 24."
---

# Triagem: Datas dos Clientes

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-20
>
> Reprovada: nota 23 de 35 (mínimo 25). Nenhum dos 20 compradores simulados pagaria: já mandam a mensagem no WhatsApp com o nome deles, e o Brevo grátis manda o e-mail (Disposição a pagar 2). Melhor versão alternativa: 24.
>
> **Próximo passo:** o card espera a decisão: lapidar e triar de novo (recomendada, nota entre 21 e 24), descartar, seguir mesmo assim ou seguir com a versão alternativa.

## Resultado
**Reprovada: nota 23 de 35 (mínimo 25).** Faltam 2 pontos, sobretudo em Disposição a pagar (2) e Aquisição barata (3). A checagem da Triagem passa nos quatro itens; o que reprova é a nota. Quatro versões alternativas foram testadas (`variants.md`) e a melhor fez 24.

## Notas por critério
| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 3 | Sinais indiretos: vários produtos pagos de cartão automático (BirthdayBot, eCardWidget, CardClan), apps de aniversário na Shopify, blogs de fornecedores de WhatsApp ocupando a busca e sistemas de gestão que já trazem aniversário (consultas de 2026-12-20, ver `founder/competitors.md`). Sem volume de busca público nem avaliações em pt ou es. | Volume de busca por "mensagem de aniversário para clientes" ou avaliações de um produto pago em pt |
| Disposição a pagar | 2 | O Brevo grátis entrega o e-mail de aniversário (até 2.000 contatos, [Brevo](https://help.brevo.com/hc/en-us/articles/208580669)). Pelo teste do substituto grátis, o produto diz o que faz a mais (cartão pronto, lista do WhatsApp, datas com nome), mas o painel não valoriza: 0 de 20 pagariam e a mediana de "caro demais" é perto de R$ 69, com 3 dos 20 colocando o limite em R$ 39. Os concorrentes pagos de cartão são só em inglês. | Três corretores reais que paguem num piloto, ou um concorrente pago em pt com clientes |
| Aquisição barata | 3 | Canal nomeado: mais de 170 mil corretores de seguros registrados na Susep ([CQCS](https://cqcs.com.br/noticia/mercado-alcanca-marca-historica-de-170-mil-corretores-registrados/), 2026-11-03), com grupos e sindicatos. O loop do cartão ("feito com" no rodapé) é hipótese sem taxa medida, e a pessoa que pediu não tem acesso a corretores. O Gmail com IA filtra e-mail de modelo, o que enfraquece a entrega do cartão. | Taxa medida de clique no rodapé, ou uma comunidade de corretores com porta aberta |
| Tamanho do MVP | 4 | Conta da `core-stack.md`: importar planilha 1,5 + clientes e datas 1,5 + modelos de cartão com logo 1,5 + página pública 1,5 + tarefa agendada 2,5 + e-mail 0,5 + lista do dia com `wa.me` 0,5 + campanha de fim de ano 1 = 10,5 dias, nota 4. | Cortar a campanha e as datas livres: 8 dias, nota 4 (sem ganho de faixa) |
| Encaixe no portfólio | 4 | Stack, idiomas e cobrança (cartão e Pix) do core; sem app do portfólio nesse mercado. | Já é o máximo |
| Potencial de receita | 3 | R$ 39 por mês por 12 meses: R$ 468, ou US$ 81 (câmbio R$ 5,77 de 2026-12-16, [Brasil 61](https://brasil61.com/n/preco-do-dolar-fecha-em-r-5-77-e-euro-encerra-a-r-6-15-bras2617642)), no limite da faixa de 4. Com a campanha concentrada em dezembro e o painel colocando o preço no limite do "caro", a receita realista fica abaixo de 80. | Retenção medida e plano anual com desconto |
| Operação enxuta | 4 | Com 100 clientes pagantes: dúvidas de importação de planilha, entrega de e-mail (SPF, DKIM, spam) e pedidos de exclusão de dados, cerca de 2 a 3 horas por semana; sem conteúdo novo toda semana, mas os modelos de cartão pedem curadoria ocasional. | Importador que aceita qualquer planilha sem suporte |
| **Total** | **23/35** | | |

## Checagem da Triagem
- [x] Conselho: a maioria não disse "não investiria": 2 investiriam com condições, 1 não investiria; média 4,0 de 10
- [x] Concorrente cobrando ou demanda de busca: BirthdayBot a US$ 5/mês, eCardWidget a US$ 30/mês, CardClan a US$ 9,99/usuário (em inglês); em pt, sistemas como Segfy a R$ 187/mês cobram por renovação
- [x] MVP cabe no core em até 3 semanas: 10,5 dias, nota 4
- [x] Área regulada: dados pessoais, com cuidados (abaixo); sem modelo, canal ou promessa proibidos

## Área regulada
Aplica-se em parte: o produto guarda nome, e-mail, telefone e aniversário dos clientes de terceiros, o que é dado pessoal sob a LGPD e, em Portugal e na Espanha, sob o GDPR. Aniversário não é dado sensível, mas a lista de uma clínica identifica pacientes. Não pesquisei o texto das leis nesta rodada; fica para o `/market` se a ideia seguir.
- **O que não pode prometer:** recompra ou retorno de clientes; "sem consentimento do destinatário".
- **Cobrança e canal:** assinatura e comunidades de profissionais são permitidas; envio a quem não consentiu em receber exige a base legal do negócio.
- **O que o MVP precisa ter:** aviso de que o negócio é o controlador dos dados, link de descadastro em todo e-mail, exclusão de dados a pedido e contrato de tratamento. O painel levantou a LGPD como objeção em 3 de 20 respostas.

## Conselho
2 investiriam com condições e 1 não investiria. Os três apontam o Brevo grátis e a falta de acesso aos corretores como o risco, e dois pedem prova de alcance antes de construir. Detalhes em `founder/board.md`.

## Concorrentes
Quem cobra por cartão automático atende só em inglês; em pt, o que existe é gratuito (Brevo) ou embutido em sistemas de gestão. Em `founder/competitors.md`.

## Mercados
| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | pt | Brevo grátis; iClinic, AgendaPro, WebSics, Segfy, Agendor | R$ 39 (US$ 6,76) proposto; Segfy R$ 187 (US$ 32) | 170 mil corretores de seguros registrados; sem volume de busca | [CQCS](https://cqcs.com.br/noticia/mercado-alcanca-marca-historica-de-170-mil-corretores-registrados/) |
| Portugal | pt | Sage 50 (aniversário), Yotru (impresso) | € 7 (cerca de US$ 7,5) proposto; Yotru € 2,19 por cartão | Nenhum sinal de demanda achado | [Yotru](https://yotru.com/pt/solucoes/cartao-aniversario-clientes) |
| Espanha e América Latina | es | AgendaPro (salão e clínica), Brevo em espanhol | € 7 proposto | CRMs de correduría tratam o aviso de renovação 60 dias antes como ponto de retenção, e e-mail em massa e WhatsApp vêm à parte ([Clientify](https://clientify.com/blog/crm/mejores-crm-corredurias-seguros), 2026-12-20) | idem |
| EUA e outros de inglês | en | BirthdayBot, eCardWidget, CardClan | US$ 5 a 30 | Mercado cheio; fica na expansão | ver acima |

Câmbio do euro: R$ 6,15 em 2026-12-16 (mesma fonte do dólar). O concorrente principal em cartão (inglês) não atua em pt nem em es, o que abre espaço; mas o Brevo atua nos dois idiomas.

## Compradores simulados
**0 dos 20 comprariam** (é teto, não previsão). Segmentos: 8 corretores, 7 profissionais liberais, 5 donos de salão ou clínica, todos com 0%. Objeções que mais se repetem: já mandam a mensagem à mão no WhatsApp com o próprio nome (15 de 20); cliente responde no WhatsApp e não abre e-mail de cartão; sistema de agenda já lista aniversariantes; subir planilha e mantê-la; LGPD (3). O que viraria um "não": o cartão sair pelo WhatsApp do profissional, e a renovação de apólice ser avisada por menos de R$ 15 por mês. Faixas de preço em `founder/panel-quick/results.md`.

## Riscos para as próximas etapas
- O envio por e-mail é o canal que o público não usa; o que ele quer é automação do WhatsApp, que está fora do core.
- Alcance: sem corretores comprometidos nem taxa do loop.
- O `/market` precisa achar quem paga hoje por renovação ou aniversário e quanto.
- O `/monetize` precisa de preço abaixo de R$ 39 ou plano anual, já que o painel coloca o limite perto de R$ 25 a R$ 39.
