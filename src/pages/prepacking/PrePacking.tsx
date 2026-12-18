import {
  FaSearch,
  FaArrowLeft,
  FaInfoCircle,
  FaTimes,
  FaClipboardCheck,
} from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { usePrePacking } from "../../hooks/usePrePacking";
import "./PrePacking.css";

function PrePacking() {
  const { id } = useParams();
  const {
    catalogos,
    filtros,
    setFiltro,
    buscar,
    buscando,
    registro,
    nroBooking,
    setNroBooking,
    clienteId,
    setClienteId,
    exportador,
    setExportador,
    jefeDeFrio,
    setJefeDeFrio,
    observaciones,
    setObservaciones,
    origen,
    setOrigen,
    destino,
    setDestino,
    busquedaPallet,
    setBusquedaPallet,
    disponiblesFiltrados,
    colocados,
    iniciarArrastre,
    permitirSoltar,
    soltarEn,
    soltarEnOrigen,
    quitar,
    totalPallets,
    totalCajas,
    totalKilos,
    guardar,
    guardando,
    mensaje,
    error,
    editando,
  } = usePrePacking(id ? Number(id) : undefined);

  const navigate = useNavigate();

  const textoGuardar = editando
    ? "Actualizar Pre-Packing"
    : "Guardar Pre-Packing";

  return (
    <div className="pp-contenedor">
      <div className="pp-topbar">
        <button className="pp-volver" onClick={() => navigate("/pre-packing")}>
          <FaArrowLeft /> Volver al listado
        </button>
      </div>
      <div className="pp-card">
        <div className="pp-header">
          <h1>{editando ? "Editar Pre-Packing" : "Registro de Pre-Packing"}</h1>
        </div>

        <div className="pp-cuerpo">
          <label className="pp-tipofruta">
            <span>Tipo de Fruta</span>
            <select
              value={filtros.tipoFrutaId ?? ""}
              onChange={(e) => setFiltro("tipoFrutaId", e.target.value)}
            >
              <option value="">Todos</option>
              {catalogos.tiposFruta.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.nombre}
                </option>
              ))}
            </select>
          </label>

          <div className="pp-buscador">
            <div className="pp-filtros">
              <label className="pp-campo">
                <span>Variedad</span>
                <select
                  value={filtros.variedadId ?? ""}
                  onChange={(e) => setFiltro("variedadId", e.target.value)}
                >
                  <option value="">Todos</option>
                  {catalogos.variedades.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.nombre}
                    </option>
                  ))}
                </select>
              </label>
              <label className="pp-campo">
                <span>Tamaño</span>
                <select
                  value={filtros.tamanoId ?? ""}
                  onChange={(e) => setFiltro("tamanoId", e.target.value)}
                >
                  <option value="">Todos</option>
                  {catalogos.tamanos.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.nombre}
                    </option>
                  ))}
                </select>
              </label>
              <label className="pp-campo">
                <span>Marca</span>
                <select
                  value={filtros.marcaId ?? ""}
                  onChange={(e) => setFiltro("marcaId", e.target.value)}
                >
                  <option value="">Todos</option>
                  {catalogos.marcas.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.nombre}
                    </option>
                  ))}
                </select>
              </label>
              <label className="pp-campo">
                <span>Categoría</span>
                <select
                  value={filtros.categoriaId ?? ""}
                  onChange={(e) => setFiltro("categoriaId", e.target.value)}
                >
                  <option value="">Todos</option>
                  {catalogos.categorias.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.nombre}
                    </option>
                  ))}
                </select>
              </label>
              <label className="pp-campo">
                <span>Calibre</span>
                <select
                  value={filtros.calibreId ?? ""}
                  onChange={(e) => setFiltro("calibreId", e.target.value)}
                >
                  <option value="">Todos</option>
                  {catalogos.calibres.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.nombre}
                    </option>
                  ))}
                </select>
              </label>

              <label className="pp-campo">
                <span>Estado:</span>
                <select
                  value={filtros.estadoPallet ?? ""}
                  onChange={(e) => setFiltro("estadoPallet", e.target.value)}
                >
                  <option value="">Todos</option>
                  <option value="1">Incompleto</option>
                  <option value="2">Completo</option>
                  <option value="3">Cerrado</option>
                </select>
              </label>
              <label className="pp-campo">
                <span>Fuc:</span>
                <input
                  type="text"
                  value={filtros.fuc}
                  onChange={(e) => setFiltro("fuc", e.target.value)}
                />
              </label>
              <label className="pp-campo">
                <span>Pallet o Destino:</span>
                <input
                  type="text"
                  value={filtros.palletODestino}
                  onChange={(e) => setFiltro("palletODestino", e.target.value)}
                />
              </label>
              <label className="pp-campo">
                <span>Túnel:</span>
                <input type="text" disabled />
              </label>
              <label className="pp-campo">
                <span>Cliente:</span>
                <select
                  value={filtros.clienteId ?? ""}
                  onChange={(e) => setFiltro("clienteId", e.target.value)}
                >
                  <option value="">Todos</option>
                  {catalogos.clientes.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.nombre}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <button
              className="pp-boton-buscar"
              onClick={buscar}
              disabled={buscando}
            >
              <FaSearch /> {buscando ? "BUSCANDO..." : "BUSCAR PALLETS"}
            </button>
          </div>
        </div>
      </div>

      {error && <p className="pp-error">{error}</p>}
      {mensaje && <p className="pp-ok">{mensaje}</p>}

      {/* Cabecera del Pre-Packing */}
      <div className="pp-cabecera">
        <div className="pp-guardar-wrap">
          <button
            className="pp-guardar-pp"
            disabled={clienteId === null || guardando}
            onClick={guardar}
          >
            <FaClipboardCheck /> {guardando ? "GUARDANDO..." : textoGuardar}
          </button>
        </div>

        <div className="pp-fila pp-fila-4">
          <label className="pp-hcampo">
            <span>Registro:</span>
            <input
              type="text"
              className="pp-h-disabled"
              value={registro}
              disabled
            />
          </label>
          <label className="pp-hcampo">
            <span>N° Booking:</span>
            <input
              type="text"
              className="pp-h-req"
              value={nroBooking}
              onChange={(e) => setNroBooking(e.target.value)}
            />
          </label>
          <label className="pp-hcampo">
            <span>Cliente:</span>
            <select
              className="pp-h-req"
              value={clienteId ?? ""}
              onChange={(e) =>
                setClienteId(
                  e.target.value === "" ? null : Number(e.target.value),
                )
              }
            >
              <option value=""></option>
              {catalogos.clientes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                </option>
              ))}
            </select>
          </label>
          <label className="pp-hcampo">
            <span>Exportador:</span>
            <input
              type="text"
              className="pp-h-req"
              value={exportador}
              onChange={(e) => setExportador(e.target.value)}
            />
          </label>
        </div>

        <div className="pp-fila pp-fila-4">
          <label className="pp-hcampo">
            <span>Jefe de Frío:</span>
            <input
              type="text"
              className="pp-h-req"
              value={jefeDeFrio}
              onChange={(e) => setJefeDeFrio(e.target.value)}
            />
          </label>
          <label className="pp-hcampo">
            <span>Observaciones:</span>
            <input
              type="text"
              className="pp-h-req"
              value={observaciones}
              onChange={(e) => setObservaciones(e.target.value)}
            />
          </label>
          <label className="pp-hcampo">
            <span>Origen:</span>
            <input
              type="text"
              className="pp-h-req"
              value={origen}
              onChange={(e) => setOrigen(e.target.value)}
            />
          </label>
          <label className="pp-hcampo">
            <span>Destino:</span>
            <input
              type="text"
              className="pp-h-req"
              value={destino}
              onChange={(e) => setDestino(e.target.value)}
            />
          </label>
        </div>

        <div className="pp-fila pp-fila-totales">
          <label className="pp-hcampo">
            <span># Pallets:</span>
            <input
              type="text"
              className="pp-h-disabled"
              value={totalPallets}
              disabled
            />
          </label>
          <label className="pp-hcampo">
            <span>Total Cajas:</span>
            <input
              type="text"
              className="pp-h-disabled"
              value={totalCajas.toLocaleString("en-US")}
              disabled
            />
          </label>
          <label className="pp-hcampo">
            <span>Total Kilos:</span>
            <input
              type="text"
              className="pp-h-disabled"
              value={totalKilos.toLocaleString("en-US")}
              disabled
            />
          </label>
        </div>
      </div>

      {/* Bloque de pallets */}
      <div className="pp-pallets">
        <div
          className="pp-pallets-origen"
          onDragOver={permitirSoltar}
          onDrop={soltarEnOrigen}
        >
          <input
            className="pp-pallets-buscar"
            type="text"
            placeholder="Buscar pallet..."
            value={busquedaPallet}
            onChange={(e) => setBusquedaPallet(e.target.value)}
          />
          <div className="pp-pallets-lista">
            {disponiblesFiltrados.map((p) => (
              <div
                key={p.id}
                className="pp-card-pallet"
                draggable
                onDragStart={(e) => iniciarArrastre(e, p.id)}
              >
                <span>
                  <FaInfoCircle className="pp-info" /> PALLET:
                </span>
                <div className="pp-card-num">{p.numero}</div>
              </div>
            ))}
            {disponiblesFiltrados.length === 0 && (
              <p className="pp-vacio">Sin pallets</p>
            )}
          </div>
        </div>

        <div
          className="pp-pallets-destino"
          onDragOver={permitirSoltar}
          onDrop={soltarEn}
        >
          <div className="pp-destino-head">
            <span>#</span>
            <span>Pallet</span>
          </div>
          {colocados.map((pallet, i) => (
            <div
              className="pp-pos-fila"
              key={pallet.id}
            >
              <div className="pp-pos-num">
                <span>{i + 1}.</span>
              </div>
              <div className="pp-pos-slot">
                <div
                  className="pp-card-pallet pp-card-colocado"
                  draggable
                  onDragStart={(e) => iniciarArrastre(e, pallet.id)}
                >
                  <div className="pp-card-cab">
                    <button
                      className="pp-quitar"
                      onClick={() => quitar(pallet.id)}
                      title="Quitar"
                    >
                      <FaTimes />
                    </button>
                    <span>
                      PALLET: <b>{pallet.numero}</b>
                    </span>
                  </div>
                  <table className="pp-pallet-detalle">
                    <thead>
                      <tr>
                        <th>Variedad</th>
                        <th>Cat.</th>
                        <th>Calibre</th>
                        <th>Marca</th>
                        <th>Tamaño</th>
                        <th>Cajas</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pallet.items.map((it) => (
                        <tr
                          key={`${it.variedad}-${it.categoria}-${it.calibre}-${it.marca}-${it.tamano}`}
                        >
                          <td>{it.variedad}</td>
                          <td>{it.categoria}</td>
                          <td>{it.calibre}</td>
                          <td>{it.marca}</td>
                          <td>{it.tamano}</td>
                          <td>{it.cajas}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ))}
          {colocados.length === 0 && (
            <p className="pp-vacio">Arrastra los pallets aquí</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default PrePacking;
