# ⚡ Pokémon Static App - Next.js 13

Este es el **segundo proyecto** realizado para el curso de **Next.js: El framework de React para producción** del profesor **Fernando Herrera**.

El objetivo principal de este proyecto fue explorar las capacidades de **Next.js 13 (App Router)**, enfocándonos en la arquitectura híbrida entre Server y Client Components, así como la integración de un gestor de estado global.

## 🚀 Despliegue (Demo)

[Ver Demo en Vercel](https://tu-url-aqui.vercel.app)

## 📋 Temas Reforzados

Durante el desarrollo de esta aplicación se reforzaron conceptos clave del framework:

- **Next.js 13 App Directory:** Estructura de carpetas y enrutamiento moderno.
- **Renderizado Híbrido:**
  - **Server Components:** Utilizados para la obtención de datos (Data Fetching) desde la API de Pokémon, optimizando el SEO y la carga inicial.
  - **Client Components:** Implementados para la interactividad del usuario (clicks, manejo de estado local y global).
- **Redux Toolkit:** Configuración e implementación para el manejo del estado global (Lista de Favoritos) persistente.
- **LocalStorage Middleware:** Creación de un middleware personalizado para sincronizar el estado de Redux con el almacenamiento local del navegador.
- **Generación Estática (SSG):** Generación de páginas estáticas para los 151 pokémons originales para una velocidad extrema.
- **Imágenes Optimizadas:** Uso del componente `<Image />` de Next.js.

## 🛠️ Tecnologías Usadas

- **Framework:** [Next.js 13](https://nextjs.org/)
- **Librería UI:** React
- **Lenguaje:** TypeScript
- **Estado Global:** [Redux Toolkit](https://redux-toolkit.js.org/) & React-Redux
- **Estilos:** Tailwind CSS
- **API:** [PokéAPI](https://pokeapi.co/)

## ⚙️ Instalación y Uso

Sigue estos pasos para correr el proyecto localmente:

1. **Clonar el repositorio:**

   ```bash
   git clone [https://github.com/tu-usuario/nombre-repo.git](https://github.com/tu-usuario/nombre-repo.git)
