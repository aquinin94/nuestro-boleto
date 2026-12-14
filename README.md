# Boleto digital — SOAD Live at the Rose Bowl 🌹

Regalo de Navidad: boleto digital estilo rockero que se voltea en 3D y muestra un mensaje con efecto de máquina de escribir, pétalos de rosa, cuenta regresiva al concierto y una canción de fondo.

## Estructura

```
boleto-sergio-brenda/
├── index.html          ← la página
├── css/styles.css      ← diseño y animaciones
├── js/main.js          ← mensaje, fecha, música, efectos (lo editable está arriba)
├── assets/audio/       ← AQUÍ VA TU CANCIÓN: cancion.mp4 (o cancion.mp3)
└── .nojekyll           ← para que GitHub Pages sirva todo tal cual
```

## 1. Agrega tu canción
Copia tu archivo a `assets/audio/cancion.mp4` (nombre exacto, en minúsculas).
Si no hay archivo, la página funciona igual, solo que sin música.

## 2. Pruébala en tu compu
Abre una terminal en la carpeta y corre:
```
python -m http.server 8000
```
Luego entra a http://localhost:8000 (mejor en modo celular desde las DevTools del navegador).

## 3. Súbela a GitHub Pages (gratis)
1. Crea un repo **público** en GitHub, por ejemplo `nuestro-boleto` (GitHub Pages gratis requiere repo público).
2. Sube todo el contenido de esta carpeta a la raíz del repo:
   ```
   git init
   git add .
   git commit -m "Boleto digital"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/nuestro-boleto.git
   git push -u origin main
   ```
3. En el repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main / (root) → Save**.
4. En 1–2 minutos queda en: `https://TU_USUARIO.github.io/nuestro-boleto/`
5. Ábrelo en tu celular y pruébalo de principio a fin (con volumen).

## 4. QR
Con el link final se genera el QR para los boletos impresos.

## Notas
- La música arranca cuando ella toca "Abrir mi boleto" (los celulares no permiten reproducir audio sin un toque).
- La página tiene `noindex`, así que no aparece en Google, pero cualquiera con el link puede verla.
