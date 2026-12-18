export interface SobrepesoLinea {
  calibreId: number;
  tipoCajaId: number;
  marcaId: number;
  categoriaId: number;
  modeloId: number;
  calibre: string;
  descripcion: string;
  cajas: number;
  kilos: number;
  sobrepeso: number;
  valoresDistintos: number; // >1 = el grupo tiene % diferentes
  valores: string | null; // los valores distintos como texto
}

export interface SobrepesoFuc {
  fucId: number;
  numero: string;
  cliente: string;
  observacion: string | null;
  bloqueado: boolean;
  lineas: SobrepesoLinea[];
  distribucion: DistribucionKilos;
}

export interface DistribucionKilos {
  totalKilos: number;
  exportable: number;
  sobrepeso: number;
  mercadoLocal: number;
  deshidratacion: number;
  calidad: number;
  desecho: number;
  procesado: number;
  saldo: number;
  pExportable: number;
  pSobrepeso: number;
  pMercadoLocal: number;
  pDeshidratacion: number;
  pCalidad: number;
  pDesecho: number;
  pSaldo: number;
}