# Maqueta editable · Sui Iuris Lex

Maqueta del sitio de Sui Iuris Lex que el cliente puede editar desde el navegador. Los cambios se guardan en una hoja de Google, y todos los que abren el enlace ven la misma versión.

- `index.html`: la maqueta con el editor.
- `config.js`: el enlace de la hoja de Google que guarda los cambios.
- `apps-script/Codigo.gs`: el código que se pega en la hoja de Google.

## Paso 1. Publicar en GitHub Pages

En el repositorio: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, rama `main`, carpeta `/ (root)`, **Save**. A los pocos minutos queda en `https://darkcastl.github.io/suiiurislex-maqueta/`.

## Paso 2. Crear la hoja que guarda los cambios

1. Entre a [sheets.new](https://sheets.new) con su cuenta de Google. Póngale un nombre, por ejemplo "Maqueta Sui Iuris Lex · cambios".
2. Menú **Extensiones → Apps Script**. Borre lo que aparece y pegue todo el contenido de `apps-script/Codigo.gs`.
3. En la línea `const PIN = 'CAMBIE-ESTE-PIN';` escriba el PIN que le dará al cliente, por ejemplo `'2468'`. Guarde (ícono de disquete).
4. Pulse **Implementar → Nueva implementación**. En el engrane elija **Aplicación web**.
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario**
5. Pulse **Implementar** y autorice con su cuenta. Google mostrará una advertencia de "app no verificada": pulse **Configuración avanzada → Ir a … (no seguro)**. Es su propio código.
6. Copie la **URL de la aplicación web** (termina en `/exec`) y péguela en `config.js`:

   ```js
   window.ED_API = 'https://script.google.com/macros/s/XXXX/exec';
   ```

Si después cambia el código de Apps Script, use **Implementar → Administrar implementaciones → editar → Versión: nueva** para que el enlace siga siendo el mismo.

## Cómo se usa

- El cliente abre el enlace, pulsa **Editar textos**, escribe el PIN una sola vez y cambia lo que quiera. Se guarda solo.
- Cualquiera que abra el enlace ve los cambios resaltados en amarillo. **Mis cambios** muestra la lista con el antes y el ahora.
- En la hoja de Google, la pestaña **Cambios** tiene la lista legible y **Historial** guarda copias de respaldo.

## Versión pública (`sitio/`)

La carpeta `sitio/` es el sitio que verán los clientes: sin editor, sin PIN y sin el aviso de maqueta, con una página por ruta (`/servicios/`, `/como-trabajamos/`, `/matrimonio/`, `/nosotros/`, `/contacto/` y una página por cada servicio), títulos y descripciones propios, datos estructurados para Google, `sitemap.xml` y medición de clics en WhatsApp (se activa sola si se instala Google Analytics 4 o el Pixel de Meta).

No se edita a mano: se genera desde `index.html`, que sigue siendo la fuente de los textos.

```sh
python3 herramientas/generar_sitio.py
```

Vuelva a ejecutarlo cada vez que cambie un texto de la maqueta y suba el resultado. Para publicarlo en Cloudflare Pages:

```sh
npx wrangler@3 pages deploy sitio --project-name suijurislex --branch main
```

Pendiente del despacho, marcado en las páginas como "por confirmar": requisitos y tiempo de cada servicio, dirección, horario, foto y trayectoria. Cuando lleguen la dirección y el horario, agréguelos también a los datos estructurados (`json_ld` en el script).
