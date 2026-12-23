# Portfólio — Fábio Júnior (`fabiojnrdev`)

Vitrine pessoal bilíngue (**PT-BR / EN**) focada em mostrar minha vitrine de trabalhos, construída com HTML, CSS e JavaScript puros — sem frameworks.

## Destaques
- **Identidade visual leve e responsiva:** campo estelar e núcleo galáctico interativo em `<canvas>` com suporte a HiDPI (`devicePixelRatio`), respeito a `prefers-reduced-motion` e pausa automática quando fora da viewport.
- **Bilíngue (PT-BR / EN):** alternância salva no `localStorage` e textos centralizados em `data/user.json`.
- **Acessibilidade e SEO:** `skip-link`, `:focus-visible`, menu mobile acessível (`aria-expanded`, `Escape`), modal nativo `<dialog>` para detalhes de projeto, Open Graph e Schema.org (`Person`).
- **Contato focado em recrutadores:** email copiável em 1 clique, botão configurável para CV em PDF e formulário com suporte a Formspree/Web3Forms (ou `mailto:` como fallback).

## Estrutura
```text
.
├── assets/
│   ├── icons/favicon.svg
│   └── img/og-cover.jpg        # (adicione um print 1200x630 para preview no LinkedIn/WhatsApp)
├── css/style.css
├── data/user.json              # todo o conteúdo editável (PT e EN)
├── js/main.js
├── index.html
└── README.md
