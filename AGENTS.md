# Instrucciones para el agente

## Propósito y contexto

Construimos software para coordinar, seguir y registrar los viajes del transporte agropecuario. El primer piloto se enfoca en un tipo de traslado de hacienda. El prototipo explora un traslado campo a campo, pendiente de validar con el equipo. La propuesta contempla reutilizar la coordinación de viajes para granos cuando haya un caso validado.

Leé [README.md](README.md) para ubicarte y [docs/descubrimiento.md](docs/descubrimiento.md) para entender qué sabemos, qué estamos suponiendo y cuál es el próximo paso. Si el equipo confirma una regla en conversación, registrá el acuerdo en el repositorio para que otro agente pueda retomarlo.

## Diseño del producto

- Diseñá para que sea fácil saber qué hay que coordinar hoy, qué viaje requiere atención y quién puede actuar. Mostrá primero estado, último aviso y próxima acción.
- Priorizá una vista que pueda usarse desde el celular. Usá acciones claras como «Confirmar salida», «Avisar demora» y «Confirmar recepción». Mostrá el estado con texto además del color, mantené buen contraste y permití navegar con teclado.
- Diferenciá horarios previstos, estimados y confirmados. Si falta información, mostralo. Una estimación o una actualización pendiente de sincronizar debe verse como tal.
- Usá el teléfono existente en el piloto y validá quién puede informar cada hito. Diseñá un camino usable con pocos pasos y una alternativa cuando el encargado deba registrar un aviso recibido por otro medio.
- Toda sugerencia de reprogramación debe indicar qué viaje se ve afectado, por qué y qué opciones válidas hay. El encargado confirma el cambio. Definí el objetivo de optimización con el equipo, por ejemplo reducir esperas o evitar superposiciones.

## Modelo y arquitectura

- Usá el vocabulario de la operación. Partí de conceptos como viaje, vehículo, chofer, origen, destino e hito. Validá sus relaciones antes de definir tablas. Confirmá si un viaje puede tener varias cargas, documentos o paradas.
- Mantené las reglas propias de la carga cerca de su contexto. En hacienda podrían registrarse cabezas, tropa y referencia al DT-e. En granos podrían incorporarse producto, kilos, cupo y referencia a la Carta de Porte. Extraé lo común a partir de casos concretos.
- Cuando implementes trazabilidad, distinguí el estado visible del historial. Conservá quién informó cada hecho, a qué hora ocurrió y cuándo lo recibió el sistema. Registrá correcciones como cambios con autor y fecha. Una referencia documental en la app sirve para vincular el viaje con el documento que usa el equipo.
- Empezá con una aplicación modular y un recorrido pequeño de punta a punta. Poné las reglas de negocio fuera de los componentes visuales cuando aparezcan. Elegí la persistencia, integraciones y dependencias según lo que necesite el flujo.
- Cuando haya escrituras concurrentes o reintentos, protegé la consistencia en el servidor. Si se confirma la regla de que un camión no puede cubrir dos viajes superpuestos, validala también al guardar. Si una confirmación se reenvía tras recuperar señal, debe quedar un solo registro.
- Usá datos ficticios para prototipos, pruebas y capturas. En una implementación con datos reales, aplicá permisos por rol del lado del servidor y limitá la exposición de ubicaciones y documentos.

## Trabajo con el agente

1. Identificá el caso a resolver, la persona que lo usa y un resultado observable. Explicitá las suposiciones que afecten el comportamiento.
2. Para cambios chicos alcanza una descripción breve y un criterio de aceptación. Si varias reglas o actores cambian a la vez, usá el flujo de especificación de Gentle AI si está disponible y guardá en Git las decisiones que otro agente deba conocer.
3. Implementá el cambio más pequeño que complete el recorrido. Reutilizá lo que ya exista, evitá refactors ajenos al objetivo y preferí nombres del dominio a abreviaturas.
4. Verificá el escenario principal y, cuando corresponda, el error más probable. Para reglas de negocio críticas, agregá una prueba automatizada con datos ficticios. Mantené los comandos del README alineados con el proyecto.
5. Al cerrar, indicá qué cambió, cómo se verificó y qué depende de validación con el equipo. Si se pide un commit, mantenelo pequeño y describí el resultado del cambio.

## Verificación de cambios con o sin Gentle AI

- Antes de editar, leé [la decisión de arquitectura](ARCHITECTURE.md) y revisá el estado de Git. Separá lo observado en el campo, el supuesto de la demo y la decisión técnica. Si falta una respuesta, registrá la pregunta en descubrimiento y acotá el cambio.
- Para una regla nueva, escribí un ejemplo con situación inicial, acción y resultado observable. Agregá una prueba que falle por el motivo esperado, implementá lo mínimo y volvé a ejecutarla. Si tocás trazabilidad, probá también reenvíos o avisos tardíos.
- Desde un checkout limpio usá Node.js 24 y `npm ci`. Corré `npm run check`, `npm run demo` y `git diff --check`. Revisá también `git diff --cached` antes de confirmar. Informá cualquier comprobación que no se pudo ejecutar.
- Usá exclusivamente datos ficticios en código, ejemplos, prompts y pruebas. Excluí fotos de documentos, códigos de cierre, identificadores reales, credenciales y coordenadas de establecimientos.
- Si cambia un límite del sistema, documentá la razón y cuándo conviene revisarlo. Al entregar, vinculá el caso con su prueba, indicá el resultado y dejá escrita la próxima pregunta de campo.
