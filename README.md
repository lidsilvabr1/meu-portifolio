# Portfólio Estático (Retro / Pixel / Cyber)

Página estática feita com HTML, CSS e JavaScript puro, pronta para hospedar no **GitHub Pages**.

## Como testar localmente

Como os projetos são carregados de `projects.json` via `fetch`, abra o site com um servidor local:

```bash
# Python
python -m http.server 8000
```

Depois, acesse `http://localhost:8000`.

## Personalização

- Edite os dados pessoais em `SITE_CONFIG`, no início de `app.js`.
- Edite a lista de projetos em `projects.json`.
- Os campos de título e descrição dos projetos podem conter versões em `pt` e `en`.