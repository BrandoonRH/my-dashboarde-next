# route.js

Los Route Handlers te permiten crear manejadores de solicitudes personalizados para una ruta determinada utilizando las APIs Web de [Request](https://developer.mozilla.org/docs/Web/API/Request) y [Response](https://developer.mozilla.org/docs/Web/API/Response).

```typescript
// route.ts
export async function GET() {
  return Response.json({ message: 'Hello World' })
}
```

## Referencia

### Métodos HTTP

Un archivo **route** te permite crear manejadores de solicitudes personalizados para una ruta determinada. Se admiten los siguientes [métodos HTTP](https://developer.mozilla.org/docs/Web/HTTP/Methods): `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD` y `OPTIONS`.

```typescript
// route.ts
export async function GET(request: Request) {}
 
export async function HEAD(request: Request) {}
 
export async function POST(request: Request) {}
 
export async function PUT(request: Request) {}
 
export async function DELETE(request: Request) {}
 
export async function PATCH(request: Request) {}
 
// Si `OPTIONS` no está definido, Next.js implementará automáticamente `OPTIONS` 
// y establecerá el encabezado Response `Allow` apropiado dependiendo de los 
// otros métodos definidos en el Route Handler.
export async function OPTIONS(request: Request) {}
```

### Parámetros

#### `request` (opcional)

El objeto `request` es un objeto [NextRequest](/docs/app/api-reference/functions/next-request), que es una extensión de la API Web [Request](https://developer.mozilla.org/docs/Web/API/Request). `NextRequest` te da mayor control sobre la solicitud entrante, incluyendo acceso fácil a `cookies` y un objeto URL extendido y analizado `nextUrl`.

```typescript
// route.ts
import type { NextRequest } from 'next/server'
 
export async function GET(request: NextRequest) {
  const url = request.nextUrl
}
```

#### `context` (opcional)

* **`params`**: una promesa que se resuelve en un objeto que contiene los [parámetros de ruta dinámica](/docs/app/api-reference/file-conventions/dynamic-routes) para la ruta actual.

```typescript
// app/dashboard/[team]/route.ts
export async function GET(
  request: Request,
  { params }: { params: Promise<{ team: string }> }
) {
  const { team } = await params
}
```

| Ejemplo | URL | `params` |
| --- | --- | --- |
| `app/dashboard/[team]/route.js` | `/dashboard/1` | `Promise<{ team: '1' }>` |
| `app/shop/[tag]/[item]/route.js` | `/shop/1/2` | `Promise<{ tag: '1', item: '2' }>` |
| `app/blog/[...slug]/route.js` | `/blog/1/2` | `Promise<{ slug: ['1', '2'] }>` |

### Helper de Contexto de Ruta

Puedes tipar el contexto del Route Handler usando `RouteContext` para obtener `params` fuertemente tipados desde un literal de ruta. `RouteContext` es un helper disponible globalmente.

```typescript
// app/users/[id]/route.ts
import type { NextRequest } from 'next/server'
 
export async function GET(_req: NextRequest, ctx: RouteContext<'/users/[id]'>) {
  const { id } = await ctx.params
  return Response.json({ id })
}
```

> **Bueno saber**
>
> * Los tipos se generan durante `next dev`, `next build` o `next typegen`.
> * Después de la generación de tipos, el helper `RouteContext` está disponible globalmente. No necesita ser importado.

## Ejemplos

### Cookies

Puedes leer o establecer cookies con [`cookies`](/docs/app/api-reference/functions/cookies) desde `next/headers`.

```typescript
// route.ts
import { cookies } from 'next/headers'
 
export async function GET(request: NextRequest) {
  const cookieStore = await cookies()
 
  const a = cookieStore.get('a')
  const b = cookieStore.set('b', '1')
  const c = cookieStore.delete('c')
}
```

Alternativamente, puedes devolver una nueva `Response` usando el encabezado [`Set-Cookie`](https://developer.mozilla.org/docs/Web/HTTP/Headers/Set-Cookie).

```typescript
// app/api/route.ts
import { cookies } from 'next/headers'
 
export async function GET(request: Request) {
  const cookieStore = await cookies()
  const token = cookieStore.get('token')
 
  return new Response('Hello, Next.js!', {
    status: 200,
    headers: { 'Set-Cookie': `token=${token.value}` },
  })
}
```

También puedes usar las APIs Web subyacentes para leer cookies de la solicitud ([`NextRequest`](/docs/app/api-reference/functions/next-request)):

```typescript
// app/api/route.ts
import { type NextRequest } from 'next/server'
 
export async function GET(request: NextRequest) {
  const token = request.cookies.get('token')
}
```

### Headers

Puedes leer headers con [`headers`](/docs/app/api-reference/functions/headers) desde `next/headers`.

```typescript
// route.ts
import { headers } from 'next/headers'
import type { NextRequest } from 'next/server'
 
export async function GET(request: NextRequest) {
  const headersList = await headers()
  const referer = headersList.get('referer')
}
```

Esta instancia de `headers` es de solo lectura. Para establecer headers, necesitas devolver una nueva `Response` con nuevos `headers`.

```typescript
// app/api/route.ts
import { headers } from 'next/headers'
 
export async function GET(request: Request) {
  const headersList = await headers()
  const referer = headersList.get('referer')
 
  return new Response('Hello, Next.js!', {
    status: 200,
    headers: { referer: referer },
  })
}
```

También puedes usar las APIs Web subyacentes para leer headers de la solicitud ([`NextRequest`](/docs/app/api-reference/functions/next-request)):

```typescript
// app/api/route.ts
import { type NextRequest } from 'next/server'
 
export async function GET(request: NextRequest) {
  const requestHeaders = new Headers(request.headers)
}
```

### Revalidar Datos en Caché

Puedes [revalidar datos en caché](/docs/app/guides/incremental-static-regeneration) usando la opción de configuración de segmento de ruta `revalidate`.

```typescript
// app/posts/route.ts
export const revalidate = 60
 
export async function GET() {
  const data = await fetch('https://api.vercel.app/blog')
  const posts = await data.json()
 
  return Response.json(posts)
}
```

### Redirecciones

```typescript
// app/api/route.ts
import { redirect } from 'next/navigation'
 
export async function GET(request: Request) {
  redirect('https://nextjs.org/')
}
```

### Segmentos de Ruta Dinámicos

Los Route Handlers pueden usar [Segmentos Dinámicos](/docs/app/api-reference/file-conventions/dynamic-routes) para crear manejadores de solicitudes a partir de datos dinámicos.

```typescript
// app/items/[slug]/route.ts
export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params // 'a', 'b', o 'c'
}
```

| Ruta | URL de Ejemplo | `params` |
| --- | --- | --- |
| `app/items/[slug]/route.js` | `/items/a` | `Promise<{ slug: 'a' }>` |
| `app/items/[slug]/route.js` | `/items/b` | `Promise<{ slug: 'b' }>` |
| `app/items/[slug]/route.js` | `/items/c` | `Promise<{ slug: 'c' }>` |

#### Generación Estática con `generateStaticParams`

Puedes usar [`generateStaticParams`](/docs/app/api-reference/functions/generate-static-params) con Route Handlers dinámicos para generar estáticamente respuestas en tiempo de compilación para parámetros especificados, mientras manejas otros parámetros dinámicamente en tiempo de solicitud.

Cuando uses [Cache Components](/docs/app/getting-started/cache-components), puedes combinar `generateStaticParams` con `use cache` para habilitar el caché de datos tanto para parámetros pre-renderizados como en tiempo de ejecución.

Consulta la documentación de [generateStaticParams con Route Handlers](/docs/app/api-reference/functions/generate-static-params#with-route-handlers) para ejemplos y detalles.

### Parámetros de Consulta de URL

El objeto de solicitud pasado al Route Handler es una instancia de `NextRequest`, que incluye [algunos métodos de conveniencia adicionales](/docs/app/api-reference/functions/next-request#nexturl), como aquellos para manejar más fácilmente los parámetros de consulta.

```typescript
// app/api/search/route.ts
import { type NextRequest } from 'next/server'
 
export function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get('query')
  // query es "hello" para /api/search?query=hello
}
```

### Streaming

El streaming se usa comúnmente en combinación con Modelos de Lenguaje Grande (LLMs), como OpenAI, para contenido generado por IA. Aprende más sobre el [AI SDK](https://sdk.vercel.ai/docs/introduction).

```typescript
// app/api/chat/route.ts
import { openai } from '@ai-sdk/openai'
import { StreamingTextResponse, streamText } from 'ai'
 
export async function POST(req: Request) {
  const { messages } = await req.json()
  const result = await streamText({
    model: openai('gpt-4-turbo'),
    messages,
  })
 
  return new StreamingTextResponse(result.toAIStream())
}
```

Estas abstracciones usan las APIs Web para crear un stream. También puedes usar las APIs Web subyacentes directamente.

```typescript
// app/api/route.ts
// https://developer.mozilla.org/docs/Web/API/ReadableStream#convert_async_iterator_to_stream
function iteratorToStream(iterator: any) {
  return new ReadableStream({
    async pull(controller) {
      const { value, done } = await iterator.next()
 
      if (done) {
        controller.close()
      } else {
        controller.enqueue(value)
      }
    },
  })
}
 
function sleep(time: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, time)
  })
}
 
const encoder = new TextEncoder()
 
async function* makeIterator() {
  yield encoder.encode('<p>One</p>')
  await sleep(200)
  yield encoder.encode('<p>Two</p>')
  await sleep(200)
  yield encoder.encode('<p>Three</p>')
}
 
export async function GET() {
  const iterator = makeIterator()
  const stream = iteratorToStream(iterator)
 
  return new Response(stream)
}
```

### Cuerpo de la Solicitud

Puedes leer el cuerpo de la `Request` usando los métodos estándar de la API Web:

```typescript
// app/items/route.ts
export async function POST(request: Request) {
  const res = await request.json()
  return Response.json({ res })
}
```

### Cuerpo de la Solicitud FormData

Puedes leer el `FormData` usando la función `request.formData()`:

```typescript
// app/items/route.ts
export async function POST(request: Request) {
  const formData = await request.formData()
  const name = formData.get('name')
  const email = formData.get('email')
  return Response.json({ name, email })
}
```

Dado que los datos de `formData` son todos strings, es posible que desees usar [`zod-form-data`](https://www.npmjs.com/zod-form-data) para validar la solicitud y recuperar datos en el formato que prefieras (por ejemplo, `number`).

### CORS

Puedes establecer encabezados CORS para un Route Handler específico usando los métodos estándar de la API Web:

```typescript
// app/api/route.ts
export async function GET(request: Request) {
  return new Response('Hello, Next.js!', {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  })
}
```

> **Bueno saber**:
>
> * Para agregar encabezados CORS a múltiples Route Handlers, puedes usar [Proxy](/docs/app/api-reference/file-conventions/proxy#cors) o el [archivo `next.config.js`](/docs/app/api-reference/config/next-config-js/headers#cors).

### Webhooks

Puedes usar un Route Handler para recibir webhooks de servicios de terceros:

```typescript
// app/api/route.ts
export async function POST(request: Request) {
  try {
    const text = await request.text()
    // Procesar el payload del webhook
  } catch (error) {
    return new Response(`Webhook error: ${error.message}`, {
      status: 400,
    })
  }
 
  return new Response('Success!', {
    status: 200,
  })
}
```

Notablemente, a diferencia de las API Routes con el Pages Router, no necesitas usar `bodyParser` para usar ninguna configuración adicional.

### Respuestas No-UI

Puedes usar Route Handlers para devolver contenido que no sea UI. Ten en cuenta que [`sitemap.xml`](/docs/app/api-reference/file-conventions/metadata/sitemap#generating-a-sitemap-using-code-js-ts), [`robots.txt`](/docs/app/api-reference/file-conventions/metadata/robots#generate-a-robots-file), [`app icons`](/docs/app/api-reference/file-conventions/metadata/app-icons#generate-icons-using-code-js-ts-tsx), e [imágenes open graph](/docs/app/api-reference/file-conventions/metadata/opengraph-image) tienen soporte integrado.

```typescript
// app/rss.xml/route.ts
export async function GET() {
  return new Response(
    `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
 
<channel>
  <title>Next.js Documentation</title>
  <link>https://nextjs.org/docs</link>
  <description>The React Framework for the Web</description>
</channel>
 
</rss>`,
    {
      headers: {
        'Content-Type': 'text/xml',
      },
    }
  )
}
```

### Opciones de Configuración de Segmento

Los Route Handlers usan la misma [configuración de segmento de ruta](/docs/app/api-reference/file-conventions/route-segment-config) que las páginas y layouts.

```typescript
// app/items/route.ts
export const dynamic = 'auto'
export const dynamicParams = true
export const revalidate = false
export const fetchCache = 'auto'
export const runtime = 'nodejs'
export const preferredRegion = 'auto'
```

Consulta la [referencia de API](/docs/app/api-reference/file-conventions/route-segment-config) para más detalles.

## Historial de Versiones

| Versión | Cambios |
| --- | --- |
| `v15.0.0-RC` | `context.params` ahora es una promesa. Hay un [codemod](/docs/app/guides/upgrading/codemods#150) disponible |
| `v15.0.0-RC` | El caché predeterminado para los manejadores `GET` se cambió de estático a dinámico |
| `v13.2.0` | Se introducen los Route Handlers. |
