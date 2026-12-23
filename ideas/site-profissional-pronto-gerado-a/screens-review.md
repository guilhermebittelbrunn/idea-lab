---
etapa: screens
veredito: continue
data: 2026-12-23
resumo: "Aprovada: 8 telas do Retratelia desenhadas, todas aprovadas no gate de design e sem falha no verificador. O MVP fica em cerca de 12 dias de construção, 13 a 14 com as páginas de busca, dentro das 3 semanas."
---

# Gate B: Retratelia

> **Etapa:** Telas (`/screens`) · **Resultado:** Aprovada · 2026-12-23
>
> Aprovada: 8 telas do Retratelia desenhadas, todas aprovadas no gate de design e sem falha no verificador. O MVP fica em cerca de 12 dias de construção, 13 a 14 com as páginas de busca, dentro das 3 semanas.
>
> **Próximo passo:** a Simulação decide pela política se testa a reação de maquiadoras e clientes a estas telas; depois, a Decisão compila o plano.

## Domínio e tamanho

O `kickoff.json` tem quatro entidades (Perfil, Trabalho, Foto e Autorização), três fluxos e 14 regras. Os documentos
gerados estão em [`PRODUCT.md`](PRODUCT.md), [`DOMAIN.md`](DOMAIN.md), [`SCREENS.md`](SCREENS.md) e
[`DESIGN-PROMPT.md`](DESIGN-PROMPT.md).

Conta de tamanho pela [`core-stack.md`](../../.claude/core-stack.md): perfil e serviços (1,5) + trabalhos com fotos
(1,5) + portfólio público (1,5) + página da cliente (1,5) + termo, estados e retirada (2) + PDF (1,5) + limites do
grátis (1) + link do WhatsApp (0,5) = 11 dias, como na Triagem. A lista do que apagar nas redes e o e-mail que avisa a
retirada somam 1 dia: 12. As páginas de busca do [`seo.md`](seo.md) pedem mais 1 a 2. A nota de Tamanho continua 3 de 5
(até 15 dias). Nada fora do core entrou no fluxo principal, então não testei variantes.

## Telas

| Tela | Arquivo | Print | Específico | Evidência | Estados | Conteúdo | Hierarquia | Limites | Resultado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Página inicial | [HTML](screens/index.html) | [print](screens/index.png) | sim: o topo é a ficha de um trabalho, com três fotos emolduradas e uma riscada | comparação de planos em tabela, do tema Almanac; sem referência da Uizze | só o padrão; não carrega dados | preços do `pricing.md`; nenhum número de uso, depoimento ou logo | vence o título; depois a ficha | print só em 1440 px; em 320 e 390 px conferi que nada passa da borda | aprovada |
| Autorização da cliente | [HTML](screens/a-codigo.html) | [print](screens/a-codigo.png) | sim: três lugares por foto, e negar tudo tem o mesmo botão que enviar | formulário sem conta aberto por link; sem referência da Uizze | escolhendo, enviada, mudando a resposta, menor de idade, erro, carregando, link não encontrado | o casamento de 12/12 da Juliana, igual nas outras telas | vence a pergunta; depois a foto | com 12 fotos a página fica longa; não desenhei esse caso | aprovada |
| Portfólio público | [HTML](screens/p-endereco.html) | [print](screens/p-endereco.png) | sim: diz que quem aparece escolheu aparecer, e não mostra nomes | parede de fotos com contato no topo; sem referência da Uizze | com fotos, sem fotos, rodapé do grátis, carregando, erro, não encontrado | quatro fotos, as mesmas liberadas nas outras telas | vence o nome; depois a primeira foto | não desenhei com 60 fotos | aprovada |
| Trabalhos | [HTML](screens/trabalhos.html) | [print](screens/trabalhos.png) | sim: quem mudou de ideia sobe para o topo, com a ação | lista com filtro na URL; sem referência da Uizze | com trabalhos, vazio, limite do grátis, carregando, erro | quatro clientes em quatro situações, com datas que batem | vence a linha clara da Renata | não testei nome muito longo | aprovada |
| Novo trabalho | [HTML](screens/trabalhos-novo.html) | [print](screens/trabalhos-novo.png) | sim: a mensagem do WhatsApp já vem com o link | formulário de uma coluna; sem referência da Uizze | preenchendo, enviando fotos, foto recusada, erro de validação, menor de idade, volta do WhatsApp | mensagem com a voz da marca | vence o botão Salvar e abrir o WhatsApp | o WhatsApp não confirma o envio, e a tela pergunta | aprovada |
| Trabalho | [HTML](screens/trabalhos-id.html) | [print](screens/trabalhos-id.png) | sim: a prova de contato mostra onde cada foto pode sair | folha de contato de fotografia, referência da Marca | respondido, mudou de ideia, aguardando, nenhuma autorizada, carregando, erro | 3 de 4 fotos, igual ao termo e à página da cliente | vencem as molduras | print com 4 fotos, não com 12 | aprovada |
| Termo da autorização | [HTML](screens/trabalhos-id-termo.html) | [print](screens/trabalhos-id-termo.png) | sim: a tabela cruza foto e lugar, com data e hora | ficha de arquivo, referência da Marca | respondido, resposta substituída, gerando PDF, plano grátis, erro | o texto do termo é meu e está marcado como provisório | vence o título da folha; depois a tabela | falta a revisão de um advogado | aprovada |
| Meu portfólio | [HTML](screens/portfolio.html) | [print](screens/portfolio.png) | sim: a tela avisa que as fotos entram pela resposta das clientes | formulário de perfil com o endereço no topo; sem referência da Uizze | preenchido, salvando, salvo, endereço usado, sem fotos, carregando, erro | telefone e perfil claramente de exemplo | vence o endereço para copiar | a troca de endereço só aparece no estado de erro | aprovada |

## Design

- **hallmark:** tema Almanac, escolhido na Marca. A assinatura é a prova de contato: moldura magenta na foto
  autorizada, risco na que não pode, e a situação sempre escrita. O magenta fica nas molduras, na ação principal e em
  marcas pequenas de seleção.
- **anti-ui-slop:** antes do HTML, defini para cada tela a ação principal e os estados do `kickoff.json`. O MCP pago da
  Uizze não está conectado, então nenhuma tela real foi consultada.
- **frontend-design e ui-ux-pro-max:** celular primeiro em sete telas, rótulo acima do campo e retorno depois de cada
  envio.
- **design-taste-frontend:** serviu só para a copy da página inicial. As regras dela de cena e animação não combinam com
  um tema em que nada se move.
- **sloplint:** 0 FAIL e 0 REFLEX nas oito telas. Sobram dois avisos na página inicial: o título tem 8 palavras (o
  limite é 7) porque é a tagline da Marca, e a frase de apoio tem 13 (o limite é 12). A parte que abre a página num
  navegador não rodou, porque o `puppeteer-core` não está instalado; no lugar, medi a largura das oito telas em 320, 390
  e 1920 px.
- **Checagem final (web-design-guidelines):** todo campo tem rótulo, há link para pular ao conteúdo e o foco é visível.
  Calculei o contraste dos pares que mais preocupavam, e o menor é 4,57. Os prints me fizeram mudar quatro coisas: o
  endereço do portfólio quebrava em duas linhas, a primeira foto não chegava à borda, havia dois botões cheios na mesma
  tela e a tabela de preços passava da largura do celular.

### Fotos de exemplo

A biblioteca da hallmark não tem maquiagem. Usei nove fotos do Wikimedia Commons, com crédito em cada tela, e
escolhi só as que não mostram um rosto inteiro: seria contraditório expor alguém reconhecível, sem autorização, num
produto sobre autorização. Elas ficam em `screens/photos/` e são só do protótipo. O produto precisa de fotos próprias,
autorizadas.

## Decisões tomadas nesta etapa

- **Nada vem marcado** na página da cliente, e "Não autorizar nenhuma foto" tem o mesmo peso de "Enviar minhas escolhas".
- **O portfólio não mostra o nome da cliente.** Ela autorizou a imagem, não o nome.
- **Uma autorização, para o limite do grátis, é um pedido respondido.** Mudar ou retirar a resposta não conta outra, e o
  limite nunca impede a cliente de retirar uma foto.
- **O telefone da cliente não é guardado.** O WhatsApp abre e a maquiadora escolhe a conversa.
- **O título da página inicial é a tagline da Marca**, no lugar do título sugerido pelo SEO, que é mais longo. O título
  da aba continua o do SEO.
- **Conta, assinatura e admin** usam as telas prontas do core e não foram desenhados.

## Fora do MVP

- Domínio próprio, que 36 dos 100 compradores simulados sentiram falta.
- Agenda, contrato de serviço e pagamento da cliente.
- Apagar posts das redes pelo sistema.
- Autorização de menor de idade, com responsável.
- Frase da cliente no portfólio, que estava no rascunho.
- Lembrete automático para quem não respondeu (tarefa agendada, 2 a 3 dias).
- Vídeo, texto por IA e plano de equipe.
