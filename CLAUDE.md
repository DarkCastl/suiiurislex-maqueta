# Instrucciones para Claude

Jonathan trabaja en este proyecto desde dos computadoras (laptop y escritorio). El contexto compartido vive en el repositorio, no en la memoria local de cada una.

- Al empezar, leer `README.md`: tiene cómo está armado el sitio, cómo publicar y el estado actual con lo pendiente.
- **Al terminar cualquier trabajo, actualizar `README.md`**: la sección "Estado actual" (fecha, qué quedó en producción, qué sigue pendiente) y cualquier otra sección que haya cambiado (rutas, forma de publicar, herramientas). Va en el mismo PR que el cambio, o en uno aparte si el trabajo no tocó el repositorio.
- También actualizar la tarjeta correspondiente del tablero de Trello "Sui Iuris Lex".
- Ramas: `main` es producción y `desarrollo` es la rama de trabajo con la maqueta editable de don Roberto. **`desarrollo` es permanente: nunca borrarla**, ni al unir su PR a `main` (unir con `gh pr merge <n> --merge`, sin `--delete-branch` ni *squash*). Ver "Cómo trabajamos" en el README.
- Para ver los cambios que guardó don Roberto: el Apps Script (`window.ED_API` en `editor/editor.js`) devuelve el estado con una petición GET, sin PIN.
- El repositorio es público: no poner contraseñas, tokens ni datos personales en el README ni en este archivo.
- Al publicar, la copia limpia no lleva `README.md`, `CLAUDE.md`, `.gitignore` ni `editor/`.
