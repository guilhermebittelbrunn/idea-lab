---
etapa: screens
veredito: continue
data: 2026-12-11
resumo: Aprovada. Sete telas do Cartas de Domingo desenhadas e aprovadas no gate B, da home à resposta do pai por link. O MVP fica em cerca de 12,5 dias com o teste grátis e o reembolso, abaixo de 3 semanas e sem item fora do core.
---

# Gate B: Cartas de Domingo

> **Etapa:** Telas (`/screens`) · **Resultado:** Aprovada · 2026-12-11
>
> Aprovada. Sete telas do Cartas de Domingo desenhadas e aprovadas no gate B, da home à resposta do pai por link. O MVP fica em cerca de 12,5 dias com o teste grátis e o reembolso, abaixo de 3 semanas e sem item fora do core.
>
> **Próximo passo:** o `/simulate` decide pela política se roda o MiroFish; o dado que falta continua sendo a taxa de pais que respondem três vezes, e nenhuma tela mede isso antes de um piloto.

O trabalho é sobre a versão vigente, a variante `teste-3-respostas`: o livro nasce em teste sem cartão, a
cobrança de R$ 219 abre na terceira resposta e o reembolso é proporcional até 12 semanas depois do pagamento.
O domínio, os fluxos e as regras estão no [`kickoff.json`](kickoff.json) e nos documentos gerados
([`PRODUCT.md`](PRODUCT.md), [`DOMAIN.md`](DOMAIN.md), [`SCREENS.md`](SCREENS.md),
[`DESIGN-PROMPT.md`](DESIGN-PROMPT.md)).

## Tamanho do MVP, refeito

Com as entidades, os fluxos e as regras desta etapa, a conta da [`core-stack.md`](../../.claude/core-stack.md):

| O que | Dias |
| --- | --- |
| Livro e contador (recurso de domínio, com o canal) | 1,5 |
| Banco de perguntas e troca da pergunta da semana | 1 |
| Página de resposta por link sem login, com foto | 1,5 |
| Envio semanal e lembrete de quarta (Vercel Cron) | 2,5 |
| E-mail da pergunta ao pai e e-mail ao comprador com o link `wa.me` | 1 |
| E-mail da história aos leitores | 0,5 |
| Convite de leitores e página pública da história | 1 |
| Regra do teste: cobrança na 3ª resposta e carta 4 presa até o pagamento | 1 |
| Reembolso proporcional até a semana 12 | 1 |
| PDF do livro | 1,5 |
| **Total** | **12,5** |

A Triagem contou 8,5 dias (nota 4) para a ideia original. O teste grátis, o reembolso e o envio pelo WhatsApp do
comprador somam 4 dias e põem a nota de Tamanho em 3. Fica abaixo de 3 semanas, nada do fluxo principal está
em "fora do core" (o WhatsApp é um link `wa.me` que a Carla toca, não API), e a nota não chega a 1, então não há
MVP menor a testar nesta etapa. O `/decide` usa este número.

## Telas

| Tela | Arquivo | Print | Específico | Evidência | Estados | Conteúdo | Hierarquia | Limites | Resultado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Home (`/`) | [index.html](screens/index.html) | [index.png](screens/index.png) | Sim: a carta de domingo com a resposta do pai é a imagem do hero, e a tabela compara com o livro de papel | Anatomia de página de presente da hallmark; Uizze sem chave, passo pulado | Só o padrão, por ser landing | Copy do `seo.md` e do `brand.md`; nenhum número, depoimento ou logo inventado | O título "Ele conta. A família lê." e a carta | Sem foto real e sem versão de celular desenhada | Aprovada |
| Novo livro (`/livros/novo`) | [livros-novo.html](screens/livros-novo.html) | [livros-novo.png](screens/livros-novo.png) | Sim: o canal "pelo WhatsApp, do seu celular" e a prévia da pergunta com o nome dele | Formulário em blocos numerados, padrão de cadastro curto; Uizze pulado | Vazio, erro de validação, enviando, sucesso | Seu Antônio, Londrina (DDD 43), número fictício | O título e o botão "Mandar a primeira pergunta" | A troca de pergunta abre a tela do banco, não desenhada aqui | Aprovada |
| Painel do livro (`/livros/[id]`) | [livros-id.html](screens/livros-id.html) | [livros-id.png](screens/livros-id.png) | Sim: a régua dos 52 domingos, com a carta 4 marcada como "sai depois do pagamento" | Linha do tempo de painel de assinatura; Uizze pulado | Teste com respostas, aguardando pagamento, carregando, nenhuma resposta, erro | Datas reais de domingos de 2026 e 2027; títulos e contagens de palavras coerentes entre as telas | A carta da semana, com "Lembrar pelo WhatsApp" | Tema escuro não desenhado | Aprovada |
| Pergunta da semana (`/livros/[id]/perguntas`) | [livros-id-perguntas.html](screens/livros-id-perguntas.html) | [livros-id-perguntas.png](screens/livros-id-perguntas.png) | Sim: perguntas escritas para a vida no Brasil (a geada de 1975, a colheita, a cerealista) | Abas por tema com estado na URL; Uizze pulado | Lista, fila fechada, carregando, erro | Pergunta sensível marcada em texto, sem ícone | A pergunta de domingo como carta | O banco completo (52 por tema) é conteúdo do fork | Aprovada |
| Pagamento (`/livros/[id]/pagamento`) | [livros-id-pagamento.html](screens/livros-id-pagamento.html) | [livros-id-pagamento.png](screens/livros-id-pagamento.png) | Sim: as três histórias que já existem vêm antes do preço, e o reembolso tem data | Página de confirmação antes do Stripe Checkout; Uizze pulado | Aguardando, redirecionando, recusado, pago | R$ 219, 49 cartas até 14/11/2027, reembolso até 5/3/2027 | O título "Seu pai respondeu três vezes." e o preço | O Checkout é da Stripe e não foi desenhado | Aprovada |
| Resposta do contador (`/r/[token]`) | [r-token.html](screens/r-token.html) | [r-token.png](screens/r-token.png) | Sim: a pergunta com o nome dele, a dica do microfone do teclado e o aceite da LGPD | Página sem login, corpo em 18px e botões de 48px para quem tem 70 anos ou mais; Uizze pulado | Primeira resposta com aceite, sem aceite, enviando, enviada, erro, já respondida, link inválido | Resposta escrita como fala de um paranaense de 76 anos | A pergunta, depois o botão "Mandar para a família" | Ditado depende do teclado do celular; não testado em aparelho | Aprovada |
| História (`/h/[token]`) | [h-token.html](screens/h-token.html) | [h-token.png](screens/h-token.png) | Sim: a página de livro com a foto do pai, a próxima pergunta e o "dar um livro destes" só no fim | Leitura longa em coluna única, como o e-mail; Uizze pulado | Com foto, sem foto, leitor saiu, link inválido | Foto em moldura vazia com legenda, à espera da foto real | O título da história | O e-mail da história segue esta tela e não foi desenhado à parte | Aprovada |

## Design

- **hallmark:** tema Solstice, luz `long-light`, como escolheu a Marca: papel creme `#f6e9d5`, tinta `#3a1e0e`,
  vermelho `#c9212e` só no botão principal, fio dourado `#de9c31` só em régua. Yeseva One nos títulos, Archivo no
  texto e Archivo Narrow nas datas. Telas do painel no escopo App screens; a home no formato Letter, com a carta como
  assinatura. Cada tela tem uma assinatura própria: a carta (home, resposta), a régua dos domingos (painel), a
  página de livro (história).
- **anti-ui-slop:** contrato de cada tela escrito antes do HTML, na tabela acima (o que vence, os estados e os
  limites). Sem chave do Uizze nesta máquina, a evidência vem de padrões conhecidos de cada categoria; o passo de
  referência visual foi pulado.
- **design-taste-frontend:** a copy segue a voz do `brand.md`: "Mandar a primeira pergunta" no lugar de "Assinar",
  nada de "memórias", "eternizar" ou "saudade", e cada estado diz o que acontece e quando.
- **frontend-design e ui-ux-pro-max:** densidade de painel (controles de 40 a 44px, tabela antes de cartão) e, nas
  telas do pai, corpo em 18px e alvo de toque de 48px.
- **sloplint:** 0 FAIL nas sete telas. Dois avisos ficaram justificados:
  - `REFLEX 65` (creme, Yeseva e acento quente, o visual nomeado do Solstice): o tema foi escolhido pela Marca e está
    carimbado como `solstice (by request)`; trocar o eixo do acento contrariaria o `brand.md`.
  - `F18` em `h-token.html` (moldura de foto sem o script de slot): o `/screens` proíbe JavaScript nas telas; a
    foto real entra pelo app no fork.
- **web-design-guidelines (checagem final):** todo campo tem `label`, todo controle tem `:focus-visible`, o erro
  vem em texto ao lado do campo, o estado de carregamento usa `aria-busy` e esqueleto no formato do conteúdo, e o
  contraste segue a tabela do `brand.md` (texto de apoio em 5,6:1). A checagem mudou: botões sem quebra de linha,
  estados `:active` e `:disabled`, rótulos de seção promovidos a `h2`, aspas tipográficas, o segundo botão cheio do
  painel rebaixado para contorno e a nota de pergunta sensível tirada do vermelho, que parecia erro.

## Fora do MVP

- Painel do admin para o banco de perguntas: o banco entra por script de seed no fork; o admin do core já cobre
  usuários e vendas.
- Páginas de SEO além da home (`/como-funciona`, `/preco`, `/presente-para-pai`, `/perguntas/para-pai`, as
  comparações e `/privacidade`), na ordem de datas do `seo.md`.
- Versões em espanhol e em português de Portugal, livro impresso, resposta por áudio e WhatsApp por API.
- Tema escuro e versão de celular da home e do painel: o core traz os dois temas, e o `/test` do fork confere em
  390px e 1440px.

## Decisões tomadas sem você

- **Uploads ligados:** a foto anexada à resposta já estava nos custos do `/monetize` (Firebase Blaze, cerca de US$
  2 por mês), e a Marca faz da foto a imagem de cada história.
- **WhatsApp pelo celular do comprador como canal padrão:** a API do WhatsApp é "fora do core"; o contorno da
  Triagem é um e-mail à Carla no domingo com o link `wa.me` pronto. O e-mail direto ao pai fica como segunda opção.
- **Carta 4 presa até o pagamento, com 30 dias de espera:** a regra do teste não dizia o que acontece sem pagar;
  apliquei o menor impacto (o livro pausa e as três histórias e o PDF continuam do comprador).
- **Sete telas, não oito:** convite de leitores entrou no painel do livro, em vez de tela própria.
