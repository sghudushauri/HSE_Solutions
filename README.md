# HSE Solutions Georgia

A responsive, bilingual static website for HSE Solutions Georgia.

## Languages

- English: project root
- Georgian: `ka/`

## Pages

- `index.html` / `ka/index.html` - Home
- `services.html` / `ka/services.html` - Services
- `faq.html` / `ka/faq.html` - Frequently asked questions
- `about.html` / `ka/about.html` - About HSE Solutions Georgia
- `vacancies.html` / `ka/vacancies.html` - Current vacancies and candidate contact
- `contact.html` / `ka/contact.html` - Contact information

## Running locally

Open `index.html` directly in a browser, or serve the project with a local static server:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project structure

```text
.
|-- index.html
|-- services.html
|-- faq.html
|-- about.html
|-- contact.html
|-- style.css
|-- menu.js
|-- email-form.js
|-- favicon.svg
|-- assets/
|   |-- bpg-mrgvlovani-caps-2010.ttf
|   |-- montserrat-latin-variable.woff2
|   |-- Montserrat-OFL.txt
|   |-- partner-google.svg
|   |-- partner-microsoft.svg
|   |-- partner-amazon.svg
|   |-- partner-apple.svg
|   |-- partner-samsung.svg
|   |-- partner-toyota.svg
|   |-- partner-coca-cola.svg
|   |-- partner-bmw.svg
|   |-- partner-ikea.svg
|   |-- partner-dhl.svg
|   |-- home-hero.jpg
|   |-- safety-audit.png
|   |-- safety-documentation.png
|   |-- safety-training.png
|   `-- system-implementation.png
|-- robots.txt
|-- sitemap.xml
|-- README.md
`-- ka/
    |-- index.html
    |-- services.html
    |-- faq.html
    |-- about.html
    |-- vacancies.html
    |-- vacancies.html
    `-- contact.html
```

Partner logo artwork is sourced from [Simple Icons](https://github.com/simple-icons/simple-icons) under CC0 (Google, Apple, Samsung, Toyota, Coca-Cola, BMW, IKEA, DHL) and [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Microsoft_logo.svg) (Microsoft, [Amazon](https://commons.wikimedia.org/wiki/File:Amazon_logo.svg)). Company names and marks remain the property of their respective owners.

## SEO and deployment

The page metadata, language alternates, structured data, robots rules, and sitemap use the GitHub Pages project URL: `https://sghudushauri.github.io/HSE_Solutions/`.

Enable GitHub Pages in the repository settings and select **GitHub Actions** as the deployment source. The site will then be available at the URL above. If the repository owner or name changes, update the absolute URLs in the page metadata, structured data, `robots.txt`, and `sitemap.xml`.
