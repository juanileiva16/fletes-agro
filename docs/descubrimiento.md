# Descubrimiento del piloto

## Acuerdos de partida

- El proyecto aborda seguimiento, trazabilidad y optimización del transporte agropecuario.
- El primer piloto se enfoca en hacienda y aprovecha los celulares que el equipo ya usa.
- Granos queda como una evolución posible a partir de necesidades concretas.

## Hipótesis para conversar

Una demora puede complicar otro retiro del mismo camión. Si el encargado recibe a tiempo un aviso que identifica el viaje afectado, podría revisar otro vehículo disponible o coordinar un nuevo horario. También puede aparecer un problema más frecuente en la confirmación de recepción. Elegir el primer flujo según lo que pase en los viajes reales.

## Registro de cada viaje observado

| Qué reconstruir | Qué anotar |
| --- | --- |
| Tipo de traslado y frecuencia | Origen, destino, motivo y cuántas veces se repite. |
| Plan del viaje | Quién lo arma, cómo se asigna el camión, qué horarios y datos se conocen. |
| Avisos y confirmaciones | Qué ocurrió, quién se enteró, cuándo y por qué medio. |
| Si hubo un desvío | Qué decisión tomaron, quién podía tomarla y qué información faltó. |
| Recepción | Quién confirma la entrega, qué datos guarda y dónde quedan. |

## Decisiones abiertas

- Validar con el equipo que el traslado campo a campo sea representativo del piloto y definir quién participará.
- Quién carga el plan digital, quién comunica novedades en tránsito y quién informa el cierre oficial.
- Datos mínimos, documentos de referencia y condiciones para asignar un vehículo.
- Disponibilidad de señal y necesidad de conocer la ubicación entre paradas.
- Demora o error a reducir y forma de medirlo. Si se elige la reprogramación, medir cuánto antes se detectó el conflicto y si dio tiempo para actuar.

## Primer prototipo

Elegir un traslado habitual y dibujar solo el camino necesario para resolver la situación observada. Mostrarlo con un viaje normal y otro con una incidencia.

Un criterio de aceptación posible, si se confirma la hipótesis de demoras, es que el encargado pueda identificar el próximo viaje afectado y registrar su decisión al recibir el aviso. Ajustar este criterio y las pantallas con el equipo.

## Entrevista inicial y ejemplo de DT-e

### Lo observado

- El dueño, encargado o capataz del establecimiento de origen cuenta y carga los animales. La Policía interviene en la certificación del despacho según el procedimiento relatado.
- La gente del establecimiento receptor descarga y cuenta los animales. En un frigorífico, según el relato, un encargado recibe, cuenta y pesa.
- En el modelo de DT-e aportado aparecen datos del movimiento (origen, destino, fecha de carga, vencimiento y motivo), identificación de los establecimientos por RENSPA, especie, categoría y cantidad, un apartado provincial o municipal y espacios para la conformidad del solicitante, transportista y receptor.
- El ejemplo documental parece corresponder a un carnero, mientras que las cantidades comentadas anteriormente para camiones de hacienda se usarán únicamente como referencias para casos ficticios. La especie y la categoría deben poder registrarse.
- El formulario incluye códigos de control y de cierre. El material contiene identificadores reales. Este registro conserva únicamente los nombres de los campos y la estructura del circuito.

### Propuesta para validar

Prototipo inicial con un viaje de un campo a otro, un vehículo y una referencia documental ficticia. El identificador interno del viaje será independiente del número de DT-e.

| Persona | Acción propuesta en la app |
| --- | --- |
| Encargado de origen | Consultar el viaje, revisar la documentación registrada y confirmar las cantidades cargadas. |
| Chofer | Consultar el destino y confirmar salida y llegada. La manera de comunicar demoras durante el trayecto se validará en la entrevista. |
| Encargado de destino | Confirmar la cantidad recibida y registrar una diferencia u observación si existe. |
| Coordinador | Ver el estado del viaje, el historial de confirmaciones, la última actualización y las incidencias. |

La intervención policial se registra como un hito documental informado por el encargado. El procedimiento, quién lo registra y cuándo ocurre quedan por confirmar.

El estado físico del traslado (previsto, cargado, en viaje, arribado, recibido) y la situación documental se registran por separado. La recepción registrada en la aplicación y el cierre oficial del DT-e en SIGSA son hechos distintos. Una discrepancia debe quedar visible hasta que se gestione; la aplicación conserva el conteo original y las correcciones.

### Escenarios de prueba

- Normal: 70 bovinos declarados, 70 cargados y 70 recibidos, con salida y llegada confirmadas.
- Incidencia: 70 bovinos declarados y cargados, 69 recibidos. Mostrar la diferencia de una cabeza y permitir registrar una observación. La recepción queda registrada con una incidencia pendiente de revisión.
- Demora: un chofer informa que llegará tarde. Validar con el equipo si conviene avisar al receptor o analizar el impacto sobre un viaje posterior.

Los números y los establecimientos de la demostración serán ficticios. Los casos ayudan a evaluar si los usuarios entienden las cantidades, el estado, el motivo de una alerta y la próxima acción.

### Estado del prototipo en Figma

El piloto explora un tablero de operaciones, despacho, confirmación de salida y llegada desde el celular, recepción normal o con diferencia, historial y regreso al tablero actualizado. Los dos conteos de recepción (70 y 69) son escenarios seleccionables de demostración.

La sección «Por validar» reúne temas abiertos sobre ubicación y acceso al campo, avisos de demora, asignación y optimización de camiones, certificación policial, cierre en SIGSA y particularidades de otros tipos de traslado. La próxima validación será con el encargado de origen, el chofer y el receptor.

### Próximas entrevistas

- Encargado de origen: ¿cómo recibe el pedido de transporte, quién consigue el camión, cuándo se genera el DT-e y cómo se comunica el resultado de la certificación policial?
- Chofer: ¿qué información necesita para llegar a los campos, qué registra hoy, cuándo puede avisar una novedad y qué hace si falla la conexión o cambia el horario?
- Receptor: ¿cómo se entera de la llegada, cómo confirma el conteo y quién realiza el cierre oficial en SIGSA?
- Todos: reconstruir un viaje con una demora o diferencia, cuánto tiempo llevó resolverla y qué información estaba disponible en ese momento.

### Referencia oficial

El manual de autogestión de SIGSA describe los datos necesarios para cerrar el DT-e, incluidos los datos del transporte, la fecha de llegada y la cantidad recibida. La Resolución 356/2008 contempla la constatación en destino y las diferencias entre documentación y recepción.

- [Manual DT-e para autogestores (SENASA)](https://www.argentina.gob.ar/sites/default/files/manual_dte_-_sigsa_-_autogestor.pdf#page=15)
- [Resolución 356/2008, texto actualizado](https://www.argentina.gob.ar/normativa/nacional/resoluci%C3%B3n-356-2008-146167/actualizacion)
