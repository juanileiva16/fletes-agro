export type Aviso = Readonly<{
  id: string;
  informante: string;
  ocurrioEn: string;
} & (
  | { tipo: 'carga' | 'recepcion'; cabezas: number }
  | { tipo: 'salida' | 'llegada'; cabezas?: never }
)>;

type Registro = Aviso & { readonly registradoEn: string };
export type Viaje = Readonly<{ id: string; avisos: readonly Registro[] }>;

export function iniciar(id: string): Viaje {
  if (!id.trim()) throw new Error('Falta el ID del viaje');
  return { id, avisos: [] };
}

function validarInstante(valor: string) {
  const fecha = new Date(valor);
  if (Number.isNaN(fecha.getTime()) || fecha.toISOString() !== valor) {
    throw new Error('Se requiere un instante ISO en UTC con milisegundos');
  }
}

function mismoContenido(a: Aviso, b: Aviso): boolean {
  return a.tipo === b.tipo && a.informante === b.informante
    && a.ocurrioEn === b.ocurrioEn && a.cabezas === b.cabezas;
}

export function registrar(viaje: Viaje, aviso: Aviso, registradoEn: string): Viaje {
  if (!aviso.id.trim()) throw new Error('Falta el ID del aviso');
  if (!aviso.informante.trim()) throw new Error('Falta el informante');
  validarInstante(aviso.ocurrioEn);
  validarInstante(registradoEn);
  if (aviso.tipo === 'carga' || aviso.tipo === 'recepcion') {
    if (!Number.isSafeInteger(aviso.cabezas) || aviso.cabezas < 0) {
      throw new Error('La cantidad de cabezas debe ser un entero no negativo');
    }
  }

  // El momento de registro puede cambiar entre intentos del mismo envío.
  const previo = viaje.avisos.find(a => a.id === aviso.id);
  if (previo) {
    if (mismoContenido(previo, aviso)) return viaje;
    throw new Error('Conflicto de contenido para el mismo ID de aviso');
  }

  if (viaje.avisos.some(a => a.tipo === aviso.tipo)) {
    throw new Error('El piloto admite un solo aviso por etapa');
  }
  return { ...viaje, avisos: [...viaje.avisos, { ...aviso, registradoEn }] };
}
