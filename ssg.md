# SSG - Static Site Generation en Next.js

## 📖 ¿Qué es SSG?

**Static Site Generation (SSG)** es una técnica de renderizado donde Next.js genera páginas HTML completas en **tiempo de build** (`npm run build`), no en tiempo de request.

### Características principales:

- ✅ **Pre-renderizado en build time**: Las páginas se generan una vez durante el build
- ✅ **HTML estático**: Archivos HTML listos para servir instantáneamente
- ✅ **Velocidad extrema**: No hay procesamiento del servidor en cada request
- ✅ **Excelente SEO**: Contenido disponible inmediatamente para crawlers
- ✅ **Hosting económico**: Puedes hospedar en CDNs como Vercel, Netlify, etc.

---

## 🔧 Implementación Básica

### 1. Rutas Dinámicas con Parámetros

Para páginas con rutas dinámicas como `/pokemon/[id]`:

```typescript
// app/pokemon/[id]/page.tsx

// ⭐ Función clave: Define qué páginas generar estáticamente
export async function generateStaticParams() {
  // Opción 1: Array manual
  const ids = ["1", "2", "3", "4", "5"];
  return ids.map((id) => ({ id }));

  // Opción 2: Desde una API
  const response = await fetch("https://api.example.com/items");
  const items = await response.json();
  return items.map((item) => ({ id: item.id.toString() }));

  // Opción 3: Generación programática
  return Array.from({ length: 100 }, (_, i) => ({
    id: (i + 1).toString(),
  }));
}

// Componente de la página
export default async function Page({ params }: { params: { id: string } }) {
  const data = await fetchData(params.id);
  return <div>{/* Tu contenido */}</div>;
}
```

### 2. Metadata Dinámica

```typescript
export async function generateMetadata({ params }) {
  const data = await fetchData(params.id);

  return {
    title: `${data.name} - Mi Sitio`,
    description: data.description,
    openGraph: {
      images: [data.image],
    },
  };
}
```

---

## 📊 Símbolos en el Build

Cuando ejecutas `npm run build`, verás símbolos que indican el tipo de renderizado:

```bash
Route (app)                          Size     First Load JS
┌ ○ /                               380 B          80.9 kB
├ ● /pokemon/[id]                   390 B          87.9 kB
│   ├ /pokemon/1
│   ├ /pokemon/2
│   └ [+48 more paths]
├ λ /api/data                       0 B                0 B
└ ƒ /dashboard                      1.2 kB         82.1 kB
```

### Leyenda:

| Símbolo | Significado | Descripción                                  |
| ------- | ----------- | -------------------------------------------- |
| **○**   | Static      | Página estática sin parámetros dinámicos     |
| **●**   | SSG         | Página con `generateStaticParams()`          |
| **λ**   | Server      | Renderizado del lado del servidor (dinámico) |
| **ƒ**   | Dynamic     | Página dinámica (usa cookies, headers, etc.) |

---

## 🔄 ISR - Incremental Static Regeneration

ISR combina lo mejor de SSG con la capacidad de actualizar contenido sin hacer rebuild.

```typescript
async function getData(id: string) {
  const res = await fetch(`https://api.example.com/data/${id}`, {
    // Opciones de revalidación:

    // ❌ Sin cache (convierte a dinámico)
    // cache: 'no-store',

    // ✅ Cache permanente (SSG puro)
    // cache: 'force-cache',

    // ⭐ ISR: Revalida cada X segundos
    next: { revalidate: 3600 }, // 1 hora
  });

  return res.json();
}
```

### Cómo funciona ISR:

1. **Primera visita**: Sirve el HTML estático generado en build
2. **Después de revalidate tiempo**:
   - Sigue sirviendo la versión "vieja" (instantáneo)
   - En segundo plano, regenera con datos frescos
3. **Segunda visita**: Sirve la versión actualizada

### Tiempos comunes de revalidación:

```typescript
// 1 minuto
next: {
  revalidate: 60;
}

// 1 hora
next: {
  revalidate: 60 * 60;
}

// 1 día
next: {
  revalidate: 60 * 60 * 24;
}

// 1 semana
next: {
  revalidate: 60 * 60 * 24 * 7;
}
```

---

## 🎯 Casos de Uso

### ✅ Perfecto para SSG:

- **Blogs y documentación**: Contenido que cambia ocasionalmente
- **E-commerce**: Páginas de productos (con ISR)
- **Landing pages**: Marketing y páginas corporativas
- **Portfolios**: Sitios personales y profesionales
- **APIs públicas**: Como tu ejemplo de Pokémon

### ❌ NO recomendado para:

- **Dashboards personalizados**: Datos específicos por usuario
- **Contenido en tiempo real**: Chat, livestreaming
- **Autenticación sensible**: Perfiles privados de usuarios
- **Millones de páginas**: Blogs con millones de artículos

---

## 🆚 Comparación: SSG vs SSR vs CSR

| Característica      | SSG                | SSR          | CSR         |
| ------------------- | ------------------ | ------------ | ----------- |
| **Renderizado**     | Build time         | Request time | Browser     |
| **Velocidad**       | ⚡⚡⚡ Instantáneo | ⚡⚡ Rápido  | ⚡ Variable |
| **SEO**             | ✅ Excelente       | ✅ Excelente | ⚠️ Limitado |
| **Costo servidor**  | 💰 Muy bajo        | 💰💰 Medio   | 💰 Bajo     |
| **Datos frescos**   | ⚠️ Solo con ISR    | ✅ Siempre   | ✅ Siempre  |
| **Personalización** | ❌ Limitada        | ✅ Total     | ✅ Total    |

---

## 🛠️ Estrategias Avanzadas

### 1. SSG Híbrido con Fallback

```typescript
// Genera solo las primeras 100 páginas en build
export async function generateStaticParams() {
  const first100 = Array.from({ length: 100 }, (_, i) => ({
    id: (i + 1).toString(),
  }));
  return first100;
}

// Configura el comportamiento para páginas no generadas
export const dynamicParams = true; // true = genera on-demand
// false = 404 si no existe
```

### 2. SSG con múltiples parámetros

```typescript
// app/blog/[category]/[slug]/page.tsx

export async function generateStaticParams() {
  const categories = ["tech", "design", "business"];
  const allPosts = [];

  for (const category of categories) {
    const posts = await getPosts(category);
    allPosts.push(
      ...posts.map((post) => ({
        category,
        slug: post.slug,
      }))
    );
  }

  return allPosts;
}
```

### 3. Revalidación bajo demanda

```typescript
// app/api/revalidate/route.ts
import { revalidatePath } from "next/cache";

export async function POST(request: Request) {
  const { path } = await request.json();

  // Revalida una ruta específica
  revalidatePath(path);

  return Response.json({ revalidated: true });
}
```

---

## 📦 Estructura de Archivos Generados

Después de `npm run build`, Next.js genera:

```
.next/
├── server/
│   └── app/
│       └── pokemon/
│           └── [id]/
│               ├── 1.html      ← HTML pre-renderizado
│               ├── 2.html
│               ├── 3.html
│               └── ...
└── static/
    └── chunks/                  ← JavaScript bundles
```

---

## 🐛 Debugging y Troubleshooting

### Problema: Las páginas no se generan

```typescript
// ❌ Incorrecto: No retorna el formato esperado
export async function generateStaticParams() {
  return ["1", "2", "3"]; // Arrays de strings
}

// ✅ Correcto: Objetos con la estructura { param: value }
export async function generateStaticParams() {
  return [{ id: "1" }, { id: "2" }, { id: "3" }];
}
```

### Problema: Fetch falla en build time

```typescript
// Agrega manejo de errores robusto
export async function generateStaticParams() {
  try {
    const res = await fetch("https://api.example.com/items", {
      // Timeout para evitar builds eternos
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) {
      console.error("API error:", res.status);
      return []; // Retorna array vacío como fallback
    }

    const items = await res.json();
    return items.map((item) => ({ id: item.id.toString() }));
  } catch (error) {
    console.error("Error generating static params:", error);
    return []; // Siempre retorna un array
  }
}
```

### Problema: Build muy lento

```typescript
// Limita el número de páginas generadas
export async function generateStaticParams() {
  // Solo genera las más importantes en build
  return Array.from({ length: 50 }, (_, i) => ({
    id: (i + 1).toString(),
  }));
}

// Habilita generación on-demand para el resto
export const dynamicParams = true;
```

---

## 📚 Recursos Adicionales

- [Next.js Docs - generateStaticParams](https://nextjs.org/docs/app/api-reference/functions/generate-static-params)
- [Next.js Docs - Revalidation](https://nextjs.org/docs/app/building-your-application/data-fetching/fetching-caching-and-revalidating)
- [Vercel - Understanding Incremental Static Regeneration](https://vercel.com/docs/concepts/incremental-static-regeneration)

---

## 💡 Tips y Mejores Prácticas

1. **Genera las páginas más importantes primero**: Usa `dynamicParams = true` para el resto
2. **Usa ISR para contenido semi-dinámico**: Balance perfecto entre velocidad y frescura
3. **Monitorea el tiempo de build**: Demasiadas páginas = builds lentos
4. **Combina estrategias**: SSG para páginas públicas, SSR para privadas
5. **Considera el costo**: SSG reduce significativamente los costos de servidor

---

## ✅ Checklist de Implementación

- [ ] ¿Definiste `generateStaticParams()`?
- [ ] ¿Retornas el formato correcto de objetos?
- [ ] ¿Configuraste `revalidate` si necesitas ISR?
- [ ] ¿Agregaste `generateMetadata()` para SEO?
- [ ] ¿Tienes manejo de errores en los fetches?
- [ ] ¿Definiste `dynamicParams` según tu caso de uso?
- [ ] ¿Verificaste el símbolo ● en el build output?
