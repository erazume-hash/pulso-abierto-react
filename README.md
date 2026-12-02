# Pulso Abierto

Aplicación web desarrollada con React, TypeScript y Vite para consultar cotizaciones de criptomonedas, filtrar resultados, visualizar información detallada y administrar una lista de monedas favoritas.

La aplicación permite consultar Bitcoin, Ethereum y Solana mediante la API de CoinGecko.

**Aplicación publicada:** https://pulso-abierto-react-taupe.vercel.app/

**Repositorio GitHub:** https://github.com/erazume-hash/pulso-abierto-react

## Tecnologías utilizadas

- React 19.
- TypeScript 6.
- Vite 8.
- React Router 7 para la navegación.
- Zustand 5 para la gestión del estado global y favoritos.
- Zod 4 para validación de datos.
- CoinGecko API para obtener cotizaciones.
- Vitest 5 para pruebas automatizadas.
- React Testing Library para pruebas de componentes.
- ESLint para análisis estático del código.

## Requisitos

- Node.js 20.19+ o 22.12+.
- npm.

## Instalación y ejecución

Clonar el repositorio:

```bash
git clone https://github.com/erazume-hash/pulso-abierto-react.git
```

Ingresar a la carpeta del proyecto:

```bash
cd pulso-abierto-react
```

Instalar las dependencias:

```bash
npm ci
```

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Abrir en el navegador la URL local que muestra Vite en la terminal.

## Comandos disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run build` | Verifica TypeScript y genera la versión de producción. |
| `npm run preview` | Sirve localmente la versión de producción. |
| `npm run lint` | Ejecuta ESLint. |
| `npm run test` | Ejecuta las pruebas en modo interactivo. |
| `npm run test:run` | Ejecuta las pruebas automatizadas una vez. |

## Pruebas

Para ejecutar todas las pruebas automatizadas:

```bash
npm run test:run
```

Las pruebas utilizan Vitest y React Testing Library para verificar servicios, componentes y páginas de la aplicación.

## Generar y probar la versión de producción

Ejecutar:

```bash
npm run build
```

Luego:

```bash
npm run preview
```

Vite mostrará una dirección local para comprobar la versión generada.

## Funcionalidades principales

- Consulta de cotizaciones de criptomonedas.
- Visualización de Bitcoin, Ethereum y Solana.
- Filtrado y navegación por el listado.
- Visualización del detalle de cada criptomoneda.
- Administración de favoritos.
- Persistencia de favoritos mediante localStorage.
- Manejo de estados de carga y error.
- Navegación mediante React Router.
- Formulario controlado y validación.
- Interfaz adaptable a dispositivos móviles y escritorio.

## Mejora de mantenibilidad

Durante la revisión final se identificó una duplicación en la lógica de formato de precios, presente en los componentes `CryptoCard.tsx` y `CryptoDetailPage.tsx`.

Para mejorar la mantenibilidad, se creó una función reutilizable:

`src/utils/formatCurrency.ts`

Esta función centraliza el formato monetario mediante `Intl.NumberFormat`, evitando repetir lógica en distintos componentes y facilitando futuros cambios.

Luego de la modificación se verificó que no hubiera errores de TypeScript. También se realizaron las verificaciones de compilación y pruebas automatizadas para comprobar que la funcionalidad original se conservara.

## Despliegue

La aplicación se encuentra publicada en Vercel:

https://pulso-abierto-react-taupe.vercel.app/

El proyecto utiliza la integración con GitHub para mantener el despliegue actualizado a partir de los cambios enviados al repositorio.

## Variables de entorno

La configuración actual del proyecto no requiere variables de entorno para su ejecución.

## Verificación final

- [x] Pruebas automatizadas ejecutadas correctamente.
- [x] Build productivo generado correctamente.
- [x] Lint ejecutado correctamente.
- [x] Preview de producción comprobado.
- [x] Despliegue realizado en Vercel.
- [x] URL pública verificada.
- Fecha de verificación: 02/12/2026.