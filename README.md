# Fletes Agro

Seguimiento y trazabilidad del transporte agropecuario. El piloto usa un traslado ficticio de hacienda entre dos campos para responder tres preguntas del tablero.

- ¿Hasta dónde sabemos que llegó el viaje?
- ¿Quién dio el último aviso y cuánto tardó en registrarse?
- ¿Coinciden los conteos de origen y destino?

## Probar el piloto

Con Node.js 24 y npm, desde la raíz del repositorio, ejecutá lo siguiente.

```sh
npm ci
npm run check
npm run demo
```

La demo corre en la terminal, en memoria y con datos ficticios. El comando de verificación comprueba los tipos con TypeScript y ejecuta las pruebas. También podés correr `npm run typecheck` o `npm test` por separado.

| Cargadas | Recibidas | Estado físico | Comparación |
| ---: | ---: | --- | --- |
| 70 | 70 | Recibido | Coincide |
| 70 | 69 | Recibido | Revisar diferencia de −1 |
| 70 | Sin aviso | Según los hitos informados | Pendiente |

Los números pertenecen a la demo. El cálculo usa las cantidades informadas en cada viaje. Registrar la recepción en la demo no cierra el DT-e en SIGSA.

El flujo de [verificación](.github/workflows/verificar.yml) repite los controles y la demo en cada pull request y al subir cambios a `main`.

## Para retomar el proyecto

1. Revisá [lo observado y las preguntas pendientes](docs/descubrimiento.md) antes de convertir una pantalla en una regla.
2. Leé [la decisión de arquitectura](ARCHITECTURE.md) y [las instrucciones de trabajo](AGENTS.md).
3. Probá los dos resultados de la demo con quien coordina el viaje. Preguntale qué hizo la última vez que los conteos difirieron, a quién avisó y dónde quedó registrada la solución.

El prototipo visual sigue en Figma. Esta base todavía carece de interfaz, servidor, cuentas y almacenamiento permanente.
