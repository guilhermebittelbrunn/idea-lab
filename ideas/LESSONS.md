# Lições das ideias

O que o motor aprendeu com cada ideia que reprovou ou só passou com outra versão. O `/idea` lê este arquivo para
avisar enquanto escreve um rascunho, e a descoberta o usa para não propor de novo o que já falhou.

Quem escreve é o `/graduate`, a partir do `ideas/<slug>/lesson.md` que a etapa do veredito gravou (política, seção
9). Não edite uma entrada à mão: corrija o `lesson.md` da ideia e passe o card pela Graduação de novo.

## Padrões

A contagem é de ideias com o padrão entre as lições abaixo.

| Padrão | O que é | Ideias |
| --- | --- | --- |
| `substituto-gratis` | Um chatbot, uma planilha, o WhatsApp ou o plano grátis de um concorrente já resolve, e a ideia não mostra o que faz a mais | 2 |
| `so-preco` | A única diferença para o concorrente é cobrar menos | 0 |
| `sem-canal` | Nenhum canal alcançável para os primeiros 100 clientes sem anúncio pago | 1 |
| `ticket-baixo` | Receita por cliente no primeiro ano não paga a aquisição: compra única barata e sem motivo para voltar | 2 |
| `operacao-manual` | O fluxo depende de alguém conferir, aprovar, produzir ou vender à mão, do lado do app ou do cliente | 0 |
| `area-regulada` | Uma regra de conselho profissional ou de lei proíbe o modelo, o canal ou a promessa | 0 |
| `mvp-grande` | O fluxo principal passa de 3 semanas ou precisa de algo fora do core | 0 |
| `sem-demanda` | Nenhum sinal de que alguém procura o problema | 0 |
| `mercado-cheio` | Vários concorrentes estabelecidos fazem o mesmo, com avaliações boas | 0 |
| `confianca` | O cliente paga hoje por algo que só entrega muito depois, ou entrega dado sensível a uma marca nova | 2 |
| `copia-facil` | Qualquer concorrente com base instalada copia em semanas, e nada se acumula com o uso | 2 |

## O que passou

Ideias graduadas e os critérios que as fizeram passar.

_Nenhuma ainda._

## Lições

Mais recente primeiro.

### Leitor de Cláusulas (a-ideia-e-criar-uma)

Análise de contrato por IA, cobrada por documento, perde para o chatbot grátis e não paga a aquisição.

- **Etapa:** market (2026-12-08), descartado por quem criou o card depois de o triage reprovar.
- **Padrões:** `substituto-gratis`, `ticket-baixo`, `confianca`, `copia-facil`, `sem-canal`.
- **Por que falhou:** Potencial de receita 1 (cerca de R$ 25 a R$ 35 por cliente no primeiro ano, contrato assinado poucas vezes); Disposição a pagar 2 (o ChatGPT e o Claude fazem a leitura básica de graça e o dossiê só tinha hipótese do extra); Aquisição barata 2 (sem loop, e a primeira página de busca é de QuintoAndar e portais jurídicos). Nota 20/35. O painel deu 1 compra em 20, e 9 dos 20 passaram por desconfiança de mandar contrato com CPF a um site novo.
- **Variantes testadas:** `freela-pj` (quem paga e como cobra, assinatura para freelancer e MEI): 22/35, Disposição a pagar e Aquisição em 2 e retenção sem evidência. `locacao-prazos` (o que soma, calendário de prazos do aluguel): 20/35, receita de R$ 35 por contrato, o mesmo teto. `pequeno-locador-b2b` (quem paga e onde vende, revisão do modelo de contrato do locador e do corretor): 20/35 e reprovada no gate A, porque o relatório a terceiros chega perto de consultoria jurídica privativa.
- **O que teria mudado o resultado:** pré-venda com preço real mostrando retenção de mais de 4 meses numa assinatura, ou um teste cego com contratos reais em que o relatório vença o chatbot geral para um único tipo de contrato.
- **Para a próxima ideia:** se o ChatGPT ou o Claude faz o núcleo do produto de graça com um texto colado, o preço por uso fica preso ao que as pessoas pagam por um favor, e quem compra uma vez por ano não paga a aquisição. Procure o evento que se repete (assinatura com motivo para renovar) ou o dado e o trabalho que o chatbot não tem, antes de escrever o rascunho.

### Cápsula do Tempo (a-ideia-e-fazer-uma)

O comprador paga hoje por algo que chega daqui a anos, de uma marca nova, e o substituto grátis cobre quase tudo.

- **Etapa:** triage (2026-12-08).
- **Padrões:** `substituto-gratis`, `ticket-baixo`, `confianca`, `copia-facil`.
- **Por que falhou:** Receita 2 (R$ 50 a R$ 100 por cliente no primeiro ano, compra única); Tamanho do MVP 2 (vídeo grande é fora do core); Disposição a pagar 3, porque WhatsApp e o texto grátis do FutureMe entregam o essencial. O painel rápido deu 0 de 20, com confiança na entrega futura como objeção em 12 deles.
- **Variantes testadas:** `casamento-convidados` (quem paga), 22/35, melhor do lote mas abaixo de 25; `revenda-fornecedores` (onde vende), 19/35; `cofre-anual` (como cobra), 20/35; `sem-video` (o que soma), 21/35.
- **O que teria mudado o resultado:** uma pré-venda real em reais com compra de verdade, uma garantia de entrega que o comprador entende em uma frase, e um ticket acima de R$ 150 com evidência (o serviço presencial de Curitiba cobra R$ 489 a R$ 579).
- **Para a próxima ideia:** produto que entrega só depois de meses ou anos precisa de uma resposta pública para "e se a empresa fechar" e de um preço que comporte o custo de guardar o conteúdo; compra única abaixo de R$ 100, sem recompra, não paga aquisição.

