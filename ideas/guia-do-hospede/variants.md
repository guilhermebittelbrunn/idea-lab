---
resumo: "Cinco versões alternativas testadas; nenhuma passou. A melhor, para gestores pequenos, chegou a 24 de 35 (mínimo 25)."
---

# Variantes: Guia do Hóspede

> **Registro da primeira triagem (versão de R$ 29, antes da lapidação).** A segunda triagem aprovou a versão lapidada com 25 de 35; ver `refine.md` e `triage.md`.

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-17
>
> Cinco versões alternativas testadas; nenhuma passou. A melhor, para gestores pequenos, chegou a 24 de 35 (mínimo 25).
>
> **Próximo passo:** uma rodada de ajuste pode tentar subir Disposição a pagar com prova de que o porteiro aceita a
> lista e de que o gestor paga; sem esse fato novo, não passa.

| id | Eixo | O que muda | Nota (mínimo 25) | Passa? |
| --- | --- | --- | --- | --- |
| original | | a ideia como está no `idea.md` | 23 de 35 | não |
| condominio-paga | quem paga | o condomínio ou a administradora paga por prédio e o síndico recebe as listas | 19 de 35 | não |
| espanha-registro | onde vende | começar pela Espanha, com exportação ao SES.Hospedajes | 23 de 35 | não |
| cobra-por-reserva | como cobra | R$ 9 por reserva em vez da mensalidade, guia grátis | 23 de 35 | não |
| gestor-pequeno | quem paga | gestor ou co-anfitrião com 5 a 20 imóveis, mesmo preço por imóvel, sem rodapé | 24 de 35 | não |
| gestor-pequeno-volume | combinada: quem paga + como cobra | gestor com 5 a 20 imóveis, R$ 29 por imóvel, R$ 19 a partir do sexto e pausa nos meses sem reserva | 24 de 35 | não |

Notas por critério (Demanda, Disposição a pagar, Aquisição, MVP, Encaixe, Receita, Operação):
original 3, 2, 4, 3, 4, 3, 4; condominio-paga 3, 2, 2, 3, 4, 3, 2; espanha-registro 5, 3, 3, 2, 4, 3, 3;
cobra-por-reserva 3, 2, 4, 3, 4, 3, 4; gestor-pequeno 3, 3, 3, 3, 4, 5, 3; gestor-pequeno-volume 3, 3, 3, 3, 4, 5, 3.

## condominio-paga
O condomínio contrata e o síndico recebe, de todos os anfitriões do prédio, a lista no mesmo formato. Existe o
modelo: a Igoove é contratada pelo condomínio e, segundo a Stays, não gera custo ao proprietário; o texto é de
parceiro e não traz preço ([Stays e Igoove](https://stays.net/blog/integracao-igoove-e-stays/), consulta em
2026-12-17). O Painel do Condomínio do Airbnb já dá ao síndico parte dos dados de graça. Notas: Demanda 3, Disposição
a pagar 2 (o síndico já tem painel grátis e a Igoove), Aquisição 2 (venda ativa a síndico e administradora, sem
loop), MVP 3, Encaixe 4, Receita 3 (sem preço de referência público), Operação 2 (demonstração e contrato por
prédio). Total 19. Para dar certo, um preço público da Igoove ou de equivalente e um canal de venda a administradoras.

## espanha-registro
Onde a demanda é lei: o registro de viajantes no SES.Hospedajes é obrigatório desde 2 de dezembro de 2024 para quem
aluga alojamento turístico, profissional ou não, e as fontes divergem sobre a multa máxima (de 100 € a 30.000 € ou
mais) ([Moncloa](https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/interior/paginas/2024/021224-registro-hospedaje-alquiler-vehiculos.aspx),
[Xataka](https://www.xatakahome.com/hogar/multas-30-000-euros-semana-santa-alquilas-ojo-a-norma-ses-hospedajes),
consulta em 2026-12-17). Demanda 5. Mas o envio manual no portal do Ministério é grátis, o Chekin cobra € 3,95
e o Check-in Scan, o Lodgify e o Smoobu enviam sozinhos. Disposição a pagar 3. Aquisição 3 (termos disputados por
Chekin, Holidu, Smoobu e Lodgify). MVP 2: o envio automático ao portal é integração de terceiros, fora do core, e só
exportar o arquivo entrega pouco. Encaixe 4, Receita 3 (€ 4 a € 6 por mês, cerca de US$ 55 a US$ 84 por ano),
Operação 3. Total 23. Para dar certo, envio automático ao SES (fora do core) e uma razão para trocar o Chekin.

## cobra-por-reserva
R$ 9 por reserva, ou só nos meses com reserva, para atender o que 7 compradores simulados pediram. Não há fonte
externa que mostre que isso faz alguém pagar, e o painel não conta como evidência. Com 3 reservas por mês (suposição,
sem fonte), são R$ 324 por ano, cerca de US$ 61. Nenhum critério sobe: Disposição a pagar fica em 2 e Receita em 3.
O core já tem compra avulsa, então o MVP não muda. Total 23. Para dar certo, um teste de preço real mostrando que a
cobrança por reserva converte onde a mensalidade não converte.

## gestor-pequeno
Quem administra de 5 a 20 imóveis de donos diferentes repete a lista a cada reserva e em prédios diferentes, e
paga mais por cliente. A conta: 5 imóveis a R$ 29 são R$ 145 por mês, cerca de US$ 330 por ano, o que dá Receita 5.
Há sinais de que existe o público: a rede de coanfitriões do Airbnb tem mais de 10 mil coanfitriões em 10 países
([Airbnb](https://news.airbnb.com/br/edicao-de-outubro-de-2024-airbnb-apresenta-a-rede-de-coanfitrioes-os-melhores-anfitrioes-locais-para-gerenciar-seu-airbnb/));
um cliente da Stays conta que sem PMS não passaria de 15 ou 20 imóveis
([Stays](https://stays.net/blog/seazone-ultrapassa-2-mil-imoveis-com-apoio-stays/)), e o Smoobu cobra cerca de € 28 por mês
com uma unidade e € 9,60 por unidade extra ([Smoobu](https://www.smoobu.com/pt-pt/precos)), o que mostra que esse
público paga por software (consultas em 2026-12-17). Disposição a pagar sobe para 3, porque um concorrente cobra pelo
mesmo problema em volume. Aquisição cai para 3: sem rodapé, o loop some, e o canal fica em comunidades de gestores
sem dado. Operação 3, porque o gestor precisa de mais suporte. Total 24. É o ponto fraco: não achei nenhuma pesquisa
brasileira sobre quantos imóveis um gestor tem sem PMS, e a própria Stays diz que, a partir de 5 imóveis, o PMS
compensa. O painel de compradores simulados não rodou para este público. Para dar certo, mostrar que gestores sem
PMS existem em número suficiente e que preferem isto a um PMS de € 28 por mês.

## gestor-pequeno-volume
Soma do eixo "quem paga" com "como cobra": o gestor paga R$ 29 por imóvel, R$ 19 a partir do sexto, e pausa a
cobrança dos imóveis sem reserva. A receita por cliente continua acima de US$ 200 com 5 imóveis ou mais, e a pausa
tira a objeção de preço do painel. Nenhum critério passa de nota além do que o `gestor-pequeno` já tem, porque o
desconto e a pausa não têm fonte. Total 24. O conselho foi rodado só para `gestor-pequeno`, que chegou ao mesmo valor
com menos suposições.

## Escolha
Nenhuma passou. A melhor foi `gestor-pequeno`, com 24 de 35, a 1 ponto do corte, e o conselho a classificou com
nota média 4,3 de 10 e três votos "investiria com condições" (`founder/variant-gestor-pequeno/`). Ela empata com a
variante combinada, e ganha pelo número menor de suposições. Detalhes: a original e a `cobra-por-reserva` ficam
em 23 porque o preço não era o que travava a venda; o que trava é a prova de que o porteiro aceita o formato e de que
o hóspede preenche. A `espanha-registro` tem a demanda mais forte (lei com multa), mas cai no mercado ocupado e num
MVP que depende de integração fora do core. A `condominio-paga` perde para a Igoove e o painel grátis do Airbnb.
