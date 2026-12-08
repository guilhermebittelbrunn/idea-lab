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
| `sem-canal` | Nenhum canal alcançável para os primeiros 100 clientes sem anúncio pago | 0 |
| `ticket-baixo` | Receita por cliente no primeiro ano não paga a aquisição: compra única barata e sem motivo para voltar | 1 |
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

### Controle de vencimentos de NR e ASO para consultor de SST (vencimentos-sst-consultor)

O problema é real e exigido por lei, mas a planilha grátis e o sistema da clínica já resolvem, e o produto não mostra o que faz a mais.

- **Etapa:** triage (2026-12-08).
- **Padrões:** `substituto-gratis`, `confianca`, `copia-facil`.
- **Por que falhou:** Disposição a pagar 2, porque a planilha própria e o sistema da clínica já avisam o vencimento e o produto não mostra o que faz a mais; o painel simulado deu 0 de 20 compras. Aquisição 3, sem loop e sem custo medido. Total 23 de 35, corte 25.
- **Variantes testadas:** `empresa-direta` (quem paga), 22/35: sem canal e com suporte pesado. `hotmart` (onde vende), 24/35: preço baixo e sem prova de troca da planilha. `gratis-ate-2` (como cobra), 23/35: o grátis dilui a receita. `relatorio-com-marca` (o que soma), 24/35: o loop é fraco e ninguém prova que o dono da empresa pague.
- **O que teria mudado o resultado:** uma pré-venda paga com consultores reais, ou uma fonte de preço de concorrente com reclamação de clientes, que provasse a lacuna para o autônomo.
- **Para a próxima ideia:** obrigação legal prova que o problema existe, não que alguém paga por uma ferramenta nova quando a planilha grátis basta; antes de gastar uma triagem, ache o que o produto faz que a planilha não faz.

### Cápsula do Tempo (a-ideia-e-fazer-uma)

O comprador paga hoje por algo que chega daqui a anos, de uma marca nova, e o substituto grátis cobre quase tudo.

- **Etapa:** triage (2026-12-08).
- **Padrões:** `substituto-gratis`, `ticket-baixo`, `confianca`, `copia-facil`.
- **Por que falhou:** Receita 2 (R$ 50 a R$ 100 por cliente no primeiro ano, compra única); Tamanho do MVP 2 (vídeo grande é fora do core); Disposição a pagar 3, porque WhatsApp e o texto grátis do FutureMe entregam o essencial. O painel rápido deu 0 de 20, com confiança na entrega futura como objeção em 12 deles.
- **Variantes testadas:** `casamento-convidados` (quem paga), 22/35, melhor do lote mas abaixo de 25; `revenda-fornecedores` (onde vende), 19/35; `cofre-anual` (como cobra), 20/35; `sem-video` (o que soma), 21/35.
- **O que teria mudado o resultado:** uma pré-venda real em reais com compra de verdade, uma garantia de entrega que o comprador entende em uma frase, e um ticket acima de R$ 150 com evidência (o serviço presencial de Curitiba cobra R$ 489 a R$ 579).
- **Para a próxima ideia:** produto que entrega só depois de meses ou anos precisa de uma resposta pública para "e se a empresa fechar" e de um preço que comporte o custo de guardar o conteúdo; compra única abaixo de R$ 100, sem recompra, não paga aquisição.

