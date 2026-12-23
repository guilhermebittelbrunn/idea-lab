# Oferta: Música de Presente

Feita a partir das objeções dos 100 compradores simulados (`panel/results.md`), do conselho (`board.md`) e dos custos
de `numbers.json`. Valores em dólar; os do Brasil, em reais ao lado.

## Obstáculos do comprador

Antes de comprar:

1. Não conheço o site (40 das 74 recusas).
2. Não sei se a música chega antes da data.
3. Não sei se a letra vai soar pessoal ou genérica.
4. Não sei se o nome vai sair pronunciado direito.
5. Faço de graça no Suno com o ChatGPT.
6. Música feita por IA parece presente sem esforço.
7. Medo de mandar fotos e histórias da família.
8. US$ 19,99 é caro para uma música que se ouve poucas vezes (sobretudo nos EUA).
9. Não tenho como comparar com nada antes de pagar.

Durante:

10. Não sei escrever a história do jeito certo.
11. Não sei qual estilo musical escolher.
12. A espera da geração.

Depois:

13. E se ficar ruim?
14. Como entrego no dia, sem ser só um arquivo no WhatsApp?
15. A pessoa vai conseguir abrir sem criar conta?
16. Meus dados ficam guardados para sempre?

## Soluções, com valor e custo

| Obstáculo | Solução | Valor (1-5) | Custo (1-5) | Fica? |
| --- | --- | ---: | ---: | --- |
| 1, 9 | Músicas de exemplo reais na landing, com a história ao lado | 5 | 1 | sim |
| 2, 12 | Prazo escrito: pronta em minutos; o comprador ouve antes de enviar | 5 | 1 | sim |
| 3, 4 | Prévia grátis de 30 segundos com o nome e uma lembrança, antes de pagar | 5 | 2 | sim |
| 4 | Campo "como se fala" em cada nome | 4 | 1 | sim |
| 10 | Entrevista guiada em passos curtos, com exemplos | 4 | 1 | sim |
| 11 | Três estilos sugeridos pela ocasião | 3 | 1 | sim |
| 13 | Refazer uma vez ou devolver em 7 dias | 5 | 2 | sim |
| 14, 15 | Página do presente com a letra, fotos e QR, aberta sem conta | 5 | 2 | sim |
| 16, 7 | Botão para apagar fotos e histórias depois da entrega; nada usado para treinar modelo | 4 | 1 | sim |
| 6 | Letra editável: o comprador assina o que escreveu | 3 | 1 | sim |
| 5 | Comparação lado a lado com uma música feita no Suno grátis, na landing | 4 | 1 | depois do teste cego |
| 8 | Pacote de 3 músicas a US$ 15 cada, depois da primeira compra | 3 | 1 | sim, como oferta pós-compra |
| 14 | Entrega agendada para a data | 4 | 4 | fora do MVP (a Triagem contou 2,5 dias) |
| 14 | Letra sincronizada com a música | 3 | 3 | fora do MVP |

## A oferta

- **O centro:** uma música com a história de quem recebe, em português, inglês ou espanhol, pronta em minutos,
  em duas versões, dentro de uma página do presente que se abre por link ou QR. US$ 19,99 nos EUA, R$ 39,90 no
  Brasil.
- **Bônus que respondem a uma objeção cada:**
  - prévia grátis com o nome e uma lembrança (letra genérica, nome errado);
  - página do presente com QR, aberta sem conta (entregar como presente, não como arquivo);
  - apagar tudo com um clique depois da entrega (medo de mandar fotos e histórias).
- **Garantia:** refazer uma vez ou devolver o dinheiro em 7 dias. Custo na conta do CFO: refazer em 15% das vendas
  (US$ 0,14 por venda) e devolver em 5% (US$ 0,35 no Brasil, US$ 1,00 nos EUA). A margem segue positiva nos dois
  mercados.
- **Urgência verdadeira:** a data. A landing mostra quanto falta para o Dia das Mães, o Dia dos Pais e o Natal de
  cada país; nada de contador falso.
- **Nome da oferta:** "Música de presente, pronta hoje".

## Equação de valor, antes e depois

| Elemento | Antes (rascunho) | Depois | O que move |
| --- | ---: | ---: | --- |
| Resultado sonhado | 7 | 8 | página do presente com QR |
| Chance de dar certo, na percepção | 4 | 7 | prévia grátis, músicas de exemplo, garantia |
| Tempo até o resultado | 8 | 8 | já era minutos |
| Esforço | 6 | 8 | entrevista guiada, estilos sugeridos |

## Novo teste com compradores

Não rodou de novo. O painel completo do `/market` já viu prévia, garantia de reembolso, preço local e Pix no texto
e deu 26 de 100. As duas objeções que mais pesam (site desconhecido e "faço de graça") só caem com músicas de
exemplo reais e com o teste cego contra o Suno e o CustomSong, que precisam existir antes de um painel novo valer
alguma coisa.
