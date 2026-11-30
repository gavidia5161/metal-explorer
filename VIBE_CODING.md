# Bitácora de Vibe Coding

## Proyecto

**Metal Explorer** es una guía en español para descubrir seis subgéneros de metal y álbumes representativos. Se desarrolló con Next.js 16, App Router y TypeScript. El objetivo fue crear una aplicación que funcionara como catálogo y permitiera explorar más álbumes mediante una API.

## 1. Concepción y elección técnica

Partí de la idea de hacer un catálogo musical centrado en subgéneros de metal, con páginas de descripción, álbumes recomendados, búsqueda y favoritos. Para simplificar la configuración, se decidió usar la API de búsqueda de Apple, que no requiere una clave. Los textos de los subgéneros y la selección inicial de álbumes quedaron definidos dentro del proyecto.

**Prompt inicial — resumen, no transcripción literal:**

> Crear una aplicación llamada Metal Explorer con Next.js 16, App Router y TypeScript. Debe servir como guía para conocer subgéneros de metal y álbumes recomendados, incluir búsqueda y favoritos, tener varias rutas, diseño responsive y estados de carga y error. Generar la estructura y los componentes necesarios y explicar cómo ejecutarla.

## 2. Generación inicial e iteración de portadas

Claude generó una primera versión completa del proyecto. Al probarla localmente, noté que algunas portadas —incluidas las de *Master of Puppets*, *Reign in Blood* y *A Blaze in the Northern Sky*— no aparecían. Las búsquedas de Apple podían devolver resultados homónimos o no incluir el álbum esperado entre los primeros resultados.

**Consulta a la IA — resumen:**

> Revisar por qué algunas portadas faltan aunque los álbumes sí existen en Apple Music. Proponer una forma de resolverlas y mostrar los errores para poder identificar qué ocurre.

La solución fue agregar el script `npm run covers`: consulta la discografía usando el ID del artista, guarda las portadas y enlaces encontrados en `src/data/covers.json` y reduce las llamadas durante el uso normal. Ejecuté el script desde la carpeta correcta del proyecto y comprobé en el navegador que las portadas faltantes ya aparecían.

## 3. Corrección de calidad y validación

Al ejecutar las comprobaciones en mi computadora, `npm run typecheck` pasó, pero `npm run lint` señaló una actualización de estado dentro de un efecto en `FavoritesProvider`. También apareció un aviso de Next.js porque detectaba un `package-lock.json` fuera de la carpeta del proyecto.

**Consulta a la IA — resumen:**

> Corregir el error de lint sin desactivar la regla. Revisar también el aviso de Next.js sobre la raíz del proyecto y explicar qué archivos debo reemplazar y cómo comprobar el cambio.

Se actualizó `FavoritesProvider` para sincronizar favoritos con `localStorage` usando `useSyncExternalStore`, y se fijó la raíz de Turbopack en `next.config.ts`. Después ejecuté de nuevo los comandos: `npm run lint`, `npm run typecheck` y `npm run build`; los tres finalizaron sin errores.

También probé las rutas, búsqueda, favoritos y diseño móvil. En `/explorar` forcé un fallo sin conexión, confirmé el mensaje de error y usé «Intentar de nuevo» al volver a estar en línea. La búsqueda mostró resultados y el mensaje de estado vacío cuando no había coincidencias.

## 4. Publicación

Subí el proyecto a GitHub y lo conecté con Vercel. El despliegue quedó marcado como **Ready**. Comprobé la página de inicio, la ruta `/explorar` y una búsqueda de Metallica en producción. Al final, agregué la URL pública al README.

- **Repositorio:** https://github.com/gavidia5161/metal-explorer
- **Aplicación publicada:** https://metal-explorer-hazel.vercel.app/

## 5. Reflexión

La IA aceleró la creación de la estructura y los componentes, pero las pruebas reales fueron necesarias para encontrar problemas que no se habían confirmado al generar el proyecto. La iteración más importante fue la de las portadas: comparé el resultado con Apple Music, compartí lo observado con la IA, apliqué la solución y volví a probar. También verifiqué lint, tipos y compilación antes de publicar.

## Evidencias del proceso con Claude

Estas capturas documentan el encargo inicial, las decisiones del proyecto, la generación y las consultas para resolver el problema de las portadas. Los prompts escritos arriba son resúmenes del proceso, no transcripciones exactas.

![Claude: requisito inicial y propuesta](Evidencias/Claude%201.jpeg)

![Claude: generación e iteración del proyecto](Evidencias/Claude%202.jpeg)

![Claude: revisión del desafío de las portadas](Evidencias/Claude%203.jpeg)

![Claude: solución y siguientes pasos](Evidencias/Claude%204.jpeg)

## Evidencias de la aplicación funcionando

Las siguientes capturas muestran pantallas de Metal Explorer ya ejecutándose.

![Metal Explorer: pantalla 1](Evidencias/metal-explorer1.jpeg)

![Metal Explorer: pantalla 2](Evidencias/metal-explorer2.jpeg)

![Metal Explorer: pantalla 3](Evidencias/metal-explorer3.jpeg)
