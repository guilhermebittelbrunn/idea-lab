---
id: racha-casa
title: Racha Casa
status: proposed
etapa: idea
veredito: continue
data: 2026-12-05
---

# Racha Casa (nome de trabalho)

> Para quem divide a casa (república, casal, amigos): lança as contas fixas uma vez, o rateio se refaz todo mês, e cada um recebe o quanto deve com um Pix copia e cola pronto.

## Problema

Quem mora junto divide aluguel, condomínio, luz, internet e mercado. Todo mês alguém faz a conta numa planilha ou no bloco de notas, manda no grupo do WhatsApp e cobra quem esqueceu. A conta de luz muda de valor, um morador viajou metade do mês, o casal quer dividir proporcional ao salário. A planilha não acompanha, e a cobrança vira atrito entre as pessoas.

O app mais usado para isso, o Splitwise, limita o plano grátis a três ou quatro despesas novas por dia. O número mudou entre 2025 e hoje: avaliações de abril de 2025 falam em três, a página da [App Store](https://apps.apple.com/us/app/splitwise/id458023433) e a análise da [Money Crashers](https://www.moneycrashers.com/splitwise-review/) falam em quatro, e o [Trustpilot](https://br.trustpilot.com/review/splitwise.com?page=2) tem reclamações das duas fases (consultas em 2026-12-05). E ele só registra: o pagamento acontece por fora, pelo Pix ([IONOS](https://www.ionos.com/pt-br/digitalguide/marketing-online/analise-web/melhores-apps-para-dividir-contas/), consulta em 2026-12-05).

O problema volta todo mês, em cada casa dividida. Custa tempo, deixa dinheiro sem acertar e desgasta a relação com quem mora junto.

## Público

Estudantes em república, jovens adultos dividindo apartamento e casais que moram juntos. Quem cria o grupo costuma ser quem faz as contas, e é essa pessoa que paga se houver plano pago. Idioma de partida: português, com o Brasil como primeiro país, porque o diferencial depende do Pix.

O recorte inicial entre república e casal ainda está em aberto (ver "Perguntas em aberto").

## Solução

O menor produto:

- grupo da casa com convite por link;
- contas fixas recorrentes (aluguel, internet) lançadas uma vez e repetidas todo mês; contas variáveis (luz, mercado) lançadas quando chegam;
- rateio igual, por porcentagem ou proporcional à renda informada, com exceção por morador (quem viajou não paga mercado naquele mês);
- fechamento do mês com o saldo de cada um e o menor número de transferências para zerar;
- código Pix copia e cola estático gerado com a chave de quem recebe, para cada pessoa pagar em segundos;
- lançamentos ilimitados.

Fica de fora no MVP: movimentar dinheiro ou confirmar o Pix automaticamente, leitura de nota fiscal, divisão de viagens com várias moedas e app nativo.

## Por que agora

O Pix virou o jeito padrão de acertar contas entre pessoas no Brasil, e o código copia e cola estático segue um padrão público do Banco Central (BR Code) que não exige integração com banco. Ao mesmo tempo, o líder da categoria apertou o plano grátis, e há usuários reclamando e procurando alternativa (avaliações citadas acima). A matéria do [Canaltech](https://canaltech.com.br/apps/4-apps-para-dividir-contas-de-casa-que-voce-precisa-conhecer/) mostra que "apps para dividir contas de casa" já tem conteúdo editorial em português (consulta em 2026-12-05).

## Monetização hipotética

Grátis para um grupo, com todos os recursos do mês corrente. Plano da casa por volta de R$ 6,90 por mês, pago por um morador, com histórico completo, mais de um grupo, exportação e lembrete automático de cobrança. O Splitwise Pro custa US$ 4,99 por mês na App Store americana, então há gente pagando por esse tipo de app. Risco já visível: o Tricount é grátis e não limita despesas ([Money Crashers](https://www.moneycrashers.com/splitwise-review/), consulta em 2026-12-05). O `/monetize` valida.

## Perguntas em aberto

- **Nome visível:** "Racha Casa" é nome de trabalho. Afeta a Marca; a escolha final acontece no `/brand`.
- **Público inicial:** república de estudantes e casal têm hábitos de pagamento diferentes. A recomendação é começar por repúblicas e apartamentos divididos, que têm mais pessoas por grupo. Afeta Público e Monetização.
