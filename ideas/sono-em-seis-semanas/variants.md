---
resumo: "Seis versões testadas, nenhuma passou: a melhor ficou em 23 de 35 (mínimo 25). As versões que ainda prometem tratar insônia esbarram na regra de dispositivo médico; as que saem dela perdem o que faz o cliente pagar."
---

# Variantes: Sono em 6 Semanas

> **Etapa:** Triagem (`/triage`) · **Resultado:** Reprovada · 2026-12-17
>
> Seis versões testadas, nenhuma passou: a melhor ficou em 23 de 35 (mínimo 25). As versões que ainda prometem
> tratar insônia esbarram na regra de dispositivo médico; as que saem dela perdem o que faz o cliente pagar.
>
> **Próximo passo:** o ajuste da ideia tem de achar 2 pontos sem a janela de sono: um aval de profissional que o
> painel pede e um preço de assinatura que ele aceita.

| id | Eixo | O que muda | Nota (mínimo 25) | Passa? |
| --- | --- | --- | --- | --- |
| original | | programa de 6 semanas com janela de sono, € 69 a R$ 249 uma vez | 23 de 35 | não (regulação) |
| profissional-paga | quem paga | o psicólogo assina € 19 por mês; a ferramenta calcula a janela | 23 de 35 | não (regulação) |
| espanhol-primeiro | onde vende | só Espanha, México e EUA hispânico; sai o Brasil | 23 de 35 | não (regulação) |
| mensal-cancelavel | como cobra | € 12 por mês, cancela quando quiser, em vez de € 69 | 23 de 35 | não (regulação) |
| bem-estar | o que soma (MVP menor) | diário, lições de higiene do sono e eficiência; sem janela, sem alegação de tratar | 22 de 35 | não (nota) |
| profissional-bem-estar | combinada: quem paga + o que soma | o psicólogo assina € 19 por mês um diário com link ao paciente; sem janela, sem alegação de tratar | 23 de 35 | não (nota) |

Colunas: Demanda, Disposição a pagar, Aquisição barata, Tamanho do MVP, Encaixe, Potencial de receita, Operação enxuta.

## original
4, 3, 3, 3, 4, 3, 3 = 23. Ver o `triage.md`.

## profissional-paga
3, 3, 3, 3, 4, 4, 3 = 23. Demanda 3: o Vigilantes do Sono construiu uma plataforma para médicos e a guia espanhola de 2026 manda indicar TCC-I ([Infocop](https://www.infocop.es/wp-content/uploads/2026/03/Guia-Practica-TCCIC.pdf)), mas não há volume de busca de profissionais. Disposição a pagar 3: softwares de consultório custam de € 9,99 a € 19 por mês ([Capterra](https://www.capterra.es/software/1087146/PsicoGest), consulta em 2026-12-17). Potencial 4: € 19 por 12 meses dá cerca de US$ 260 por profissional, sem dado de retenção. Operação 3: onboarding e suporte em horário comercial. A ferramenta continua calculando a janela de sono, que é função de tratamento; o fabricante que a põe no mercado responde pela regra, mesmo com o psicólogo decidindo. Não passa na checagem de área regulada.

## espanhol-primeiro
4, 3, 3, 3, 4, 3, 3 = 23. Tirar o Brasil tira o único concorrente que cobra no mesmo preço, mas o Potencial já usava o melhor mercado (Espanha ou EUA hispânico), então não sobe. Mesma função de tratamento, mesma regulação.

## mensal-cancelavel
4, 3, 3, 3, 4, 3, 3 = 23. O painel pediu isso: 6 compradores citaram mensal cancelável como o que viraria o não. Mas € 12 por 6 meses dá cerca de US$ 82, no mesmo patamar de nota 3, e a função continua sendo de tratamento.

## bem-estar
4, 2, 3, 4, 4, 2, 3 = 22. Sem janela de sono nem alegação de tratar insônia, o produto sai da regra de dispositivo médico (no México, app de higiene do sono ou acompanhamento geral fica fora, segundo [rapath](https://rapath.github.io/mx/digital-health/samd-overview/), fonte de consultoria, consulta em 2026-12-17). Mas o que sobra é diário e lições, que apps grátis em espanhol já fazem (Zomni, sleep², Remly; busca na App Store em 2026-12-17): Disposição a pagar 2 pelo teste do substituto grátis e Potencial 2 (o painel não aceita acima de cerca de US$ 40). Tamanho sobe para 4 (cerca de 8 dias: sem a janela, o diário e o lembrete).

## profissional-bem-estar
3, 2, 3, 4, 4, 4, 3 = 23. É a versão que passa na regulação e mais se aproxima do corte: o psicólogo paga € 19 por mês por um diário com link ao paciente, sem janela de sono. Tamanho 4: organizações B2B, e-mail e Stripe já vêm no core, e o resto soma cerca de 7 dias. Disposição a pagar 2: o psicólogo hoje usa diário em papel ou PDF grátis. Conselho: 2 investiriam com condições (4 e 6 de 10), 1 não investiria. Falta a evidência de que psicólogos pagam por isso; sem ela, Disposição a pagar não passa de 2 e Demanda não passa de 3.

## Escolha
Nenhuma passou. As quatro primeiras ficam em 23 e falham na checagem de área regulada (a função de janela de sono é de tratamento e o concorrente brasileiro registrou o equivalente). As duas que saem da regra ficam em 22 e 23, porque a janela de sono é o que dá motivo para pagar. A melhor é a `profissional-bem-estar`, com 23.
