# Sui Iuris Lex · Sitio web

Sitio público del despacho jurídico Sui Iuris Lex (R.M. Díaz, abogado y notario, San Miguel, El Salvador). Dominio: https://suiiurislex.com.sv

Es un sitio estático: HTML y CSS, sin framework ni paso de compilación. Cada ruta es una carpeta con su `index.html`.

| Ruta | Página |
|---|---|
| `/` | Inicio |
| `/servicios/` | Servicios y áreas de práctica |
| `/como-trabajamos/` | Gestión en 3 pasos |
| `/matrimonio/` | Matrimonio civil |
| `/nosotros/` | Nosotros |
| `/contacto/` | Contacto |
| `/cancelacion-de-hipoteca/`, `/remedicion-de-terrenos/`, `/revision-previa-a-la-compra/`, `/viaje-de-menores/`, `/constitucion-de-empresas/` | Una página por trámite |

Otros archivos: `estilos.css` (estilos compartidos), `img/` (fotos en WebP y el sello), `404.html`, `sitemap.xml` y `robots.txt`.

## Editar textos

Los textos se editan directamente en el `index.html` de cada página. El encabezado, el pie y el botón de WhatsApp se repiten en todas: si cambian, hay que cambiarlos en cada archivo.

Cada página de trámite tiene su enlace de WhatsApp con un mensaje propio (`https://wa.me/50375496640?text=…`), para saber de qué servicio viene cada consulta. Los clics en WhatsApp envían el evento `clic_whatsapp` a Google Analytics 4 y al Pixel de Meta cuando se instalen.

Probar en local con un servidor, porque las rutas en carpeta no funcionan abriendo el archivo directo:

```sh
npx serve .
```

## Publicar en Cloudflare Pages

Proyecto: `suijurislex`. Publicar siempre desde una copia limpia que contenga solo los archivos del sitio (sin `.git` ni archivos locales), con wrangler 3:

```sh
npx wrangler@3 pages deploy <carpeta-limpia> --project-name suijurislex --branch main
```

No usar wrangler 4 para esto: convierte el comando en un Worker y sube la carpeta completa.

## Historia

Hasta el 7 dic 2026 el sitio fue una maqueta editable: don Roberto proponía cambios desde el navegador con un PIN y se guardaban en una hoja de Google. Esa maqueta (y su generador del sitio público) se retiró al pasar a producción; está en el historial de git antes del commit que creó esta versión.
