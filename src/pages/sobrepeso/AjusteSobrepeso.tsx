import { FaLock, FaLockOpen } from "react-icons/fa";
import { useSobrepeso } from "../../hooks/useSobrepeso";
import TablaDistribucion from '../../components/sobrepeso/TablaDistribucion';
import "./AjusteSobrepeso.css";

function AjusteSobrepeso() {
  const {
    numero,
    setNumero,
    fuc,
    observacion,
    setObservacion,
    cargando,
    guardando,
    mensaje,
    error,
    cargar,
    cambiarSobrepeso,
    guardarObs,
    alternarBloqueo,
    guardarDist,
  } = useSobrepeso();

  return (
    <div className="sp-contenedor">
      <h1 className="sp-titulo">AJUSTE DE SOBREPESO</h1>

      <div className="sp-buscador">
        <label>FUC :</label>
        <input
          type="text"
          value={numero}
          placeholder="Número de FUC"
          onChange={(e) => setNumero(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") cargar();
          }}
        />
        <button className="sp-cargar" onClick={cargar} disabled={cargando}>
          {cargando ? "CARGANDO..." : "CARGAR"}
        </button>
      </div>

      {error && <p className="sp-error">{error}</p>}
      {mensaje && <p className="sp-ok">{mensaje}</p>}

      {fuc && (
        <>
          <div className="sp-cabecera">
            <span>
              <b>{fuc.numero}</b> · {fuc.cliente}
            </span>
            <button
              className={`sp-candado ${fuc.bloqueado ? "sp-bloqueado" : ""}`}
              onClick={alternarBloqueo}
            >
              {fuc.bloqueado ? (
                <>
                  <FaLock /> BLOQUEADO — Desbloquear
                </>
              ) : (
                <>
                  <FaLockOpen /> Bloquear FUC
                </>
              )}
            </button>
          </div>

          <div className="sp-obs">
            <label>Observaciones :</label>
            <textarea
              value={observacion}
              disabled={fuc.bloqueado}
              onChange={(e) => setObservacion(e.target.value)}
            />
            <button
              className="sp-guardar"
              onClick={guardarObs}
              disabled={fuc.bloqueado || guardando}
            >
              {guardando ? "GUARDANDO..." : "GUARDAR"}
            </button>
          </div>

          <table className="sp-tabla">
            <thead>
              <tr>
                <th>Descripción</th>
                <th>Cajas</th>
                <th>Kilos</th>
                <th>% Sobrepeso</th>
              </tr>
            </thead>
            <tbody>
              {fuc.lineas.map((l, i) => (
                <tr key={i}>
                  <td className="sp-desc">
                    {l.calibre} · {l.descripcion}
                    {l.valoresDistintos > 1 && (
                      <span className="sp-aviso" title="Entraron cajas después del último ajuste. Al guardar se igualan todas.">
                        valores distintos: {l.valores}
                      </span>
                    )}
                  </td>
                  <td className="sp-num">{l.cajas.toLocaleString()}</td>
                  <td className="sp-num">{l.kilos.toLocaleString()}</td>
                  <td className="sp-num">
                    <input
                      key={l.sobrepeso}
                      type="number"
                      step="0.001"
                      min="0"
                      defaultValue={l.sobrepeso}
                      disabled={fuc.bloqueado}
                      className="sp-input-pct"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") e.currentTarget.blur();
                      }}
                      onBlur={async (e) => {
                        const v = Number(e.currentTarget.value);
                        const ok = await cambiarSobrepeso(l, v);
                        if (!ok) e.currentTarget.value = String(l.sobrepeso);
                      }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
                <TablaDistribucion dist={fuc.distribucion} bloqueado={fuc.bloqueado} onGuardar={guardarDist} />
        </>
      )}
    </div>
  );
}

export default AjusteSobrepeso;
