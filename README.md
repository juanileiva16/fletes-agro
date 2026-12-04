# Fletes Agro

Nombre de trabajo para una aplicación de coordinación, seguimiento y trazabilidad del transporte agropecuario. El primer caso se va a elegir con un equipo ganadero.

## Estado

Base del repositorio para preparar el primer prototipo. La próxima conversación con quien conoce la operación va a definir qué traslado modelar, qué información hace falta y qué problema vale la pena atacar primero.

| Archivo | Para qué sirve |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Principios de producto, diseño de interfaz, modelado y trabajo con agentes. |
| [docs/descubrimiento.md](docs/descubrimiento.md) | Hipótesis, preguntas abiertas y guía para reconstruir un viaje real. |

## Primer recorrido

1. Reconstruir con el equipo un traslado habitual y uno que se haya complicado.
2. Elegir una decisión concreta que el prototipo pueda mejorar.
3. Diseñar un recorrido corto con datos ficticios que representen esos casos. Validarlo con la persona que toma la decisión.
4. Implementar y probar ese recorrido una vez que se acuerden el flujo y su criterio de aceptación.

## Verificación

La base actual contiene documentación y configuración de Git. Usá `git show --check HEAD` para revisar el commit. Los comandos de ejecución y pruebas se incorporarán al definir la aplicación.
