---
etapa: screens
veredito: continue
data: 2026-12-18
resumo: "Aprovada: as 8 telas do Anfilista passam na checagem das Telas, com HTML e print de cada uma no tema Furrow e nenhum FAIL no lint. O MVP fecha em 4 entidades e 10 dias de construção, e a nota de Tamanho continua 4."
---

# Gate B: Anfilista

> **Etapa:** Telas (`/screens`) · **Resultado:** Aprovada · 2026-12-18
>
> Aprovada: as 8 telas do Anfilista passam na checagem das Telas, com HTML e print de cada uma no tema Furrow e
> nenhum FAIL no lint. O MVP fecha em 4 entidades e 10 dias de construção, e a nota de Tamanho continua 4.
>
> **Próximo passo:** a Simulação decide pela política se vale rodar o MiroFish; o ponto em aberto continua o mesmo
> da Triagem: provar que o porteiro aceita a lista e que o anfitrião paga por ela.

## Domínio

Quatro entidades, todas do anfitrião (`owner`): **Prédio** (o modelo da lista: campos, ordem, saudação e WhatsApp da
portaria), **Imóvel** (o guia da casa e o horário de liberação do código), **Reserva** (o link único por estadia) e
**Hóspede** (nome e documento de cada pessoa, apagado no fim). Três fluxos, começando pelo que gera a primeira venda:
"primeira lista enviada", "chegada do hóspede" e "fim da estadia". As regras estão no `kickoff.json` e no
`PRODUCT.md`.

Recursos do core ligados: `onboarding`, `payments`, `notifications` (aviso no sino quando o hóspede termina o
pré-check-in) e `emails`. Desligados: `organizations`, `magicLink`, `analytics` e `uploads`.

**Conta do tamanho, refeita com o domínio:** pré-check-in por link (1,5) + lista da portaria com modelo por prédio,
`wa.me` e página de impressão (2,5) + guia da casa (1,5) + página pública do guia (1,5) + código liberado no dia (1) +
apagamento sem agendador (1) + gerador grátis da lista, página pública sem login (1) = 10 dias, nota 4 (vai até 10). A
foto do documento saiu do MVP, o que tira o upload e o plano Blaze; o gerador grátis entrou porque é o canal do
`seo.md`. Nenhum item "fora do core" no fluxo principal. A conta está no teto da nota 4: um dia a mais vira 3.

## Telas

| Tela | Arquivo | Print | Específico | Evidência | Estados | Conteúdo | Hierarquia | Limites | Resultado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Home | [screens/home.html](screens/home.html) | [screens/home.png](screens/home.png) | Sim: o formulário do hóspede vira a mensagem do porteiro já no hero | Anatomia "sign up" da hallmark; Uizze sem chave, passo pulado | Página estática, sem dados a carregar | Sem número, depoimento ou logo inventado; preços do `pricing.md` | O título e a lista pronta ao lado | Só desktop 1440; o celular não foi renderizado | Aprovada |
| Gerador grátis da lista | [screens/lista-de-hospedes-para-portaria.html](screens/lista-de-hospedes-para-portaria.html) | [screens/lista-de-hospedes-para-portaria.png](screens/lista-de-hospedes-para-portaria.png) | Sim: a mensagem no formato da portaria ao lado do formulário | Termo e rota do `seo.md` | Vazio, copiado e erro de validação (documento incompleto, em linha) | Dados de reserva verossímeis, nenhum nome de exemplo | A mensagem pronta e o botão Copiar | Desktop 1440 | Aprovada |
| Reservas | [screens/reservas.html](screens/reservas.html) | [screens/reservas.png](screens/reservas.png) | Sim: o livro da semana com o que falta para a portaria em cada linha | Padrão de tabela do painel do core (`Table`, filtro na URL) | Carregando, vazio, erro e excesso | Datas de alta temporada, placas no formato Mercosul | A coluna Situação e a ação da linha | Desktop 1440 | Aprovada |
| Reserva e lista da portaria | [screens/reservas-id.html](screens/reservas-id.html) | [screens/reservas-id.png](screens/reservas-id.png) | Sim: a lista como cartão de caderno, pronta para o WhatsApp | Tema Furrow (cartão de caderno); `core-stack.md` (`wa.me`) | Aguardando hóspede, enviada, encerrada e erro sem WhatsApp | Mensagem escrita na voz da marca, com bom-dia e obrigado | O botão Enviar pelo WhatsApp da portaria | Celular 390 | Aprovada |
| Imóvel e guia da casa | [screens/imoveis-id.html](screens/imoveis-id.html) | [screens/imoveis-id.png](screens/imoveis-id.png) | Sim: a prévia mostra o código ainda trancado antes das 14h | Padrão de formulário do core (`FormSurface`, rótulo dentro do campo) | Carregando, erro ao salvar e salvo | Regras de prédio de praia reais no tom, sem lorem ipsum | O bloco "Acesso, liberado só no dia" | Desktop 1440; a prévia é estática | Aprovada |
| Prédio e modelo da lista | [screens/predios-id.html](screens/predios-id.html) | [screens/predios-id.png](screens/predios-id.png) | Sim: campos na ordem do porteiro ao lado da mensagem que ele recebe | Pedido dos 45 de 50 compradores do painel (`market.md`) por formato aceito pelo síndico | Carregando, sem WhatsApp da portaria e salvo | Campos reais de portaria; os desligados ficam no fim, sem número | A lista ordenada de campos | Desktop 1440; reordenar por arrasto não foi desenhado (há Subir e Descer) | Aprovada |
| Pré-check-in do hóspede | [screens/r-token.html](screens/r-token.html) | [screens/r-token.png](screens/r-token.png) | Sim: diz por que o prédio pede cada dado e quando ele some | Objeção de confiança da Triagem (`lesson.md`, `confianca`) | Erro de validação (CPF), enviado e link expirado | Menor sem documento entra com nome e idade | O botão Enviar dados para a Luciana | Celular 390; só o pt-br foi renderizado, en e es não | Aprovada |
| Guia da casa | [screens/g-token.html](screens/g-token.html) | [screens/g-token.png](screens/g-token.png) | Sim: o cartão Entrada com código e Wi-Fi liberados às 14h | Tema Furrow (verde para o que está liberado) | Antes do dia, liberado e depois do check-out | Rodapé "feito com Anfilista" do plano Grátis | O código da porta | Celular 390; só pt-br | Aprovada |

## Design

- **hallmark:** tema Furrow, que a Marca escolheu, com a paleta do `brand.md` nos tokens (tangerina `#fc6b33`, verde
  `#246e3a`, tinta `#14110f`, papel `#f5f1ea`) e Red Hat Display, Text e Mono. Painel no escopo App screens: barra
  superior com quatro destinos, sem barra lateral. Landing e gerador com o sorteio `db95e0` (Feature Stack, hero
  Counter, barra em bloco); o rodapé sorteado era "colunas de índice", trocado por "mast" porque a landing não é um hub
  com mapa do site. O sorteio dizia "try"; usei a anatomia de "sign up", que é o caso de um SaaS com teste.
- **anti-ui-slop:** contrato por tela antes do HTML: a ação principal, o objeto que identifica a tela e os estados
  obrigatórios (os quatro do core nas telas com dados; nas do hóspede, os estados do link). Sem chave do Uizze, as
  referências vieram do core e do dossiê.
- **frontend-design e ui-ux-pro-max:** densidade de painel (controles de 36 a 52px, tabela antes de cartão), um
  objeto assinatura por tela e tangerina só no que é ação principal; os botões de linha da tabela de reservas
  passaram de tangerina para secundários na revisão do print.
- **design-taste-frontend:** copy da landing a partir do `seo.md`, com o título encurtado para 6 palavras e a frase do
  hero para 12.
- **sloplint:** 0 FAIL, 0 REFLEX e 0 WARN nas 8 telas (`--scope app` nas seis do painel e do hóspede). Corrigidos no
  caminho: travessão em célula vazia, espaçamentos fora da escala, faixa lateral nos alertas, rótulos de botão que
  quebravam linha, níveis de título pulados e um segundo estilo de botão cheio no gerador.
- **web-design-guidelines (checagem final):** foco visível pelo `base.css`, alvos de 44px, `aria-current` nos filtros
  e no idioma, `aria-invalid` nos campos com erro e contraste do tema conferido na Marca. Depois de olhar os prints:
  aumentei a altura de quatro capturas que cortavam o fim, reordenei os campos desligados do modelo do prédio e tirei a
  fonte mono de textos que não são figura.

## Decisões desta etapa

- Foto do documento fora do MVP: tira o upload, o plano Blaze e um risco de LGPD, e o produto diz ao hóspede que
  ninguém pede foto.
- O campo `design` de cada tela aponta para o PNG, não para o HTML, porque o `SCREENS.md` mostra o arquivo como
  imagem. O HTML fica ao lado, com o mesmo nome.
- O log da hallmark não foi gravado: as telas são protótipo de ideia e não entram na rotação de temas de um projeto.

## Fora do MVP

- Foto do documento do hóspede (upload).
- Páginas da landing além da home e do gerador: preço, onde ficam os dados, mensagem ao síndico, pré-check-in, código
  no dia e as comparações do `seo.md`.
- Lista de imóveis, lista de prédios, nova reserva e plano: telas de CRUD que o `/new-crud` e o core geram, sem
  desenho próprio.
- Tradução do guia por IA, PDF da lista, apagamento agendado e integração com Airbnb, Booking ou PMS.
