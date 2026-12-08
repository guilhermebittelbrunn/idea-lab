# Lições das ideias

O que o motor aprendeu com as ideias que reprovaram ou só passaram com outra versão. Cada ideia guarda a própria
lição em `ideas/<slug>/lesson.md`, gravada pela etapa do veredito (política, seção 9), e o resultado em
`ideas/<slug>/outcome.md`, gravado pela Graduação. Este arquivo só define os padrões. Nenhuma etapa o edita, e por
isso as PRs das ideias não entram em conflito entre si.

Para ver tudo junto (portfólio, quantas ideias caíram em cada padrão, o que passou e as lições, da mais recente
para a mais antiga):

```bash
node scripts/ideas-index.mjs
```

O `/idea` lê a tabela e as lições para avisar enquanto escreve um rascunho, e a descoberta as usa para não propor
de novo o que já falhou.

## Padrões

| Padrão | O que é |
| --- | --- |
| `substituto-gratis` | Um chatbot, uma planilha, o WhatsApp ou o plano grátis de um concorrente já resolve, e a ideia não mostra o que faz a mais |
| `so-preco` | A única diferença para o concorrente é cobrar menos |
| `sem-canal` | Nenhum canal alcançável para os primeiros 100 clientes sem anúncio pago |
| `ticket-baixo` | Receita por cliente no primeiro ano não paga a aquisição: compra única barata e sem motivo para voltar |
| `operacao-manual` | O fluxo depende de alguém conferir, aprovar, produzir ou vender à mão, do lado do app ou do cliente |
| `area-regulada` | Uma regra de conselho profissional ou de lei proíbe o modelo, o canal ou a promessa |
| `mvp-grande` | O fluxo principal passa de 3 semanas ou precisa de algo fora do core |
| `sem-demanda` | Nenhum sinal de que alguém procura o problema |
| `mercado-cheio` | Vários concorrentes estabelecidos fazem o mesmo, com avaliações boas |
| `confianca` | O cliente paga hoje por algo que só entrega muito depois, ou entrega dado sensível a uma marca nova |
| `copia-facil` | Qualquer concorrente com base instalada copia em semanas, e nada se acumula com o uso |

Padrão novo: a lição usa um id em kebab-case e descreve o padrão numa linha do próprio `lesson.md`. O
`node scripts/ideas-index.mjs` mostra os ids que ainda não estão nesta tabela; para oficializar um, abra uma PR
só com esta tabela.
