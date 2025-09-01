import { supabase } from '../lib/supabase'; // Importamos nuestro cliente de Supabase
import type { Venta, VentaChanges, VentaCreate } from '../types/venta';   // Importamos la interfaz que acabamos de crear

/**
 * Función para obtener todas las ventas de la base de datos.
 * Es asíncrona porque tiene que esperar la respuesta de Supabase.
 * Devuelve una Promesa que se resolverá con un array de Ventas (Venta[]).
 */
export const getVentas = async (): Promise<Venta[]> => {
  // Usamos el cliente de Supabase para construir la consulta:
  // 1. .from('ventas'): Especificamos la tabla que queremos consultar.
  // 2. .select('*'): Le decimos que nos traiga todas las columnas.
  const { data, error } = await supabase.from('ventas').select('*');

  // Es una buena práctica manejar siempre el posible error.
  // Si Supabase devuelve un error, lo lanzamos para que se pueda capturar más adelante.
  if (error) {
    console.error('Error fetching sales:', error.message);
    throw new Error(error.message);
  }

  // Si todo va bien, Supabase devuelve los datos en la propiedad 'data'.
  // TypeScript confiará en nosotros en que 'data' cumple con la forma de 'Venta[]'.
  return data;
};

export const createVenta = async (nuevaVenta: VentaCreate): Promise<Venta> => {
  // 1) Tomar el usuario autenticado
  const { data: userData, error: authError } = await supabase.auth.getUser();
  if (authError) throw authError;
  if (!userData?.user) throw new Error('No hay usuario autenticado');

  // 2) Construir el payload con "usuario"
  const payload = {
    ...nuevaVenta,
    usuario: userData.user.id, // 👈 columna "usuario" en tu tabla
  };

  // 3) Insertar y devolver la fila creada
  const { data, error } = await supabase
    .from('ventas')
    .insert([payload])
    .select()
    .single();

  if (error) throw error;

  // 4) Normalizar numéricos por si vienen como string
  return {
    ...data,
    cantidad: typeof data.cantidad === 'number' ? data.cantidad : Number(data.cantidad ?? 0),
    preciounitario: typeof data.preciounitario === 'number' ? data.preciounitario : Number(data.preciounitario ?? 0),
  } as Venta;
};

// 👇 NUEVO: actualizar por id
export const updateVentaSvc = async (id: number, cambios: VentaChanges): Promise<Venta> => {
  // Normaliza por si llegan strings desde inputs
  const payload: VentaChanges = { ...cambios };
  if (payload.cantidad != null) payload.cantidad = Number(payload.cantidad);
  if (payload.preciounitario != null) payload.preciounitario = Number(payload.preciounitario);

  const { data, error } = await supabase
    .from('ventas')
    .update(payload)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating sale:', error.message);
    throw new Error(error.message);
  }

  return data as Venta;
};

export const deleteVenta = async (id: number): Promise<void> => {
  const { error } = await supabase
    .from('ventas')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting sale:', error.message);
    throw new Error(error.message);
  }
};
