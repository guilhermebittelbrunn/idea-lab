---
etapa: screens
veredito: continue
data: 2026-12-18
resumo: "Aprovada: 8 telas do Prometemos desenhadas no tema da marca, todas aprovadas na checagem das Telas e sem falha no sloplint. O MVP soma 10 dias de construção, o que mantém a nota 4 em Tamanho; a página de presente saiu e entrou a liberação depois da semana grátis."
---

# Gate B: Prometemos

> **Etapa:** Telas (`/screens`) · **Resultado:** Aprovada · 2026-12-18
>
> Aprovada: 8 telas do Prometemos desenhadas no tema da marca, todas aprovadas na checagem das Telas e sem falha no
> sloplint. O MVP soma 10 dias de construção, o que mantém a nota 4 em Tamanho; a página de presente saiu e entrou a
> liberação depois da semana grátis.
>
> **Próximo passo:** a Simulação decide, pela política, se vale rodar o MiroFish com estas telas e o preço de R$ 199;
> depois a Decisão revisa a nota.

## Domínio

O `kickoff.json` agora traz 6 entidades (Casal, Semana, Pergunta do dia, Resposta, Combinado e Consentimento da semana
de intimidade), 4 fluxos e 11 regras. Os documentos gerados estão em [`PRODUCT.md`](PRODUCT.md),
[`DOMAIN.md`](DOMAIN.md), [`SCREENS.md`](SCREENS.md) e [`DESIGN-PROMPT.md`](DESIGN-PROMPT.md).

Recursos do core ligados: onboarding, cobrança, organizações e e-mails. As organizações entraram porque o casal é uma
organização de dois membros, com convite por e-mail, como o rascunho já previa. Notificações no sino, upload, login por
link e analytics ficaram desligados: o lembrete vai por e-mail e nada no fluxo principal pede o resto.

Conta do tamanho pela [`core-stack.md`](../../.claude/core-stack.md), refeita com o domínio acima:

| Item | Dias |
| --- | --- |
| Conta, casal pareado e convite (organizações do core) | 0 |
| Programa, semanas e pergunta do dia (conteúdo por seed) | 2 |
| Resposta em separado e revelação (regra com estado) | 2 |
| Conversa da semana e combinados com confirmação do outro | 1,5 |
| Lembrete diário e aviso de resposta (tarefa agendada e e-mails) | 2,5 |
| Liberação das semanas 2 a 6 depois da compra avulsa (regra sobre a cobrança do core) | 1 |
| Consentimento da semana 5, que pula a semana sem dizer quem pulou | 1 |
| **Total** | **10 dias, nota 4** |

A Triagem contava 2 dias para a página pública de presente; ela saiu na Monetização e o espaço foi ocupado pela
liberação e pelo consentimento. O total continua em 10 dias, no limite da nota 4, e nenhum item de "fora do core" entrou
no fluxo principal. Nada para testar em versão menor: a nota não caiu para 1. Escrever as 36 perguntas e os 6 roteiros
continua fora da conta e pesa no prazo.

## Telas

| Tela | Arquivo | Print | Específico | Evidência | Estados | Conteúdo | Hierarquia | Limites | Resultado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Home | [`screens/index.html`](screens/index.html) | [`screens/index.png`](screens/index.png) | sim: a primeira dobra mostra um dia real, duas respostas e o combinado | Uizze sem acesso; a decisão veio do pedido de 28 compradores do painel por um exemplo real | página única, sem dados carregados | sim, perguntas do programa e preço de R$ 199 | o título "Combinem antes do sim." vence | só 1440 px e tema claro | Aprovada |
| Começar o programa | [`screens/comecar.html`](screens/comecar.html) | [`screens/comecar.png`](screens/comecar.png) | sim: nomes do casal com o "&" e e-mail do parceiro | Uizze sem acesso; formulário no padrão `HookForm*` do core | vazio, enviando, erro, convite enviado | sim; os e-mails usam o domínio `exemplo.com.br` de propósito | o botão "Enviar convite" vence | só 390 px e tema claro | Aprovada |
| Convite do parceiro | [`screens/convite-token.html`](screens/convite-token.html) | [`screens/convite-token.png`](screens/convite-token.png) | sim: abre como um convite de casamento, com os dois nomes | Uizze sem acesso; convite de casamento tipográfico, referência da Marca | válido, expirado, já aceito | sim, com o aviso de que não é terapia e os números 180 e 188 | os nomes "Marina & Rafael" vencem, o botão vem logo abaixo | só 390 px e tema claro | Aprovada |
| Hoje | [`screens/hoje.html`](screens/hoje.html) | [`screens/hoje.png`](screens/hoje.png) | sim: a faixa da semana preenche o dia em tinta só quando os dois responderam | Uizze sem acesso; a faixa vem da regra "uma célula se preenche" da Marca | a responder, aguardando o parceiro, carregando, erro ao salvar, consentimento da semana 5 | sim, contagem de 148 dias até 15/05/2027 conferida | a pergunta do dia vence | só 390 px e tema claro | Aprovada |
| Revelação | [`screens/semana-n-dia-d.html`](screens/semana-n-dia-d.html) | [`screens/semana-n-dia-d.png`](screens/semana-n-dia-d.png) | sim: as duas respostas ligadas pelo "&", a do parceiro em azul | Uizze sem acesso; o azul na resposta revelada é a regra da Marca | revelada, carregando, só a sua | sim | as duas respostas vencem, a pergunta fica acima | só 390 px e tema claro | Aprovada |
| Conversa da semana | [`screens/semana-n-conversa.html`](screens/semana-n-conversa.html) | [`screens/semana-n-conversa.png`](screens/semana-n-conversa.png) | sim: o roteiro cita as respostas dos dois e termina nos combinados | Uizze sem acesso; roteiro em três blocos de 7 minutos, como o domínio define | roteiro e combinados, combinado aguardando confirmação, respostas faltando, erro ao salvar | sim | o título da conversa vence, depois "Combinados desta semana" | só 390 px e tema claro; o excesso (5 de 5 combinados) não foi desenhado | Aprovada |
| Combinados | [`screens/combinados.html`](screens/combinados.html) | [`screens/combinados.png`](screens/combinados.png) | sim: lê como um documento assinado pelos dois, com data e linha de assinatura | Uizze sem acesso; caderno de votos, referência da Marca | com combinados, vazio, carregando | sim | "Marina & Rafael" vence | só 390 px e tema claro; sem erro de carregamento desenhado | Aprovada |
| Liberar o programa | [`screens/liberar.html`](screens/liberar.html) | [`screens/liberar.png`](screens/liberar.png) | sim: diz o que o casal já fez na semana 1 antes de pedir R$ 199 | Uizze sem acesso; o preço grande em Didone vem do padrão de lista de preços do tema | semana 1 concluída, Pix pendente, erro no pagamento, liberado | sim; o código Pix é um exemplo marcado como tal | o preço de R$ 199 vence | só 390 px e tema claro; Portugal (€ 39) só na nota de rodapé | Aprovada |

Os nomes Marina e Rafael são personagens de exemplo, iguais em todas as telas, e não pessoas reais.

## Design

- **hallmark:** tema Specimen, escolhido pela Marca, com a paleta do `brand.md` em hex no `screens/tokens.css` (papel
  `#f9f3e8`, tinta `#130e0a`, azul-tinta `#144bb7`). As telas do painel seguem o escopo de telas de app; a home sorteou
  Stat-Led, que trocamos por Split Studio porque não há número real para abrir a página.
- **anti-ui-slop:** contrato de cada tela com o elemento que vence e os estados obrigatórios antes do HTML. A busca de
  referências do Uizze não rodou: a sessão não tem acesso ao serviço pago, então a coluna Evidência diz isso.
- **design-taste-frontend:** a copy da home usa a voz da Marca ("Combinem antes do sim.", sem "amor" nem "jornada" e
  sem ponto de exclamação na interface).
- **frontend-design e ui-ux-pro-max:** telas do celular em uma coluna, botões de 48 px, alvos de pelo menos 44 px,
  tabela antes de cartão na home.
- **sloplint:** a primeira rodada deu `FAIL` no espaçamento dos campos e em rótulos acima dos títulos na página
  Combinados; os dois foram corrigidos. Rodada final: 0 `FAIL`, 0 `REFLEX`, 0 `WARN` nas 8 telas.
- **Olhar os prints:** os títulos pequenos em Bodoni ficavam com o traço fino demais e foram passados para o tamanho
  óptico automático. O dia da semana na faixa quebrava em duas linhas e ficou só com o dia. O convite dizia "domingo",
  mas a conversa cai no sétimo dia do programa; o texto foi corrigido.
- **web-design-guidelines:** foco visível em todo controle, rótulo em todo campo, `aria-busy` nos esqueletos,
  `role="alert"` nos erros e contraste AA nos textos (o `brand.md` traz os números).
- **Conflito com o core:** o `core/docs/DESIGN.md` pede profundidade com sombra fina; a Marca pede filetes sem sombra.
  Valeu a Marca, porque o tema é o dela; o fork registra a troca no `globals.css`.

## Limites

- Só tema claro; o escuro fica para o `/test` do fork, como manda o `core/docs/DESIGN.md`.
- Telas do painel só em 390 px e a home só em 1440 px.
- Sem espanhol: Portugal e Espanha usam o mesmo texto com ajustes que o fork faz nas traduções.
- O excesso (nome longo, 5 combinados na semana) não foi desenhado.

## Fora do MVP

- Presente por link e cotas de convidados.
- Lista de tarefas da casa e metas de dinheiro.
- App nativo e push; chat entre o casal; IA que comenta respostas.
- Editor de conteúdo no admin: as perguntas e os roteiros entram por seed. O admin do core já mostra usuários e compras.
- Página "Conta" (exclusão do espaço, troca de e-mail): vem pronta do core e não precisou de tela nova.
