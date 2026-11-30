# Invitación digital · Ceremonia de Graduación CECONPAZ · Promoción 2026

Página web de una sola sección (single page) hecha con **React + Vite**, lista para publicar en **Vercel** y compartir por WhatsApp.

---

## 1. Requisitos

- [Node.js](https://nodejs.org/) versión 18 o superior (recomendada la versión LTS).
- Visual Studio Code (u otro editor).

Para comprobar que Node está instalado, abre una terminal y escribe:

```bash
node -v
```

## 2. Ejecutar en tu computador

Abre la carpeta del proyecto en Visual Studio Code, luego abre la terminal (`Ver → Terminal`) y ejecuta:

```bash
npm install
npm run dev
```

Abre en el navegador la dirección que aparece (normalmente `http://localhost:5173`).
Los cambios que guardes se ven al instante.

Para generar la versión final (opcional, Vercel lo hace solo):

```bash
npm run build
npm run preview
```

## 3. Cambiar el logo

1. Prepara el logo en formato PNG (ideal: fondo transparente, cuadrado, al menos 600×600 px).
2. Nómbralo exactamente **`logo-ceconpaz.png`**.
3. Reemplaza el archivo en `src/assets/logo-ceconpaz.png`.

> El archivo que viene incluido es **provisional**. El logo se muestra dentro de un círculo blanco y se ajusta solo, sin deformarse ni recortarse.

## 4. Editar los graduandos

Todos los nombres están en un solo archivo: **`src/data/graduates.js`**.

```js
export const graduates = [
  'Anama Titistar Karen Yuliana',
  'Arroyo Cortez Mario Andrés',
  // agrega una línea por estudiante, entre comillas y con coma al final
];
```

La página cuenta automáticamente cuántos graduandos hay.

## 5. Editar otros textos

| Qué cambiar | Archivo |
|---|---|
| Lugar, fecha, hora y cuenta regresiva | `src/data/event.js` |
| Puntos del orden del día | `src/data/program.js` |
| Portada | `src/components/Hero.jsx` |
| Mensaje a los estudiantes | `src/components/Congratulations.jsx` |
| Cierre | `src/components/Footer.jsx` |
| Colores y estilos | `src/styles/global.css` (variables al inicio) |

## 6. Subir a GitHub

1. Crea un repositorio nuevo en [github.com/new](https://github.com/new) (por ejemplo `invitacion-ceconpaz`).
2. En la terminal, dentro de la carpeta del proyecto:

```bash
git init
git add .
git commit -m "Invitación de graduación CECONPAZ"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/invitacion-ceconpaz.git
git push -u origin main
```

(También puedes hacerlo desde GitHub Desktop o desde el panel de Git de VS Code.)

## 7. Publicar en Vercel

1. Entra a [vercel.com](https://vercel.com) e inicia sesión con tu cuenta de GitHub.
2. Pulsa **Add New → Project** y elige el repositorio.
3. Vercel detecta Vite automáticamente (Build: `npm run build`, Output: `dist`). Pulsa **Deploy**.
4. En un minuto tendrás una URL pública, por ejemplo `https://invitacion-ceconpaz.vercel.app`.

Cada vez que hagas `git push`, Vercel publica los cambios automáticamente.

## 8. Vista previa en WhatsApp

Al compartir el enlace, WhatsApp muestra la imagen `public/og-image.jpg` (1200×630 px).

- **Importante:** cuando tengas tu URL de Vercel, abre `index.html` y cambia
  `content="/og-image.jpg"` por la dirección completa, por ejemplo
  `content="https://invitacion-ceconpaz.vercel.app/og-image.jpg"`. WhatsApp necesita la URL completa para mostrar la imagen.
- Si cambias el logo, reemplaza también `public/og-image.jpg` por una imagen de 1200×630 px con el logo real (puedes hacerla en Canva).

## Estructura

```
├── index.html            ← título y vista previa para WhatsApp
├── public/
│   ├── favicon.svg
│   └── og-image.jpg
└── src/
    ├── assets/logo-ceconpaz.png
    ├── components/        ← cada sección de la invitación
    ├── data/              ← graduandos, evento y orden del día
    ├── hooks/useReveal.js ← animación al hacer scroll
    ├── styles/global.css
    ├── App.jsx
    └── main.jsx
```

Las tipografías (Cormorant Garamond y Montserrat, de Google Fonts) vienen incluidas en el proyecto mediante Fontsource, así cargan rápido incluso con mala conexión. La página respeta la opción del sistema “reducir movimiento”.
