# Christmas Cat Village 🎄🐈

Un pueblito navideño de gatitos para explorar, estilo mapa de Mario World.
React + Vite, 100 % estático, sin backend ni datos de la visitante.

## Probarlo en tu compu

```bash
npm install      # solo la primera vez
npm run dev      # abre http://localhost:5173
```

Para verlo en tu celular, conéctalo al mismo wifi y abre la dirección
"Network" que muestra la terminal (por ejemplo http://192.168.1.20:5173).

Para reiniciar el progreso mientras pruebas, agrega `?reset` a la dirección:
`http://localhost:5173/?reset#/`

## Dónde se cambia cada cosa

Todo el contenido está en `src/data/`. No hace falta tocar componentes.

| Quiero cambiar…                         | Archivo                  |
|-----------------------------------------|--------------------------|
| Textos (bienvenida, cartel, carta final) | `src/data/messages.js`   |
| Lugares del mapa, posición, textos      | `src/data/places.js`     |
| Nombres y frases de los gatitos         | `src/data/characters.js` |
| Rutas de imágenes                       | `src/data/assets.js`     |
| Canciones de la rocola                  | `src/data/songs.js`      |
| Sorpresas que cuenta el contador        | `src/data/surprises.js`  |

Imágenes en `public/images/` (`cats`, `girasoles`, `village`, `photos`).
El mapa (islas, puentes, camino) se ajusta en `src/data/places.js` y el paisaje
en `src/components/MapBackdrop.jsx`. El clima (cada cuánto nieva) en
`src/hooks/useWeather.js`. Las fotos de los
lugares a los que fueron van en `public/images/photos/`, de preferencia en
.webp o .jpg de máximo ~1200 px de ancho.

## Publicar en Netlify

1. Sube los cambios a GitHub (`git add .`, `git commit`, `git push`).
2. Entra a https://app.netlify.com → **Add new site → Import an existing project**.
3. Elige GitHub y el repositorio `navidad-gatuna`.
4. Netlify lee `netlify.toml` solo: comando `npm run build`, carpeta `dist`.
5. **Deploy**. En 1 o 2 minutos te da un enlace tipo `algo-random.netlify.app`.
6. En **Site configuration → Change site name** puedes ponerle un nombre bonito,
   por ejemplo `christmas-cat-village.netlify.app`. Ese es el enlace para compartir.

Cada `git push` vuelve a publicar la página automáticamente.
Ver la página en el siguiente enlace `https://navidad-gatuna.netlify.app/`
