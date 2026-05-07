# Panel de Métricas Académicas

**Universidad Nacional del Centro del Perú — Facultad de Ingeniería de Sistemas**  
Asignatura: Desarrollo de Aplicaciones Web (IS093A) — Semana 05  

---
## **Integrantes**
- Alarcón Mendoza Estiven Rodrigo
-	Calderon Leiva Anna Olenka
-	Cruz Cruz Alexander Jhon
-	Martinez Casas Cristhian Emilio

## Árbol de Componentes y Flujo de Props/Children

```
<App>
│   props enviadas → title, subtitle, metrics[]
│
└── <Dashboard title subtitle metrics[]>
        │   Itera metrics[] y por cada métrica:
        │   props enviadas → title, value, unit, progress, status, description
        │   children     → <StatusBadge status />
        │
        └── <MetricCard title value unit progress status description>
                │   children recibido → <StatusBadge /> (renderizado en header)
                │
                └── <StatusBadge status />
                        └── Inline style dinámico según prop status
```

**Flujo unidireccional (one-way data flow):**

```
App (datos) ──props──▶ Dashboard ──props──▶ MetricCard ──props──▶ StatusBadge
                        ↑                    ↑
                     children             children
                  (StatusBadge)         (StatusBadge)
```

Los datos solo fluyen hacia abajo. Ningún hijo modifica props del padre.

---

## Estrategias de Estilado

| Estrategia | Dónde se usa | Por qué |
|---|---|---|
| **CSS Modules** (`MetricCard.module.css`) | `MetricCard` | Genera hashes únicos (`.card_1a2b3`), evita colisiones globales, ideal para componentes aislados |
| **Inline styles** | `StatusBadge`, barra de progreso | Solo para valores **dinámicos** que dependen de props en runtime (color de badge, ancho de barra) |
| **CSS global** (`index.css`) | Variables CSS, reset, body | Define tokens de diseño (colores, tipografía) reutilizables en toda la app |
| **Layout inline** (`Dashboard`) | Grid responsivo | Prototipado rápido del layout; puede migrarse a módulo por el Ingeniero de Estilos |

### ¿Por qué CSS Modules para MetricCard?

- Cada tarjeta es un componente aislado → scope automático evita que `.card` colisione con otros estilos
- En CSR con Vite, CSS Modules se procesan en build time y generan clases hasheadas en `dist/`
- Las transiciones (`:hover`) se definen en el módulo, no en JS

---

## Validación CSR — HTML Inicial vs Hidratación

### Verificación con Ctrl+U / Ver código fuente

Al abrir el código fuente del servidor de desarrollo, el HTML inicial es:

```html
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <!-- SEO meta tags estáticos -->
    <meta name="description" content="Panel de Métricas Académicas..." />
    <title>Panel de Métricas Académicas | UNCP</title>
  </head>
  <body>
    <!-- ⚠️ SIN métricas renderizadas aquí — esto confirma CSR -->
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

Las tarjetas de métricas **NO aparecen** en este HTML. React las inyecta en `<div id="root">` después de que el navegador descarga y ejecuta el bundle JS.

### CSR vs HTML Estático (SSR/SSG)

| Aspecto | CSR (este proyecto) | SSR/SSG |
|---|---|---|
| HTML inicial | Solo `<div id="root">` | Contiene el HTML completo de las métricas |
| Primer render | Tras cargar JS (~193 KB) | Inmediato (HTML pre-renderizado) |
| SEO | Depende de meta tags estáticos | HTML completo indexable |
| Hidratación | React construye el DOM desde cero | React "hidrata" sobre HTML existente |
| Interactividad | Disponible tras hidratación | Disponible tras hidratación |

### Proceso de Hidratación (Dev Mode con StrictMode)

1. Navegador recibe `index.html` → renderiza `<div id="root">` vacío
2. Navegador descarga `/src/main.jsx` (y sus imports)
3. `createRoot().render()` ejecuta → React construye el árbol de componentes
4. **StrictMode renderiza doble en desarrollo** para detectar side effects
5. React adjunta event listeners → la UI es interactiva

---

## Estructura de Carpetas (Scaffold)

```
panel-metricas/
├── index.html              ← Punto de entrada CSR (solo <div id="root">)
├── vite.config.js          ← Aliases de importación (@, @components, @styles)
├── package.json
├── src/
│   ├── main.jsx            ← createRoot + StrictMode
│   ├── App.jsx             ← Datos + raíz del árbol de componentes
│   ├── index.css           ← Reset global + CSS variables
│   ├── components/
│   │   ├── Dashboard.jsx   ← Grid de tarjetas, recibe metrics[]
│   │   ├── MetricCard.jsx  ← Tarjeta individual con barra de progreso
│   │   └── StatusBadge.jsx ← Etiqueta de estado con color semántico
│   └── styles/
│       └── MetricCard.module.css  ← CSS Module con scope local
└── dist/                   ← Build optimizado (npm run build)
```

---

## Instrucciones de Ejecución

```bash
npm install       # Instalar dependencias
npm run dev       # Servidor de desarrollo (http://localhost:5173)
npm run build     # Build de producción → dist/
npm run preview   # Preview del build de producción
```

---

## Integrantes y Roles

| Rol | Responsabilidad |
|---|---|
| Arquitecto de Proyecto | Scaffold Vite, `vite.config.js`, aliases, estructura de carpetas |
| Desarrollador de Componentes | JSX, props, children, flujo unidireccional, JSDoc |
| Ingeniero de Estilos | CSS Modules, transiciones, consistencia visual |
| QA & CSR Validator | React DevTools, análisis HTML inicial, reporte CSR |
