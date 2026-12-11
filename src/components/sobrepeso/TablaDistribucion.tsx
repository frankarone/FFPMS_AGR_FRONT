import { useState, useEffect } from "react";
import type { DistribucionKilos } from "../../types/sobrepeso";

interface Props {
  dist: DistribucionKilos;
  bloqueado: boolean;
  onGuardar: (deshidratacion: number, calidad: number, desecho: number) => void;
}

const num = (v: number) =>
  v.toLocaleString("en-US", {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  });

function TablaDistribucion({ dist, bloqueado, onGuardar }: Props) {
  const [desh, setDesh] = useState(String(dist.deshidratacion));
  const [cal, setCal] = useState(String(dist.calidad));
  const [des, setDes] = useState(String(dist.desecho));

  useEffect(() => {
    setDesh(String(dist.deshidratacion));
    setCal(String(dist.calidad));
    setDes(String(dist.desecho));
  }, [dist]);

  // recálculo en vivo mientras se escribe
  const d = Number(desh) || 0,
    c = Number(cal) || 0,
    e = Number(des) || 0;
  const procesado = dist.exportable + dist.sobrepeso + dist.mercadoLocal + d + c + e;
  const saldoRaw = dist.totalKilos - procesado;
  // un saldo mínimo (menos de 1 gramo) es solo redondeo: se muestra como 0
  const saldo = Math.abs(saldoRaw) < 0.001 ? 0 : saldoRaw;
  const pct = (v: number) =>
    dist.totalKilos ? (v / dist.totalKilos) * 100 : 0;

  const campo = (valor: string, set: (v: string) => void) => (
    <input
      className="dist-input"
      type="number"
      step="0.01"
      min="0"
      value={valor}
      disabled={bloqueado}
      onChange={(ev) => set(ev.target.value)}
    />
  );

  return (
    <div className="dist-contenedor">
      <h3 className="dist-titulo">Distribución de Kilos Procesados</h3>

      <table className="dist-tabla">
        <thead>
          <tr>
            <th>Concepto</th>
            <th>Kilos</th>
            <th>%</th>
          </tr>
        </thead>
        <tbody>
          <tr className="dist-total">
            <td>FUC (recibido)</td>
            <td>{num(dist.totalKilos)}</td>
            <td>100.00</td>
          </tr>
          <tr>
            <td>Exportable</td>
            <td>{num(dist.exportable)}</td>
            <td>{num(dist.pExportable)}</td>
          </tr>
          <tr>
            <td>Sobrepeso</td>
            <td>{num(dist.sobrepeso)}</td>
            <td>{num(dist.pSobrepeso)}</td>
          </tr>
          <tr>
            <td>Mercado Local</td>
            <td>{num(dist.mercadoLocal)}</td>
            <td>{num(dist.pMercadoLocal)}</td>
          </tr>
          <tr className="dist-editable">
            <td>Deshidratación</td>
            <td>{campo(desh, setDesh)}</td>
            <td>{num(pct(d))}</td>
          </tr>
          <tr className="dist-editable">
            <td>Calidad</td>
            <td>{campo(cal, setCal)}</td>
            <td>{num(pct(c))}</td>
          </tr>
          <tr className="dist-editable">
            <td>Desecho</td>
            <td>{campo(des, setDes)}</td>
            <td>{num(pct(e))}</td>
          </tr>
          <tr className={saldo < 0 ? "dist-saldo-neg" : ""}>
            <td>Saldo</td>
            <td>{num(saldo)}</td>
            <td>{num(pct(saldo))}</td>
          </tr>
          <tr className="dist-total">
            <td>Procesado</td>
            <td>{num(procesado)}</td>
            <td>{num(pct(procesado))}</td>
          </tr>
        </tbody>
      </table>

      {!bloqueado && (
        <button className="dist-guardar" onClick={() => onGuardar(d, c, e)}>
          GUARDAR DISTRIBUCIÓN
        </button>
      )}
    </div>
  );
}

export default TablaDistribucion;
