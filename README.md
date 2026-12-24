# Web de Ringward: First Ring

Web estática hecha con [Astro](https://astro.build), en español (`/es/`) y en inglés (`/en/`).

```
npm ci
npm run dev      # verla mientras se cambia: http://localhost:4321/ringward-webpage/
npm run build    # construirla en dist/
npm run revisar  # enlaces, idiomas, textos alternativos y peso de la portada
npm run preview  # ver lo construido
```

- `src/textos.ts`: todos los textos, en los dos idiomas.
- `src/novedades.ts`: las entradas del diario de desarrollo (salen también en el RSS).
- `src/tema/`: colores, marcos y letra del juego. Se genera; no se edita aquí.

La letra es Jersey, de The Soft Type Project, con licencia SIL OFL 1.1 (`public/licencias/jersey-ofl.txt`).
El nombre, el logo y las imágenes del juego no se pueden reutilizar sin permiso.
