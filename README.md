# La tiendita de la esquina 🏪

Prototipo de juego incremental web en 3D con estética retro PS1/PS2, construido con **Three.js**, **Vite** y **JavaScript (ES Modules)**, 100% en español de México y sin necesidad de backend ni API keys.

## Características principales

- **Estilo visual retro:** baja resolución (`240px` escalados con `image-rendering: pixelated`), texturas pixel-art procedurales, ciclo de día y noche de 8 minutos (Amanecer, Día, Atardecer, Noche), control de brillo, cerros, nubes, sol/luna/estrellas, papel picado, vehículos y cierre de calles (Iglesia, Mercado y Cancha).
- **Mostrador y colonia caminable:** atiende detrás del mostrador o sal a caminar por la calle en primera persona (`WASD` + ratón en PC, cruceta táctil y rotación automática horizontal en celular).
- **12 productos e inventario:** Chicles, Refrescos, Papitas, Pan dulce, Tortillas, Huevo, Jabón, Recargas, Veladoras, Hielo, Elotes y Micheladas sin alcohol.
- **Vecinos con personalidad, paciencia y memoria:** 9 personajes adultos con rutinas, gustos, barra de paciencia, propinas, reputación, sistema de fiado, filtro de modismos y ladrones con pistas visuales.
- **Competencia visitable:** entra a *El Óxido 24*, *Farmacia Los Parecidos* y *Bodega La Ahorradora* (con encargado, proveedores y robo sigiloso en la bodega).
- **Mejoras, adornos y modo Acomodar:** 7 mejoras (incluyendo El Sobrino, cámara, espejos, perro guardián, maquinita, refri) y 8 adornos colocables arrastrando directo en 3D.
- **Minijuegos y eventos ocasionales:** dar cambio, acomodar mercancía, espantar al perro, cascarita, sigilo en La Ahorradora, encargos a domicilio, vendedor ambulante, secretos y eventos (Apagón con linterna, Lluvia, Posada con piñata, Inspección, Perro suelto y Tianguis).
- **Guardado automático:** todo el progreso y la posición de muebles/productos se guarda en `localStorage` (`tiendita_esquina_save_v1`).

## Requisitos e instalación local

Necesitas **Node.js** (v18 o superior) y **Git**.

```bash
# 1. Clonar el repositorio
git clone https://github.com/IvanMtz19/Tiendita-.git
cd Tiendita-

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm run dev
```

Abre la URL que muestra Vite (por defecto `http://localhost:5173/`). Para probar desde el celular en la misma red Wi-Fi, puedes usar:

```bash
npx vite --host
```

Para generar la compilación de producción (`dist/`):

```bash
npm run build
```

## Estructura del proyecto

```text
├── index.html                  # Estructura del HUD, diálogos y visor 3D
├── public/
│   ├── icons/                  # Iconos pixel-art del HUD
│   └── manifest.webmanifest    # Manifiesto web (modo horizontal en móvil)
└── src/
    ├── data/
    │   ├── prices.js           # Productos, costos, precios, mejoras y adornos (editable)
    │   ├── dialogues.js        # Vecinos, rutinas, gustos y diálogos (editable)
    │   └── events.js           # Eventos ocasionales de la colonia (editable)
    ├── state.js                # Guardado y carga en localStorage
    ├── textures.js             # Generador procedural de texturas pixel-art
    ├── models.js               # Modelos 3D low-poly (productos, vecinos, altar)
    ├── colonia.js              # Calle, casas, competencia, vehículos, puestos y secretos
    ├── interiors.js            # Interiores visitables de las tiendas vecinas
    ├── scene.js                # Escena Three.js, luces, ciclo día/noche y cámara
    ├── preview3d.js            # Visor 3D giratorio del catálogo
    ├── minigames.js            # Los 5 minijuegos del barrio
    ├── main.js                 # Lógica principal del juego, controles y HUD
    └── style.css               # Estilos retro y adaptación móvil/horizontal
```

## Flujo de trabajo en equipo (Git + Vercel)

1. Antes de empezar a trabajar, descarga los últimos cambios:
   ```bash
   git pull origin main
   ```
2. Crea una rama para tu cambio (recomendado para no pisarse en `main`):
   ```bash
   git checkout -b mi-cambio
   ```
3. Prueba que compile sin errores antes de subir:
   ```bash
   npm run build
   ```
4. Sube tu rama y abre un **Pull Request** en GitHub hacia `main`:
   ```bash
   git add .
   git commit -m "Describe tu cambio"
   git push -u origin mi-cambio
   ```
5. Al hacer **Merge** a `main`, **Vercel** compila y despliega automáticamente la nueva versión en producción (no requiere variables de entorno ni API keys).
