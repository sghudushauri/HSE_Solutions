# HSE Solutions Georgia

A responsive, bilingual static website for HSE Solutions Georgia.

## Languages

- English: project root
- Georgian: `ka/`

## Pages

- `index.html` / `ka/index.html` - Home
- `services.html` / `ka/services.html` - Services
- `faq.html` / `ka/faq.html` - Frequently asked questions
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
|-- contact.html
|-- style.css
|-- favicon.svg
|-- assets/
|   |-- bpg-mrgvlovani-caps-2010.ttf
|   `-- home-hero.jpg
|-- robots.txt
|-- sitemap.xml
|-- README.md
`-- ka/
    |-- index.html
    |-- services.html
    |-- faq.html
    `-- contact.html
```

## SEO and deployment

The page metadata, language alternates, structured data, robots rules, and sitemap use `https://www.hsesolutions.ge/` as the production domain. Before deployment, confirm that this domain and all contact details are correct.

Publish the complete project directory at the domain root so that `/index.html`, `/ka/index.html`, `/robots.txt`, and `/sitemap.xml` are available.
