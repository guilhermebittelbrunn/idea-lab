# Aulas em Pacote (nome de trabalho)

- What it is: app web em que o professor particular ou personal trainer controla o saldo de aulas de cada aluno (aula dada, falta, remarcação) e cobra a renovação do pacote por Pix.
- Who it is for: professores particulares (idioma, música, reforço escolar) e personal trainers autônomos no Brasil, com 5 a 40 alunos, aula presencial ou on-line. O professor usa e paga; o aluno (ou os pais) só consulta o saldo por link.
- What it sells, at what price: grátis até 5 alunos ativos; acima disso cerca de R$ 19,90 por mês, alunos ilimitados, página do aluno e cobrança de renovação.
- Where and how: online, em português. Primeiros clientes pelos professores em comunidades e grupos do nicho, termos de cauda longa e o link da página do aluno, que chega a alunos e pais. Entrega como web responsivo, sem app nativo.
- Budget and constraints: MVP em até 3 semanas sobre o core (Next.js, Stripe, Firebase). Sem agendamento pelo aluno, videochamada, nota fiscal, app nativo ou confirmação automática de Pix: o professor marca a renovação como paga. Pix copia e cola estático, sem gateway.

## Mais contexto
## Problema

Professor de idioma, de música, de reforço escolar e personal trainer costumam vender pacotes ("8 aulas por
R$ 400") ou mensalidades. Quantas aulas cada aluno já usou fica na memória do professor, num caderno ou no
histórico do WhatsApp. Daí vêm as discussões: o aluno acha que ainda tem duas aulas e o professor acha que
o pacote acabou; ninguém sabe se a falta avisada em cima da hora conta; a renovação atrasa porque ninguém
percebeu que o pacote terminou.

Isso se repete toda semana, com cada aluno. O custo aparece como aula dada de graça, constrangimento na
hora de cobrar e renda irregular no mês.

Quem resolve hoje junta duas ferramentas: um link de cobrança (há páginas no Asaas vendendo "Pacote com 10
aulas" e "Gestão para aulas particulares") e o controle de saldo à mão. O link cobra, mas não sabe quantas
aulas o aluno já usou.

## Público

Professores particulares e personal trainers autônomos com 5 a 40 alunos, com aula presencial ou on-line.
Quem usa e paga é o professor. O aluno, ou os pais no caso do reforço escolar, só consulta o saldo.

Idioma de partida: português. Primeiro país: Brasil.

Os dois grupos (aula particular e personal trainer) entram juntos porque o problema e o produto são os
mesmos: pacote de sessões, saldo, falta e renovação. O `/market` escolhe por qual nicho a aquisição começa.

## Solução

O menor produto que resolve:

- cadastro de alunos e de pacotes (quantidade de aulas, valor, validade) ou de mensalidade;
- registro de aula dada, falta e remarcação, com a regra de falta que o professor definir (ex.: falta
  avisada com menos de 24 horas desconta do saldo);
- saldo de cada aluno, com aviso quando restam duas aulas;
- página do aluno, aberta por link e sem cadastro, com saldo e histórico;
- cobrança da renovação com mensagem pronta para o WhatsApp e Pix copia e cola estático;
- resumo do mês: aulas dadas, valor recebido e valor a receber.

Fica de fora do MVP: agendamento feito pelo aluno, videochamada, material didático, nota fiscal, app nativo
e confirmação automática de pagamento. Sem integração com banco, o professor marca a renovação como paga
quando o Pix cai.

## Por que agora

O Pix permite cobrar a renovação na hora. O código copia e cola estático
segue o padrão público do Banco Central (BR Code) e pode ser gerado sem contrato com banco ou gateway. Desde
16 de junho de 2025 existe também o Pix Automático, para cobranças recorrentes como mensalidades e
academias ([Agência Brasil, 2025-06](https://agenciabrasil.ebc.com.br/economia/noticia/2025-06/banco-central-anuncia-o-pix-automatico)).
Ele exige integração com um provedor e fica para depois do MVP, mas abre caminho para a mensalidade cobrada
sozinha.

As soluções que existem são genéricas ou atendem outro nicho (consultas em 2026-12-05):

- o [iProfe](https://apps.apple.com/il/app/iprofe/id1567311665) gerencia alunos, aulas e pagamentos de
  professores particulares; a página da loja não fala em saldo de pacote nem em Pix;
- o app de [pacotes de aulas da Wix](https://pt.wix.com/app-market/kayabyte-recurring-lessons-packs) mostra
  créditos ao aluno, mas exige um site Wix e limita o plano grátis a 5 alunos ativos;
- o [Studiio](https://apps.apple.com/br/app/id1639003423) controla pacotes e avisa o fim do plano, mas é
  feito para estúdios de pilates.

Nenhuma delas junta o saldo de créditos que o aluno consulta sozinho, o que encerra a discussão, com a
cobrança da renovação por Pix.

## Monetização hipotética

O professor paga. Grátis até 5 alunos ativos. Acima disso, um plano de cerca de R$ 19,90 por mês com alunos
ilimitados, página do aluno e cobrança de renovação. O limite de 5 alunos ativos do plano grátis da Wix
sugere onde o professor começa a pagar. O `/monetize` valida o preço e o corte do plano grátis.
