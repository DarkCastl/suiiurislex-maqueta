# Maqueta editable · Sui Juris Lex

Maqueta del sitio de Sui Juris Lex que el cliente puede editar desde el navegador. Los cambios se guardan en una hoja de Google, y todos los que abren el enlace ven la misma versión.

- `index.html`: la maqueta con el editor.
- `config.js`: el enlace de la hoja de Google que guarda los cambios.
- `apps-script/Codigo.gs`: el código que se pega en la hoja de Google.

## Paso 1. Publicar en GitHub Pages

En el repositorio: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, rama `main`, carpeta `/ (root)`, **Save**. A los pocos minutos queda en `https://darkcastl.github.io/suiiurislex-maqueta/`.

## Paso 2. Crear la hoja que guarda los cambios

1. Entre a [sheets.new](https://sheets.new) con su cuenta de Google. Póngale un nombre, por ejemplo "Maqueta Sui Juris Lex · cambios".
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
