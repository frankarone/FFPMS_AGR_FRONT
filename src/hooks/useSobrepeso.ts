import { useState } from 'react';
import { buscarFuc, ajustarSobrepeso, guardarObservacion, bloquearFuc, desbloquearFuc, guardarDistribucion } from '../services/sobrepesoService';
import type { SobrepesoFuc, SobrepesoLinea } from '../types/sobrepeso';

export function useSobrepeso() {
    const [numero, setNumero] = useState('');
    const [fuc, setFuc] = useState<SobrepesoFuc | null>(null);
    const [observacion, setObservacion] = useState('');
    const [cargando, setCargando] = useState(false);
    const [guardando, setGuardando] = useState(false);
    const [mensaje, setMensaje] = useState('');
    const [error, setError] = useState('');

    const cargar = async () => {
        setMensaje(''); setError(''); setFuc(null);
        if (!numero.trim()) { setError('Escribe el número de FUC'); return; }
        setCargando(true);
        try {
            const f = await buscarFuc(numero);
            if (f) { setFuc(f); setObservacion(f.observacion ?? ''); }
            else setError(`No se encontró el FUC ${numero}`);
        } catch {
            setError('No se pudo cargar el FUC');
        } finally {
            setCargando(false);
        }
    };

    // Valida máx. 3 decimales y no negativo
    const validar = (valor: number) => Number.isFinite(valor) && valor >= 0 && Math.abs(valor * 1000 - Math.round(valor * 1000)) < 1e-9;

    // Cambia el % de una línea (lo guarda al salir del campo)
    const cambiarSobrepeso = async (linea: SobrepesoLinea, nuevo: number): Promise<boolean> => {
        setMensaje(''); setError('');
        if (!fuc) return false;
        if (fuc.bloqueado) { setError('El FUC está bloqueado. Desbloquéalo para editar.'); return false; }
        if (!validar(nuevo)) { setError('El % debe ser un número positivo con máximo 3 decimales'); return false; }
        if (nuevo === linea.sobrepeso) return true;
        const r = await ajustarSobrepeso(fuc.fucId, linea, nuevo);
        if (!r?.ok) { setError(r?.mensaje ?? 'No se pudo ajustar'); return false; }
        setFuc({ ...fuc, lineas: fuc.lineas.map((l) => (l === linea ? { ...l, sobrepeso: nuevo } : l)) });
        setMensaje('Sobrepeso ajustado');
        return true;
    };

    const guardarObs = async () => {
        if (!fuc) return;
        setMensaje(''); setError('');
        if (fuc.bloqueado) { setError('El FUC está bloqueado. Desbloquéalo para editar.'); return; }
        setGuardando(true);
        const r = await guardarObservacion(fuc.fucId, observacion);
        setGuardando(false);
        if (!r?.ok) { setError(r?.mensaje ?? 'No se pudo guardar'); return; }
        setFuc({ ...fuc, observacion });
        setMensaje('Observación guardada');
    };

    const alternarBloqueo = async () => {
        if (!fuc) return;
        setMensaje(''); setError('');
        let r;
        if (fuc.bloqueado) {
            const clave = window.prompt('Ingresa la clave para DESBLOQUEAR el FUC:');
            if (clave === null) return; // canceló
            r = await desbloquearFuc(fuc.fucId, clave);
        } else {
            r = await bloquearFuc(fuc.fucId);
        }
        if (!r?.ok) { setError(r.mensaje); return; }
        setFuc({ ...fuc, bloqueado: !fuc.bloqueado });
        setMensaje(r.mensaje);
    };

    // Guarda los 3 editables de la distribución y recarga el FUC (para ver el recálculo)
    const guardarDist = async (deshidratacion: number, calidad: number, desecho: number) => {
    if (!fuc) return;
    setMensaje(''); setError('');
    if (fuc.bloqueado) { setError('El FUC está bloqueado. Desbloquéalo para editar.'); return; }
    const r = await guardarDistribucion(fuc.fucId, deshidratacion, calidad, desecho);
    if (!r?.ok) { setError(r?.mensaje ?? 'No se pudo guardar la distribución'); return; }
    const f = await buscarFuc(fuc.numero); // recargar para traer procesado/saldo/% recalculados
    if (f) { setFuc(f); setObservacion(f.observacion ?? ''); }
    setMensaje('Distribución guardada');
  };

    return {
        numero, setNumero, fuc, observacion, setObservacion,
        cargando, guardando, mensaje, error,
        cargar, cambiarSobrepeso, guardarObs, alternarBloqueo, guardarDist,
    };
}