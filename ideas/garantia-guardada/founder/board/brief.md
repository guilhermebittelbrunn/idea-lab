# Garantia Guardada (nome de trabalho)

- What it is: app web que guarda a nota fiscal e o prazo de garantia de cada produto durável da casa, avisa 30 dias antes de a garantia vencer e mostra o roteiro de reclamação quando algo quebra.
- Who it is for: adultos que cuidam das compras da casa, com foco em famílias e em quem acabou de mobiliar um apartamento, no Brasil.
- What it sells, at what price: grátis até 10 produtos; plano da casa por volta de R$ 3,90 por mês ou R$ 29 por ano, com produtos ilimitados, garantia estendida e texto pronto de reclamação (hipótese).
- Where and how: online, em português. Cadastro manual com foto ou PDF da nota, loja, data e prazo; e-mail de aviso; botão "deu defeito" com roteiro e texto para a loja, o fabricante ou o consumidor.gov.br.
- Budget and constraints: MVP no core do portfólio (CRUD, auth, cobrança) em até 3 semanas. Fora do MVP: OCR da nota, importação de NF-e, app nativo, compartilhamento familiar. Risco declarado: o valor só aparece quando algo quebra, então o uso é esporádico e a renovação pode cair.

## Contexto do dossiê
- CDC: 90 dias para reclamar de defeito em produto durável; a garantia contratual do fabricante soma a esse prazo. A garantia legal não depende da nota, mas a nota prova a data da compra (Idec, TJDFT, consulta em 2026-12-05).
- E-commerce brasileiro: R$ 235,5 bi em 2025 (+15,3%); ticket médio de R$ 540 (Mercado & Consumo).
- Ajuste SINIEF 13/2026: DANFE Simplificado Tipo 2 para NF-e de consumidor final.
- Frequência de perda de garantia por falta de nota: sem dado até agora.
