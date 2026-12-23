---
etapa: screens
veredito: continue
data: 2026-12-23
resumo: "Aprovada: 8 telas desenhadas e conferidas, com 5 entidades. O MVP soma 10 dias, contra 8,5 na Triagem, e fica sem folga: com mais meio dia a ideia cai de 25 para 24 de 35 (mínimo 25). A importação de planilha ficou fora."
---

# Gate B: Cerimelia

> **Etapa:** Telas (`/screens`) · **Resultado:** Aprovada · 2026-12-23
>
> Aprovada: 8 telas desenhadas e conferidas, com 5 entidades. O MVP soma 10 dias, contra 8,5 na Triagem, e fica sem folga: com mais meio dia a ideia cai de 25 para 24 de 35 (mínimo 25). A importação de planilha ficou fora.
>
> **Próximo passo:** com a coluna aprovada, a Simulação decide se vale testar a reação do público. A Decisão precisa conferir a conta de tamanho abaixo.

## Telas

| Tela | Arquivo | Print | Específico | Evidência | Estados | Conteúdo | Hierarquia | Limites | Resultado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Página inicial | [html](screens/inicio.html) | [png](screens/inicio.png), [celular](screens/inicio-celular.png) | Sim: mostra o mesmo atraso visto por três fornecedores | Título e subtítulo do `seo.md`; perguntas tiradas das objeções do painel | Página sem dados carregados | Evento marcado como exemplo; preço do `pricing.md` | Título | Preço, comparações e páginas de SEO não desenhadas | Passou |
| Eventos | [html](screens/eventos.html) | [png](screens/eventos.png) | Sim: o próximo casamento e o que falta nele | A persona tem de 3 a 8 eventos abertos | Carregando, vazio, erro, limite do plano, em pausa | Inclui nome de casal longo | O próximo evento | Dez eventos não desenhados | Passou |
| Checklist | [html](screens/checklist.html) | [png](screens/checklist.png) | Sim: prazos contados a partir da data da festa | Modelo pronto, da oferta | Carregando, vazio, fase concluída, erro ao marcar | 29 de 43 bate com a soma das fases | A tarefa atrasada | Formulário de tarefa usa o padrão do core | Passou |
| Fornecedores | [html](screens/fornecedores.html) | [png](screens/fornecedores.png) | Sim: uma linha aberta mostra as parcelas | Substitui a planilha de fornecedores | Carregando, vazio, erro no campo, erro | Total, pago e saldo somados linha a linha | Quanto falta pagar | Mais de 20 fornecedores não desenhados | Passou |
| Cronograma | [html](screens/cronograma.html) | [png](screens/cronograma.png), [celular](screens/cronograma-celular.png) | Sim: hora antiga riscada ao lado da nova | "O roteiro muda na véspera" (`idea.md`) | Carregando, vazio, sem mudanças, erro ao publicar | 16 horários coerentes entre as telas | "5 horários mudaram" | Troca de responsável não desenhada | Passou |
| Avisar fornecedores | [html](screens/avisar.html) | [png](screens/avisar.png) | Sim: quem viu a versão nova, nome por nome | 61 de 100 duvidam que o fornecedor abra o link | Carregando, todos viram, sem WhatsApp, erro | A mensagem segue o modelo do `brand.md` | "3 de 7 já viram" | Abertura do WhatsApp não testada em aparelho | Passou |
| Parcelas a vencer | [html](screens/parcelas.html) | [png](screens/parcelas.png), [celular](screens/parcelas-celular.png) | Sim: junta parcelas de quatro festas diferentes | É o recurso que sustenta a mensalidade | Carregando, vazio, filtro sem resultado, paga, erro | Somas conferidas: R$ 12.050,00 e R$ 11.830,00 | A parcela vencida | Várias vencidas ao mesmo tempo não desenhadas | Passou |
| Link do fornecedor | [html](screens/link.html) | [png](screens/link.png) | Sim: a hora em que aquele fornecedor começa | Promessa da marca: nunca o dinheiro do casal | Carregando, sem mudança, link trocado, encerrado, erro | Nenhum valor nem contato de outro fornecedor | "14:00" | Não testado num celular ao sol | Passou |

A coluna Evidência usa o dossiê. A consulta a telas reais de outros produtos (Uizze e ThinkUI) foi pulada, porque exige chave paga. Nomes, telefones e valores são fictícios.

## Tamanho do MVP

Conta pela tabela da [`core-stack.md`](../../.claude/core-stack.md), refeita com as entidades, os fluxos e as regras do `kickoff.json`:

| Item | Dias |
| --- | --- |
| Evento a partir de modelo, com checklist | 2 |
| Fornecedores com parcelas | 2 |
| Editar e publicar o cronograma | 1 |
| Link do fornecedor, com o que mudou | 1,5 |
| Lista de parcelas de todos os eventos | 1,5 |
| Botão do WhatsApp com a mensagem pronta | 0,5 |
| Quem abriu a versão atual | 0,5 |
| Limite de eventos por plano | 0,5 |
| Pausa da assinatura, com a conta só para leitura | 0,5 |
| **Total** | **10** |

A Triagem contou 8,5 dias. Entraram a edição do cronograma (1 dia), o limite de eventos (0,5) e o registro de quem abriu (0,5). Saiu o e-mail de acesso (0,5), que o core já traz.

O total passa na checagem, que aceita até 3 semanas, e mantém a nota 4 em Tamanho, que vai até 10 dias. Não há folga. Vários itens estão perto do mínimo da tabela, e com mais meio dia a nota cai para 3 e a ideia fica com 24 de 35. A Decisão deve olhar primeiro a edição do cronograma, estimada em 1 dia numa faixa de 1 a 2.

## Decisões de produto nesta etapa

- **"Quem abriu" entra e a importação de planilha sai.** A Monetização recomendava a importação e deixou a escolha para as Telas. Pela conta nova, a importação levaria o MVP a 11 dias, acima do limite. O registro de abertura responde à maior dúvida do painel (cerca de 61 de 100); a importação responde à segunda (cerca de 35). Para quem não quer recadastrar tudo, o produto sugere começar só pelo próximo casamento.
- **Mudança só vale depois de publicada.** Sem isso, o fornecedor poderia abrir o link com metade dos horários trocados.
- **"Conversa aberta", e não "avisado".** O produto não sabe se a mensagem foi enviada no WhatsApp.
- **Modelos são os prontos, de casamento e de 15 anos.** Salvar modelos próprios ficou fora. A página de preço não promete isso, embora o `pricing.md` cite "modelos de checklist e cronograma" no Profissional.
- **O QR code do link, citado no `idea.md`, ficou fora.** O link já sai pelo WhatsApp.
- **Depois da festa, o link para de mostrar o cronograma.**

## Design

- **`hallmark`:** tema Ink na versão papel, como a Marca escolheu. O preto marca o que mudou ou venceu, e o verde-azulado marca o que está em dia, sempre com a palavra. O sorteio da página inicial (`034959`) deu topo em corredor; usei topo dividido, que é o contrato do core.
- **`anti-ui-slop`:** cada tela tem um elemento que vence e no máximo uma ação cheia fora dos blocos de estado. Os estados foram definidos no `kickoff.json` antes do HTML.
- **`design-taste-frontend`:** proibições de copy aplicadas na página inicial: sem depoimento, logo de cliente ou número de usuários.
- **`frontend-design`:** a ousadia fica num lugar só, a hora em tamanho grande no link do fornecedor.
- **`ui-ux-pro-max`:** sugeriu rosa sobre fundo escuro; a Marca prevaleceu. Ficou a lista de conferência de foco, contraste e toque.
- **`web-design-guidelines`:** conferida na escrita do HTML. Campos com rótulo, foco visível, link para pular ao conteúdo, tabelas com cabeçalho e `noindex` no link do fornecedor.
- **`sloplint`:** nenhum `FAIL`. O `REFLEX` 22 (cinzas sem matiz) foi dispensado porque o tema é um aviso impresso em preto. Ficaram três avisos: o título de 8 palavras e o subtítulo de 14 vêm da copy do SEO, e "17:00" se repete em Avisar porque é o horário que mudou para cada pessoa.
- **O que os prints mudaram:** nomes longos vazavam do menu lateral por cima do conteúdo; o título da página inicial quebrava em seis linhas; as fases do checklist não mostravam que abrem; duas colunas de Fornecedores estavam coladas.

**Não conferido:** tema escuro, teclado e leitor de tela em uso real, e os textos em espanhol, que vão ao México no lançamento. A parte do `sloplint` que abre a página no navegador não rodou; no lugar dela, medi as 8 telas em 390, 820 e 1440 px, e nenhuma passa da largura. Os prints de celular mostram só o começo de cada tela.

## Fora do MVP

- Importação de planilha de fornecedores e parcelas (primeira da fila)
- Portal do casal
- Lembretes agendados e envio automático pelo WhatsApp
- Modelos próprios e cópia de um evento anterior
- Exportar o evento em planilha ou PDF
- Proposta, contrato e cobrança do casal
- Lista de convidados e mapa de mesas
- Mais de uma pessoa por conta (plano Equipe)
- QR code do link

Cadastro, login, checkout, conta e admin vêm do core e não têm desenho próprio aqui.
