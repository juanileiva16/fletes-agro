import assert from 'node:assert/strict';
import { test } from 'node:test';
import { iniciar, registrar, type Aviso } from './historial.ts';
import { resumir } from './tablero.ts';

const hora = (minuto: number) => new Date(Date.UTC(2026, 0, 1, 10, minuto)).toISOString();
const inicial = iniciar('FA-001');
const carga = {
  tipo: 'carga', id: 'a1', informante: 'origen', ocurrioEn: hora(0), cabezas: 70,
} as const;
const salida = {
  tipo: 'salida', id: 'a2', informante: 'chofer', ocurrioEn: hora(10),
} as const;
const llegada = {
  tipo: 'llegada', id: 'a3', informante: 'chofer', ocurrioEn: hora(45),
} as const;
const recepcion = {
  tipo: 'recepcion', id: 'a4', informante: 'destino', ocurrioEn: hora(50), cabezas: 70,
} as const;

const cargado = registrar(inicial, carga, hora(1));
const enViaje = registrar(cargado, salida, hora(11));
const arribado = registrar(enViaje, llegada, hora(46));

test('el tablero muestra los hitos informados y espera ambos conteos', () => {
  assert.deepEqual([inicial, cargado, enViaje, arribado].map(v => resumir(v).estado),
    ['previsto', 'cargado', 'en viaje', 'arribado']);
  assert.equal(resumir(inicial).ultimoAviso, null);
  assert.deepEqual(resumir(arribado).comparacion, { resultado: 'pendiente' });
});

for (const [cabezas, diferencia] of [[70, 0], [69, -1], [71, 1], [0, -70]] as const) {
  test(`recibir ${cabezas} de 70 conserva ambos conteos y la diferencia con signo`, () => {
    const viaje = registrar(arribado, { ...recepcion, cabezas }, hora(52));
    const ficha = resumir(viaje);
    assert.equal(ficha.estado, 'recibido');
    assert.deepEqual(ficha.comparacion, {
      resultado: diferencia === 0 ? 'coincide' : 'revisar',
      cargadas: 70, recibidas: cabezas, diferencia,
    });
    assert.equal(viaje.avisos.length, 4);
    assert.equal(arribado.avisos.length, 3);
  });
}

test('un aviso tardío conserva ambos tiempos sin inventar una salida ni retroceder', () => {
  const recibido = registrar(inicial, recepcion, hora(51));
  assert.equal(resumir(recibido).comparacion.resultado, 'pendiente');
  const actualizado = registrar(recibido, llegada, hora(55));
  assert.equal(resumir(actualizado).estado, 'recibido');
  assert.deepEqual(resumir(actualizado).ultimoAviso, { ...llegada, registradoEn: hora(55) });
  assert.deepEqual(actualizado.avisos.map(a => a.tipo), ['recepcion', 'llegada']);
});

test('reintentar un aviso conserva el primer registro y no altera el último', () => {
  assert.deepEqual(registrar(enViaje, { ...carga }, hora(20)), enViaje);
  const otro = registrar(iniciar('FA-002'), carga, hora(5));
  assert.equal(otro.avisos[0]?.registradoEn, hora(5));
});

test('los conflictos nunca pisan el conteo original', () => {
  const cambios: Aviso[] = [
    { ...carga, cabezas: 69 }, { ...carga, informante: 'otra persona' },
    { ...carga, ocurrioEn: hora(5) }, { ...salida, id: carga.id },
  ];
  for (const cambio of cambios) {
    assert.throws(() => registrar(cargado, cambio, hora(12)), /conflicto/i);
  }
  assert.throws(() => registrar(cargado, { ...carga, id: 'otro' }, hora(15)), /etapa/i);
  assert.deepEqual(cargado.avisos, [{ ...carga, registradoEn: hora(1) }]);
});

test('se rechazan identificadores vacíos, instantes inválidos y conteos imposibles', () => {
  assert.throws(() => iniciar('  '), /viaje/i);
  for (const cabezas of [-1, 2.5, NaN, Infinity, 2 ** 53]) {
    assert.throws(() => registrar(inicial, { ...carga, cabezas }, hora(1)), /cabezas/i);
  }
  assert.throws(() => registrar(inicial, { ...carga, id: '' }, hora(1)), /aviso/i);
  assert.throws(() => registrar(inicial, { ...carga, informante: ' ' }, hora(1)), /informante/i);
  assert.throws(() => registrar(inicial, { ...carga, ocurrioEn: 'ayer' }, hora(1)), /UTC/);
  assert.throws(() => registrar(inicial, carga, '2026-02-30T00:00:00.000Z'), /UTC/);
});
