# Controle de vencimentos de NR e ASO para consultor de SST

- What it is: painel que mostra, por empresa cliente, qual treinamento de NR ou ASO vence, com alerta semanal por e-mail e relatório de conformidade em PDF.
- Who it is for: técnico de segurança do trabalho autônomo ou consultoria de SST com até 5 pessoas, que atende de 5 a 50 empresas pequenas no Brasil. O consultor usa e paga; o cliente só recebe o relatório (acesso de leitura opcional).
- What it sells, at what price: assinatura por número de empresas clientes. Hipótese: R$ 79 por mês até 10 empresas, R$ 149 por mês até 30.
- Where and how: online, no Brasil, em português. Aquisição por comunidades de técnicos de segurança (grupos, LinkedIn, Instagram) e busca ("planilha de controle de treinamentos NR"). Entrega como web app.
- Budget and constraints: MVP em até 3 semanas na stack do core (CRUD, auth e cobrança). Fora do MVP: eSocial, emissão de ASO, PGR ou PCMSO, EAD, estoque de EPI. Guarda dados de saúde (ASO), sensíveis pela LGPD.

## Contexto adicional do dossiê
- Hoje o consultor controla tudo em uma planilha por cliente; a conferência é semanal e leva horas com mais de dez empresas.
- Gatilho de mercado: o capítulo 1.5 da NR-1 (riscos psicossociais) entrou em fiscalização em 26/05/2026; o eSocial recebe o ASO pelo evento S-2220 desde 2021.
- Concorrentes citados no dossiê: SOC e RSData (sistemas grandes de SST, preço não público). Risco: já cobrirem o caso multiempresa.
- Risco de privacidade: ASO é dado sensível pela LGPD.
