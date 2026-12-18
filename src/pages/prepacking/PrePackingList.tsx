import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { FaPlus, FaSearch, FaEdit, FaTrash, FaFileExcel } from "react-icons/fa";
import {
  getCatalogos,
  listarPrePackings,
  eliminarPrePacking,
  descargarReporte,
} from "../../services/prepackingService";
import type { Catalogo, PrePackingListado } from "../../types/prepacking";
import "./PrePackingList.css";

function PrePackingList() {
  const navigate = useNavigate();
  const [clientes, setClientes] = useState<Catalogo[]>([]);
  const [clienteId, setClienteId] = useState("");
  const [numero, setNumero] = useState("");
  const [desde, setDesde] = useState("");
  const [hasta, setHasta] = useState("");
  const [datos, setDatos] = useState<PrePackingListado[]>([]);
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [porEliminar, setPorEliminar] = useState<PrePackingListado | null>(
    null,
  );
  const [eliminando, setEliminando] = useState(false);

  const buscar = useCallback(async () => {
    setCargando(true);
    setMensaje("");
    const lista = await listarPrePackings({
      clienteId: clienteId ? Number(clienteId) : null,
      numero: numero.trim(),
      desde,
      hasta,
    });
    setDatos(lista ?? []);
    setCargando(false);
  }, [clienteId, numero, desde, hasta]);

  useEffect(() => {
    void getCatalogos().then((c) => {
      if (c) setClientes(c.clientes);
    });
    void buscar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const confirmarEliminar = async () => {
    if (!porEliminar) return;
    setEliminando(true);
    const r = await eliminarPrePacking(porEliminar.id);
    setEliminando(false);
    const numero = porEliminar.numero;
    setPorEliminar(null);
    if (r?.ok) {
      setMensaje(`Pre-packing ${numero} eliminado.`);
      void buscar();
    } else {
      setMensaje(r?.mensaje ?? "No se pudo eliminar.");
    }
  };

  const descargar = async (pp: PrePackingListado) => {
    const ok = await descargarReporte(pp.id, pp.numero);
    if (!ok) setMensaje("No se pudo generar el reporte.");
  };

  return (
    <div className="ppl-contenedor">
      <div className="ppl-card">
        <h1 className="ppl-titulo">Listado de Pre-Packing</h1>

        <div className="ppl-toolbar">
          <button
            className="ppl-agregar"
            onClick={() => navigate("/pre-packing/nuevo")}
          >
            <FaPlus /> Agregar
          </button>
        </div>

        <div className="ppl-filtros">
          <label className="ppl-campo">
            <span>Cliente</span>
            <select
              value={clienteId}
              onChange={(e) => setClienteId(e.target.value)}
            >
              <option value="">Todos</option>
              {clientes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                </option>
              ))}
            </select>
          </label>
          <label className="ppl-campo">
            <span>Pre-Packing</span>
            <input
              type="text"
              placeholder="PRE-0001"
              value={numero}
              onChange={(e) => setNumero(e.target.value)}
            />
          </label>
          <label className="ppl-campo">
            <span>Fecha Inicio</span>
            <input
              type="date"
              value={desde}
              onChange={(e) => setDesde(e.target.value)}
            />
          </label>
          <label className="ppl-campo">
            <span>Fecha Fin</span>
            <input
              type="date"
              value={hasta}
              onChange={(e) => setHasta(e.target.value)}
            />
          </label>
          <button className="ppl-buscar" onClick={() => void buscar()}>
            <FaSearch /> Buscar
          </button>
        </div>

        {mensaje && (
          <p style={{ color: "#1565c0", margin: "8px 0" }}>{mensaje}</p>
        )}

        <div className="ppl-tabla-wrap">
          <table className="ppl-tabla">
            <thead>
              <tr>
                <th>Nro.#</th>
                <th>Fecha</th>
                <th>Cliente</th>
                <th>Pallets</th>
                <th>Cajas</th>
                <th>Estado</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {datos.map((pp) => (
                <tr key={pp.id}>
                  <td className="ppl-num">{pp.numero}</td>
                  <td>{pp.fecha}</td>
                  <td>{pp.cliente}</td>
                  <td className="ppl-centro">{pp.totalPallets}</td>
                  <td className="ppl-centro">
                    {pp.totalCajas.toLocaleString("en-US")}
                  </td>
                  <td className="ppl-centro">{pp.estado}</td>
                  <td>
                    <div className="ppl-acciones">
                      <button
                        className="ppl-btn ppl-editar"
                        onClick={() => navigate(`/pre-packing/editar/${pp.id}`)}
                      >
                        <FaEdit /> Editar
                      </button>
                      <button
                        className="ppl-btn ppl-eliminar"
                        onClick={() => setPorEliminar(pp)}
                      >
                        <FaTrash /> Eliminar
                      </button>
                      <button
                        className="ppl-btn ppl-reporte"
                        onClick={() => void descargar(pp)}
                      >
                        <FaFileExcel /> Reporte
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {!cargando && datos.length === 0 && (
                <tr>
                  <td colSpan={7} className="ppl-vacio">
                    Sin resultados
                  </td>
                </tr>
              )}
              {cargando && (
                <tr>
                  <td colSpan={7} className="ppl-vacio">
                    Cargando...
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {porEliminar && (
        <div className="ppl-modal-fondo">
          <div className="ppl-modal">
            <div className="ppl-modal-icono">
              <FaTrash />
            </div>
            <h3 className="ppl-modal-titulo">Eliminar pre-packing</h3>
            <p className="ppl-modal-texto">
              ¿Seguro que deseas eliminar el pre-packing{" "}
              <b>{porEliminar.numero}</b>?
              <br />
              Los pallets quedarán disponibles nuevamente.
            </p>
            <div className="ppl-modal-acciones">
              <button
                className="ppl-modal-cancelar"
                onClick={() => setPorEliminar(null)}
                disabled={eliminando}
              >
                Cancelar
              </button>
              <button
                className="ppl-modal-confirmar"
                onClick={() => void confirmarEliminar()}
                disabled={eliminando}
              >
                {eliminando ? "Eliminando..." : "Sí, eliminar"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PrePackingList;
