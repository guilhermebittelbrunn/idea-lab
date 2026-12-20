---
etapa: triage
veredito: kill
nota: 24
data: 2026-12-20
motivo: A nota ficou 1 ponto abaixo do corte. O planning.wedding grátis já faz o núcleo (link ao vivo, vencimentos, cronograma) e as 20 compradoras simuladas não pagariam; nenhuma versão alternativa passou.
resumo: "Reprovada: nota 24 de 35 (mínimo 25). O planning.wedding grátis cobre o núcleo e nenhuma das 20 compradoras simuladas pagaria R$ 79; Disposição a pagar ficou em 2 de 5. Nenhuma das 5 versões alternativas passou."
---

# Triagem: Roteiro do Cerimonial

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-20
>
> Reprovada: nota 24 de 35 (mínimo 25). O planning.wedding grátis cobre o núcleo e nenhuma das 20 compradoras simuladas pagaria R$ 79; Disposição a pagar ficou em 2 de 5. Nenhuma das 5 versões alternativas passou.
>
> **Próximo passo:** decidir entre ajustar a ideia para tentar passar (a nota está a 1 ponto do corte), descartar, seguir mesmo assim ou seguir com a versão em espanhol.

## Resultado
**Reprovada: nota 24 de 35 (mínimo 25).** Faltou 1 ponto. A checagem da Triagem passa nos quatro itens, então o que reprova é só a nota, puxada por Disposição a pagar (2 de 5) e por três critérios em 3. As cinco versões alternativas (`variants.md`) ficaram em 22 e 24 e nenhuma superou a original.

## Notas por critério
| Critério | Nota (de 5) | Por que esta nota | O que faria subir |
| --- | --- | --- | --- |
| Demanda | 3 | Sinais indiretos com fonte: 476 mil cerimônias por ano no Brasil e cerimonialista que cobra de R$ 2.000 a R$ 5.000 por evento ([Cronoshare](https://www.cronoshare.com.br/quanto-custa/cerimonialista-casamento), [Gazeta SP](https://www.gazetasp.com.br/economia/casamentos-devem-movimentar-valor-bilionario-com-quase-500-mil-festas/), consulta em 2026-12-20); cinco concorrentes pagos. Não achei volume de busca, número de cerimonialistas nem reclamação com texto de quem usa as ferramentas. | Número de cerimonialistas (CNAE, associação) ou avaliações com queixa de cronograma e parcela. |
| Disposição a pagar | 2 | Há concorrente pago (US$ 10,99 a US$ 74,99 por mês), mas o substituto grátis cobre o núcleo: o [planning.wedding](https://planning.wedding/software-for-professionals) é grátis, sem limite de projetos, compartilha o projeto por link ao vivo, registra pagamentos e datas de vencimento no orçamento e exporta o cronograma em PDF e Excel (consulta em 2026-12-20). O que sobra de diferença (visão de parcelas de todos os eventos, link por fornecedor com o que mudou) não está confirmada como ausente nele, porque a página de venda não prova o que o produto não faz. As 20 compradoras simuladas: 0 comprariam, 17 por hábito, 3 pelo preço nos meses sem casamento. Teto de 2 pelo teste do substituto grátis. | Ler o produto por dentro (conta de teste do planning.wedding) e confirmar que ele não junta parcelas entre eventos nem avisa o fornecedor da mudança; 10 cerimonialistas dizendo que pagariam. |
| Aquisição barata | 3 | Canal nomeado e alcançável: diretório com contato público ([Casamentos.com.br](https://www.casamentos.com.br/fornecedores), Bodas.net, Bodas.com.mx), grupos e cursos de cerimonial. O loop do link por fornecedor é hipótese, e 8 das 20 compradoras simuladas disseram que o fornecedor prefere PDF no WhatsApp. | Prova de que fornecedores abrem o link e perguntam que ferramenta é; ou canal com cerimonialistas já conhecidas. |
| Tamanho do MVP | 4 | Conta da `core-stack.md`: evento e checklist (2 dias, recurso de domínio) + fornecedores com parcelas (2) + regra de vencimento e tela cruzando eventos (1,5) + página pública de cronograma por fornecedor (1,5) + portal do casal (1) + e-mail de acesso (0,5) = 8,5 dias, nota 4. Sem item de "fora do core" no fluxo principal; lembretes ficam fora do MVP. | Cortar o portal do casal (1 dia) e a tela cruzada dá até 7 dias; para 5, só um módulo (o cronograma). |
| Encaixe no portfólio | 4 | Stack do core, pt-br, en e es, Stripe cobra nos três mercados (cartão; Pix no Brasil; OXXO no México). Nenhum app do portfólio no ar atende o mercado, então 4 é o máximo. | Já no máximo possível. |
| Potencial de receita | 4 | R$ 79 por mês, 12 meses = R$ 948, cerca de US$ 190 (câmbio R$ 5,008, [Suno](https://www.suno.com.br/analitica/moedas), 2026-10-07). Com meses sem evento e desistência, o realista fica entre US$ 120 e US$ 190, ainda na faixa do 4. As faixas de preço do painel: R$ 25 a R$ 49 "pechincha", R$ 59 a R$ 100 "caro". | Plano por volume acima de 10 eventos; ticket maior para equipes (3 de 20 no painel). |
| Operação enxuta | 4 | Cobrança e acesso automáticos pelo core. Algumas horas por semana com 100 pagantes: suporte por e-mail e ajuda a recadastrar eventos (a barreira que as compradoras mais citaram). Cada migração de evento é trabalho do cliente, não nosso. | Importação de planilha que reduza o suporte de migração. |
| **Total** | **24 / 35** | | |

## Checagem da Triagem
- [x] Conselho: a maioria não disse "não investiria": 2 investiriam com condições (notas 4 e 5), 1 não investiria (nota 3); média 4,0 de 10.
- [x] Concorrente cobrando ou demanda de busca: Zennvue (US$ 39 por mês), Aisle Planner (US$ 54,99 a 74,99), Assessoria VIP (US$ 10,99 a 26,99), com fonte em `founder/competitors.md`.
- [x] MVP cabe no core em até 3 semanas: 8,5 dias pela conta acima.
- [x] Área regulada: não se aplica.

## Área regulada
Não se aplica. Organizar casamentos não é atividade regulada pelas áreas da seção 8 da política. O produto guarda nome e telefone de fornecedores e do casal (dado pessoal comum, não sensível); a LGPD e o equivalente em cada mercado pedem aviso de privacidade e exclusão de conta, que o core já traz.

## Conselho
Dois membros investiriam com condições e um não investiria. Os três levantaram os mesmos riscos: o planning.wedding grátis cobre o núcleo, quem pediu não tem acesso a cerimonialistas e nada impede a cópia em meses. Condições mais repetidas: validar com 10 cerimonialistas reais, escolher um módulo como produto (o cronograma por link, na aposta do membro de produto) e definir como o fornecedor fica sabendo da mudança. Detalhes em `founder/board.md`.

## Concorrentes
| Produto | Preço | Observação (consulta em 2026-12-20) |
| --- | --- | --- |
| planning.wedding | Grátis; premium US$ 9 por projeto; white-label US$ 120/mês | Link ao vivo do projeto, vencimentos no orçamento, PDF/Excel, 38 idiomas |
| Zennvue | US$ 39/mês | "Shared timelines across vendors" |
| Timeline Pro e Day of Timeline (apps) | Não publicado nos resultados | Geram link do cronograma para fornecedores e locais ([App Store](https://apps.apple.com/us/app/timeline-pro/id6444110859)) |
| Aisle Planner | US$ 54,99 a 74,99/mês | Timelines só no plano de 15 projetos |
| Assessoria VIP | US$ 10,99 a 26,99/mês | App de iPhone e iPad; gestão financeira com VIP Pay |
| Bodas.net | Grátis | Orçamento do casal com vencimento por fornecedor |

Reclamações de clientes: não achei nenhuma com texto em fonte pública. O `idea.md` dizia que o planning.wedding "não dá link por fornecedor" e "não controla parcelas"; as páginas dele dizem o contrário em parte, e este dossiê corrige isso. Mais em `founder/competitors.md`.

## Mercados
| Mercado | Idioma | Concorrentes que atuam | Preço de referência (local e US$) | Sinal de demanda | Fonte |
| --- | --- | --- | --- | --- | --- |
| Brasil | pt | Assessoria VIP (iOS), planning.wedding | US$ 10,99 a 26,99 (cerca de R$ 55 a 135) | 476 mil cerimônias por ano; cerimonialista cobra R$ 2.000 a R$ 5.000 | [Gazeta SP](https://www.gazetasp.com.br/economia/casamentos-devem-movimentar-valor-bilionario-com-quase-500-mil-festas/) |
| Portugal | pt | planning.wedding | Sem preço achado | Sem sinal próprio achado | n/d |
| México | es | planning.wedding (grátis, es), Bodas.net | Planner cobra de MXN 10.000 a 75.000 (cerca de US$ 500 a 3.700); ferramenta a US$ 15 a 19 por mês | Cerca de 600 mil casamentos por ano; mais de 350 planners no Forever Wedding Summit 2024 | [Cronoshare MX](https://www.cronoshare.com.mx/cuanto-cuesta/wedding-planner), [Emprendedor](https://emprendedor.com/empoderando-a-los-wedding-planners-de-latam-el-futuro-de-una-industria-millonaria/) |
| Espanha e outros es | es | planning.wedding, Wedinest (sem preço) | Sem preço achado | Sem sinal próprio achado | n/d |
| EUA e en | en | Aisle Planner, Zennvue, DeskWedding, Planning Pod, Timeline Pro | US$ 29 a 75 por mês | Mercado cheio | [Aisle Planner](https://www.aisleplanner.com/pricing) |

O espanhol é onde não achei concorrente pago forte, mas o planning.wedding grátis também atende em espanhol, então a lacuna de idioma não se sustenta para o produto pago.

## Compradores simulados
0 de 20 comprariam (teto, não previsão). Objeções mais repetidas: já resolvem em planilha e WhatsApp ou num app (17), recadastrar os eventos no meio da temporada dá trabalho, o fornecedor prefere PDF no WhatsApp (8) e R$ 79 pesa em mês sem casamento (3 a 4). O que viraria a resposta: importar planilha ou o app atual, mandar o link e o PDF direto no WhatsApp, cobrança só nos meses com evento, e ver fornecedores reais abrindo o link num evento grátis. Detalhes em `founder/panel-quick/results.md`.

## Riscos para as próximas etapas
Se a ideia seguir: o `/market` precisa provar que o planning.wedding não junta parcelas entre eventos nem avisa o fornecedor da mudança, e achar o número de cerimonialistas; o `/monetize` precisa testar cobrança por evento ou só nos meses com evento e um plano por volume; as Telas precisam resolver a primeira sessão (importar e enviar o primeiro link) em poucos minutos.
