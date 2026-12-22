# Alfajorcitos 🍪🐱🧉

Tu álbum, colección y ranking de envoltorios de alfajores argentinos. Funciona en el navegador, sin servidor y sin conexión, y se puede instalar en el celular como una app.

## Qué hay en este paquete

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La app completa (la misma que `alfajorcitos.html`, preparada para instalarse). |
| `manifest.webmanifest` | Le dice al celular el nombre, los colores y el ícono de la app. |
| `sw.js` | Guarda la app en el teléfono para que abra sin internet. |
| `icon-192.png`, `icon-512.png` | Íconos de la app (el gatito con gorro de pato). |
| `fonts/` | Las tipografías (Titan One y Nunito), para que se vean igual sin conexión. |
| `img/mascota.png` | Tu mascota, el gatito con gorro de pato. |

## Imágenes opcionales en `img/`

La app ya funciona con lo que trae. Si sumás estas ilustraciones (PNG con fondo transparente, estilo crayón), aparecen solas en su lugar. Si falta alguna, no se ve nada roto: simplemente no se muestra.

| Archivo | Dónde aparece |
|---|---|
| `img/mascota.png` | Inicio y Ajustes (ya incluida). También la podés cambiar desde Ajustes → Mi gatito. |
| `img/gato-durmiendo.png` | Inicio, cuando el álbum está vacío. |
| `img/gato-album.png` | Colección vacía. |
| `img/gato-buscando.png` | Colección, cuando una búsqueda no encuentra nada. |
| `img/gato-trofeo.png` | Ranking vacío y al lado de "Los mejor puntuados". |
| `img/gato-lentes.png` | Datos (estadísticas). |
| `img/mate.png` | Decoración en Inicio y Datos. |

Tamaño recomendado: entre 300 y 600 px de ancho.

## Logros del gatito

Tu gatito reparte insignias a medida que completás el álbum: primer alfajor, una docena, probar todos los tipos, ponerle un 10 a alguno, sacarle foto a 10 envoltorios y más (son 23). Los ves en el Inicio y con "Ver todos". Los logros que ganás quedan aunque después borres alfajores, y viajan en el respaldo .json.

## Subirla a internet (gratis)

La app tiene que estar en una dirección `https://` para poder instalarse. Dos opciones:

### Opción A: Netlify (la más fácil, sin cuenta técnica)

1. Descomprimí `alfajorcitos-pwa.zip` en una carpeta.
2. Entrá a **https://app.netlify.com/drop** (te pide crear una cuenta gratis o entrar con Google).
3. Arrastrá **la carpeta completa** (la que tiene `index.html` adentro) al recuadro de la página.
4. En unos segundos te da un link del tipo `https://nombre-raro.netlify.app`. Podés cambiarle el nombre en *Site configuration → Change site name* **antes** de empezar a cargar alfajores (ver la advertencia de abajo).
5. Para actualizar la app más adelante: en tu sitio de Netlify, pestaña *Deploys*, arrastrá de nuevo la carpeta.

### Opción B: GitHub Pages

1. Creá una cuenta en **https://github.com** si no tenés.
2. Botón **New repository** → nombre, por ejemplo, `alfajorcitos` → *Public* → *Create repository*.
3. En el repositorio nuevo: *Add file → Upload files* y arrastrá **todo el contenido** de la carpeta (`index.html`, `sw.js`, `manifest.webmanifest`, los íconos y las carpetas `img` y `fonts`). Tocá *Commit changes*.
4. Andá a *Settings → Pages*. En *Branch* elegí `main` y la carpeta `/ (root)`, y guardá.
5. En uno o dos minutos la app queda en `https://TU-USUARIO.github.io/alfajorcitos/`.

## Instalarla en el celular

Abrí el link de tu app en el celular, **con conexión**, una vez.

- **Android (Chrome):** menú ⋮ → **Instalar app** (o *Agregar a pantalla principal*). Aparece el gatito en tu pantalla de inicio.
- **iPhone / iPad (Safari):** botón **Compartir** (el cuadrado con la flecha) → **Agregar a inicio** → *Agregar*. Tiene que ser desde Safari.

Después de abrirla una vez, funciona **sin conexión**.

## ⚠️ Importante: dónde viven tus datos

- Tus alfajores, fotos y ajustes se guardan **solo en ese navegador y para esa dirección web** (en IndexedDB, base `alfajorcitos_db`). No se suben a ningún servidor.
- Si abrís la app desde **otro link** (por ejemplo, cambiás el nombre del sitio de Netlify o pasás a GitHub Pages), desde **otro navegador** o desde **otro celular**, la vas a ver **vacía**.
- Si borrás los datos de navegación del sitio, también se borra tu colección.
- **Antes de cambiar de link o de teléfono: Ajustes (⚙️) → Exportar respaldo (.json).** Después, en el link nuevo: Ajustes → Importar respaldo → *Reemplazar todo* o *Sumar los nuevos*.
- Conviene exportar un respaldo cada tanto y guardarlo en Drive o mandártelo por mail.

## Para actualizar la app

Si cambiás `index.html`, abrí `sw.js` y cambiá la línea `const CACHE = "alfajorcitos-v2";` por `v3`, `v4`, etc. Así el celular descarga la versión nueva. Tus datos no se borran al actualizar.

## Abrir `alfajorcitos.html` sin instalar

También podés abrir `alfajorcitos.html` haciendo doble clic en la compu. Funciona igual (guarda los datos en ese navegador), pero no se instala como app. Si la abrís así, dejá la carpeta `img/` al lado del archivo para que aparezca la mascota.
