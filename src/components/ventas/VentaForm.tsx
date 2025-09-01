import { useEffect, useState } from "react";
import { useVentasStore } from "../../store/useVentaStore";
import type { Venta, VentaChanges, VentaCreate, VentaEstado } from "../../types/venta";

interface VentaFormProps {
  onSuccess?: () => void; // para cerrar modal al guardar
  ventaToEdit?: Venta; // 👈 nuevo: si viene, estamos editando
}

export default function VentaForm({ onSuccess,ventaToEdit }: VentaFormProps) {
  const isEditing = !!ventaToEdit;
  const [productomsj, setProductomsj] = useState("");
  const [cantidad, setCantidad] = useState<number>(1);
  const [preciounitario, setPrecioUnitario] = useState<number | "">("");
  const [comprador, setComprador] = useState("");
  const [fecha, setFecha] = useState("");
  const [estado, setEstado] = useState<VentaEstado>("POR PAGAR");

  const addVenta = useVentasStore((s) => s.addVenta);
  const updateVenta = useVentasStore((s) => s.updateVenta);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (ventaToEdit) {
      setProductomsj(ventaToEdit.productomsj ?? "");
      setCantidad(ventaToEdit.cantidad ?? 1);
      setPrecioUnitario(
        typeof ventaToEdit.preciounitario === "number"
          ? ventaToEdit.preciounitario
          : Number(ventaToEdit.preciounitario ?? 0)
      );
      setComprador(ventaToEdit.comprador ?? "");
      // Asegura formato YYYY-MM-DD si la fecha viene completa
      const d = new Date(ventaToEdit.fecha);
      const iso = !isNaN(d.getTime())
        ? d.toISOString().slice(0, 10)
        : (ventaToEdit.fecha ?? "");
      setFecha(iso);
      setEstado(ventaToEdit.estado ?? "POR PAGAR");
    }
  }, [ventaToEdit]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;

    const precio = preciounitario === "" ? 0 : preciounitario;

    // Validaciones mínimas
    if (!productomsj.trim()) return alert("Producto es requerido");
    if (cantidad <= 0) return alert("Cantidad debe ser mayor a 0");
    if (precio < 0) return alert("Precio no puede ser negativo");
    if (!fecha) return alert("Fecha es requerida");

    

    try {
      setSaving(true);

      if (!isEditing) {
        // CREATE
        const nuevaVenta: VentaCreate = {
          productomsj,
          cantidad,
          preciounitario: precio,
          fecha,
          comprador,
          estado,
        };
        await addVenta(nuevaVenta);
      } else {
        // UPDATE
        const cambios: VentaChanges = {
          productomsj,
          cantidad,
          preciounitario: precio,
          fecha,
          comprador,
          estado,
        };
        await updateVenta(ventaToEdit!.id, cambios);
      }

      // Reset solo si era creación; en edición no es necesario
      if (!isEditing) {
        setProductomsj("");
        setCantidad(1);
        setPrecioUnitario("");
        setComprador("");
        setFecha("");
        setEstado("POR PAGAR");
      }

      onSuccess?.();
    } catch (err) {
      console.error(err);
      alert(isEditing ? "No se pudo actualizar la venta" : "No se pudo guardar la venta");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="producto" className="block text-sm font-medium text-gray-300">
          Producto
        </label>
        <input
          type="text"
          id="producto"
          value={productomsj}
          onChange={(e) => setProductomsj(e.target.value)}
          className="mt-1 block w-full bg-blue-900/50 border border-blue-700 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
        />
      </div>

      <div>
        <label htmlFor="cantidad" className="block text-sm font-medium text-gray-300">
          Cantidad
        </label>
        <input
          type="number"
          id="cantidad"
          value={cantidad}
          min={0}
          step={1}
          onChange={(e) =>
            setCantidad(
              e.target.value === ""
                ? 0
                : Math.max(0, Math.floor(Number(e.target.value)))
            )
          }
          className="mt-1 block w-full bg-blue-900/50 border border-blue-700 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
        />
      </div>

      <div>
        <label htmlFor="preciounitario" className="block text-sm font-medium text-gray-300">
          Precio Unitario
        </label>
        <input
          type="number"
          id="preciounitario"
          value={preciounitario}
          onChange={(e) => {
            const v = e.target.value;
            setPrecioUnitario(v === "" ? "" : Number(v));
          }}
          placeholder="0"
          min={0}
          step="any"
          className="mt-1 block w-full bg-blue-900/50 border border-blue-700 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="comprador" className="block text-sm font-medium text-gray-300">
            Comprador
          </label>
          <input
            type="text"
            id="comprador"
            value={comprador}
            onChange={(e) => setComprador(e.target.value)}
            className="mt-1 block w-full bg-blue-900/50 border border-blue-700 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
          />
        </div>
      </div>

      <div>
        <label htmlFor="fecha" className="block text-sm font-medium text-gray-300">
          Fecha
        </label>
        <input
          type="date"
          id="fecha"
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
          className="mt-1 block w-full bg-blue-900/50 border border-blue-700 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
        />
      </div>

      <div>
        <label htmlFor="estado" className="block text-sm font-medium text-gray-300">
          Estado
        </label>
        <select
          id="estado"
          value={estado}
          onChange={(e) => setEstado(e.target.value as VentaEstado)}
          className="mt-1 block w-full bg-blue-900/50 border border-blue-700 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm"
        >
          <option value="PAGADA">PAGADA</option>
          <option value="PAGO PARCIAL">PAGO PARCIAL</option>
          <option value="POR PAGAR">POR PAGAR</option>
        </select>
      </div>

      <div className="pt-4 flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="bg-white text-blue-800 px-4 py-2 rounded-lg shadow font-semibold hover:bg-blue-100 transition disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {saving ? (isEditing ? "Actualizando..." : "Guardando...") : isEditing ? "Actualizar Venta" : "Guardar Venta"}
        </button>
      </div>
    </form>
  );
}

