---
etapa: triage
veredito: continue
nota: 25
data: 2026-12-20
resumo: "Aprovada: nota 25 de 35 (mínimo 25), sem folga. Depois do ajuste da ideia, o planning.wedding grátis só compartilha o projeto inteiro e não lista parcelas entre eventos, o que leva Disposição a pagar a 3 de 5. Só 1 de 20 compradoras simuladas pagaria."
---

# Triagem: Roteiro do Cerimonial

> **Etapa:** Triagem (`/triage`) · **Resultado:** Aprovada · 2026-12-20
>
> Aprovada: nota 25 de 35 (mínimo 25), sem folga. Depois do ajuste da ideia, o planning.wedding grátis só compartilha o projeto inteiro e não lista parcelas entre eventos, o que leva Disposição a pagar a 3 de 5. Só 1 de 20 compradoras simuladas pagaria.
>
> **Próximo passo:** o `/market` confirma, com conta de teste do planning.wedding e do Assessoria VIP, que a lista de parcelas entre eventos e o link por fornecedor não existem neles, e mede se o fornecedor abre o link.

## Resultado
**Aprovada: nota 25 de 35 (mínimo 25).** A primeira triagem deu 24 e reprovou a ideia. O ajuste da ideia (`refine.md`) tirou o portal do casal, que o planning.wedding já dá de graça, e pôs o link por fornecedor só com o cronograma, o aviso de mudança pelo WhatsApp e a assinatura pausável. Esta triagem rodou inteira sobre a versão nova e deu 1 ponto a mais, todo em Disposição a pagar. A margem é zero: qualquer nota que caia reprova de novo.

## Notas por critério
| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 3 | Sinais indiretos com fonte: 476 mil cerimônias por ano no Brasil e cerimonialista que cobra de R$ 2.000 a R$ 5.000 por evento ([Cronoshare](https://www.cronoshare.com.br/quanto-custa/cerimonialista-casamento), [Gazeta SP](https://www.gazetasp.com.br/economia/casamentos-devem-movimentar-valor-bilionario-com-quase-500-mil-festas/)); 7.958 resultados na página de cerimonialistas do [Casamentos.com.br](https://www.casamentos.com.br/cerimonialista) e 5.424 na de wedding planners do [Bodas.com.mx](https://www.bodas.com.mx/wedding-planner); cinco concorrentes pagos (consulta em 2026-12-20). Os diretórios listam quem tem perfil, não quem trabalha nem quem pagaria. Sem volume de busca e sem reclamação com texto de quem usa as ferramentas. | Reclamações públicas sobre cronograma e parcela nas ferramentas atuais, ou o número de cerimonialistas em atividade (CNAE, associação). |
| Disposição a pagar | 3 | Há concorrente pago (US$ 10,99 a US$ 74,99 por mês). O substituto grátis, [planning.wedding](https://planning.wedding/software-for-professionals), cobre checklist, orçamento, cronograma e projeto compartilhado, e o teste da seção 1 da política pede o que o produto faz e ele não. Duas diferenças, de força diferente: (1) o link do planning.wedding cobre "the whole project rather than single sections" ([portal do casal](https://planning.wedding/wedding-planner-client-portal)), então quem o recebe vê também o orçamento e os pagamentos do casal, e o cronograma vai ao fornecedor em PDF ou Excel ([itinerário](https://planning.wedding/itinerary)): esta está afirmada na página dele; (2) a lista de parcelas a vencer de todos os eventos e o aviso de mudança não aparecem em nenhuma página lida, o que é ausência em página de venda, não teste por dentro. Por isso 3 e não 4. Painel: 1 de 20 compraria (teto, não previsão), 16 por hábito. | Conta de teste do planning.wedding e do Assessoria VIP confirmando a ausência (2); 10 cerimonialistas reais com 3 dispostas a pagar. |
| Aquisição barata | 3 | Canal nomeado e alcançável: os diretórios acima, com contato público e nota por perfil, mais grupos e cursos de cerimonial. O loop do link por fornecedor segue hipótese: 6 das 20 compradoras simuladas disseram que o fornecedor prefere PDF no WhatsApp, e uma só compraria. | Taxa de abertura do link pelo fornecedor em eventos reais; ou uma comunidade de cerimonialistas com acesso conhecido. |
| Tamanho do MVP | 4 | Conta da [`core-stack.md`](../../.claude/core-stack.md): evento e checklist (2 dias) + fornecedores com parcelas (2) + lista de vencimentos entre eventos (1,5) + link por fornecedor com destaque do que mudou (1,5) + botão do WhatsApp com a mensagem pronta (0,5) + pausa da assinatura (0,5) + e-mail de acesso (0,5) = 8,5 dias. Sem item "fora do core" no fluxo principal; lembretes agendados e portal do casal ficam de fora. | Cortar o checklist ou a lista entre eventos dá até 5 dias, mas tira o que sustenta a nota de Disposição. |
| Encaixe no portfólio | 4 | Stack do core, pt-br, en e es; Stripe cobra nos três mercados (cartão; Pix no Brasil; OXXO no México). Nenhum app do portfólio no ar atende o mercado, então 4 é o máximo. | Já no máximo possível. |
| Potencial de receita | 4 | R$ 79 por mês durante 8 meses com evento (a assinatura pausa nos outros) dão R$ 632, cerca de US$ 126 por cliente no primeiro ano (câmbio R$ 5,008, [Suno](https://www.suno.com.br/analitica/moedas), 2026-10-07). No painel, a faixa "caro, mas ainda compraria" fica entre R$ 59 e R$ 120, e R$ 79 cai nela. Mercado escolhido: Brasil, onde há demanda e canal com fonte; o México (5.424 resultados no diretório) fica como segundo. | Plano por volume acima de 10 eventos (2 compradoras estouram o limite); ticket maior para equipe. |
| Operação enxuta | 4 | Cobrança e acesso automáticos pelo core. Com 100 pagantes, algumas horas por semana: suporte por e-mail e ajuda a recadastrar eventos, que 10 das 20 compradoras simuladas citaram como a barreira. Importação de planilha não está no MVP e sai do suporte se entrar. | Importação de planilha, que as compradoras pediram mais que qualquer outra coisa. |
| **Total** | **25 / 35** | | |

## Checagem da Triagem
- [x] Conselho: a maioria não disse "não investiria": 2 investiriam com condições (notas 4 e 5), 1 não investiria (nota 3); média 4,0 de 10.
- [x] Concorrente cobrando ou demanda de busca: Aisle Planner (US$ 54,99 a 74,99), Zennvue (US$ 39), Assessoria VIP (US$ 10,99 a 26,99) e o perfil profissional do planning.wedding (US$ 19), com fonte em `founder/competitors.md`.
- [x] MVP cabe no core em até 3 semanas: 8,5 dias pela conta acima.
- [x] Área regulada: não se aplica.

## Área regulada
Não se aplica. Organizar casamentos não é atividade das áreas da seção 8 da política. O produto guarda nome e telefone de fornecedores e do casal, que são dado pessoal comum; a LGPD e o equivalente em cada mercado pedem aviso de privacidade e exclusão de conta, que o core já traz. O link por fornecedor não mostra valores nem dados do casal além do cronograma, o que reduz a exposição.

## Conselho
Dois membros investiriam com condições (produto e oferta) e um não investiria (monopólio), o mesmo voto da primeira triagem. Os três levantaram os mesmos riscos: o planning.wedding grátis cobre boa parte do núcleo e a diferença vem de páginas de venda, o fornecedor pode preferir o PDF, e 0 de 20 simuladas comprariam na rodada anterior. O membro de produto achou o corte do portal do casal acertado e vê no link por fornecedor e na lista de parcelas duas peças de produto de verdade; o de monopólio vê recursos que se copiam em semanas, sem segredo nem distribuição. Condições mais repetidas: conferir por dentro o planning.wedding e o Assessoria VIP, testar com 10 cerimonialistas, medir a abertura do link e escolher uma aposta principal. Detalhes em `founder/board.md`.

## Concorrentes
| Produto | Preço | Observação (consulta em 2026-12-20) |
| --- | --- | --- |
| planning.wedding | Grátis (até 4 cronogramas, orçamentos e checklists por projeto); perfil profissional US$ 19/mês; Premium US$ 29 por projeto; white-label US$ 120/mês | Link do projeto inteiro (com orçamento), cronograma em PDF e Excel, vencimentos por projeto, 38 idiomas ([preços](https://planning.wedding/pricing)) |
| Zennvue | US$ 39/mês | "Shared timelines across vendors"; EUA |
| Timeline Pro e Day of Timeline (apps) | Não publicado | Geram link do cronograma para fornecedores ([App Store](https://apps.apple.com/us/app/timeline-pro/id6444110859)) |
| Aisle Planner | US$ 54,99 a 74,99/mês | Timelines só no plano de 15 projetos |
| Assessoria VIP | US$ 10,99 a 26,99/mês | App de iPhone e iPad; gestão financeira e VIP Pay; não se sabe se junta parcelas entre eventos |
| WedAssist | Não li | App na App Store brasileira ([WedAssist](https://apps.apple.com/br/app/wedassist/id1552271245)) |
| Bodas.net | Grátis | Orçamento do casal com vencimento por fornecedor |

Reclamações de clientes: nenhuma com texto em fonte pública (o Trustpilot do planning.wedding tem nota alta e poucas avaliações). Sem reclamação medida, Disposição a pagar não chega a 5. Mais em `founder/competitors.md`.

## Mercados
| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | pt | Assessoria VIP (iOS), WedAssist (iOS), planning.wedding | US$ 10,99 a 26,99 (cerca de R$ 55 a 135) | 476 mil cerimônias por ano; 7.958 resultados no diretório de cerimonialistas; cerimonialista cobra R$ 2.000 a R$ 5.000 | [Gazeta SP](https://www.gazetasp.com.br/economia/casamentos-devem-movimentar-valor-bilionario-com-quase-500-mil-festas/), [Casamentos.com.br](https://www.casamentos.com.br/cerimonialista) |
| Portugal | pt | planning.wedding | Sem preço achado | Sem sinal próprio achado | n/d |
| México | es | planning.wedding (grátis, es), Bodas.net | Planner cobra de MXN 10.000 a 75.000 (cerca de US$ 500 a 3.700); ferramenta a US$ 15 a 19 por mês | Cerca de 600 mil casamentos por ano; 5.424 resultados no diretório | [Cronoshare MX](https://www.cronoshare.com.mx/cuanto-cuesta/wedding-planner), [Bodas.com.mx](https://www.bodas.com.mx/wedding-planner) |
| Espanha e outros es | es | planning.wedding, Wedinest (sem preço) | Sem preço achado | Sem sinal próprio achado | n/d |
| EUA e en | en | Aisle Planner, Zennvue, DeskWedding, Planning Pod, Timeline Pro | US$ 29 a 75 por mês | Mercado cheio | [Aisle Planner](https://www.aisleplanner.com/pricing) |

O Brasil entra primeiro: tem demanda com fonte, o canal de diretório e concorrentes só em iOS. O planning.wedding atende em espanhol de graça, então a lacuna de idioma não sustenta o espanhol como mercado de entrada; o argumento do produto é o link restrito e a lista de parcelas, em qualquer idioma.

## Compradores simulados
1 de 20 compraria (teto, não previsão), uma estabelecida com 10 a 30 casamentos por ano que vive mandando PDF desatualizado. As objeções mais repetidas: hábito, com planilha, WhatsApp ou app que já funcionam (16); recadastrar os eventos no meio da temporada (cerca de 10 pedem importação de planilha ou do app atual); fornecedor que prefere o PDF (6); preço para quem faz poucos casamentos (7 pedem plano menor ou por evento); limite de 10 eventos ativos (2). O que viraria a resposta: importar planilha ou app, ver o fornecedor abrir o link num casamento real, e uma colega de confiança já usar. Detalhes em `founder/panel-quick/results.md`.

## Riscos para as próximas etapas
- O `/market` precisa abrir o planning.wedding e o Assessoria VIP por dentro e confirmar que a lista de parcelas entre eventos e o link por fornecedor não existem, e achar quantas cerimonialistas trabalham de fato. Se um deles já faz, Disposição a pagar volta a 2 e a ideia reprova.
- O `/monetize` testa cobrança por evento ou plano menor para quem faz poucos casamentos, e o limite de 10 eventos.
- As Telas precisam resolver a primeira sessão: importar os eventos e mandar o primeiro link em poucos minutos. A importação de planilha, que a maioria pediu, não está no MVP; vale pesar entrar (1,5 dia, MVP de 10 dias, nota 4).
- A nota passa por 0 pontos: o que cair de 3 para 2 em qualquer critério derruba a ideia.
