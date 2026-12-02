# Almoxarifado industrial — Felipe

Felipe Mazzi · RA 26177330

## Meus parâmetros

| Parâmetro | Cálculo | Resultado |
|---|---|---|
| A | 30 % 20 = 10 | Almoxarifado industrial, slug `itens` |
| B | Antepenúltimo dígito = 3 | Inicial maiúscula em cada palavra da descrição |
| C | (2 + 6 + 1 + 7 + 7 + 3 + 3 + 0) % 6 = 5 | Tabela decrescente por quantidade, com soma |
| D | 7 % 4 = 3 | Nome à esquerda, links à direita, contagem na Visualização |
| Cor | 330 % 360 = 330 | `hsl(330, 60%, 35%)` |

## Executar

```sh
npm install
npm run dev
npm test
npm run build
```

Rotas: `/`, `/itens/novo`, `/itens`, `/itens/:id` e `*`.

O formulário normaliza a descrição e envia o registro ao App pela função recebida via prop. O App atualiza o array, e a visualização recebe o array atualizado. A soma é numérica, conforme C5, e combina valores com unidades diferentes.

## Opcionais realizados

- **O2 — Detalhes.** Selecione a descrição na tabela para abrir `/itens/:id`.
- **O3 — Remoção.** Use o botão Remover na linha do item e confirme.
- **O5 — Busca.** Digite parte da descrição para filtrar a tabela. A soma acompanha os itens exibidos.
- **O6 — Persistência.** Os cadastros e as remoções permanecem após recarregar no mesmo navegador e endereço, usando `localStorage`.
