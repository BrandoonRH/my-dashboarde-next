// 📁 Ubicación: app/api/counter/route.ts
// 
// ═══════════════════════════════════════════════════════════════════════
// 🎯 ¿QUÉ SON LOS ROUTE HANDLERS?
// ═══════════════════════════════════════════════════════════════════════
// 
// Los Route Handlers son el reemplazo de las API Routes en Next.js 13+
// Te permiten crear endpoints de API RESTful que corren en el servidor
// 
// ✨ Ventajas:
// • Se ejecutan completamente en el servidor (nunca en el cliente)
// • Tienen acceso a bases de datos, variables de entorno secretas, etc.
// • Puedes usarlos desde tu frontend Next.js o desde cualquier cliente
// • Soportan todos los métodos HTTP: GET, POST, PUT, PATCH, DELETE, etc.
//
// ═══════════════════════════════════════════════════════════════════════

import { NextResponse } from "next/server";

// ═══════════════════════════════════════════════════════════════════════
// 📌 REGLAS DE NOMENCLATURA
// ═══════════════════════════════════════════════════════════════════════
//
// ✅ El archivo DEBE llamarse: route.ts (o route.js)
// ✅ Debe estar dentro de la carpeta app/
// ✅ La estructura de carpetas define la URL del endpoint
// ✅ No Debe estar un page.tsx o jsx dentro de la carpeta del route.ts

//
// Ejemplos:
// app/api/counter/route.ts        → /api/counter
// app/api/users/route.ts          → /api/users
// app/api/users/[id]/route.ts     → /api/users/123 (ruta dinámica)
// app/api/products/search/route.ts → /api/products/search
//
// ═══════════════════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════════════════
// 🔵 MÉTODO GET
// ═══════════════════════════════════════════════════════════════════════
//
// 📖 Se ejecuta cuando alguien hace una petición GET a /api/counter
//
// 🎯 Características:
// • Debe ser una función async
// • Debe exportarse con "export async function"
// • El nombre de la función DEBE coincidir con el método HTTP (GET, POST, etc.)
// • Recibe el objeto Request con información de la petición
//
export async function GET(request: Request) {
  
  // ───────────────────────────────────────────────────────────────────
  // 📥 EL OBJETO REQUEST
  // ───────────────────────────────────────────────────────────────────
  //
  // Contiene información sobre la petición HTTP:
  //
  // • request.url       → URL completa de la petición
  // • request.method    → Método HTTP (GET, POST, etc.)
  // • request.headers   → Headers de la petición
  // • request.json()    → Body en formato JSON (para POST/PUT)
  //
  // Ejemplos de uso:
  // const url = new URL(request.url);
  // const searchParams = url.searchParams.get('name'); // /api/counter?name=juan
  // const token = request.headers.get('Authorization');
  // ───────────────────────────────────────────────────────────────────

  // ───────────────────────────────────────────────────────────────────
  // 🎨 AQUÍ VA TU LÓGICA
  // ───────────────────────────────────────────────────────────────────
  //
  // Aquí puedes:
  // • Consultar una base de datos
  // • Hacer cálculos
  // • Llamar a APIs externas
  // • Validar autenticación
  // • Procesar datos
  //
  // Por ejemplo:
  // const count = await db.counter.findFirst();
  // const externalData = await fetch('https://api.example.com');
  // ───────────────────────────────────────────────────────────────────

  // ───────────────────────────────────────────────────────────────────
  // 📤 NEXTRESPONSE.JSON()
  // ───────────────────────────────────────────────────────────────────
  //
  // NextResponse es la forma de Next.js para responder peticiones HTTP
  //
  // 🎯 NextResponse.json(data, options)
  //
  // Parámetros:
  // • data: El objeto que quieres enviar (se convierte a JSON automáticamente)
  // • options (opcional): { status, headers, statusText }
  //
  // Ejemplos:
  // return NextResponse.json({ ok: true });
  // return NextResponse.json({ error: 'Not found' }, { status: 404 });
  // return NextResponse.json(data, { 
  //   status: 200,
  //   headers: { 'Cache-Control': 'no-store' }
  // });
  // ───────────────────────────────────────────────────────────────────

  return NextResponse.json({ 
    message: "Counter API is working!", 
    count: 10 
  });
  
  // Esta respuesta se enviará al cliente con:
  // • Status: 200 (por defecto)
  // • Content-Type: application/json (automático)
  // • Body: { "message": "Counter API is working!", "count": 10 }
}

// ═══════════════════════════════════════════════════════════════════════
// 🔶 OTROS MÉTODOS HTTP SOPORTADOS
// ═══════════════════════════════════════════════════════════════════════
//
// Puedes exportar múltiples métodos en el mismo archivo:
//

// 📝 POST - Para crear recursos
export async function POST(request: Request) {
  // Leer el body de la petición
  const body = await request.json();
  
  // Ejemplo: { newCount: 15 }
  const { newCount } = body;
  
  // Aquí guardarías en la base de datos
  // await db.counter.create({ data: { value: newCount } });
  
  return NextResponse.json({ 
    message: "Counter created", 
    count: newCount 
  }, { status: 201 }); // 201 = Created
}

// ✏️ PUT - Para actualizar recursos completos
export async function PUT(request: Request) {
  const body = await request.json();
  
  // await db.counter.update({ where: { id: 1 }, data: body });
  
  return NextResponse.json({ 
    message: "Counter updated", 
    count: body.count 
  });
}

// 🔧 PATCH - Para actualizar recursos parcialmente
export async function PATCH(request: Request) {
  const body = await request.json();
  
  return NextResponse.json({ 
    message: "Counter partially updated",
    count: body.count 
  });
}

// 🗑️ DELETE - Para eliminar recursos
export async function DELETE(request: Request) {
  // await db.counter.delete({ where: { id: 1 } });
  
  return NextResponse.json({ 
    message: "Counter deleted" 
  });
}

// ═══════════════════════════════════════════════════════════════════════
// 🎪 CÓMO CONSUMIR ESTE ENDPOINT DESDE TU FRONTEND
// ═══════════════════════════════════════════════════════════════════════
//
// Opción 1: Con fetch (en un componente de cliente)
// 
// 'use client';
// 
// async function fetchCounter() {
//   const response = await fetch('/api/counter');
//   const data = await response.json();
//   console.log(data.count); // 10
// }
//
// ───────────────────────────────────────────────────────────────────────
//
// Opción 2: Directamente en Server Components
//
// async function CounterPage() {
//   const response = await fetch('http://localhost:3000/api/counter');
//   const data = await response.json();
//   
//   return <div>Count: {data.count}</div>;
// }
//
// ═══════════════════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════════════════
// 💡 TIPS Y BUENAS PRÁCTICAS
// ═══════════════════════════════════════════════════════════════════════
//
// ✅ Usa códigos de estado HTTP apropiados:
//    • 200: OK
//    • 201: Created
//    • 400: Bad Request
//    • 401: Unauthorized
//    • 404: Not Found
//    • 500: Internal Server Error
//
// ✅ Maneja errores con try-catch:
//    try {
//      const data = await fetchData();
//      return NextResponse.json(data);
//    } catch (error) {
//      return NextResponse.json(
//        { error: 'Something went wrong' }, 
//        { status: 500 }
//      );
//    }
//
// ✅ Valida datos de entrada antes de procesarlos
//
// ✅ Usa variables de entorno para información sensible:
//    const apiKey = process.env.API_KEY;
//
// ✅ Puedes usar middleware para autenticación compartida
//
// ✅ Los Route Handlers pueden usar caché y revalidación como:
//    export const revalidate = 3600; // Revalidar cada hora
//    export const dynamic = 'force-dynamic'; // Sin caché
//
// ═══════════════════════════════════════════════════════════════════════