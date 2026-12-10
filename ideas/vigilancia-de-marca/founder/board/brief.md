# Marca Vigiada (nome de trabalho)

- What it is: app web que lê toda semana a Revista da Propriedade Industrial (RPI) do INPI, acha os pedidos novos de marca parecidos com a marca cadastrada pelo cliente (grafia, som em português, marca contida, mesma classe ou classe vizinha) e avisa por e-mail com o prazo de 60 dias da oposição contado e a taxa do INPI para opor. Também acompanha despachos do próprio processo e a data da prorrogação.
- Who it is for: dono de pequena empresa ou de marca própria no Brasil (e-commerce, restaurante, clínica, marca de roupa, prestador com nome próprio) com marca depositada ou registrada no INPI, sobretudo quem depositou sem procurador. Segundo público: contadores, despachantes e pequenos escritórios que vigiam a carteira de vários clientes.
- What it sells, at what price: assinatura por marca vigiada, cerca de R$ 39 por mês (perto de US$ 7) ou R$ 390 por ano (perto de US$ 72); plano por faixa de marcas para escritórios, com preço por marca menor.
- Where and how: online, em português (expansão a conferir: Portugal, México, Espanha). Canais: busca ("acompanhar processo INPI", "vigilância de marca"), página pública grátis de checagem de uma marca, contadores e despachantes. Entrega por e-mail semanal e painel web.
- Budget and constraints: MVP em até 3 semanas sobre o core (Next.js, Stripe, Firebase). O app mostra dado público e prazo; não dá parecer de colidência, não protocola oposição, não representa ninguém no INPI e não cobra comissão por indicação. Fora do MVP: marca figurativa por imagem, domínio e redes sociais, outros países.

## Contexto adicional
- O INPI não avisa o titular quando um pedido parecido é publicado; a oposição tem 60 dias da publicação na RPI semanal. Taxa de oposição R$ 360 (R$ 180 com desconto para pequenas empresas); nulidade R$ 850. Fonte: tabela do INPI em vigor desde 20/12/2025.
- A consulta do INPI é grátis, mas só procura o termo digitado. Há ferramenta de alerta no mercado (Siga Sua Marca) e escritórios que incluem vigilância no pacote de registro.
- Recorde de ~505 mil pedidos de marca em 2025; maioria de MEIs e pequenas empresas. Prazo médio de decisão sem oposição subiu de 7 para 19 meses (TCU).
- A RPI em XML é pública; qualquer concorrente pode ler. O que se acumula: qualidade da comparação por som/grafia em português e o índice de semanas.
- Lições anteriores deste portfólio: ideias reprovaram por substituto grátis, canal ausente e valor que só aparece em evento raro (ninguém paga anuidade por algo que só serve quando dá problema).
