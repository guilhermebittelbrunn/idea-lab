---
id: a-ideia-e-criar-uma
title: Leitor de Cláusulas
status: proposed
etapa: idea
veredito: continue
data: 2026-12-05
---

# Leitor de Cláusulas

> Para quem vai assinar um contrato ou aceitar termos sem advogado: envie o arquivo ou cole o texto e
> receba, em poucos minutos, a lista das cláusulas que tiram direitos, criam custos ou permitem punições,
> explicadas em linguagem simples.

## Problema

Quem assina um contrato de aluguel, de compra, de prestação de serviço ou de trabalho, ou aceita os termos
de um aplicativo, quase nunca lê o documento inteiro, e quando lê não sabe o que é incomum ou abusivo. Na
pesquisa da Deloitte de 2017, 91% das pessoas aceitavam termos e condições sem ler; entre 18 e 34 anos, 97%
([Showmetech](https://www.showmetech.com.br/pessoas-nao-leem-termos-e-condicoes-de-apps/)).

O custo aparece depois da assinatura: multa de rescisão que ninguém viu, motivo de despejo escondido numa
cláusula de convivência, taxa que só surge no boleto, autorização para compartilhar dados pessoais,
renovação automática, foro em outra cidade. A alternativa hoje é pagar um advogado para revisar o
documento, o que poucos fazem para um contrato de aluguel e ninguém faz para os termos de um app.

A frequência por pessoa é baixa para contratos grandes (algumas vezes por ano) e alta para termos de uso
(toda semana). O prejuízo por caso vai de dados vendidos sem saber até meses de aluguel em multa.

## Público

Pessoa física no Brasil, em português, que está prestes a assinar um contrato ou aceitar termos de um
serviço e não tem advogado à mão. Quem usa é quem paga.

Os casos que doem mais, e que provavelmente pagam, são os contratos com valor alto e assinatura marcada:
locação de imóvel, compra de imóvel ou carro, prestação de serviço (obra, escola, academia, plano) e
contrato de trabalho ou de PJ. Termos de uso de aplicativos entram como porta de entrada, porque o volume é
alto e a disposição a pagar é baixa. A escolha do nicho de lançamento fica para o `/market`.

Fora do público inicial: escritórios de advocacia e departamentos jurídicos de empresas, que já têm
ferramentas de gestão contratual e outra régua de preço.

## Solução

O menor produto que resolve:

1. A pessoa envia um PDF, DOCX ou imagem do contrato, ou cola o texto.
2. O sistema identifica o tipo de documento (locação, compra e venda, serviço, trabalho, termos de uso,
   política de privacidade) e o lê inteiro.
3. Devolve um relatório com:
   - um resumo de cinco linhas do que a pessoa está aceitando;
   - as cláusulas sensíveis, cada uma com o trecho original, o que significa em português simples, por que
     importa e o nível de atenção (alto, médio, baixo);
   - as categorias cobertas: custos e multas, rescisão e renovação, penalidades e despejo, uso e venda de
     dados, renúncia de direitos, foro e arbitragem, obrigações omitidas que costumam existir nesse tipo de
     contrato;
   - perguntas sugeridas para fazer à outra parte antes de assinar.
4. O relatório fica salvo na conta e pode ser baixado em PDF.

O relatório avisa que é uma leitura de apoio e não substitui um advogado.

Fica de fora do MVP: redação de contraproposta ou aditivo, comparação entre versões do mesmo contrato,
assinatura eletrônica, encaminhamento para advogado parceiro, extensão de navegador que lê termos
automaticamente, app móvel, contas de empresa e documentos em outros idiomas.

## Por que agora

Ler um contrato inteiro com um modelo de linguagem passou a custar centavos. Os preços por milhão de
tokens caíram perto de 80% entre 2024 e 2026, e há modelos com janela de contexto longa sem sobretaxa, que
leem um contrato de 40 páginas numa chamada só
([hackceleration](https://hackceleration.com/labs/pricing-index/llm-api-pricing),
[gravity.fast](https://gravity.fast/blog/llm-api-price-history/)). Cobrar alguns reais por análise deixa
margem.

As pessoas já tentam fazer isso sozinhas no ChatGPT, a ponto de a Exame publicar um tutorial
([Exame](https://exame.com/tecnologia/examelab/como-usar-o-chatgpt-para-analisar-contratos/)). Falta um
produto que saiba o que procurar em cada tipo de contrato e entregue o resultado pronto, sem a pessoa ter
de montar o prompt.

As ferramentas brasileiras de revisão com IA, como o Projuris
([Projuris](https://www.projuris.com.br/blog/identificacao-riscos-novidade/)) e o revisor do LegJur
([LegJur](https://www.legjur.com/analise-processual-ia/revisor-de-contratos)), foram feitas para advogados
e empresas, não para quem assina o próprio contrato de aluguel. Se o consumidor tem ou não uma opção feita
para ele é pergunta do `/triage`. O artigo 51 do Código de Defesa do
Consumidor já traz uma lista de cláusulas abusivas que serve de base para a leitura.

## Monetização hipotética

Quem paga é quem usa, por análise, com preço por tamanho do documento, como no pedido:

| Faixa | Preço hipotético |
| --- | --- |
| Texto colado ou até 5 páginas | grátis, uma por conta (para termos de uso e para experimentar) |
| Até 20 páginas | R$ 14,90 |
| De 21 a 60 páginas | R$ 29,90 |
| Acima de 60 páginas | R$ 49,90 |

Um pacote de créditos (por exemplo, cinco análises com desconto) atende quem está fechando várias coisas ao
mesmo tempo, como uma mudança de casa. Assinatura mensal fica fora da primeira hipótese, porque o uso de
contratos grandes é esporádico.

O custo direto por análise é a chamada ao modelo e a extração do texto do PDF; com os preços atuais deve
ficar abaixo de R$ 1 por documento de 60 páginas. Tudo isso é hipótese: o `/monetize` valida modelo, faixas
e preço com o painel de compradores.
