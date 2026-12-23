---
etapa: screens
veredito: continue
data: 2026-12-22
resumo: "Aprovada: 8 telas desenhadas e conferidas, com 3 entidades. O MVP soma 10 dias, contra 8,5 na triagem. É o teto da nota 4 em tamanho: com mais um dia, a ideia cai de 25 para 24 de 35 (mínimo 25)."
---

# Gate B: Constaviso

> **Etapa:** Telas (`/screens`) · **Resultado:** Aprovada · 2026-12-22
>
> Aprovada: 8 telas desenhadas e conferidas, com 3 entidades. O MVP soma 10 dias, contra 8,5 na triagem. É o teto da nota 4 em tamanho: com mais um dia, a ideia cai de 25 para 24 de 35 (mínimo 25).
>
> **Próximo passo:** com a coluna aprovada, a Simulação decide se vale testar a reação do público. A Decisão precisa olhar a conta de tamanho abaixo.

## Telas

| Tela | Arquivo | Print | Específico | Evidência | Estados | Conteúdo | Hierarquia | Limites | Resultado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Página inicial | [html](screens/inicio.html) | [png](screens/inicio.png) | Sim: abre com o registro de uma apólice | O registro foi o que vendeu no painel | Página sem dados carregados | Preço do `pricing.md`; exemplo marcado como fictício | Título | Páginas de SEO, preço e contato não desenhadas | Passou |
| Importar planilha | [html](screens/importar.html) | [png](screens/importar.png) | Sim: "Cia" vira Seguradora, "Fim de vigência" vira Vencimento | Subir a planilha é a segunda objeção (25 de 50) | Vazio, carregando, importado, acima do plano, erro | Seis erros de planilha plausíveis | "312 apólices prontas para importar" | Planilha com cabeçalho fora da primeira linha não foi desenhada | Passou |
| Hoje | [html](screens/hoje.html) | [png](screens/hoje.png), [celular](screens/hoje-celular.png) | Sim: separa o que o sistema fez do que falta ao corretor | 27 de 50 dizem que o segurado responde no WhatsApp | Carregando, vazio, tudo feito, erro | Inclui e-mail devolvido, segurado sem e-mail e nome longo | A próxima pessoa, com a mensagem pronta | Dia com mais de 20 nomes não foi desenhado | Passou |
| Apólices | [html](screens/apolices.html) | [png](screens/apolices.png) | Sim: ordem de vencimento, com o próximo e-mail e o último registro | Substitui a planilha de vencimentos | Carregando, vazio, busca sem resultado, limite do plano, erro | Inclui nome em duas linhas e e-mail descadastrado | A tabela | Formulário de apólice avulsa usa o padrão do core | Passou |
| Apólice | [html](screens/apolice.html) | [png](screens/apolice.png) | Sim: trilha dos avisos ao lado da renovação | Pedido de registro com data e hora | Carregando, sem registro, renovada, confirmar arquivamento, erro | Datas conferidas: 60, 30 e 7 dias antes de 09/03/2027 | O "7" dos dias que faltam | Vários anos de histórico não foram desenhados | Passou |
| Registro | [html](screens/registro.html) | [png](screens/registro.png) | Sim: diz o que cada linha quer dizer e o que ela não garante | É o que Brevo e Agendor não guardam | Carregando, vazio, filtro sem resultado, exportando, erro | As linhas de 2 de março batem com a tela Hoje | A tabela | O arquivo CSV não foi desenhado | Passou |
| Seu aviso | [html](screens/seu-aviso.html) | [png](screens/seu-aviso.png) | Sim: o corretor vê o e-mail que o segurado recebe | O nome do corretor vem primeiro (`brand.md`) | Carregando, salvo, erro no campo, logo recusado | E-mail completo, com descadastro | A prévia do e-mail | E-mail não testado em Gmail ou Outlook | Passou |
| Página do aviso | [html](screens/aviso.html) | [png](screens/aviso.png) | Sim: o título já diz o seguro e a data | LGPD: mostra só ramo, seguradora e vencimento | Carregando, link vencido, descadastrado, erro | Sem CPF, placa nem valor | Título com a data | Não testada num aparelho de verdade | Passou |

A coluna Evidência usa o dossiê. A consulta a telas reais de outros produtos (Uizze e ThinkUI) foi pulada, porque exige chave paga.

## Tamanho do MVP

Conta pela tabela da [`core-stack.md`](../../.claude/core-stack.md), refeita com as entidades, os fluxos e as regras do `kickoff.json`:

| Item | Dias |
| --- | --- |
| Importar planilha, com atualização do que já existe | 1,5 |
| Apólices: lista, formulário, renovar e arquivar | 1,5 |
| Página pública do aviso | 1,5 |
| Descadastro e exclusão a pedido | 0,5 |
| Tarefa agendada das 8h | 2,5 |
| E-mail de renovação | 0,5 |
| Lista do dia com `wa.me` | 0,5 |
| Registro de avisos | 0,5 |
| Exportar em CSV | 0,5 |
| Seu aviso (nome, logo e mensagem) | 0,5 |
| **Total** | **10** |

São 1,5 dia a mais que na triagem: descadastro, exportação e a tela Seu aviso não estavam na conta. O total passa no gate, que aceita até 3 semanas, e mantém a nota 4, que vai até 10 dias.

Não há folga. Se a renovação for contada como regra de estado à parte (de 1 a 3 dias na tabela), o MVP passa de 10 dias, Tamanho cai para 3 e a ideia fica com 24 de 35, abaixo do mínimo. Contei a renovação dentro de Apólices porque ela só troca a data de vencimento. A Decisão deve conferir essa escolha.

## Design

- **`hallmark`:** tema Console na versão clara, como a Marca escolheu. Âmbar é o que cabe ao corretor e azul é o que o sistema registrou, sempre com o texto do estado. O sorteio da página inicial (`1b1226`) deu hero em coluna central; troquei por hero dividido, que é o contrato do core. A primeira seção em linhas e o rodapé com o nome grande vieram do sorteio.
- **`anti-ui-slop`:** cada tela tem um elemento que vence, uma só ação cheia no estado principal e os estados com texto próprio.
- **`design-taste-frontend`:** usada na copy da página inicial. Nada de depoimento, logo de cliente ou número de usuários.
- **`frontend-design`:** a ousadia fica num lugar só, o número de dias em fonte de medição.
- **`ui-ux-pro-max`:** sugeriu paleta escura com verde e Fira Code; a Marca prevaleceu. Ficou a lista de conferência de foco, contraste e larguras.
- **`web-design-guidelines`:** conferida lendo o HTML. Campos com rótulo, foco visível, link para pular ao conteúdo, tabelas com cabeçalho e `noindex` na página do aviso. Menor contraste de texto medido: 4,77.
- **`sloplint`:** nenhum `FAIL` e nenhum `REFLEX`. Dois avisos na página inicial, aceitos: o título tem 9 palavras (47 caracteres) porque é a copy aprovada no SEO, e o do preço é falso, já que a regra principal usa algarismos tabulares.
- **O que a conferência mudou:** o texto supunha o gênero do segurado ("Ela renovou?"), uma apólice que aparecia no registro faltava na lista, e a tabela de apólices quebrava os nomes no celular.

**Não conferido:** tema escuro, teclado e leitor de tela em uso real, e os textos em espanhol. A parte do `sloplint` que abre a página no navegador não rodou, por falta do `puppeteer-core`; no lugar dela, medi as 8 telas em 390, 820 e 1440 px e nenhuma passa da largura.

## Decisões de produto nesta etapa

- **Aniversário sem e-mail.** Ele aparece na lista do dia, com mensagem para o WhatsApp. O cartão por e-mail, que estava no `idea.md`, saiu: o conselho pediu para cortar o aniversário, e o `pricing.md` só promete o aviso.
- **"Conversa aberta", e não "mensagem enviada".** O produto não tem como saber se o corretor enviou a mensagem no WhatsApp, então o registro não afirma isso.
- **Nenhuma tela diz que o registro é prova.** A página inicial responde à pergunta de forma direta.
- **Prazo que já passou não gera e-mail atrasado.** Quem importa uma apólice a 20 dias do vencimento recebe só o aviso de 7 dias.

## Fora do MVP

- Envio automático pelo WhatsApp, SMS e cartão impresso
- Cartão de aniversário por e-mail e campanha de fim de ano
- Integração com seguradora, multicálculo ou sistema de gestão
- Mais de um usuário por conta
- Escolher outros prazos além de 60, 30 e 7 dias
- Registro em PDF
- Interface em espanhol

Telas que existem no produto e vêm do core, sem desenho próprio aqui: cadastro e login, checkout, `/precos`, conta, admin e o formulário de apólice avulsa, onde também fica a exclusão dos dados do segurado.
