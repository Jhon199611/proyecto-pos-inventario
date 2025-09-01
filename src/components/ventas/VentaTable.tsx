import type { Venta } from "../../types/venta";

interface VentaTableProps {
  ventas: Venta[];
  onEdit?: (venta: Venta) => void;
  onDelete?: (venta: Venta) => void;
}

export default function VentaTable({ ventas, onEdit, onDelete }: VentaTableProps) {
  return (
    <div className="bg-white shadow-md rounded-lg">
      {/* Vista en tabla (solo en pantallas medianas en adelante) */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="min-w-full leading-normal text-sm">
          <thead>
            <tr className="bg-gray-200 text-gray-600 uppercase">
              <th className="px-5 py-3 text-left">ID</th>
              <th className="px-5 py-3 text-left">Producto</th>
              <th className="px-5 py-3 text-left">Comprador</th>
              <th className="px-5 py-3 text-left">Fecha</th>
              <th className="px-5 py-3 text-right">Precio</th>
              <th className="px-5 py-3 text-center">Estado</th>
              <th className="px-5 py-3 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {ventas.map((venta) => (
              <tr
                key={venta.id}
                className="border-b border-gray-200 hover:bg-gray-50"
              >
                <td className="px-5 py-4">{venta.id}</td>
                <td className="px-5 py-4 font-semibold">{venta.productomsj}</td>
                <td className="px-5 py-4">{venta.comprador}</td>
                <td className="px-5 py-4">
                  {new Date(venta.fecha).toLocaleDateString("es-CO", {
                    timeZone: "UTC",
                  })}
                </td>
                <td className="px-5 py-4 text-right font-mono whitespace-nowrap">
                  ${venta.preciounitario.toLocaleString("es-CO")}
                </td>
                <td className="px-5 py-4 text-center">
                  <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-gray-100 text-gray-700">
                    {venta.estado}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => onEdit?.(venta)}
                      className="px-3 py-2 rounded-md bg-gradient-to-r from-blue-900 via-blue-700 to-blue-600 text-white shadow hover:brightness-110 transition"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => onDelete?.(venta)}
                      className="px-3 py-2 rounded-md bg-gradient-to-r from-red-700 via-red-600 to-red-500 text-white shadow hover:brightness-110 transition"
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {ventas.length === 0 && (
              <tr>
                <td colSpan={7} className="px-5 py-6 text-center text-gray-500">
                  No hay ventas aún.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Vista tipo listview (solo móviles) */}
      <div className="sm:hidden flex flex-col divide-y">
        {ventas.length === 0 && (
          <div className="p-4 text-center text-gray-500">No hay ventas aún.</div>
        )}
        {ventas.map((venta) => (
          <div
            key={venta.id}
            className="p-4 flex flex-col gap-2 hover:bg-gray-50"
          >
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">ID:</span>
              <span className="font-medium">{venta.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Producto:</span>
              <span className="font-semibold">{venta.productomsj}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Comprador:</span>
              <span>{venta.comprador}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Fecha:</span>
              <span>
                {new Date(venta.fecha).toLocaleDateString("es-CO", {
                  timeZone: "UTC",
                })}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Precio:</span>
              <span className="font-mono">
                ${venta.preciounitario.toLocaleString("es-CO")}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Estado:</span>
              <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-gray-100 text-gray-700">
                {venta.estado}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 mt-2">
              <button
                onClick={() => onEdit?.(venta)}
                className="w-full px-3 py-2 rounded-md bg-gradient-to-r from-blue-900 via-blue-700 to-blue-600 text-white shadow hover:brightness-110 transition"
              >
                Editar
              </button>
              <button
                onClick={() => onDelete?.(venta)}
                className="w-full px-3 py-2 rounded-md bg-gradient-to-r from-red-700 via-red-600 to-red-500 text-white shadow hover:brightness-110 transition"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


