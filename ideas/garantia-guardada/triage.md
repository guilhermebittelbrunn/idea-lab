---
etapa: triage
veredito: kill
nota: 15
data: 2026-12-05
motivo: conselho com média 4,0 (conta como pass), concorrentes diretos gratuitos que já leem a nota sozinhos e só 10% de compra no painel rápido
---

# Triagem: Garantia Guardada

## Veredito
Kill. O conselho deu média 4,0, o que a política trata como "pass"; os concorrentes diretos achados são todos gratuitos e já cadastram a nota por foto ou QR code; e 18 de 20 compradores simulados não pagariam. A nota fecha em 15 de 25, abaixo do corte de 18.

## Scorecard
| Critério | Nota | Evidência |
| --- | --- | --- |
| Demanda | 3 | O Idec e sites contábeis têm páginas sobre "perdi a nota fiscal" ([Idec](https://idec.org.br/dicas-e-direitos/perdi-nota-fiscal-e-agora), consulta em 2026-12-05), o que mostra que o tema aparece em busca. Não achei volume de busca nem posts de fórum. O conselho notou que a frequência da dor não está medida |
| Disposição a pagar | 2 | Todo concorrente direto achado é grátis ([Novoto](https://apps.apple.com/br/app/novoto-guardar-nota-fiscal/id6742271998), [Suas Garantias](https://apps.apple.com/us/app/-/id1668226271), consulta em 2026-12-05). Painel rápido: 2 de 20 compram (10%), e esse número é teto. 13 dos 18 que passam citam hábito: a nota já está no e-mail, na galeria ou no Drive |
| Aquisição barata | 3 | Há conteúdo informativo que ranqueia para "perdi a nota fiscal", então SEO pode funcionar, mas o conselho aponta que quem busca isso quer a segunda via, não um app. Nenhum canal foi testado |
| Tamanho do MVP | 4 | CRUD, auth, upload de nota, e-mail agendado, cobrança e texto gerado por modelo cabem no core em cerca de 2 semanas. Sem OCR nem importação de NF-e |
| Encaixe no portfólio | 3 | Reaproveita a stack do core e o idioma pt-br. O portfólio ainda não tem nenhum app lançado, então não há mercado já atendido para reaproveitar ([PORTFOLIO.md](../PORTFOLIO.md)) |
| **Total** | **15/25** | Abaixo de 18 |

## Gate A
- [ ] Conselho não votou "pass": falhou. Os três votaram "fund if" (Offers 4, Monopoly 3, Product 5), mas a média é 4,0, abaixo de 5, e a política conta isso como "pass".
- [x] Concorrente cobrando ou demanda de busca: passou pela demanda de busca. Páginas do Idec sobre perda de nota fiscal (consulta em 2026-12-05). Nenhum concorrente direto cobra mensalidade: o Novoto é gratuito e vende garantia estendida de seguradora.
- [x] MVP cabe no core em até 3 semanas: sim, cadastro manual de produto com foto ou PDF, e-mail de aviso, roteiro e texto de reclamação e cobrança, em cerca de 2 semanas.

## Conselho
Voto 3 "fund if", média 4,0. Riscos que mais de um membro levantou: a frequência de perda de garantia por falta de nota é desconhecida e a própria garantia legal não depende da nota; o cadastro manual cobra esforço agora por um benefício que só chega meses depois; uso esporádico derruba a renovação; não há barreira contra cópia nem canal para os primeiros 100 usuários. Detalhes em `founder/board.md`.

## Concorrentes
O [Novoto](https://apps.apple.com/br/app/novoto-guardar-nota-fiscal/id6742271998) é gratuito, lê a nota por foto com IA, alerta o fim da garantia e vende garantia estendida com seguradoras ([Canaltech](https://canaltech.com.br/apps/app-guarda-notas-fiscais-e-te-avisa-quando-a-garantia-do-seu-celular-vai-acabar/), consulta em 2026-12-05). O [Suas Garantias](https://apps.apple.com/us/app/-/id1668226271) lê o QR code do cupom e é gratuito, com compras no app. Os substitutos (Drive, e-mail, galeria, segunda via com a loja ou a Sefaz) também são gratuitos. Não achei reclamações de clientes para citar; o Novoto tem só 9 avaliações. Detalhes em `founder/competitors.md`.

## Painel rápido
2 de 20 compram (10%), e isso é teto, não previsão. Quem compra é de família com filhos e já perdeu nota ou pagou conserto que talvez fosse coberto. Objeções mais repetidas: a nota já fica no e-mail ou na galeria (13 de 18); cadastrar produto por produto dá trabalho; falta confiança em enviar nota com CPF e endereço a um app novo (3); o plano grátis de 10 produtos basta (2). Quase todo "não" vira "sim" com importação automática da nota. Um comprador pagaria uma vez, por caso, algo perto de R$ 9. Preços anuais citados: "pechincha" entre R$ 12 e R$ 19, "caro demais" entre R$ 40 e R$ 100. Resultados em `founder/panel-quick/results.md`.

## Riscos para as próximas etapas
Como a ideia morreu aqui, não há próximas etapas. Se alguém reabrir, o ponto de partida é outro produto: cadastro automático da nota por e-mail e cobrança por caso no roteiro de reclamação, o que vira uma ideia diferente, com integração pesada e concorrente gratuito que já faz parte disso.
