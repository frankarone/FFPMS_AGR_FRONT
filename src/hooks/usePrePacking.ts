import { useEffect, useState } from 'react';
import type { DragEvent } from 'react';
import { getCatalogos, buscarPallets, guardarPrePacking, obtenerPrePacking, actualizarPrePacking } from '../services/prepackingService';
import type { Catalogos, PalletBusqueda, PalletBuscado, PrePackingReq } from '../types/prepacking';

const CATALOGOS_VACIO: Catalogos = {
    tiposFruta: [], variedades: [], tamanos: [], marcas: [], categorias: [], calibres: [], clientes: [],
};

const FILTROS_INICIAL: PalletBusqueda = {
    tipoFrutaId: null, variedadId: null, tamanoId: null, marcaId: null,
    categoriaId: null, calibreId: null, clienteId: null, fuc: '', palletODestino: '', estadoPallet: null,
};

const MAX_PALLETS = 22;
const DRAG_KEY = 'palletId';

export function usePrePacking(id?: number) {
    const [catalogos, setCatalogos] = useState<Catalogos>(CATALOGOS_VACIO);
    const [filtros, setFiltros] = useState<PalletBusqueda>(FILTROS_INICIAL);
    const [disponibles, setDisponibles] = useState<PalletBuscado[]>([]);
    const [buscando, setBuscando] = useState(false);

    // Cabecera
    const [registro, setRegistro] = useState(() => new Date().toLocaleString('es-PE'));
    const [nroBooking, setNroBooking] = useState('');
    const [clienteId, setClienteId] = useState<number | null>(null);
    const [exportador, setExportador] = useState('');
    const [jefeDeFrio, setJefeDeFrio] = useState('');
    const [observaciones, setObservaciones] = useState('');
    const [origen, setOrigen] = useState('');
    const [destino, setDestino] = useState('');

    // Pallets
    const [busquedaPallet, setBusquedaPallet] = useState('');
    const [colocados, setColocados] = useState<PalletBuscado[]>([]);

    const [mensaje, setMensaje] = useState('');
    const [error, setError] = useState('');
    const [guardando, setGuardando] = useState(false);

    useEffect(() => {
        getCatalogos()
            .then((c) => { if (c) setCatalogos(c); })
            .catch(() => setError('No se pudieron cargar los catálogos'));
    }, []);

    useEffect(() => {
        if (!id) return;
        void obtenerPrePacking(id).then((ed) => {
            if (!ed) return;
            setRegistro(ed.numero);
            setNroBooking(ed.nroBooking ?? '');
            setClienteId(ed.clienteId);
            setExportador(ed.exportador ?? '');
            setJefeDeFrio(ed.jefeDeFrio ?? '');
            setObservaciones(ed.observaciones ?? '');
            setOrigen(ed.origen ?? '');
            setDestino(ed.destino ?? '');
            setFiltros((f) => ({ ...f, tipoFrutaId: ed.tipoFrutaId }));
            const ordenados = [...ed.pallets]
                .sort((a, b) => a.posicion - b.posicion)
                .map((pp) => pp.pallet);
            setColocados(ordenados);
        });
    }, [id]);

    const setFiltro = (campo: keyof PalletBusqueda, valor: string) => {
        const esTexto = campo === 'fuc' || campo === 'palletODestino';
        let nuevo: string | number | null;
        if (esTexto) nuevo = valor;
        else if (valor === '') nuevo = null;
        else nuevo = Number(valor);
        setFiltros((f) => ({ ...f, [campo]: nuevo }));
    };

    const buscar = async () => {
        setError(''); setMensaje(''); setBuscando(true);
        try {
            const res = await buscarPallets(filtros);
            const colocadosIds = new Set(colocados.map((p) => p.id));
            setDisponibles((res ?? []).filter((p) => !colocadosIds.has(p.id)));
        } catch {
            setError('No se pudo buscar pallets');
        } finally {
            setBuscando(false);
        }
    };

    const disponiblesFiltrados = disponibles.filter(
        (p) => p.numero.toLowerCase().includes(busquedaPallet.toLowerCase())
    );

    const iniciarArrastre = (e: DragEvent<HTMLDivElement>, palletId: number) => {
        e.dataTransfer.setData(DRAG_KEY, String(palletId));
    };
    const permitirSoltar = (e: DragEvent<HTMLDivElement>) => e.preventDefault();

        // Suelta en la columna de destino: siempre apila al final (sin huecos).
    const soltarEn = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        const dropId = Number(e.dataTransfer.getData(DRAG_KEY));
        const desdeDisponibles = disponibles.find((p) => p.id === dropId);
        const yaColocado = colocados.find((p) => p.id === dropId);
        const pallet = desdeDisponibles ?? yaColocado;
        if (!pallet) return;
        if (!yaColocado && colocados.length >= MAX_PALLETS) {
            setError(`Máximo ${MAX_PALLETS} pallets`);
            return;
        }
        const sinEl = colocados.filter((p) => p.id !== dropId);
        setColocados([...sinEl, pallet]);
        if (desdeDisponibles) setDisponibles(disponibles.filter((p) => p.id !== dropId));
    };

    const soltarEnOrigen = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        const dropId = Number(e.dataTransfer.getData(DRAG_KEY));
        const encontrado = colocados.find((p) => p.id === dropId);
        if (!encontrado) return;
        setColocados(colocados.filter((p) => p.id !== dropId));
        if (!disponibles.some((x) => x.id === dropId)) setDisponibles([...disponibles, encontrado]);
    };

    const quitar = (palletId: number) => {
        const pallet = colocados.find((p) => p.id === palletId);
        if (!pallet) return;
        setColocados(colocados.filter((p) => p.id !== palletId));
        if (!disponibles.some((x) => x.id === palletId)) setDisponibles([...disponibles, pallet]);
    };

    const totalPallets = colocados.length;
    const totalCajas = colocados.reduce((s, p) => s + p.totalCajas, 0);
    const totalKilos = colocados.reduce((s, p) => s + p.totalKilos, 0);

    const limpiar = () => {
        setNroBooking(''); setClienteId(null); setExportador(''); setJefeDeFrio('');
        setObservaciones(''); setOrigen(''); setDestino('');
        setColocados([]); setDisponibles([]); setBusquedaPallet('');
    };

    const guardar = async () => {
        setError(''); setMensaje('');
        if (clienteId === null) { setError('Selecciona el cliente'); return; }
        if (colocados.length === 0) { setError('Asigna al menos un pallet'); return; }
        setGuardando(true);
        try {
            const req: PrePackingReq = {
                nroBooking, tipoFrutaId: filtros.tipoFrutaId, clienteId,
                exportador, jefeDeFrio, observaciones, origen, destino,
                pallets: colocados.map((p, i) => ({
                    palletId: p.id, numero: p.numero, posicion: i + 1,
                    cajas: p.totalCajas, kilos: p.totalKilos,
                })),
            };
            const r = id
                ? await actualizarPrePacking(id, req)
                : await guardarPrePacking(req);
            if (!r?.ok) { setError(r?.mensaje ?? 'No se pudo guardar'); return; }
            if (id) {
                setMensaje('Pre-packing actualizado');
            } else {
                setMensaje(`Pre-packing guardado: ${r.numero}`);
                limpiar();
            }
        } catch {
            setError('No se pudo guardar el pre-packing');
        } finally {
            setGuardando(false);
        }
    };

    return {
        catalogos, filtros, setFiltro, buscar, buscando,
        registro, nroBooking, setNroBooking, clienteId, setClienteId,
        exportador, setExportador, jefeDeFrio, setJefeDeFrio,
        observaciones, setObservaciones, origen, setOrigen, destino, setDestino,
        busquedaPallet, setBusquedaPallet, disponiblesFiltrados, colocados,
        iniciarArrastre, permitirSoltar, soltarEn, soltarEnOrigen, quitar,
        totalPallets, totalCajas, totalKilos,
        guardar, guardando, mensaje, error, editando: id != null,
    };
}