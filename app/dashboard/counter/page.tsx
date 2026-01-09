// 🧭 ESTE ES EL PAGE COMPONENT (SERVER COMPONENT POR DEFECTO)
// ------------------------------------------------------------
// En Next.js App Router, los archivos dentro de /app son
// Server Components por default ⚙️
//
// ❗ Problema:
// Cuando mezclaste `metadata` + `useState`, tu componente
// tuvo que convertirse en "client component" porque useState
// SOLO funciona en el cliente.
// Pero la metadata SOLO puede existir en SERVER COMPONENTS.
//
// Resultado: ❌ Conflicto → Error
//
// ✔️ Solución:
// Dejamos este componente como SERVER COMPONENT
// (sin "use client"), mantiene la metadata,
// y delegamos la parte interactiva a un componente cliente.

import ClientInteractiveCounter from "@/app/src/components/ClientInteractiveCounter";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Counter Page",
  description: "A simple counter page",
}

export default function CounterPage() {
  return (
    <ClientInteractiveCounter />

  )
}
