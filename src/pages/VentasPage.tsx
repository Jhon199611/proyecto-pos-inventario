import { useEffect, useState } from 'react';
import { useVentasStore } from '../store/useVentaStore';
import VentaTable from '../components/ventas/VentaTable';
import Modal from '../components/Modal';
import VentaForm from '../components/ventas/VentaForm';
import type { Venta } from '../types/venta';

export default function VentasPage() {
  const ventas = useVentasStore((state) => state.ventas);
  const status = useVentasStore((state) => state.status);
  const fetchVentas = useVentasStore((state) => state.fetchVentas);
  const removeVenta = useVentasStore((state) => state.removeVenta);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [ventaToEdit, setVentaToEdit] = useState<Venta | null>(null);

  useEffect(() => {
    if (status === 'idle') {
      fetchVentas();
    }
  }, [status, fetchVentas]);

  if (status === 'loading') {
    return <p className="text-center text-gray-500">Cargando ventas...</p>;
  }

  if (status === 'error') {
    return <p className="text-center text-red-500">Error al cargar las ventas.</p>;
  }

  const openCreate = () => {
    setVentaToEdit(null);
    setIsModalOpen(true);
  };

  const openEdit = (venta: Venta) => {
    setVentaToEdit(venta);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setVentaToEdit(null);
  };

  const handleDelete = async (venta: Venta) => {
    const ok = window.confirm(`¿Eliminar la venta #${venta.id} (${venta.productomsj})?`);
    if (!ok) return;
    try {
      await removeVenta(venta.id);
    } catch (e) {
      console.error(e);
      alert('No se pudo eliminar la venta');
    }
  };

  return (
    <div>
      {/* Header responsive: título y botón */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold">Gestión de Ventas</h1>

        <button
          onClick={openCreate}
          className="
            w-full sm:w-auto
            inline-flex items-center justify-center
            h-10 px-4
            rounded-md shadow-md
            text-white font-medium whitespace-nowrap shrink-0
            bg-gradient-to-r from-blue-900 via-blue-700 to-blue-600
            hover:brightness-110 transition
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
          "
        >
          + Crear Venta
        </button>
      </div>

      <VentaTable ventas={ventas} onEdit={openEdit} onDelete={handleDelete} />

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={ventaToEdit ? 'Editar Venta' : 'Crear Nueva Venta'}
      >
        <VentaForm onSuccess={closeModal} ventaToEdit={ventaToEdit ?? undefined} />
      </Modal>
    </div>
  );
}




