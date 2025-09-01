import { create } from 'zustand';
import type { Venta, VentaChanges, VentaCreate } from '../types/venta'; // 1. Importamos nuestro "contrato"
import { createVenta, getVentas, updateVentaSvc, deleteVenta as deleteVentaSvc } from '../services/ventasService'; // 2. Importamos nuestro "traductor"

// Definimos los posibles estados de nuestra petición de datos
type Status = 'idle' | 'loading' | 'success' | 'error';

// Definimos la forma que tendrá nuestro estado global
interface VentasState {
  ventas: Venta[];
  status: Status;
  fetchVentas: () => Promise<void>; // La acción para traer los datos
  addVenta: (nuevaVenta: VentaCreate) => Promise<void>; // Acción para agregar una venta
  updateVenta: (id: number, cambios: VentaChanges) => Promise<void>;
  removeVenta: (id: number) => Promise<void>;
}

// Creamos el store con el nombre 'useVentasStore'
export const useVentasStore = create<VentasState>((set) => ({
  // Estado inicial
  ventas: [],
  status: 'idle', // 'idle' significa que no hemos hecho nada todavía

  // Definimos la acción 'fetchVentas'
  fetchVentas: async () => {
    // 3. Antes de llamar al servicio, ponemos el estado en 'loading'
    set({ status: 'loading' });

    try {
      // 4. Llamamos a nuestra función de servicio para obtener los datos
      const ventasData = await getVentas();
      
      // 5. Si todo sale bien, guardamos los datos y ponemos el estado en 'success'
      set({ ventas: ventasData, status: 'success' });

    } catch (error) {
      console.error("Error al obtener las ventas:", error);
      // 6. Si hay un error, lo registramos y ponemos el estado en 'error'
      set({ status: 'error' });
    }
  },

  // 3. Implementamos la nueva acción
  addVenta: async (nuevaVenta) => {
    try {
      // Primero, llamamos al servicio para que guarde la venta en la DB
      const ventaCreada = await createVenta(nuevaVenta);
      
      // Si todo sale bien, actualizamos nuestro estado en el frontend
      set((state) => ({
        // Creamos un nuevo array con la venta recién creada al final,
        // seguido de todas las ventas que ya teníamos. ¡Inmutabilidad!
        ventas: [...state.ventas,ventaCreada ]
      }));
    } catch (error) {
      console.error("Error al añadir la venta:", error);
      // En el futuro, podríamos poner aquí un estado de error para el formulario
    }
  },

  updateVenta: async (id, cambios) => {
    try {
      const actualizada = await updateVentaSvc(id, cambios);
      set((state) => ({
        ventas: state.ventas.map((v) => (v.id === id ? actualizada : v)),
      }));
    } catch (error) {
      console.error('Error al actualizar la venta:', error);
      throw error;
    }
  },

  // 👇 elimina en DB y luego sincroniza el estado
  removeVenta: async (id) => {
    try {
      await deleteVentaSvc(id);
      set((state) => ({
        ventas: state.ventas.filter((v) => v.id !== id),
      }));
    } catch (error) {
      console.error('Error al eliminar la venta:', error);
      throw error;
    }
  }
  

}));
