# Arquitectura del piloto

## ADR 001 · Una aplicación modular centrada en viajes

**Decisión adoptada para el piloto.** Mantener un solo proyecto de TypeScript y separar las reglas del medio que recibe y muestra los avisos. Empezamos con un módulo, `src/viajes`. Hoy se ejecuta en un proceso local. El límite de la futura aplicación es el viaje identificado por la operación.

El prototipo de campo a campo permite ejercitar carga, salida, llegada y recepción. Todavía ignoramos quién informa cada hecho en la práctica, cómo corrige errores y cuántas cargas o paradas hay en un viaje. Fijar tablas, permisos o endpoints ahora obligaría a rehacer esas decisiones después de las entrevistas.

## Recorrido de los datos

```mermaid
flowchart TD
  D["Demo de consola"] --> R["Registrar aviso"]
  R --> H["Historial de un viaje en memoria"]
  H --> T["Resumir viaje"]
  T --> E["Estado físico y último aviso"]
  T --> C["Comparación de cabezas"]
```

| Pieza | Responsabilidad | Límite |
| --- | --- | --- |
| `historial.ts` | Identificar el viaje y agregar avisos con autor, hora del hecho y hora de registro. | Devuelve un historial nuevo. Desconoce la interfaz y la persistencia. |
| `tablero.ts` | Calcular estado, último aviso y comparación desde el historial. | Solo lee los hechos. La comparación de cabezas es propia de hacienda. |
| `demo.ts` | Crear ejemplos y mostrar los resultados. | Único punto de entrada actual. Los actores y horarios de ejemplo viven acá. |
| `viajes.test.ts` | Ejercitar las funciones públicas con casos de uso y de error. | No depende del texto impreso por la demo. |

La dependencia va desde la consola hacia las funciones del módulo. El dominio se mantiene libre de frameworks, red, base de datos y reloj global. Una pantalla o un controlador podrán reemplazar la consola. Extraer otro módulo cuando haya un segundo caso real con reglas propias.

## Contrato de la prueba

- **Identidad.** El ID interno del viaje es independiente de cualquier referencia documental. La clave de reintento es el par viaje y aviso. Si llega el mismo aviso se conserva la primera hora de registro. Reutilizar el ID con datos distintos produce un conflicto.
- **Tiempo.** Los instantes se expresan en UTC con milisegundos. El historial conserva el orden de incorporación. El último aviso es el último incorporado, aunque el hecho haya ocurrido antes. Una llegada informada tarde puede actualizar esa fila sin hacer retroceder un viaje recibido.
- **Estado físico.** El tablero muestra el hito más avanzado del recorrido del prototipo. Acepta huecos y conserva el historial tal como se informó. Ver “recibido” con una salida ausente no genera una salida ficticia.
- **Conteos.** Se compara lo recibido menos lo cargado. Si falta alguno de los dos conteos la comparación queda pendiente. Cero es un dato explícito. Una diferencia conserva ambos números y señala revisión, sin atribuir una causa ni resolverla automáticamente.
- **Alcance.** El ejemplo admite un aviso por etapa. Otro aviso de la misma etapa con ID diferente se rechaza de forma explícita para evitar sobrescrituras. Es una limitación de la demo. Si existen cargas parciales o correcciones, primero acordar cómo se distinguen y quién las puede informar.
- **Documentación.** El estado documental permanece separado. Ninguna función de este módulo emite, certifica o cierra un DT-e.

## Consecuencias y próximos límites

La memoria simplifica las pruebas y se pierde al salir. Dos procesos podrían aceptar el mismo aviso simultáneamente. Antes de operar con datos reales, el servidor deberá autenticar al actor, autorizar el acceso al viaje, asignar la hora de registro y garantizar en una transacción la unicidad del aviso por viaje. Probar la carrera con dos escrituras y comprobar que queda un solo hecho. Un identificador de informante en la demo carece de valor como credencial.

| Evidencia que falta | Decisión que habilita |
| --- | --- |
| Un viaje con varias cargas, paradas o documentos | Definir a qué tramo o lote pertenece cada conteo y cuándo se pueden comparar. |
| Una rectificación real | Modelar el vínculo con el aviso original y conservar autor, momento y motivo. |
| Quién recibe avisos sin señal y cómo los reenvía | Evaluar una cola local con reintentos y estado de sincronización visible. |
| Quién necesita conocer la ubicación y durante cuánto tiempo | Definir acceso, precisión y retención antes de capturar coordenadas. |
| Una demora que afectó otro retiro | Acordar qué optimizar y medir antes de recomendar reasignaciones. |

**Cuándo revisar esta decisión.** Si hacen falta varios dispositivos compartiendo un viaje, agregar primero un adaptador de entrada y persistencia transaccional en la misma aplicación. Evaluar servicios separados solo ante necesidades demostradas de despliegue o escala independientes.
