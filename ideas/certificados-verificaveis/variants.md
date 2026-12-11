---
resumo: "Cinco versões alternativas testadas; a melhor, mx-dc3-sirce, chega a 24 de 35 e não passa. Disposição a pagar fica em 2 em todas: nenhuma tem um concorrente cobrando pelo que a versão traz a mais."
---

# Variantes: Certificados Verificáveis

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-11
>
> Cinco versões alternativas testadas; a melhor, mx-dc3-sirce, chega a 24 de 35 e não passa. Disposição a pagar fica
> em 2 em todas: nenhuma tem um concorrente cobrando pelo que a versão traz a mais.
>
> **Próximo passo:** a ideia reprovou a 1 ponto do corte; a lapidação procura evidência de que alguém paga pelo que a
> ferramenta faz além do plano grátis do Certifier.

| id | Eixo | O que muda | Nota (mínimo 25) | Passa? |
| --- | --- | --- | --- | --- |
| original | | a ideia como está no `idea.md` | 24 de 35 | não |
| mx-dc3 | onde vende | lançar só no México, em espanhol, com o modelo DC-3 | 24 de 35 | não |
| por-turma | como cobra | US$ 29 por turma de até 30 alunos, sem mensalidade | 24 de 35 | não |
| reciclagem-leads | o que soma | o aviso leva a uma página em que o aluno pede vaga na reciclagem e o emissor recebe a lista | 22 de 35 | não |
| portal-contratante | quem paga | o emissor dá ao RH do contratante um painel com os certificados e vencimentos da empresa | 21 de 35 | não |
| mx-dc3-sirce | combinada: onde vende + o que soma | México com o modelo DC-3, validação por QR e o arquivo DC-4 para a carga massiva do SIRCE | 24 de 35 | não |

Notas por critério na ordem Demanda, Disposição a pagar, Aquisição, MVP, Encaixe, Receita, Operação.

## mx-dc3
Original com lançamento no México: 3, 2, 4, 3, 4, 4, 4 = 24. A DC-3 é exigida de cada capacitação e o SIRCE recebe a
lista; as buscas por "formato DC-3" só mostram blogs de quem vende curso e nenhum software com preço, o que mantém
Aquisição em 4. Demanda não sobe: a obrigação é de emitir a constancia, e o PDF oficial e a PROCADIST dão isso de graça
([dof.gob.mx](https://dof.gob.mx/nota_detalle_popup.php?codigo=5124925), consulta em 2026-12-11). Disposição a pagar
fica em 2 pelo mesmo motivo. Precisa ser verdade: agentes capacitadores pagam por lote e por validação.

## por-turma
US$ 29 por turma: 3, 2, 4, 3, 4, 4, 4 = 24. Responde a quatro compradores do painel (P012, P014, P015, P017) que
emitem poucas turmas e rejeitam mensalidade. Receita fica em 4: 4 turmas por ano dão US$ 116, e uma empresa que
emite toda semana passa de US$ 1.500, acima do Certifier anual. Mas o plano grátis de 250 por ano já cobre cerca de 8
turmas de 30, e o argumento dos compradores é do painel, não de fonte de fora, então Disposição a pagar não sobe.

## reciclagem-leads
Página de pedido de vaga e lista de leads: 3, 2, 4, 2, 4, 4, 3 = 22. A página pública de reserva e a lista somam cerca
de 3 dias e levam o MVP a 16,5 (nota 2). A Operação cai por causa do contato com o lead. Sem pagamento da turma
(Stripe Connect fica fora do core), o emissor recebe contatos, não receita.

## portal-contratante
Painel para o RH do contratante: 3, 2, 3, 2, 4, 4, 3 = 21. É o produto de `vencimentos-sst-consultor`, que reprovou com
23 porque a planilha resolve; sem loop e com mais telas.

## mx-dc3-sirce
O modelo DC-3, a validação e o arquivo DC-4 para a carga massiva do SIRCE: 3, 2, 4, 3, 4, 4, 4 = 24. A lista de DC-3
é reportada ao SIRCE em formato DC-4 por carga massiva (fonte de fornecedor de curso, consulta em 2026-12-11:
[capacitaciondepersonal.com.mx](https://capacitaciondepersonal.com.mx/curso-sirce-stps/)), e a exportação soma 1,5 dia (MVP de 15 dias, nota 3).
O conselho rodou só nesta: 3 investiriam com condições, média 5,7 de 10 (Offers 6, Monopoly 5, Product 6, contra 4,3
da original). Os riscos: o arquivo só tem valor se o SIRCE o aceitar, e nenhum teste contra o formato real existe; a
cobrança anual enfraquece a mensalidade. Precisa ser verdade: um agente capacitador real confirma que o DC-4
exportado sobe no SIRCE e paga por isso. Detalhe em `founder/variant-mx-dc3-sirce/`.

## Escolha
Nenhuma passou. A melhor é `mx-dc3-sirce`, que empata em 24 com a original e com duas outras, mas tem o conselho mais
favorável. O bloqueio é o mesmo em todas: Disposição a pagar fica em 2 porque não há concorrente cobrando pelo que a
versão traz a mais, e nenhuma versão tem prova de fora do painel.
