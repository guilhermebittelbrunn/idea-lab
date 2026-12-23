---
id: site-profissional-pronto-gerado-a
title: Portfólio com Créditos
status: proposed
etapa: idea
veredito: continue
data: 2026-12-23
resumo: "Portfólio para quem fotografa ou atende pessoas: o cliente recebe um link, confirma o trabalho e autoriza o uso das fotos, e só o que foi autorizado vai para o site. Grátis com 5 autorizações; R$ 49 por mês (US$ 8,66) no pago."
---

# Portfólio com Créditos

> **Etapa:** Rascunhos (`/idea`), reescrito pela lapidação da Triagem · **Resultado:** versão ajustada · 2026-12-23
>
> Portfólio para quem fotografa ou atende pessoas: o cliente recebe um link, confirma o trabalho e autoriza o uso das fotos, e só o que foi autorizado vai para o site. Grátis com 5 autorizações; R$ 49 por mês (US$ 8,66) no pago.
>
> **Próximo passo:** a Triagem avalia esta versão do zero.

Versão "autorização de imagem", que veio da ideia para todas as áreas (commit `18cd318` e `refine.md`).

> Para fotógrafos, videomakers, maquiadoras e cabeleireiros: um portfólio em que cada foto de cliente chega com a
> autorização dele, pedida por um link no WhatsApp.

"Portfólio com Créditos" é nome de trabalho. O nome visível sai da Marca (`/brand`).

## Problema

Quem vive de mostrar trabalho feito em pessoas publica rosto de cliente. Publicar imagem de alguém com fim comercial
sem autorização gera indenização sem prova de prejuízo
([Súmula 403 do STJ](https://arquivocidadao.stj.jus.br/index.php/sumula-403), consulta em 2026-12-23). Em Itanhaém
(SP), uma esteticista foi condenada a pagar R$ 3 mil por publicar fotos de antes e depois sem autorização
([Diário de Justiça](https://diariodejustica.com.br/esteticista-e-condenada-por-postar-antes-e-depois-das-sobrancelhas-de-cliente/),
16/02/2024, consulta em 2026-12-23). Um escritório de advocacia recomenda que salões peçam autorização por escrito
([Pozzo Advocacia](https://www.pozzoadvocacia.com.br/blog-uso-imagem-cliente-salao-beleza.html), 02/01/2025,
consulta em 2026-12-23).

Há muitos modelos de termo para baixar de graça, mas o papel fica separado da foto: nada diz qual foto foi
autorizada, para quê, nem tira a foto do ar quando a pessoa muda de ideia. Não achei dado sobre quantos
profissionais pedem autorização hoje.

## Público

**Fotógrafos, videomakers, maquiadoras e cabeleireiros autônomos.** Quem usa e quem paga é a mesma pessoa.
Desenvolvedores e designers saem desta versão, porque o trabalho deles não mostra o rosto do cliente. Profissionais
de saúde ficam de fora: a publicidade deles tem regra de conselho.

## Mercados-alvo

Português (Brasil primeiro, depois Portugal), inglês (EUA, Reino Unido, Canadá, Austrália) e espanhol (México,
Espanha, Colômbia, Argentina, Chile). A regra de imagem muda por país e precisa ser conferida antes de cada
lançamento.

## Solução

1. A pessoa cadastra o trabalho com as fotos.
2. Manda ao cliente um link por `wa.me`. O cliente, sem criar conta, vê as fotos, confirma o trabalho, escolhe
   quais autoriza e para quê (site, redes) e, se quiser, deixa uma frase.
3. O sistema guarda o termo aceito, com data, fotos e usos, e gera o PDF.
4. Só a foto autorizada aparece no site de portfólio, montado a partir das informações e dos trabalhos, num link
   dentro do domínio do produto.
5. Se o cliente revogar pelo mesmo link, a foto sai do site na hora.
6. Contato pelo WhatsApp do profissional.

Fora do MVP: texto gerado por IA, crédito e site pronto para o colega que participou, e-mail de convite, vídeo,
domínio próprio, autorização de menor de idade (o MVP bloqueia e avisa) e diretório por área.

Tamanho pela [`core-stack.md`](../../.claude/core-stack.md): perfil e serviços (1,5) + trabalhos com fotos (1,5) +
site público (1,5) + página de autorização por link (1,5) + registro do termo, estados e revogação (2) + PDF do
termo (1,5) + limites do plano grátis (1) + `wa.me` (0,5) = 11 dias.

## Diferencial

O Wix gera o site de graça, os modelos de termo são grátis e a ZapSign assina 3 documentos por mês sem cobrar
([ZapSign](https://zapsign.com.br/precos), consulta em 2026-12-23). A diferença é ligar as duas coisas: a
autorização vale por foto, o site só publica o autorizado e a revogação tira do ar sozinha.

Quem cobra por algo parecido: a [Mekan Foto](https://www.mekanfoto.com.br/precos), sistema de gestão para fotógrafos
e videomakers, tem contrato e termo de imagem com assinatura eletrônica, escolha de usos e site de portfólio por
R$ 79 por mês (US$ 13,96). A [Consentify](https://getconsentify.com/pricing) cobra de US$ 9,99 a US$ 39,99 por mês
por formulários de consentimento para beleza. Nas páginas lidas, nenhuma das duas diz que a revogação tira a foto do
portfólio. Consultas em 2026-12-23.

## Primeiros clientes

- Busca por "autorização de uso de imagem" para cada ofício, com um modelo grátis como porta de entrada. A primeira
  página tem hoje modelos genéricos de órgãos públicos, Google Docs e sites de modelo.
- Cursos e grupos de maquiagem, cabelo e fotografia, onde o risco de processo é assunto de aula.
- Cada pedido de autorização leva o produto a um cliente; ele raramente é público.

## Vantagem de quem faz

Nenhuma informada.

## Monetização hipotética

- **Grátis:** site com até 3 trabalhos e 5 autorizações no total, com a marca do produto no rodapé.
- **Pago:** R$ 49 por mês (US$ 8,66) no Brasil e US$ 12 em inglês: autorizações e trabalhos ilimitados, PDF dos
  termos e sem a marca.

Em 12 meses, R$ 588 (US$ 104) no Brasil e US$ 144 em inglês, se a pessoa ficar o ano inteiro. Câmbio de
US$ 1 = R$ 5,66 em 22/12/2026
([Bonito Informa](https://www.bonitoinforma.com.br/economia/cotacao-do-dia-dolar-fecha-em-queda-a-r-5-66/1010389/)).

## Avisos das lições

- `substituto-gratis`: termo em papel, Google Forms e os planos grátis de assinatura digital resolvem parte.
- `confianca`: o cliente final recebe o link de uma marca que não conhece e é convidado a autorizar algo.
- `copia-facil`: Alboom, Pixieset ou um sistema de salão podem acrescentar o termo.
- Loop recusado (Roteiro Musical): a marca no link enviado ao cliente pode incomodar.
