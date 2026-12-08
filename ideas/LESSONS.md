# Lições das ideias

O que o motor aprendeu com cada ideia que reprovou ou só passou com outra versão. O `/idea` lê este arquivo para
avisar enquanto escreve um rascunho, e a descoberta o usa para não propor de novo o que já falhou.

Quem escreve é o `/graduate`, a partir do `ideas/<slug>/lesson.md` que a etapa do veredito gravou (política, seção
9). Não edite uma entrada à mão: corrija o `lesson.md` da ideia e passe o card pela Graduação de novo.

## Padrões

A contagem é de ideias com o padrão entre as lições abaixo.

| Padrão | O que é | Ideias |
| --- | --- | --- |
| `substituto-gratis` | Um chatbot, uma planilha, o WhatsApp ou o plano grátis de um concorrente já resolve, e a ideia não mostra o que faz a mais | 1 |
| `so-preco` | A única diferença para o concorrente é cobrar menos | 0 |
| `sem-canal` | Nenhum canal alcançável para os primeiros 100 clientes sem anúncio pago | 0 |
| `ticket-baixo` | Receita por cliente no primeiro ano não paga a aquisição: compra única barata e sem motivo para voltar | 1 |
| `operacao-manual` | O fluxo depende de alguém conferir, aprovar, produzir ou vender à mão, do lado do app ou do cliente | 0 |
| `area-regulada` | Uma regra de conselho profissional ou de lei proíbe o modelo, o canal ou a promessa | 0 |
| `mvp-grande` | O fluxo principal passa de 3 semanas ou precisa de algo fora do core | 0 |
| `sem-demanda` | Nenhum sinal de que alguém procura o problema | 0 |
| `mercado-cheio` | Vários concorrentes estabelecidos fazem o mesmo, com avaliações boas | 1 |
| `confianca` | O cliente paga hoje por algo que só entrega muito depois, ou entrega dado sensível a uma marca nova | 0 |
| `copia-facil` | Qualquer concorrente com base instalada copia em semanas, e nada se acumula com o uso | 1 |

## O que passou

Ideias graduadas e os critérios que as fizeram passar.

_Nenhuma ainda._

## Lições

Mais recente primeiro.

### Racha Casa (racha-casa)

**Um diferencial que só existe até o concorrente grátis copiar não sustenta uma assinatura.**

- **Etapa:** triage, 2026-12-08.
- **Padrões:** `substituto-gratis`, `mercado-cheio`, `ticket-baixo`, `copia-facil`.
- **Por que falhou:** nota 24 de 35, um ponto abaixo do corte. Disposição a pagar 2: o Tricount é grátis, sem anúncio e sem limite, e o Pix copia e cola já existe no DivideAe. Potencial de receita 2: R$ 6,90 por mês dá R$ 82,80 por ano, e a mediana do "caro demais" no painel foi R$ 9. Painel rápido com 0 de 20 compras, 12 por hábito de planilha e WhatsApp.
- **Variantes testadas:** `cobranca-fechada` (23/35): confirmar o Pix sozinho exige PSP, fora do core, e o preço não sobe. `locador-quartos` (20/35), `casal-anual` (21/35) e `portugal` (17/35) também ficaram abaixo.
- **O que teria mudado o resultado:** uma pré-venda mostrando que o organizador paga mais de R$ 9 por mês pela cobrança, ou um caminho barato para confirmar o Pix dentro do core.
- **Para a próxima ideia:** quando o concorrente grátis já cobre o núcleo e o diferencial é uma função que ele pode ligar num release, o preço do plano pago tem de vir de um trabalho que o cliente deixa de fazer, e esse trabalho tem de caber no core. Cheque isso antes de escrever o rascunho.
