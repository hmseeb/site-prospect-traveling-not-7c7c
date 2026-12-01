# Prospect Traveling Notary — Brooklyn, NY

Single-page marketing site for Prospect Traveling Notary, a traveling notary public
run by Gary Popkin and serving Brooklyn, New York.

## Stack

Vanilla HTML, CSS and JavaScript. No build step — `index.html` is the entry point.

## Files

| File          | Purpose                                                        |
| ------------- | -------------------------------------------------------------- |
| `index.html`  | The whole page: hero, services, how it works, reviews, contact  |
| `styles.css`  | Design system (navy ink + warm paper + single sienna accent)    |
| `script.js`   | Form validation, LeadrVision submission, success confirmation   |
| `favicon.svg` | Favicon                                                        |
| `robots.txt`  | Crawler directives                                             |
| `sitemap.xml` | Sitemap                                                        |

## Primary call to action

Calling **(917) 763-9896** is the single primary action, repeated in the header,
hero, after the services, in the contact section, in the closing band and in the
mobile sticky call bar. The contact form is the quieter secondary action.

## Contact form

The form POSTs to the LeadrVision endpoint in both the `action` attribute and the
`fetch()` fallback. It carries `_form`, `_page` and a `_gotcha` honeypot, and works
with JavaScript disabled (the visitor returns to the page with `?submitted=1`,
which triggers the confirmation message).

## Local preview

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

## Note

`/review` is provided by the hosting platform; it is intentionally not defined in
this repository.
