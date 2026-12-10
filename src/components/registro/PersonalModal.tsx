import type { PersonalListado, PersonalPeriodo } from "../../types/personal";
import { formatearFecha } from "../../utils/fecha";
import { useEffect } from "react";
interface Props {
  modo: string;
  persona: PersonalListado;
  historial: PersonalPeriodo[];
  fecha: string;
  setFecha: (v: string) => void;
  motivo: string;
  setMotivo: (v: string) => void;
  onConfirmar: () => void;
  onCerrar: () => void;
}

function PersonalModal({
  modo,
  persona,
  historial,
  fecha,
  setFecha,
  motivo,
  setMotivo,
  onConfirmar,
  onCerrar,
}: Props) {
  useEffect(() => {
    const alPresionarTecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCerrar();
    };
    document.addEventListener("keydown", alPresionarTecla);
    return () => document.removeEventListener("keydown", alPresionarTecla);
  }, [onCerrar]);
  return (
    <div className="modal-fondo">
      <button
        type="button"
        className="modal-fondo-cerrar"
        aria-label="Cerrar ventana"
        tabIndex={-1}
        onClick={onCerrar}
      />
      <div className="modal-caja">
        <button
          type="button"
          className="modal-cerrar"
          aria-label="Cerrar"
          onClick={onCerrar}
        >
          ✕
        </button>

        {modo === "cesar" && (
          <>
            <h3>
              Cesar a {persona.apellidos} {persona.nombres}
            </h3>
            <label className="modal-campo">
              <span>Fecha de cese</span>
              <input
                type="date"
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
              />
            </label>
            <label className="modal-campo">
              <span>Motivo</span>
              <input
                type="text"
                value={motivo}
                onChange={(e) => setMotivo(e.target.value)}
                placeholder="Ej: Fin de contrato"
              />
            </label>
            <button className="btn-cesar" onClick={onConfirmar}>
              Confirmar cese
            </button>
          </>
        )}

        {modo === "reingresar" && (
          <>
            <h3>
              Reingresar a {persona.apellidos} {persona.nombres}
            </h3>
            <label className="modal-campo">
              <span>Fecha de ingreso</span>
              <input
                type="date"
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
              />
            </label>
            <button className="btn-reingresar" onClick={onConfirmar}>
              Confirmar reingreso
            </button>
          </>
        )}

        {modo === "historial" && (
          <>
            <h3>
              Historial de {persona.apellidos} {persona.nombres}
            </h3>
            {historial.length === 0 ? (
              <p>Sin períodos registrados.</p>
            ) : (
              <table className="tabla">
                <thead>
                  <tr>
                    <th>Ingreso</th>
                    <th>Cese</th>
                    <th>Motivo</th>
                  </tr>
                </thead>
                <tbody>
                  {historial.map((h) => (
                    <tr key={h.id}>
                      <td>{formatearFecha(h.fechaIngreso)}</td>
                      <td>
                        {h.fechaCese ? (
                          formatearFecha(h.fechaCese)
                        ) : (
                          <span className="af-con">ACTUAL</span>
                        )}
                      </td>
                      <td>
                        {formatearFecha(h.fechaCese) || (
                          <span className="af-con">ACTUAL</span>
                        )}
                      </td>
                      <td>{h.motivoCese || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default PersonalModal;
