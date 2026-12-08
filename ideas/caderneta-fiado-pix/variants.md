# Variantes: Fiado em Dia

## Triagem (2026-12-08)

| id | Eixo | O que muda | Nota | Passa? |
| --- | --- | --- | --- | --- |
| original | | a ideia como está no idea.md | 21/35 | não |
| plano-mercado | como cobra | plano por tamanho da carteira: Loja R$ 19,90 até 50 clientes e Mercado R$ 38,90 ilimitado, para mercadinho, açougue e padaria | 22/35 | não |
| cdl-parceiro | onde vende | vende pela CDL e pela associação comercial como benefício aos associados | 21/35 | não |
| ja-paguei | o que soma | extrato com botão "já paguei" e lembrete agendado ao cliente, para a baixa manual não deixar o saldo errado | 20/35 | não |
| latam-es | onde vende | mesma caderneta em espanhol para tiendas de barrio de países de língua espanhola, sem Pix | 21/35 | não |

Todas ficam abaixo do corte de 25. Em nenhuma, Disposição a pagar passa de 2: o substituto grátis (caderneta, WhatsApp, plano grátis dos concorrentes) segue valendo, e nenhuma variante mostra o que o produto faz que ele não faz.

## plano-mercado
Preço por carteira, no modelo que o Fiado Fácil já usa (R$ 16,90 a R$ 64,90/mês, [App Store](https://apps.apple.com/BR/app/id6477870794), 2026-12-05).

| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 3 | Igual à original: concorrentes com 198 e 241 avaliações; Sebrae-SP 2022: 34,2% das MPEs paulistas tinham cliente atrasado ([Mercado e Consumo](https://mercadoeconsumo.com.br/13/11/2022/economia/clientes-inadimplentes-sao-realidade-para-34-dos-pequenos-negocios/), 2026-12-08). |
| Disposição a pagar | 2 | Concorrentes cobram, mas há substituto grátis e a diferença não está provada. Painel original: "caro demais" entre R$ 20 e R$ 40; o plano Mercado de R$ 38,90 cai nessa faixa. |
| Aquisição barata | 2 | Só o extrato por link, sem teste. |
| Tamanho do MVP | 4 | Igual à original, 7,5 dias; o limite por plano já vem no core. |
| Encaixe no portfólio | 4 | Stack do core, pt-br, Brasil. |
| Potencial de receita | 4 | R$ 38,90 × 12 = R$ 466,80 por cliente no primeiro ano, se o cliente ficar no plano Mercado o ano todo. |
| Operação enxuta | 3 | Igual à original. |
| **Total** | **22/35** | |

Conselho rodado de novo (`founder/variant-plano-mercado/board.md`): 1 fund if e 2 pass. Reprova o gate A.

## cdl-parceiro
CDLs e associações comerciais já oferecem sistemas de gestão e aplicativos aos associados: a ACSP e a Associação Comercial do Paraná oferecem o Myrp ([Baguete](https://www.baguete.com.br/noticias/cdl-porto-alegre-nf-e-com-myrp), 2026-12-08), e a ACISA lançou um app para mais de 4 mil associados ([ABC da Comunicação](https://www.abcdacomunicacao.com.br/associacao-comercial-lanca-aplicativo-voltado-aos-associados/), 2026-12-08). É um canal nomeado e com precedente, mas ainda sem prova de que uma CDL aceita o fiado. Aquisição sobe para 3; Operação cai para 2, porque fechar parceria é venda feita à mão. Demanda 3, Disposição a pagar 2, MVP 4, Encaixe 4, Receita 3: total 21.

## ja-paguei
Resolve o risco da baixa manual que o conselho levantou, mas exige tarefa agendada: o core não tem agendador e o lembrete automático precisa de Vercel Cron no plano Pro (2 a 3 dias a mais, MVP 10 dias, nota 3). Fiado Fácil já anuncia alertas e mensagens por WhatsApp ([App Store](https://apps.apple.com/BR/app/id6477870794), 2026-12-05), então a diferença é pequena. Demanda 3, Disposição a pagar 2, Aquisição 2, MVP 3, Encaixe 4, Receita 3, Operação 3: total 20.

## latam-es
O mercado existe e já tem dono: o Treinta, de Bogotá, passa de 1,2 milhão de usuários na Colômbia ([El Tiempo](https://www.eltiempo.com/tecnosfera/apps/treinta-quiere-conquistar-mas-ciudades-en-colombia-774222), 2026-12-08), com plano grátis e planos pagos. O Pix, que é o argumento de timing da ideia, não existe lá. Demanda 4, Disposição a pagar 2, Aquisição 2, MVP 4, Encaixe 3 (idioma novo, mas o core tem es), Receita 3 (hipótese de US$ 5/mês; câmbio não consultado), Operação 3: total 21.

## Escolha
Nenhuma passou. A melhor é `plano-mercado`, com 22 (desempata `cdl-parceiro` e `latam-es` com 21 por Operação e Receita). Reprovou no corte e no gate A, porque o conselho deu maioria de pass. O que mais se aproximou de salvar a ideia foi o eixo "onde vende", pela CDL, mas só com uma CDL real disposta a oferecer o app aos associados.
