# APPCC Digital

- What it is: app web para os registros diários de APPCC/HACCP (temperatura, limpeza, recebimento, óleo) feitos no celular da cozinha, com lembrete no horário, alerta ao gerente quando um valor sai do limite ou um registro fica sem fazer, e relatório em PDF para a inspeção.
- Who it is for: dono ou gerente de restaurante, café, padaria, cozinha central ou buffet com 1 a 5 unidades; os funcionários registram. O consultor de segurança alimentar entra como canal, com acesso de leitura.
- What it sells, at what price: assinatura de € 25 por mês por unidade (US$ 27; R$ 155), € 300 no primeiro ano (US$ 326; R$ 1.861).
- Where and how: online; Espanha primeiro, depois Portugal, Brasil, América Latina e países de língua inglesa. Clientes chegam por busca de cauda longa por modelo grátis ("plantilla registro temperaturas APPCC pdf"), consultores de segurança alimentar e associações de hotelaria. Diferencial proposto: o alerta de registro esquecido e de valor fora do limite, planos prontos por tipo de cozinha com os limites de cada país, histórico sem edição.
- Budget and constraints: fork do core (web responsivo, sem app nativo, sem sensores, sem WhatsApp por API); MVP de 7,5 dias pela conta do pedido; lembretes exigem tarefa agendada (Vercel Cron, plano Pro).

## Contexto levantado (consulta em 2026-12-16)
- Regra: Regulamento CE 852/2004 (UE) pede procedimentos baseados no APPCC e registros; RDC 216/2004 no Brasil pede registros parecidos. O Brasil não exige APPCC completo para restaurante; exige boas práticas.
- Concorrentes pagos na Espanha: Traqfood Starter € 19,99/mês no anual (€ 24,99 mensal, 2 usuários, 1 local, 30 dias grátis, aviso por SMS e e-mail, offline); Trazabilidad Express € 39 a 49; appticc Starter € 29; Andy APPCC € 24 a 49; Qamarero com PDV desde € 119. FoodDocs US$ 79 a 299 mais taxa de adesão US$ 999 (comparativo hackceleration.com, 2026).
- Grátis: papel; SafetyCulture/Mitti (até 10 usuários, 5 modelos ativos, agenda de inspeção grátis, PDF individual grátis, sem histórico de inspeções no plano grátis, alerta de atraso não confirmado); AD Temp (antigo GoTemp, 4,6 com 18 avaliações, com notificações contra tarefa esquecida); Safe Control (Portugal, grátis); APPCC Check (México, grátis, painel web).
- Brasil: nenhum concorrente brasileiro com preço público achado. Portugal: nenhum concorrente português com preço público achado.
- Multa por falta de registro: sem valor em lei verificado; Lei 17/2011 classifica infração leve até € 5.000 (fonte secundária, Legalitas).
- Sem vantagem de acesso a restaurantes, consultores ou associações.
