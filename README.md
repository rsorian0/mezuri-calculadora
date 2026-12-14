# Calculadora de preços — mezuri

Ferramenta interna para simular preço, custo e margem do mezuri e gerar a proposta em PDF para o cliente.

Mesma base da landing (mezuri-lp): React + Vite, sem bibliotecas de UI, todo o CSS em `src/index.css` com tokens em `:root`.

## Rodar

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/ (base relativa: abre em qualquer pasta ou subcaminho)
npm run preview  # serve o build
```

## Estrutura

```
src/
├── App.jsx                  # estado dos parâmetros
├── components/
│   ├── Hero.jsx             # topo com logo
│   ├── Params.jsx           # parâmetros editáveis
│   ├── PlanView.jsx         # projeção individual por plano + comparativo
│   ├── Proposal.jsx         # dados do cliente e geração do PDF
│   ├── Breakdown.jsx        # KPI, linhas, barra de receita
│   ├── Fields.jsx           # campos de formulário
│   ├── Footer.jsx           # "Um produto Kunlatek"
│   └── icons/               # logos mezuri e Kunlatek (SVG inline)
└── lib/
    ├── calc.js              # valores padrão e fórmulas
    └── proposalPdf.js       # monta o PDF com jsPDF (carregado sob demanda)
```

## Premissas (estudo de 03/10/2026)

- Plano: R$ 179/mês, até 4 usuários e 50 GB
- Usuário extra: R$ 20/mês (decidido em 12/11/2026)
- GB extra: preço por GB definido direto nos parâmetros (padrão US$ 0,036 por GB/mês, convertido pelo câmbio); o custo do GB (US$ 0,60 ÷ 50 GB × câmbio) aparece como referência
- Custo fixo: domínio R$ 3 + servidor R$ 42 + e-mail R$ 112 = R$ 157/mês
- Recebimento pelo Asaas, na conta da cooperativa (desde 14/12/2026; antes era Mercado Pago). Formas aceitas: só Pix ou cartão de crédito em 1x (sem boleto e sem parcelamento). Taxas da conta da cooperativa, conferidas em 14/12/2026: cartão 1x (inclui assinatura) 2,99% + R$ 0,49 depois da promoção (1,99% + R$ 0,49 até 10/03/2027), com recebimento em 32 dias; a antecipação do cartão começa em 0 (recebe em 32 dias) e pode ser preenchida nos parâmetros (no Asaas, 1,25% a.m., ou 1,15% com a automática). O Pix recebido não aparece na conta: a calculadora usa R$ 2,15 da tabela pública até o suporte confirmar. Os padrões usam os valores depois da promoção, porque o contrato anual passa de março de 2027. As taxas do contrato ficam na conta Asaas.
- As notificações por e-mail e SMS do Asaas estão desligadas por enquanto (ligadas, custam R$ 0,99 por cobrança paga). A nota fiscal é emitida pelo nosso próprio sistema, então o custo da nota no Asaas (R$ 0,49) fica zerado. Os dois campos continuam editáveis. No plano anual há uma cobrança por ano, então os valores fixos são divididos por 12.
- Desconto do plano anual: 5% (editável)
- Impostos por venda: ISS 2%, PIS 0,65% e COFINS 3% (total 5,65%)
- Cooperativa: 5% retidos sobre cada venda (parâmetro editável)
- Publicação: GitHub Pages pelo workflow `.github/workflows/deploy.yml` (a cada push na `main`)

O PDF mostra ao cliente só preço e condições, nunca custos ou margem.

## Parâmetros salvos

"Salvar parâmetros" grava os valores no navegador (localStorage, chave `mezuri-calculadora-params-v3`; os parâmetros salvos na versão anterior são aproveitados, menos as taxas de pagamento). Cada navegador/máquina tem o seu. Usuários e GB extras são da proposta e não são salvos. "Restaurar valores do estudo" apaga o salvo.

## Plano anual

Na seção "Proposta para o cliente", escolha a modalidade: mensal e anual, mensal ou anual. O PDF mostra só o que foi escolhido, e o preço, o resultado e o lucro da tela seguem a escolha (nas modalidades anuais, o resultado é o do plano anual). Nas modalidades com anual aparece o campo "Desconto no plano anual" (padrão 5%), que reduz a mensalidade no contrato de 12 meses. O anual é cobrado de uma vez, por Pix ou cartão 1x.
