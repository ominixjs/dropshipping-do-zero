# Landing Page — Dropshipping do Zero

Landing page estática do curso **Dropshipping do zero** (versão 1.9, dezembro de 2026),
de Carlos Alexandre da Paixão.

🌐 **Site no ar:** https://ominixjs.github.io/dropshipping-do-zero/
📦 **Repositório:** https://github.com/ominixjs/dropshipping-do-zero

## Stack

HTML + CSS + JS puros (sem frameworks, sem dependências externas).

## Estrutura

```
index.html        → página única com todas as seções
css/styles.css    → estilo (paleta da logo: papel, terracota e tinta)
js/script.js      → interações + configuração do link de compra
assets/           → logo.svg e favicon.svg
```

## Como configurar o link de compra

O checkout aparece em dois lugares, mantidos em sincronia:

1. `index.html` — o `href` dos três anchors com `data-compra`
   (garante que o botão funcione mesmo com JavaScript desativado)
2. `js/script.js` — a constante `LINK_COMPRA` (controla abrir em nova aba
   e fica como ponto central de configuração)

```js
const LINK_COMPRA = "https://pay.kiwify.com.br/SEU-CHECKOUT";
```

Os assets são referenciados com versão (`?v=...`) para evitar cache
cruzado de HTML antigo com CSS/JS novo após republicações.
