---
etapa: decide
veredito: kill
nota: 24
data: 2026-12-23
motivo: "A construção passa de 10 dias quando a Reserva entra na conta (Tamanho do MVP cai de 4 para 3), e nenhuma etapa trouxe prova de venda que compense o ponto perdido"
resumo: "Reprovada: nota 24 de 35 (mínimo 25). A conta de 10 dias deixou de fora o cadastro de reservas; com ele são 11 a 12, e Tamanho do MVP cai para 3. A margem é boa (94%), mas ninguém provou que o porteiro aceita a lista nem que o anfitrião paga."
---

# Decisão: Anfilista

> **Etapa:** Decisão (`/decide`) · **Resultado:** Reprovada: nota 24 de 35 (mínimo 25) · 2026-12-23
>
> Reprovada: nota 24 de 35 (mínimo 25). A conta de 10 dias deixou de fora o cadastro de reservas; com ele são 11 a 12,
> e Tamanho do MVP cai para 3. A margem é boa (94%), mas ninguém provou que o porteiro aceita a lista nem que o
> anfitrião paga.
>
> **Próximo passo:** escolher no card entre descartar a ideia e seguir mesmo assim.

## Resultado
**Reprovada: nota 24 de 35 (mínimo 25).** A ideia entrou aqui com a nota mínima, perdeu um ponto na conta de
construção e não ganhou nenhum, porque as duas provas pedidas desde a Triagem continuam faltando.

## Notas por critério
| Critério | Triagem | Final | O que mudou |
| --- | --- | --- | --- |
| Demanda | 3 | 3 | Nada. O `seo.md` não achou volume de busca com fonte. A busca por modelo de lista só devolve páginas do Airbnb, o que mostra espaço livre, mas não procura |
| Disposição a pagar | 3 | 3 | No limite. O HotelGestão cobra R$ 99 por mês até 3 imóveis por um sistema com pré-check-in, e a lista no formato do prédio é o que o Forms e o WhatsApp não fazem. Contra: 29 das 48 recusas do painel brasileiro são pelo hábito de resolver de graça (`founder/panel/results.md`), e o preço do Hospeda segue sem confirmação (R$ 39,90, R$ 79 ou R$ 199, conforme a fonte) |
| Aquisição barata | 4 | 4 | O rodapé do guia e a página grátis da lista se mantêm (`seo.md`). O rodapé só aparece no plano grátis, e ninguém mediu quanto ele converte |
| Tamanho do MVP | 4 | 3 | A conta das Telas dá 10 dias, o teto da nota 4, e não soma o recurso Reserva. Com ele são 11 a 12 dias (detalhe abaixo) |
| Encaixe no portfólio | 4 | 4 | Nada. Stack do core, pt-br e cartão pela Stripe, sem app do portfólio no ar |
| Potencial de receita | 4 | 4 | O modelo mudou para faixa de imóveis. O plano Anfitrião rende US$ 94 (R$ 468) no primeiro ano, sem contar cancelamentos. Com a mistura de planos estimada no `seo.md`, a média cai para cerca de US$ 82, logo acima do limite de US$ 80 |
| Operação enxuta | 3 | 3 | Sem foto do documento, some o suporte de upload. Continuam a ajuda com o modelo de cada prédio, os pedidos de apagamento e o reembolso feito à mão no painel da Stripe |
| **Total** | **25** | **24** | |

### A conta de construção
O `screens-review.md` soma pré-check-in (1,5), lista por prédio (2,5), guia da casa (1,5), página pública do guia
(1,5), código no dia (1), apagamento (1) e gerador grátis (1): 10 dias. O pré-check-in ali é a página que o hóspede
abre. O cadastro da reserva, a tabela com filtros e os quatro status, que são a tela inicial do painel, não aparecem
em nenhuma linha. A `core-stack.md` manda somar de 1 a 2 dias por recurso de domínio, mesmo gerado pelo `/new-crud`.

Com o valor mais baixo, são 11 dias; com o do meio, 11,5; a nota 4 vai até 10. Também ficaram sem linha própria o
limite de imóveis por plano e a página "onde ficam os dados", que o `pricing.md` promete em todos os planos pagos e
as Telas puseram fora do MVP.

## Checagem da Decisão
- [x] founder-plan: Not yet. Não saiu "Incomplete", então passa neste item. O que falhou lá foi o painel: 2 de 50
  compradores no Brasil (4%, com mínimo de 25%)
- [x] Margem por venda: US$ 7,36 (R$ 36,80) por cliente por mês, com a infra de US$ 21 paga a partir do 3º cliente
- [ ] Nota: 24/35, abaixo do mínimo de 25 (nenhum critério com 1)
- [ ] "Sim" de quem decide: aprovação da coluna Decisão

## Números
Câmbio de R$ 5,00 por dólar, cotação de 2026-10-07 (`founder/cfo-sources.md`). Os valores são do plano Anfitrião, de
R$ 39, antes de impostos e sem o tempo de construção.

| Número | Valor | Arquivo |
| --- | --- | --- |
| Margem por venda | US$ 7,36 (R$ 36,80) por cliente por mês, 94% | `founder/cfo.md` |
| Ponto de equilíbrio | 3 clientes pagantes; 7 se todos ficarem no plano de R$ 19 | `founder/cfo.md` |
| Ano 1 | receita de US$ 1.739 (R$ 8.695) e lucro de US$ 1.389 (R$ 6.945), com 40 clientes no mês 12 (estimativa sem fonte) | `founder/cfo.md` |
| CAC máximo | cerca de US$ 25 (R$ 127) na mistura de planos estimada | `seo.md` |

## Mercados

| Ordem | Mercado | Receita por cliente no 1º ano | Condição |
| --- | --- | --- | --- |
| Lançamento | Brasil | US$ 94 (R$ 468) no plano de até 3 imóveis; US$ 46 (R$ 228) com 1 imóvel; US$ 238 (R$ 1.188) no de até 10 | nenhuma |
| Expansão, 1ª | Espanha | cerca de US$ 56 (R$ 280) por imóvel, a € 4 por mês | enviar os dados ao SES.Hospedajes, fora do core |
| Expansão, 2ª | Portugal | cerca de US$ 56 (R$ 280) por imóvel, a € 4 por mês | enviar os dados ao SIBA, fora do core |

Os outros países de língua espanhola e os de língua inglesa ficaram de fora porque o `market.md` não achou neles a
exigência da lista na portaria.

## Riscos
1. **O porteiro recusar a lista.** No painel, 45 de 50 compradores põem o aceite como condição. Mostrar a lista
   impressa a três porteiros ou síndicos antes de criar o repositório.
2. **O anfitrião não pagar pelo que resolve de graça.** Pedir a cinco donos de 2 ou 3 imóveis um compromisso de R$ 39 por
   mês, também antes de construir. Se nenhum aceitar, a ideia para ali.
3. **Dado de hóspede guardado além do prazo.** O `kickoff.json` só apaga quando o anfitrião encerra a estadia ou volta
   ao painel. Se ele nunca volta, o documento fica. A Triagem pediu para fechar isso, e as Telas não fecharam. Apagar
   também quando alguém abre o link depois do prazo reduz o problema; só uma rotina agendada (2 a 3 dias) o elimina.

A cópia por concorrentes vem logo atrás: HotelGestão, Hospeda e Hospedei já atendem esse anfitrião e poderiam
acrescentar a lista em semanas.

## O que poderia salvar a ideia
O eixo é "o que soma", com um produto menor. Vender só a lista da portaria e deixar o guia da casa e o código no dia
para depois tiraria até 4 dias da conta. O plano grátis e o rodapé dependem do guia, então a rodada nova teria de
achar outro jeito de o hóspede ver a marca, como o rodapé na página do pré-check-in. Esta etapa não deu nota a essa
versão.

O aceite de um porteiro e anfitriões pagando valeriam mais que o corte, porque sustentam Disposição a pagar.

## Se graduar
Só vale se a resposta no card for "Seguir mesmo assim". Repositório sugerido: `anfilista`. O `/kickoff --specs` do
fork recebe o `kickoff.json` com 4 entidades, 3 fluxos e 8 telas. Antes dele, quatro acertos:

- incluir o apagamento quando alguém abre o link depois do prazo;
- decidir o teste de 30 dias: o `kickoff.json` diz que dá para testar sem cartão, e o `pricing.md` diz que o core exige
  cartão;
- pôr no MVP a página "onde ficam os dados" e a mensagem ao síndico, ou tirá-las da oferta;
- consultar o INPI nas classes 9 e 42, que não respondeu na etapa da Marca.

## Expansão
Em ordem de prioridade, depois do MVP:

1. Importar a reserva do Airbnb pelo calendário (iCal), que elimina o cadastro à mão.
2. Licença para condomínio ou administradora, com todos os anfitriões do prédio no mesmo formato.
3. Plano acima de 20 imóveis.
4. Envio automático ao SES.Hospedajes e ao SIBA, que abre Espanha e Portugal.
5. Guia traduzido por IA, com a evidência mais fraca da lista.

## Regra dos 90 dias
Se a ideia seguir, a data-limite é 90 dias depois do lançamento. Sem venda até lá, o app congela ou sai do ar.
