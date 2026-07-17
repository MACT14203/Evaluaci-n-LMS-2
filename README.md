# Evaluación Tecnológica de la Prueba Piloto — TalentLMS

Aplicación web responsiva para registrar el tiempo real que una persona dedica a completar un curso y su examen en TalentLMS, y luego completar una evaluación tecnológica simplificada de 20 preguntas.

## Flujo del participante

1. Abrir **Cronómetro del curso**.
2. Seleccionar **Comenzar curso**.
3. Escribir nombre y apellidos.
4. Comenzar inmediatamente el curso en TalentLMS.
5. Usar **Registrar pausa** para baño, merienda, llamada, interrupción de trabajo o cuando se aleje del equipo.
6. Usar **Reanudar curso** al regresar.
7. Después de completar el curso y su examen, seleccionar **Curso y examen finalizados**.
8. Confirmar que realmente terminó.
9. La aplicación abre automáticamente la evaluación tecnológica.

El nombre, la fecha, la hora inicial, la hora final, el tiempo activo, el tiempo en pausa y la cantidad/detalle de pausas se transfieren automáticamente al formulario.

## Evaluación de 20 preguntas

La evaluación se divide en siete temas:

1. Información del participante.
2. Equipo y conexión utilizada.
3. Registro de duración.
4. Facilidad de uso de la plataforma.
5. Calidad de la presentación.
6. Videos y narraciones.
7. Funcionamiento técnico.

Las preguntas de escala usan **0 a 5** y ofrecen **No aplica**. Las respuestas “No aplica” no se incluyen en los cálculos de promedios.

## Cronómetro

El cronómetro registra:

- Nombre del participante.
- Hora de inicio y final.
- Tiempo activo.
- Tiempo total pausado.
- Cantidad de pausas.
- Inicio, final y duración de cada pausa.

El botón **Reiniciar** utiliza dos confirmaciones. La segunda advierte que se eliminará permanentemente toda la información de tiempo de la sesión.

## Guardado y protección de datos

La aplicación conserva copias en:

- `localStorage` principal.
- `localStorage` de respaldo.
- IndexedDB.

También guarda automáticamente mientras se completa la evaluación y permite descargar cada respuesta en PDF, CSV y JSON.

> Una aplicación alojada solamente en GitHub Pages no puede centralizar por sí sola respuestas de diferentes equipos. Para eso se incluye una integración opcional con Google Sheets.

## Panel administrativo

PIN inicial: **1234**

El panel permite:

- Importar uno o varios archivos JSON.
- Descargar todos los datos en JSON o CSV.
- Descargar un resumen general en PDF.
- Descargar promedios por pregunta en PDF o CSV.
- Ver promedios por sección.
- Excluir automáticamente “No aplica” de los promedios.
- Ver comentarios escritos sobre dificultades y recomendaciones.
- Descargar reportes individuales en PDF, CSV o JSON.

El PIN puede modificarse en `config.js`.

## Publicar en GitHub Pages

1. Descomprime el ZIP.
2. Crea un repositorio en GitHub.
3. Sube **todos los archivos y carpetas internos**. `index.html` debe quedar en la raíz.
4. Abre **Settings → Pages**.
5. En **Build and deployment**, selecciona:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/ (root)`
6. Guarda y abre la dirección publicada.

## Conectar Google Sheets — opcional

1. Crea una hoja de cálculo en Google Sheets.
2. Abre **Extensiones → Apps Script**.
3. Copia el contenido de `google-apps-script.gs`.
4. Implementa como aplicación web:
   - Ejecutar como: tú.
   - Acceso: cualquier persona con el enlace.
5. Copia la URL terminada en `/exec`.
6. Pégala en `DATA_ENDPOINT` dentro de `config.js`.
7. Publica nuevamente los archivos.

## Archivos principales

- `index.html`: estructura de la aplicación.
- `styles.css`: diseño responsivo.
- `app.js`: cronómetro, evaluación, guardado y reportes.
- `data.js`: las siete secciones y las 20 preguntas.
- `config.js`: PIN y conexión opcional.
- `google-apps-script.gs`: backend opcional para Google Sheets.
- `manifest.webmanifest` y `service-worker.js`: instalación y funcionamiento PWA.
- `PREVIEW.html`: versión de un solo archivo para revisar localmente.
