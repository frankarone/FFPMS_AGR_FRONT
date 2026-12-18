import { apiGet, apiPost, apiPut } from './repository/apiClient';
import type { SobrepesoFuc, SobrepesoLinea } from '../types/sobrepeso';

type Respuesta = { ok: boolean; mensaje: string };

// Busca un FUC por número. null si no existe (404)
export async function buscarFuc(numero: string): Promise<SobrepesoFuc | null> {
    return apiGet<SobrepesoFuc>(`/api/sobrepeso/${encodeURIComponent(numero.trim())

        }`);
}

export async function ajustarSobrepeso(
    fucId: number, 
    linea: SobrepesoLinea, 
    sobrepeso: number): Promise<Respuesta | null> {
    return apiPut<Respuesta>(`/api/sobrepeso/${fucId}/ajuste`, {
        calibreId: linea.calibreId, tipoCajaId: linea.tipoCajaId, marcaId: linea.marcaId,
        categoriaId: linea.categoriaId, modeloId: linea.modeloId, descripcion: linea.descripcion, sobrepeso,
    });
}

export async function guardarObservacion(
    fucId: number,
    observacion: string): Promise<Respuesta | null> {
    return apiPut<Respuesta>(`/api/sobrepeso/${fucId}/observacion`, {
        observacion
    });
}

export async function bloquearFuc(
    fucId: number): Promise<Respuesta> {
    return apiPost<Respuesta>(`/api/sobrepeso/${fucId}/bloquear`, {

    });
}

export async function desbloquearFuc(
    fucId: number, 
    clave: string): Promise<Respuesta> {
    return apiPost<Respuesta>(`/api/sobrepeso/${fucId}/desbloquear`, { clave });
}

export async function guardarDistribucion(
  fucId: number,
  deshidratacion: number,
  calidad: number,
  desecho: number,
): Promise<Respuesta | null> {
  return apiPut<Respuesta>(`/api/sobrepeso/${fucId}/distribucion`, { deshidratacion, calidad, desecho });
}