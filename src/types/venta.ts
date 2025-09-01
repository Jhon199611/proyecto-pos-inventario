// Primero, definimos un tipo específico para los estados posibles de una venta.
// Esto es mucho más seguro que usar un simple 'string'.
export type VentaEstado = 'PAGADA' | 'PAGO PARCIAL' | 'POR PAGAR';
export type VentaCreate = Omit<Venta, "id" | "usuario">;
export type VentaChanges = Partial<Omit<Venta, 'id' | 'usuario'>>;


// Ahora, creamos la interfaz que es un espejo de nuestra tabla 'ventas' en Supabase.
export interface Venta {
  id: number;
  usuario: string; // El tipo uuid de Supabase es un string en JS/TS
  productomsj: string;
  cantidad: number;
  preciounitario: number;
  fecha: string; // Las fechas se manejan comúnmente como strings en formato ISO (YYYY-MM-DD)
  comprador: string;
  estado: VentaEstado; // Usamos nuestro tipo personalizado para el estado
}