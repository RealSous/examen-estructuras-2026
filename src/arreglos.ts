// inciso 5: metodos de arreglos y analisis de complejidad

interface Venta {
  id: number;
  producto: string;
  monto: number;
  categoria: string;
  pagado: boolean;
}

const ventas: Venta[] = [
  { id: 1, producto: "Martillo", monto: 120.50, categoria: "Herramienta", pagado: true },
  { id: 2, producto: "Cable 10m", monto: 85.75, categoria: "Electrico", pagado: false },
  { id: 3, producto: "Llave inglesa", monto: 95.25, categoria: "Herramienta", pagado: true },
  { id: 4, producto: "Tubo PVC 1/2", monto: 32.99, categoria: "Plomeria", pagado: true },
  { id: 5, producto: "Taladro", monto: 450.80, categoria: "Electrico", pagado: false },
  { id: 6, producto: "Cemento 50kg", monto: 210.45, categoria: "Material", pagado: true },
  { id: 7, producto: "Sierra circular", monto: 380.60, categoria: "Herramienta", pagado: true },
  { id: 8, producto: "Cinta metrica", monto: 55.15, categoria: "Herramienta", pagado: false },
];

export function arreglos(): void {

  // filter - O(n)
  const ventasPagadas: Venta[] = ventas.filter((v) => v.pagado === true);
  console.log("ventas pagadas:", ventasPagadas.length);

  // map - O(n)
  const nombresProductos: string[] = ventas.map((v) => v.producto);
  console.log("nombres de productos:", nombresProductos);

  // reduce - O(n)
  const totalVentas: number = ventas.reduce((acum, v) => acum + v.monto, 0);
  console.log("total de ventas:", totalVentas.toFixed(2));

  // filter + reduce encadenados - O(n)
  const totalHerramientas: number = ventas
    .filter((v) => v.categoria === "Herramienta")
    .reduce((acum, v) => acum + v.monto, 0);
  console.log("total herramientas:", totalHerramientas.toFixed(2));

  // sort - O(n log n)
  const ventasOrdenadas = [...ventas].sort((a, b) => b.monto - a.monto);
  ventasOrdenadas.map((v) => console.log(`${v.producto}: L.${v.monto.toFixed(2)}`));
}
