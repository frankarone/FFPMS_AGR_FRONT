export interface Catalogo {
    id: number;
    nombre: string;
}

export interface Catalogos {
    tiposFruta: Catalogo[];
    variedades: Catalogo[];
    tamanos: Catalogo[];
    marcas: Catalogo[];
    categorias: Catalogo[];
    calibres: Catalogo[];
    clientes: Catalogo[];
}

export interface PalletBusqueda {
    tipoFrutaId: number | null;
    variedadId: number | null;
    tamanoId: number | null;
    marcaId: number | null;
    categoriaId: number | null;
    calibreId: number | null;
    clienteId: number | null;
    fuc: string;
    palletODestino: string;
    estadoPallet: number | null;
}

export interface PalletLinea {
    variedad: string;
    categoria: string;
    calibre: string;
    marca: string;
    tamano: string;
    cajas: number;
}

export interface PalletBuscado {
    id: number;
    numero: string;
    totalCajas: number;
    totalKilos: number;
    items: PalletLinea[];
}

export interface PrePackingPalletReq {
    palletId: number;
    numero: string;
    posicion: number;
    cajas: number;
    kilos: number;
}

export interface PrePackingReq {
    nroBooking: string;
    tipoFrutaId: number | null;
    clienteId: number | null;
    exportador: string;
    jefeDeFrio: string;
    observaciones: string;
    origen: string;
    destino: string;
    pallets: PrePackingPalletReq[];
}

export interface GuardarResp {
    ok: boolean;
    numero?: string;
    id?: number;
    mensaje?: string;
}

export interface PrePackingFiltro {
    clienteId: number | null;
    numero: string;
    desde: string;
    hasta: string;
}

export interface PrePackingListado {
    id: number;
    numero: string;
    fecha: string;
    cliente: string;
    totalPallets: number;
    totalCajas: number;
    estado: string;
}

export interface PalletPosicion {
    posicion: number;
    pallet: PalletBuscado;
}

export interface PrePackingEdicion {
    id: number;
    numero: string;
    nroBooking: string;
    tipoFrutaId: number | null;
    clienteId: number | null;
    exportador: string;
    jefeDeFrio: string;
    observaciones: string;
    origen: string;
    destino: string;
    pallets: PalletPosicion[];
}