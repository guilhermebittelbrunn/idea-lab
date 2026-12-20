---
etapa: triage
veredito: continue
nota: 25
data: 2026-12-20
resumo: "Aprovada no limite: nota 25 de 35 (mínimo 25), sobre a versão lapidada (aviso de renovação de apólice para corretor autônomo, com registro, R$ 49). Só 1 dos 20 compradores simulados pagaria; o que sustenta a nota é a obrigação legal de assistir o segurado na renovação e o preço abaixo dos sistemas de R$ 105 a R$ 198."
---

# Triagem: Datas dos Clientes

> **Etapa:** Triagem (`/triage`) · **Resultado:** Aprovada · 2026-12-20
>
> Aprovada no limite: nota 25 de 35 (mínimo 25), sobre a versão lapidada (aviso de renovação de apólice para corretor autônomo, com registro, R$ 49). Só 1 dos 20 compradores simulados pagaria; o que sustenta a nota é a obrigação legal de assistir o segurado na renovação e o preço abaixo dos sistemas de R$ 105 a R$ 198.
>
> **Próximo passo:** o `/market` roda os 100 compradores e confere se o corretor paga por aviso com registro, se o registro vale como prova e se o aviso precisa sair pelo WhatsApp do segurado.

## Resultado
**Aprovada: nota 25 de 35 (mínimo 25).** Passa no corte sem folga e com um critério fraco: Disposição a pagar fica em 2. A ideia original (cartão de aniversário para qualquer profissional, R$ 39) tinha reprovado com 23; a lapidação (`refine.md`) trocou o comprador para o corretor de seguros autônomo e o motivo para a renovação da apólice, e esta triagem rodou inteira sobre essa versão. Os pontos da lapidação que sobreviveram à triagem: Demanda 4. O que ela estimou e a triagem não confirmou: Disposição a pagar 3 caiu para 2.

## Notas por critério
| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 4 | A Lei 14.430/22 inclui entre as atribuições do corretor a assistência ao segurado na renovação, e a omissão pode gerar dever de indenizar ([CQCS, 2026-06-22](https://cqcs.com.br/noticia/falta-de-assistencia-na-renovacao-pode-responsabilizar-corretores/)). São 85.209 corretores pessoa física ativos ([CQCS, 2026-07-22](https://cqcs.com.br/noticia/mercado-alcanca-marca-inedita-de-85-mil-corretores-pessoas-fisicas/)). Não é 5: a Agger diz que, na maioria dos contratos, a renovação é do segurado ([Agger](https://www.agger.com.br/?p=634)), e não achei volume de busca. | Volume de busca por "aviso de renovação de seguro" ou parecer que confirme o dever |
| Disposição a pagar | 2 | O Brevo e o Agendor grátis resolvem o aviso. O que o produto faz a mais é o registro de cada aviso, mas nada prova que ele vale como prova de assistência: o conselho pediu parecer jurídico e só 1 dos 20 compradores simulados pagaria por ele. Quem cobra pelo problema (Segfy R$ 187, Agger R$ 198, SeguroLink R$ 105,76, [Hackceleration](https://hackceleration.com/pt/labs/funcionalidades/sistema-gestao-corretora-seguros)) vende um sistema completo, não o aviso. | Parecer curto de advogado ou entidade sobre o valor do registro; 3 corretores que paguem num piloto |
| Aquisição barata | 3 | Canal nomeado: o grupo de WhatsApp do CQCS (mais de 4 mil profissionais em 2019, entra-se pedindo, [CQCS](https://cqcs.com.br/noticia/corretores-podem-participar-de-grupo-exclusivo-sobre-seguros-no-whatsapp/)), sindicatos e busca de cauda longa. A Fenacor diz que cerca de 85% dos corretores usam redes sociais com clientes. Sem contato feito, e o loop do "feito com" é fraco porque o segurado não é corretor. | Uma comunidade de corretores com porta aberta ou taxa medida de entrada por indicação |
| Tamanho do MVP | 4 | Conta da `core-stack.md`: importar planilha 1,5 + apólices e datas 1,5 + página pública do aviso 1,5 + tarefa agendada 2,5 + e-mail 0,5 + lista do dia com `wa.me` 0,5 + registro de avisos 0,5 = 8,5 dias. O aniversário, que o conselho mandou cortar, tira 0,5 a 1 dia, sem mudar a faixa. | Já passa; cortar o aniversário leva a 8 dias, sem ganho de faixa |
| Encaixe no portfólio | 4 | Stack, idioma e cobrança (cartão e Pix pela Stripe) do core; sem app do portfólio no mercado. | Já é o máximo |
| Potencial de receita | 4 | R$ 49 por 12 meses dá R$ 588, ou US$ 102 (R$ 5,77 em 2026-12-16, [Brasil 61](https://brasil61.com/n/preco-do-dolar-fecha-em-r-5-77-e-euro-encerra-a-r-6-15-bras2617642)), dentro da faixa de 80 a 200. O painel põe R$ 49 acima de onde metade começa a achar caro (mediana R$ 39), mas abaixo do "caro demais" (mediana R$ 69,50); com 20% de cancelamento ainda sobram US$ 82. | Retenção medida e plano anual com desconto |
| Operação enxuta | 4 | Com 100 corretores pagantes: dúvidas de importação de planilha, entrega de e-mail (SPF, DKIM, spam) e pedidos de exclusão de dados, cerca de 2 a 3 horas por semana; sem conteúdo novo toda semana. | Importador que aceita qualquer planilha sem suporte |
| **Total** | **25/35** | | |

## Checagem da Triagem
- [x] Conselho: a maioria não disse "não investiria": 3 investiriam com condições, nenhum não investiria; média 4,3 de 10 (Offers 4, Monopoly 4, Product 5)
- [x] Concorrente cobrando ou demanda de busca: Segfy Gestão a R$ 187/mês, Agger ONE a R$ 198 por licença, SeguroLink a R$ 105,76 ([Hackceleration](https://hackceleration.com/pt/labs/funcionalidades/sistema-gestao-corretora-seguros), 2026-12-20)
- [x] MVP cabe no core em até 3 semanas: 8,5 dias, nota 4
- [x] Área regulada: seguros e dados pessoais, sem modelo, canal ou promessa proibidos, com cuidados (abaixo)

## Área regulada
Aplica-se em parte. O produto não vende nem intermedeia seguro; avisa em nome do corretor, que é regulado pela Susep. O que muda para o MVP:
- **Promessa:** a Lei 14.430/22 trata a assistência na renovação como atribuição do corretor, com possível responsabilização administrativa e cível, e multa de R$ 30.000 a R$ 1.000.000 pela Resolução CNSP 382/2020 ([CQCS](https://cqcs.com.br/noticia/falta-de-assistencia-na-renovacao-pode-responsabilizar-corretores/), 2026-06-22). O produto não pode prometer que o registro "serve de prova" ou "protege de multa" enquanto não houver parecer: o texto de venda diz "registro de cada aviso enviado". A Agger tem posição contrária sobre de quem é o dever ([Agger](https://www.agger.com.br/?p=634)).
- **Dados pessoais (LGPD):** nome, telefone, e-mail e vencimento de apólice de segurados de terceiros; o corretor é o controlador. O MVP precisa de aviso disso, link de descadastro em todo e-mail, exclusão a pedido e contrato de tratamento. O painel levantou a LGPD em 3 de 20 respostas. Não li o texto da lei nesta rodada; fica para o `/market`.
- **Regra nova:** a Resolução CNSP 493/2026 entra em vigor em 21 de janeiro de 2027 (limite de até dez prepostos para pessoa física); não mexe no produto, mas o `/market` deve confirmar se muda o perfil do público.

## Conselho
3 investiriam com condições. Riscos que mais de um levantou: o valor do registro como prova é uma suposição sem parecer; ninguém de quem fundou tem acesso a corretores e não há corretor pagante; e a vantagem se copia em semanas (Segfy, Agger e Agendor guardam a base de apólices). O Product ainda pede cortar o aniversário e escolher entre e-mail e WhatsApp com corretores reais; o Offers pede testar R$ 79 a R$ 99 e uma garantia. Detalhes em `founder/board.md`.

## Concorrentes
Quem cobra são sistemas de gestão de R$ 105,76 a R$ 198 por mês; o Agendor grátis e o Brevo cobrem o aviso sem registro. Nada achado vende só o aviso de renovação com registro. Em `founder/competitors.md`.

## Mercados
| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | pt | Segfy, Agger, SeguroLink, Agendor, Brevo | R$ 49 (US$ 8,49) proposto; Segfy R$ 187 (US$ 32) | 85.209 corretores pessoa física; obrigação da Lei 14.430/22 | [CQCS](https://cqcs.com.br/noticia/mercado-alcanca-marca-inedita-de-85-mil-corretores-pessoas-fisicas/) |
| Espanha e América Latina | es | Brevo, CRMs de correduría | € 7 a € 14 proposto | Aviso de renovação 60 dias antes é ponto de retenção ([Clientify](https://clientify.com/blog/crm/mejores-crm-corredurias-seguros), 2026-12-20); a lei brasileira não vale lá | idem |
| Portugal e inglês | pt, en | n/d nesta rodada | n/d | Fora do lançamento | n/d |

A versão só tem demanda e canal com fonte no Brasil; a expansão para a Espanha ficou em 23 e 24 na triagem anterior (`variants.md`) e não foi refeita.

## Compradores simulados
**1 dos 20 comprariam** (é teto, não previsão). A que comprou é do grupo "Preocupado com responsabilidade": o registro de data, hora e abertura é o que a protegeria se um segurado dissesse que não foi avisado. Segmentos: 9 sem sistema de gestão (0%), 6 de saúde e vida (0%), 5 com sistema (1 de 5). Objeções mais repetidas: o segurado responde no WhatsApp e não abre e-mail (a maioria); já controlam em planilha, Brevo ou Agendor grátis (11 de 20 por hábito); subir a planilha a cada apólice nova; LGPD (3). O que viraria um "não": o aviso sair direto pelo WhatsApp do segurado, fora do core. Faixas de preço: "caro" com mediana de R$ 39 e "caro demais" de R$ 69,50, em `founder/panel-quick/results.md`.

## Riscos para as próximas etapas
- Disposição a pagar 2: se o `/market` e o painel de 100 compradores repetirem a taxa de 5%, a ideia cai no `/decide`, como o APPCC Digital caiu depois de passar no limite com 2.
- O registro do aviso só vende se alguém confirmar o valor dele como prova; sem parecer, o texto de venda fica fraco.
- O canal que o público quer é o WhatsApp do segurado, que a API paga e o core não cobre.
- O `/monetize` testa R$ 29 a R$ 99, plano anual e garantia; o painel coloca o limite perto de R$ 39 a R$ 69.
