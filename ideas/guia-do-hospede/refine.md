---
etapa: refine
data: 2026-12-17
resumo: "A melhor versão da lapidação foi de 23 para 25 de 35 (estimativa): preço de R$ 19 (R$ 15 a partir do 4º imóvel), público de 1 a 20 imóveis e MVP de 9,5 dias. O que subiu a nota foi achar concorrentes brasileiros pagos e cortar a tradução por IA, o PDF e o apagamento agendado."
---

# Lapidação: Guia do Hóspede

> **Etapa:** Triagem (`/triage`, lapidação) · 2026-12-17
>
> A melhor versão da lapidação foi de 23 para 25 de 35 (estimativa): preço de R$ 19 (R$ 15 a partir do 4º imóvel),
> público de 1 a 20 imóveis e MVP de 9,5 dias. O que subiu a nota foi achar concorrentes brasileiros pagos e cortar a
> tradução por IA, o PDF e o apagamento agendado.
>
> **Próximo passo:** a triagem inteira roda de novo sobre a versão escolhida.

## Ponto de partida
Triagem anterior: 23 de 35 (mínimo 25). Critérios abaixo de 4:

| Critério | Nota | O que faria subir |
| --- | --- | --- |
| Disposição a pagar | 2 | Concorrente cobrando pelo mesmo problema no Brasil, ou prova de que o porteiro aceita a lista |
| Demanda | 3 | Volume de busca com fonte ou grupos de anfitriões com a pergunta medida |
| Tamanho do MVP | 3 | Cortar o apagamento agendado (2,5 dias) e a tradução (1,5) para ficar em até 10 dias |
| Potencial de receita | 3 | Cliente com 4 imóveis ou mais |

A prova de que o porteiro aceita a lista, que a lição pedia, não existe em fonte pública. A lapidação não a inventa:
ela fica como risco da Triagem e do `/market`.

## Fato novo da rodada
- Há sistemas brasileiros pagos para o anfitrião pequeno, que a triagem anterior não tinha achado: HotelGestão
  (R$ 99 por mês até 3 imóveis, com pré-check-in; R$ 249 por mês até 10 imóveis, com envio do código da porta 48 horas
  antes) ([HotelGestão](https://hotelgestao.com.br/sistema-para-aluguel-por-temporada), página lida em 2026-12-17);
  Hospeda (R$ 39,90 por mês até 3 imóveis, check-in digital com documento e selfie) e Hospedei (R$ 39 por mês, 1 imóvel,
  guia digital), ambos pelo resumo da busca, porque as páginas carregam o conteúdo por script
  ([Hospeda](https://brenonaraujo.github.io/hospeda-app/), [Hospedei](https://www.jahospedei.com.br/), 2026-12-17).
- Nenhuma das três páginas lidas ou resumidas fala em lista de portaria ou condomínio. A página do HotelGestão diz
  que não há menção; as outras duas não foram lidas por inteiro.
- Não achei dado público de quantos gestores com 5 a 20 imóveis operam sem PMS (busca em 2026-12-17: só texto de
  fornecedor).
- A Igoove (contratada pelo condomínio) faz o pré-cadastro do hóspede por link e a conferência na portaria, sem preço
  público ([Igoove](https://igoove.com/solucoes), 2026-12-17): confirma que o processo existe, mas pago pelo prédio.

## Rodadas
| Rodada | Versão | O que muda | Nota estimada | O que subiu e a fonte |
| --- | --- | --- | --- | --- |
| 0 | original | R$ 29 por imóvel, 1 a 5 imóveis, MVP de 14 dias | 23 | |
| 1 | A. `gestor-compacto` | gestor de 5 a 20 imóveis, R$ 19 por imóvel, MVP cortado | 25 (3, 3, 3, 4, 4, 5, 3) | Disposição a pagar 2 para 3: concorrente brasileiro cobra de gestor (HotelGestão, R$ 249 até 10 imóveis). Tamanho 3 para 4: 9,5 dias. Receita 3 para 5: 5 imóveis a R$ 19 são US$ 215 por ano |
| 1 | B. `anfitriao-enxuto` | 1 a 5 imóveis, R$ 19, MVP cortado | 25 (3, 3, 4, 4, 4, 3, 4) | Disposição a pagar 3: Hospeda e Hospedei cobram R$ 39 a R$ 39,90 de anfitrião pequeno. Tamanho 4: 9,5 dias. Receita fica em 3: US$ 43 por imóvel por ano |
| 1 | C. `duas-faixas` | A e B juntas: 1 a 3 imóveis a R$ 19 com rodapé no grátis; 4 a 20 imóveis a R$ 15 | 25 (3, 3, 4, 4, 4, 4, 3) | Mesmas fontes. Aquisição 4: o grátis com rodapé mantém o loop. Receita 4: gestor com 5 imóveis a R$ 15 são US$ 170 por ano |

Ordem dos critérios: Demanda, Disposição a pagar, Aquisição, Tamanho, Encaixe, Receita, Operação.

Nenhuma subida de Demanda: o fato novo mostra mais vendedores, não mais busca ou avaliações. Nenhuma das três
chegou a passar com folga: todas ficam em 25, o mínimo. A rodada parou aqui porque uma versão passou no corte.

## Versão escolhida
**C. `duas-faixas`.** Mantém o público e o loop da ideia original (anfitrião de 1 a 3 imóveis, grátis com rodapé),
abre a faixa de gestor pequeno (4 a 20 imóveis, R$ 15 por imóvel) e corta o que pesava no MVP: tradução por IA, PDF,
apagamento agendado e exportação do SES. A Espanha e Portugal saem do lançamento. O preço baixa de R$ 29 para R$ 19,
porque os sistemas brasileiros achados cobram de R$ 39 a R$ 99 por mês e trazem mais coisas.

**Risco que a lapidação não resolve:** Hospeda, Hospedei e HotelGestão podem acrescentar a lista da portaria. A nota
de Disposição a pagar 3 depende de a lista no formato do prédio ser de fato diferente do que eles entregam, e isso
a Triagem checa de novo, com o conselho e o painel.
