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
| `/privacidad/` | Aviso de privacidad (enlazado en el pie de todas las páginas) |
| `/cancelacion-de-hipoteca/`, `/remedicion-de-terrenos/`, `/revision-previa-a-la-compra/`, `/viaje-de-menores/`, `/constitucion-de-empresas/` | Una página por trámite |

El horario de atención todavía no aparece en Contacto. `/nosotros/` está oculta hasta tener la foto y la trayectoria de R.M. Díaz (la versión anterior está en el historial de git, en `sitio/nosotros/index.html`).

Otros archivos: `estilos.css` (estilos compartidos), `img/` (fotos en WebP y el sello), `404.html`, `sitemap.xml` y `robots.txt`.

## Editar textos

Los textos se editan directamente en el `index.html` de cada página. El encabezado, el pie y el botón de WhatsApp se repiten en todas: si cambian, hay que cambiarlos en cada archivo.

Cada página de trámite tiene su enlace de WhatsApp con un mensaje propio (`https://wa.me/50375496640?text=…`), para saber de qué servicio viene cada consulta. Los clics en WhatsApp envían el evento `clic_whatsapp` (parámetros `servicio` y `pagina`) a Google Analytics 4, y al Pixel de Meta si algún día se instala.

## Estadísticas (Google Analytics 4 y Looker Studio)

- **GA4:** cuenta "Sui Iuris Lex", propiedad `suiiurislex.com.sv`, ID de medición `G-CDB493R395`. Creada el 13 dic 2026 con la cuenta de Google de Jonathan; don Roberto se agrega como Administrador.
- La etiqueta está al inicio del `<head>` de cada página y **solo se carga en `suiiurislex.com.sv` y `www.`**: la maqueta de GitHub Pages y las vistas previas de Cloudflare no se cuentan.
- En GA4 hay que tener `clic_whatsapp` como **evento clave** y `servicio` como **dimensión personalizada** (ámbito: evento) para ver las consultas por servicio.
- **Panel para don Roberto:** informe de Looker Studio "Sui Iuris Lex · Estadísticas del sitio" (cuenta de Google de Jonathan), conectado a la propiedad; se comparte con su correo como Lector. Colores del sitio: azul marino `#14213D`, dorado `#C9A24A`, fondo `#F7F4EC`, texto `#1A2233`, borde `#E3DCCB`.
  - Hecho (13 dic): sello (imagen por URL `https://suiiurislex.com.sv/img/sello.png`), título, filtro de periodo (hoy − 27 días hasta hoy) y 4 tarjetas: Personas que visitaron (Usuarios activos), Visitas (Sesiones), Páginas vistas (Vistas), Consultas por WhatsApp (Número de eventos + filtro "Solo Whatsapp": Nombre del evento = `clic_whatsapp`).
  - Hecho (13 dic, segunda parte): lienzo de 1200 × 1500 px. Tarjetas iguales (36 px, centradas, sombra, "Faltan datos" = 0); la de WhatsApp resaltada con fondo azul marino, número dorado y etiqueta crema. Gráficas, todas con título en negrita y sombra: **Visitas por día** (serie temporal, Fecha × Sesiones), **Consultas por servicio** (barras doradas, Servicio × Número de eventos + filtro Solo Whatsapp), **Páginas más vistas** (tabla, Título de la página × Vistas, 10 filas), **Dispositivo** (anillo, Categoría de dispositivo × Usuarios activos), **De dónde llegan** (tabla, Grupo de canales predeterminado de la sesión × Sesiones) y **Ciudad** (tabla, Ciudad × Usuarios activos). Las tablas llevan encabezado azul marino y barras doradas.
  - La fuente de datos se actualiza **cada 4 horas** (Recurso → Gestionar fuentes de datos añadidas → Editar → Actualización de datos). El panel no es en tiempo real: para ver quién está en el sitio en el momento, la app **Google Analytics** en el celular (pantalla de inicio) o Informes → Tiempo real en GA4.
  - Con don Roberto: agregarlo en GA4 (Administrar → Gestión del acceso a la propiedad), instalarle la app Google Analytics en su celular y compartirle el panel como Lector; opcional, envío programado del panel por correo.
  - Falta: que lleguen datos para revisar cómo se ven las gráficas llenas; opcional, una línea dorada bajo el encabezado y acercar las tarjetas al encabezado.
  - 14 dic: el panel ya muestra datos. El filtro "Solo Whatsapp" había quedado con el valor vacío (al crearlo el evento aún no existía y Looker no guardó lo escrito); se volvió a escribir `clic_whatsapp` y ya cuenta. `clic_whatsapp` está marcado como evento clave en GA4. Don Roberto tiene acceso de Lector a la propiedad de GA4.
  - 14 dic: **etiquetas en español** con campos calculados creados en la fuente de datos (Recurso → Gestionar fuentes de datos añadidas → Editar → Añadir un campo), reutilizables en cualquier gráfica. Cada uno es un `CASE` que traduce los valores de GA4:
    - **Servicio (nombre)** (sobre `Servicio`): `cancelacion-de-hipoteca` → "Cancelación de hipoteca", `revision-previa-a-la-compra` → "Compra segura de inmueble", `viaje-de-menores` → "Salida de niños del país", `general` → "Botón general", etc.; si llega un valor nuevo se muestra tal cual. Lo usa **Consultas por servicio**.
    - **Página (nombre)** (sobre `Ruta de página y clase de pantalla`, con `CONTAINS_TEXT` por carpeta; `/` → "Inicio", lo demás → "Otra página"). Lo usa **Páginas más vistas**. Si se crea una página nueva hay que añadirle su línea.
    - **Canal (nombre)** (sobre `Grupo de canales predeterminado de la sesión`): Direct → "Directo (escribieron la dirección)", Organic Search → "Google y buscadores", Unassigned → "Sin identificar", etc. Lo usa **De dónde llegan**.
    - **Dispositivo (nombre)** (sobre `Categoría de dispositivo`): mobile → "Celular", desktop → "Computadora", tablet → "Tableta". Lo usa el anillo **Dispositivo**.
    - **Ciudad (nombre)** (sobre `Ciudad`): `(not set)` o vacío → "Sin identificar". Lo usa **Ciudad**.
    - Nombres exactos de los campos de GA4 en la fuente: la ruta es "Ruta de página y clase de pantalla" (sin "la") y la categoría sí lleva tilde en la fórmula ("Categoría de dispositivo"), aunque la lista de campos la muestre sin ella. En las fórmulas se escriben tal cual, sin comillas: el editor los convierte en etiqueta verde cuando los reconoce.
    - En cada gráfica la dimensión tiene nombre visible en español (Servicio, Página, Canal, Dispositivo, Ciudad). **Visitas por día**: eje Y desde 0 y con puntos.
  - En la interfaz en español de Looker Studio la métrica de eventos se llama "Número de eventos" y el control de fechas "Filtro por periodo". Para copiar el estilo de un gráfico a otro: clic derecho → Copiar, y en el otro clic derecho → Pegado especial → Pegar solo estilo (Ctrl+Alt+V pega el gráfico entero, no el estilo).
- Una página nueva debe llevar el mismo bloque de GA4 en el `<head>` (copiarlo de cualquier página).

El sello es `img/sello.png`: círculo con fondo transparente, 680×680, reducido a 256 colores (~90 KB). Lo usan el encabezado, la portada, el ícono de la pestaña y la imagen al compartir; para cambiarlo basta reemplazar ese archivo.

Probar en local con un servidor, porque las rutas en carpeta no funcionan abriendo el archivo directo:

```sh
npx serve .
```

## Cómo trabajamos

Hay dos ramas permanentes:

- **`main`** = producción (lo que está en https://suiiurislex.com.sv).
- **`desarrollo`** = versión de trabajo con la maqueta editable para don Roberto. **Nunca se borra.**

Flujo normal:

1. Los cambios (de don Roberto o del equipo) se hacen en `desarrollo`, directamente o con una rama corta que se une a `desarrollo`.
2. Para pasar a producción se abre un PR de **`desarrollo` → `main`** y se une con **"Create a merge commit"**, **sin borrar la rama** (`gh pr merge <n> --merge`, sin `--delete-branch`). No usar *squash* en este PR: con *squash* `desarrollo` queda desfasada y el siguiente PR arrastra los mismos cambios y da conflictos.
3. Se publica `main` en Cloudflare Pages (ver abajo).
4. Si alguna vez se arregla algo directo en `main`, después se trae a `desarrollo` (`git switch desarrollo && git merge main && git push`) para que no se separen.
5. Se actualiza la tarjeta del tablero de Trello "Sui Iuris Lex" y **este README** (sección "Estado actual").

Las ramas cortas para cambios puntuales sí se unen con *squash* y se borran.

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

*Actualizado: 14 dic 2026 (dirección corta, foto real en la tarjeta de matrimonio y barra azul translúcida y fija al desplazarse en los servicios).* Rama `desarrollo` con la maqueta editable para que don Roberto revise (ver arriba). La maqueta está limpia (`ED_BASE='2026-12-13'`): no tiene cambios suyos sin aplicar.

**En producción:** sitio publicado desde el 7 dic con los cambios aprobados por don Roberto. Sello con "SUI IURIS LEX" y "R.M. DIAZ" desde el 8 dic (PR #7). Datos estructurados completos del despacho en la portada (`LegalService` + `Notary`, con catálogo de los 6 servicios) desde el 8 dic; las demás páginas conservan un `LegalService` básico. Dirección de la oficina en Contacto y en los datos estructurados; desde el 14 dic se muestra solo "Col. Maquilishuat, Ctón. El Sitio, San Miguel Centro" (sin pasaje ni número, a pedido de don Roberto). Desde el 14 dic la tarjeta de Matrimonio (portada y `/servicios/`) usa una foto real de don Roberto oficiando una boda (`img/s-matrimonio.webp`; la página de matrimonio conserva `boda-coatepeque.webp`), y en las 6 páginas de servicio la foto se ve casi completa (proporción 5:3 en computadora, cuadrada en celular, sin cortar cabezas) y la barra azul del título va encima de su parte de arriba, translúcida (azul al 62 %, 70 % en celular). Al desplazarse, la barra se queda fija debajo del encabezado: se compacta (solo el título) y se vuelve sólida cuando ya no está sobre la foto, con transiciones suaves; el borde de abajo de la barra se difumina sobre la foto en vez de cortarse (`.ph-stick`/`.ph-bar` en `estilos.css` y un script corto al final de cada página de servicio). Las páginas cargan `estilos.css?v=...` (hoy `20261214d`): **cambiar ese número en todas las páginas cada vez que se modifique `estilos.css`**, para que los navegadores no usen la versión vieja guardada. **6 cambios de don Roberto del 9 dic** en las tarjetas de Servicios (portada y `/servicios/`): introducción, hipoteca (3.ª línea "Entrega de escritura libre de gravamen"), compra segura (impuestos municipales y Hacienda), matrimonio (título "¿Quieres celebrar tu matrimonio?", aprobado en "tú", y requisitos) y empresas (3 pasos); también en el subtítulo de `/matrimonio/` y en la descripción de las páginas de hipoteca, compra, matrimonio y empresas. Solo se corrigió ortografía ("esté", "elige", "¿…?"). Pregunta frecuente del terreno ("¿Qué puedo hacer?" y respuesta con "en el CNR"), cambio de don Roberto del 9 dic, en la portada y en el `FAQPage`, desde el 13 dic. **Google Analytics 4** (`G-CDB493R395`) en todas las páginas y **aviso de privacidad** en `/privacidad/`, desde el 13 dic.

**Pendiente:**
- **Estadísticas:** el panel de Looker Studio ya tiene datos, todas las gráficas y las etiquetas en español (14 dic); falta compartirle el panel a don Roberto como Lector (el informe sigue sin compartir) y, si se quiere, agregarlo como Administrador en GA4 (hoy es Lector). Que don Roberto revise el texto del aviso de privacidad. Pixel de Meta: solo si se van a medir los anuncios de Facebook (habría que volver a mencionarlo en `/privacidad/`).
- **Datos de don Roberto** (se ocultaron hasta tenerlos): horario de atención (Contacto y `openingHours` en el `LegalService` de la portada), foto y trayectoria (volver a crear `/nosotros/`), tiempo aproximado de cada trámite, enlace real de Facebook, revisión de los requisitos de los trámites (solo corrigió hipoteca), confirmar el trato de "usted" en "Problemas con su inmueble" y "Usted convalida el instrumento en Migración" (el título de matrimonio ya quedó en "tú" por decisión del equipo, 9 dic), si se publican tarifas, y si sigue ofreciendo legalizar matrimonios celebrados en el extranjero (lo quitó de la tarjeta el 9 dic).
- **Redirigir suiiurislex.com** (el dominio de los anuncios de Facebook) a suiiurislex.com.sv.
- **SEO local:** Perfil de Empresa en Google (ya hay dirección; usar la misma que en el sitio, que ahora no muestra pasaje ni número) y revisar velocidad con PageSpeed Insights.

## Historia

Hasta el 7 dic 2026 el sitio fue una maqueta editable: don Roberto proponía cambios desde el navegador con un PIN y se guardaban en una hoja de Google. Esa maqueta (y su generador del sitio público) se retiró al pasar a producción; está en el historial de git antes del commit que creó esta versión.
