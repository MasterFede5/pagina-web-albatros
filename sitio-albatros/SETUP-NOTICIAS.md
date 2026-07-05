# Sistema de Noticias / Logros — Guía rápida

Panel de control para publicar noticias, logros y eventos en la web, con un
constructor visual tipo **bento** (cuadrícula 2×2, 3×3 o personalizada). Las
publicaciones se ven al instante en `/noticias` sin reconstruir ni redesplegar.

## Arquitectura
- **Firestore** → guarda las publicaciones (colección `noticias`).
- **Storage** → guarda imágenes y videos subidos desde el panel.
- **Auth** (correo+contraseña) → protege el panel.
- Página pública: `/noticias`  ·  Panel: `/admin/noticias`

## Activar en la consola de Firebase (una sola vez)
Proyecto: **proyecto-muestra-adebd**
1. **Build → Firestore Database** → Crear (modo producción).
2. **Build → Storage** → Comenzar (modo producción).
3. **Build → Authentication** → Sign-in method → activar **Correo electrónico/contraseña**.
   - En la pestaña *Users* → **Add user**: crea la cuenta del administrador (ej. Miss Sandy).
4. **⚙ Configuración del proyecto → Tus apps → app Web (</>)**:
   copia el objeto `firebaseConfig` y pégalo en **`public/firebase-config.js`**
   (reemplaza `PEGA_TU_API_KEY`, `PEGA_TU_SENDER_ID`, `PEGA_TU_APP_ID`).

## Desplegar las reglas e índices
```
firebase deploy --only firestore:rules,firestore:indexes,storage
```
(Las reglas dan lectura pública solo a publicaciones con `status: published`;
escritura/medios solo a usuarios autenticados.)

## Desplegar el sitio
```
npm run build
firebase deploy --only hosting:main
```

## Uso del panel
1. Entra a `/admin/noticias` e inicia sesión.
2. **Datos**: título, categoría (noticia/logro/evento), resumen y portada.
3. **Diseño**: fondo y color de acento (paleta limitada, consistente con la marca).
4. **Cuadrícula**: elige 2×2 / 3×3 / personalizada → toca una celda para agregar
   **texto, imagen o video**; ajusta tamaño, alineación, color y cuánto abarca
   (ancho/alto) cada bloque.
5. **Vista previa** en vivo a la derecha.
6. **Publicar** (visible en la web) o **Guardar borrador**. Las publicaciones
   existentes se editan/eliminan desde la lista lateral.
