import { apiGet, apiPost, apiDelete, apiDownload, apiPut } from './repository/apiClient';
import type {
    Catalogos, PalletBusqueda, PalletBuscado,
    PrePackingReq, GuardarResp, PrePackingFiltro, PrePackingListado, PrePackingEdicion
} from '../types/prepacking';

export function getCatalogos() {
    return apiGet<Catalogos>('/api/prepacking/catalogos');
}

export function buscarPallets(filtro: PalletBusqueda) {
    return apiPost<PalletBuscado[]>('/api/prepacking/pallets/buscar', filtro);
}

export function guardarPrePacking(req: PrePackingReq) {
    return apiPost<GuardarResp>('/api/prepacking', req);
}

export function listarPrePackings(filtro: PrePackingFiltro) {
    return apiPost<PrePackingListado[]>('/api/prepacking/listar', filtro);
}

export function eliminarPrePacking(id: number) {
    return apiDelete<{ ok: boolean; mensaje?: string }>(`/api/prepacking/${id}`);
}

export function descargarReporte(id: number, numero: string) {
    return apiDownload(`/api/prepacking/${id}/reporte`, `${numero}.xlsx`);
}

export function obtenerPrePacking(id: number) {
    return apiGet<PrePackingEdicion>(`/api/prepacking/${id}`);
}

export function actualizarPrePacking(id: number, req: PrePackingReq) {
    return apiPut<GuardarResp>(`/api/prepacking/${id}`, req);
}