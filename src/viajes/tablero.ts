import type { Viaje } from './historial.ts';

function compararCabezas(cargadas?: number, recibidas?: number) {
  if (cargadas === undefined || recibidas === undefined) {
    return { resultado: 'pendiente' } as const;
  }
  const diferencia = recibidas - cargadas;
  return {
    resultado: diferencia === 0 ? 'coincide' : 'revisar',
    cargadas, recibidas, diferencia,
  } as const;
}

const etapas = [
  ['recepcion', 'recibido'],
  ['llegada', 'arribado'],
  ['salida', 'en viaje'],
  ['carga', 'cargado'],
] as const;

export function resumir({ id, avisos }: Viaje) {
  // La señal puede demorar un aviso. El último mensaje y el avance físico son independientes.
  const porTipo = new Map(avisos.map(aviso => [aviso.tipo, aviso]));
  const etapa = etapas.find(([tipo]) => porTipo.has(tipo));
  return {
    viajeId: id,
    estado: etapa?.[1] ?? 'previsto',
    ultimoAviso: avisos.at(-1) ?? null,
    comparacion: compararCabezas(porTipo.get('carga')?.cabezas, porTipo.get('recepcion')?.cabezas),
  };
}
