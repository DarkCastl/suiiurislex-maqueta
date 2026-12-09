# Sui Iuris Lex · Sitio web

Sitio público del despacho jurídico Sui Iuris Lex (R.M. Díaz, abogado y notario, San Miguel, El Salvador). Dominio: https://suiiurislex.com.sv (también `www.` y https://suiiurislex.pages.dev).

Es un sitio estático: HTML y CSS, sin framework ni paso de compilación. Cada ruta es una carpeta con su `index.html`.

| Ruta | Página |
|---|---|
| `/` | Inicio |
| `/servicios/` | Servicios y áreas de práctica |
| `/como-trabajamos/` | Gestión en 3 pasos |
| `/matrimonio/` | Matrimonio civil |
| `/contacto/` | Contacto |
| `/cancelacion-de-hipoteca/`, `/remedicion-de-terrenos/`, `/revision-previa-a-la-compra/`, `/viaje-de-menores/`, `/constitucion-de-empresas/` | Una página por trámite |

El horario de atención todavía no aparece en Contacto. `/nosotros/` está oculta hasta tener la foto y la trayectoria de R.M. Díaz (la versión anterior está en el historial de git, en `sitio/nosotros/index.html`).

Otros archivos: `estilos.css` (estilos compartidos), `img/` (fotos en WebP y el sello), `404.html`, `sitemap.xml` y `robots.txt`.

## Editar textos

Los textos se editan directamente en el `index.html` de cada página. El encabezado, el pie y el botón de WhatsApp se repiten en todas: si cambian, hay que cambiarlos en cada archivo.

Cada página de trámite tiene su enlace de WhatsApp con un mensaje propio (`https://wa.me/50375496640?text=…`), para saber de qué servicio viene cada consulta. Los clics en WhatsApp envían el evento `clic_whatsapp` a Google Analytics 4 y al Pixel de Meta cuando se instalen.

El sello es `img/sello.png`: círculo con fondo transparente, 680×680, reducido a 256 colores (~90 KB). Lo usan el encabezado, la portada, el ícono de la pestaña y la imagen al compartir; para cambiarlo basta reemplazar ese archivo.

Probar en local con un servidor, porque las rutas en carpeta no funcionan abriendo el archivo directo:

```sh
npx serve .
```

## Cómo trabajamos

1. Cada cambio va en una rama con su PR en GitHub (`DarkCastl/suiiurislex-maqueta`); se une a `main` con *squash*.
2. Después de unir, se publica `main` en Cloudflare Pages (ver abajo).
3. Se actualiza la tarjeta del tablero de Trello "Sui Iuris Lex" y **este README** (sección "Estado actual").

Herramientas en cada computadora: git, GitHub CLI (`gh auth login`), Node.js (para `npx`) y sesión de Cloudflare (`npx wrangler@3 login`).

## Rama `desarrollo` y maqueta editable

La rama `desarrollo` es la versión de trabajo que revisa don Roberto. Cada página carga `editor/editor.js`, que agrega el botón **Editar textos**: él cambia textos o deja notas con su PIN, y los cambios se guardan en la hoja de Google (Apps Script de la maqueta anterior, misma URL `/exec`). Los cambios se guardan por página.

- GitHub Pages publica la rama `desarrollo` en https://darkcastl.github.io/suiiurislex-maqueta/ .
- El editor **no se carga** en `suiiurislex.com.sv`, `www.suiiurislex.com.sv` ni `suiiurislex.pages.dev`, así que unir `desarrollo` a `main` no muestra el editor en producción. Aun así, la copia limpia para Cloudflare no necesita la carpeta `editor/`.
- Para pasar cambios a producción: copiar a los `index.html` lo que don Roberto guardó (pestaña **Cambios** de la hoja), subir `window.ED_BASE` en `editor/editor.js` para que la maqueta empiece limpia, y abrir un PR de `desarrollo` a `main`.

## Publicar en Cloudflare Pages

- **Proyecto:** `suiiurislex` (el proyecto viejo `suijurislex` se borró el 8 dic 2026).
- **Cuenta:** la del compañero que registró el dominio, id `fe7d161020deda520d7a028212ff5ce8`. La sesión de wrangler ve dos cuentas, así que hay que indicarla con `CLOUDFLARE_ACCOUNT_ID` o el comando falla.
- **Siempre con wrangler 3**: wrangler 4 convierte el comando en un Worker y sube la carpeta completa.
- **Desde una copia limpia** con solo los archivos del sitio (sin `.git`, `README.md`, `CLAUDE.md`, `.gitignore` ni `editor/`).

```sh
# copia limpia de main (en PowerShell usar -o con zip: pasar git archive por una tubería lo corrompe)
git archive --format=zip -o sitio.zip main
# descomprimir en una carpeta fuera del repo y borrar README.md, CLAUDE.md y .gitignore

CLOUDFLARE_ACCOUNT_ID=fe7d161020deda520d7a028212ff5ce8 \
  npx wrangler@3 pages deploy <carpeta-limpia> --project-name suiiurislex --branch main
```

Para una **vista previa** sin tocar producción, publicar la rama con `--branch <nombre-rama>`: queda en `https://<nombre-rama>.suiiurislex.pages.dev`.

## Estado actual

*Actualizado: 9 dic 2026.* Rama `desarrollo` con la maqueta editable para que don Roberto revise (ver arriba).

**En producción:** sitio publicado desde el 7 dic con los cambios aprobados por don Roberto. Sello con "SUI IURIS LEX" y "R.M. DIAZ" desde el 8 dic (PR #7). Datos estructurados completos del despacho en la portada (`LegalService` + `Notary`, con catálogo de los 6 servicios) desde el 8 dic; las demás páginas conservan un `LegalService` básico. Dirección de la oficina (Psje. Flamenco, Block D, #9-10, Col. Maquilishuat, Ctón. El Sitio, San Miguel Centro) en Contacto y en los datos estructurados desde el 8 dic.

**Pendiente:**
- **Aviso de privacidad y medición** (PR #5, borrador, rama `medicion-y-privacidad`): página `/privacidad/` y enlace en el pie. Faltan los IDs de Google Analytics 4 (`G-…`) y del Pixel de Meta, y que don Roberto revise el texto.
- **Datos de don Roberto** (se ocultaron hasta tenerlos): horario de atención (Contacto y `openingHours` en el `LegalService` de la portada), foto y trayectoria (volver a crear `/nosotros/`), tiempo aproximado de cada trámite, enlace real de Facebook, revisión de los requisitos de los trámites (solo corrigió hipoteca), confirmar el trato de "usted" en "Problemas con su inmueble" y "Usted convalida el instrumento en Migración", y si se publican tarifas.
- **Redirigir suiiurislex.com** (el dominio de los anuncios de Facebook) a suiiurislex.com.sv.
- **SEO local:** Perfil de Empresa en Google (ya hay dirección; usar exactamente la misma que en el sitio) y revisar velocidad con PageSpeed Insights.

## Historia

Hasta el 7 dic 2026 el sitio fue una maqueta editable: don Roberto proponía cambios desde el navegador con un PIN y se guardaban en una hoja de Google. Esa maqueta (y su generador del sitio público) se retiró al pasar a producción; está en el historial de git antes del commit que creó esta versión.
