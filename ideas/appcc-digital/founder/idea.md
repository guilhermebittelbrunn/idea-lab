# APPCC Digital

- What it is: app web para os registros diários de APPCC/HACCP (temperatura, limpeza, recebimento, óleo) feitos no celular da cozinha, com lembrete no horário, alerta ao gerente quando um valor sai do limite ou um registro fica sem fazer, e relatório em PDF para a inspeção.
- Who it is for: dono ou gerente de restaurante, café, padaria, cozinha central ou buffet com 1 a 5 unidades; os funcionários registram. O consultor de segurança alimentar entra como canal, com acesso de leitura.
- What it sells, at what price: assinatura de € 25 por mês por unidade (US$ 27; R$ 155), € 300 no primeiro ano (US$ 326; R$ 1.861).
- Where and how: online; Espanha primeiro, depois Portugal, Brasil, América Latina e países de língua inglesa. Clientes chegam por busca de cauda longa por modelo grátis ("plantilla registro temperaturas APPCC pdf"), consultores de segurança alimentar e associações de hotelaria. Diferencial proposto: o alerta de registro esquecido e de valor fora do limite, planos prontos por tipo de cozinha com os limites de cada país, histórico sem edição.
- Budget and constraints: fork do core (web responsivo, sem app nativo, sem sensores, sem WhatsApp por API); MVP de 7,5 dias pela conta do pedido; lembretes exigem tarefa agendada (Vercel Cron, plano Pro).
