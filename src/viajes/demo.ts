import { iniciar, registrar } from './historial.ts';
import { resumir } from './tablero.ts';

const hora = (hhmm: string) => `2026-01-01T${hhmm}:00.000Z`;
const cargado = registrar(iniciar('FA-001'), {
  tipo: 'carga', id: 'a1', informante: 'Origen', ocurrioEn: hora('10:00'), cabezas: 70,
}, hora('10:01'));
const enViaje = registrar(cargado, {
  tipo: 'salida', id: 'a2', informante: 'Chofer', ocurrioEn: hora('10:10'),
}, hora('10:12'));
const arribado = registrar(enViaje, {
  tipo: 'llegada', id: 'a3', informante: 'Chofer', ocurrioEn: hora('11:00'),
}, hora('11:03'));

console.log('FA-001 · Campo a campo · Dos desenlaces alternativos con datos ficticios');
console.table(arribado.avisos);
for (const cabezas of [70, 69]) {
  const viaje = registrar(arribado, {
    tipo: 'recepcion', id: 'a4', informante: 'Destino', ocurrioEn: hora('11:20'), cabezas,
  }, hora('11:25'));
  const { estado, comparacion, ultimoAviso } = resumir(viaje);
  console.log(`\nRecepción de ${cabezas} cabezas · Estado del viaje: ${estado}`);
  console.table([comparacion]);
  console.table([ultimoAviso]);
}
