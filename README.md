# NOVA Store

Tienda en línea desarrollada con **Angular**. Ofrece un catálogo de productos de belleza, tecnología, hogar y moda, con carrito de compras, tema claro/oscuro y un diseño totalmente responsivo.

> **Prototipo:**https://nova-store-appweb.onrender.com/

---

## Características

- **Página de inicio** con hero, carrusel de destacados, sección de beneficios y llamadas a la acción.
- **Catálogo de productos** con búsqueda por nombre, filtro por categoría y ordenamiento (por ejemplo, mayor descuento o mejor valorados).
- **Favoritos** para guardar los productos que más te gustan.
- **Carrito de compras** accesible desde cualquier página, con contador animado en el encabezado.
- **Tema claro y oscuro** con transición animada; el logo se adapta a cada tema.
- **Diseño responsivo**: el menú de navegación se convierte en un menú hamburguesa en pantallas pequeñas.
- **Carrusel** con reproducción automática, flechas, indicadores y deslizamiento táctil (respeta `prefers-reduced-motion`).
- **Página de contacto**.
- **Accesibilidad**: etiquetas ARIA, navegación por teclado (`Esc` cierra el menú).

## Tecnologías

- [Angular](https://angular.dev/) con componentes standalone
- Signals y la nueva sintaxis de control de flujo (`@if`, `@for`)
- Angular Router
- TypeScript
- HTML5 y CSS3 (variables CSS para temas, sin frameworks de estilos)

## Requisitos previos

- [Node.js](https://nodejs.org/) (versión LTS recomendada)
- npm (incluido con Node.js)
- [Angular CLI](https://angular.dev/tools/cli)

```bash
npm install -g @angular/cli
```

## Instalación y uso

1. Clona el repositorio:

   ```bash
   git clone https://github.com/Nelson-js/nova-store.git
   cd nova-store
   ```

2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Inicia el servidor de desarrollo:

   ```bash
   ng serve
   ```

4. Abre [http://localhost:4200](http://localhost:4200) en tu navegador. La aplicación se recarga automáticamente al guardar cambios.

## Scripts disponibles

| Comando         | Descripción                                   |
| --------------- | --------------------------------------------- |
| `ng serve`      | Servidor de desarrollo en `localhost:4200`    |
| `ng build`      | Compila el proyecto para producción en `dist/` |
| `ng test`       | Ejecuta las pruebas unitarias                 |

## Estructura del proyecto

```text
src/
├── app/
│   ├── core/
│   │   └── services/
│   │       ├── carrito.service.ts   # Estado del carrito
│   │       └── tema.service.ts      # Tema claro/oscuro
│   ├── shared/
│   │   └── components/
│   │       ├── header/              # Encabezado y navegación responsiva
│   │       └── logo/                # Logo adaptable al tema
│   └── pages/                       # Inicio, Productos, Contacto
└── styles.css                       # Variables globales y estilos base
public/
├── assets/
│   └── images/                      # Logos, fondos del hero y del carrusel
```

## Personalización

### Temas

Los colores se controlan con variables CSS (`--c-primary`, `--c-secondary`, `--c-accent`, `--text`, `--header-bg`, entre otras).

### Logo

El logo se muestra en dos versiones, según el tema activo:

- `assets/images/nova-store-light.webp`: texto oscuro, para el tema claro.
- `assets/images/nova-store-dark.webp`: texto claro, para el tema oscuro.

### Imágenes del hero y del carrusel

- Hero: `assets/images/1.jpg`
- Carrusel: `assets/images/2.webp`, `3.webp` y `4.webp`

Se recomienda usar formato `.webp` y mantener cada imagen por debajo de ~250 KB para una carga rápida. En este prototipo utilice imágenes en formato .jpg

## Despliegue

Genera la versión de producción:

```bash
ng build
```

Los archivos quedarán en la carpeta `dist/`. Puedes publicarlos en servicios como GitHub Pages, Vercel, Netlify o Firebase Hosting.


## Autor

**Nélson Guillermo Ixcopal Cantoral**
GitHub: [@Nelson-js](https://github.com/Nelson-js)
