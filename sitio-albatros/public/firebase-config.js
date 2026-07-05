// ============================================================================
//  CONFIGURACIÓN FIREBASE — Grupo Cultural Albatros
//  Este archivo se sirve en /firebase-config.js y lo usan:
//    · /noticias            (lectura pública de publicaciones)
//    · /admin/noticias      (panel de control: login + publicar)
//
//  >>> PEGA AQUÍ LA CONFIG DE TU APP WEB DE FIREBASE <<<
//  Cómo obtenerla:
//    1. Consola Firebase → proyecto "proyecto-muestra-adebd"
//    2. ⚙ Configuración del proyecto → "Tus apps" → app Web (</>)
//    3. Copia el objeto firebaseConfig y reemplaza los valores de abajo.
//
//  Además, en la consola activa (una sola vez):
//    · Build → Firestore Database  (modo producción)
//    · Build → Storage             (modo producción)
//    · Build → Authentication → método "Correo electrónico/contraseña"
//      y crea el usuario administrador (ej. Miss Sandy).
//  Las reglas de seguridad están en firestore.rules y storage.rules.
// ============================================================================

export const firebaseConfig = {
  apiKey: 'AIzaSyClHbgd3OP6txskvmTEYeHfg5RVRhq3_fI',
  authDomain: 'proyecto-muestra-adebd.firebaseapp.com',
  projectId: 'proyecto-muestra-adebd',
  storageBucket: 'proyecto-muestra-adebd.firebasestorage.app',
  messagingSenderId: '1018565814258',
  appId: '1:1018565814258:web:aaf2894c7bd5b718c2ad6b',
  measurementId: 'G-8GDS8TRRN6',
};

// Colección de Firestore donde viven las publicaciones.
export const NEWS_COLLECTION = 'noticias';
