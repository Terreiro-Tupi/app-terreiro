# Design: Terreiro de Umbanda Filhos de Tupinambá

O sistema visual do site aberto. Toda página nova segue este arquivo; as páginas dividem as mesmas cores, letras e medidas. Mude de propósito: o arquivo é a regra.

## Sistema
- Gênero: editorial (informativo, como um blog, quase sem botões)
- Formas: Início com a primeira tela cheia (nome e selo), Saberes como índice, cada texto como leitura
- Tema: a marca da casa (verde oliva, selo, Lora e Nunito Sans)
- Eixos: papel claro / serifa nos títulos / verde · postura: contida (o verde marca, não preenche)

## Tokens
`src/tokens.css` é a fonte. Os papéis:
```css
@theme static {
  --color-paper: oklch(97.5% 0.008 123);  --color-paper-2: oklch(95.2% 0.013 123);  --color-paper-3: oklch(92.5% 0.018 123);
  --color-ink: oklch(22% 0.014 123);  --color-ink-2: oklch(38% 0.014 123);  --color-ink-3: oklch(50% 0.014 123);  --color-rule: oklch(87% 0.014 123);
  --color-signal: #4b5a28;  --color-signal-ink: oklch(98.5% 0.008 123);  --color-focus: oklch(47% 0.1 123);
  --font-display: 'Lora Variable', Georgia, serif;  --font-body: 'Nunito Sans Variable', system-ui, sans-serif;
  --radius-card: 4px;
}
```
- Os nomes do shadcn (`--background`, `--primary`...) apontam para estes em `src/index.css`.
- Tamanhos por papel: `text-display` (nome da casa), `text-display-s` (título de página), `text-section` (título de parte), `text-title` (título de item), `text-lead` (a linha sob um título). Os tamanhos de sempre do Tailwind continuam como eram, para a parte de quem entrou não mudar.
- Largura: a classe `moldura`, igual à do cabeçalho.
- O cartaz mensal tem cores e letras próprias (`--color-cartaz-*`, Glacial Indifference e Open Sans), iguais às do cartaz impresso.

## Controles
- Links de texto sublinhados no lugar de botões, sempre que possível.
- Botão cheio (verde) só para a ação principal de uma parte, como "Abrir no Maps".
- Contorno da tecla Tab: 2 px no verde (`--color-focus`); branco sobre o verde do cabeçalho e do rodapé.

## Movimento
- Parado. Só a troca de cor ao passar o mouse; quem pediu menos movimento no aparelho não vê animação nenhuma.

## Exportações
`src/tokens.css` neste projeto.
