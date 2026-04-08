# Stories Landing

Entrega estática preparada para sacar fuera de la app.

## Archivos a publicar

- `index.html`
- `process.html`
- `research.html`
- `privacy.html`
- `terms.html`
- `cookies.html`
- `assets/`

## Notas

- La landing usa rutas relativas para logos, favicon y OG image.
- Los CTAs apuntan a `/es/login` y `/es/guia/noticias-dificiles`.
- Si el subdominio final usa otra estructura, solo hay que ajustar esos `href`.
- El copy de la landing vive en `assets/landing-copy.js`.
- Español es el idioma por defecto; la versión inglesa se abre con `?lang=en`.
- La landing pública no carga analítica ni cookies no esenciales en el estado actual.
