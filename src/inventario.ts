
// inciso 1: sistema de inventario


// enum y tipos basicos
enum CategoriProducto {
  Herramienta,
  Material,
  Electrico,
  Plomeria,
}

const codigoProducto: number = 1001;
const nombreProducto: string = "Martillo";
const enStock: boolean = true;
const precioUnitario: number = 120.50;
const categoria: CategoriProducto = CategoriProducto.Herramienta;

// tupla de registro
type RegistroProducto = [number, string, CategoriProducto, number, boolean];

const producto1: RegistroProducto = [1001, "Martillo", CategoriProducto.Herramienta, 120.50, true];
const producto2: RegistroProducto = [1002, "Taladro", CategoriProducto.Electrico, 450.80, false];
const producto3: RegistroProducto = [1003, "Cemento", CategoriProducto.Material, 210.45, true];

export function inventario(): void {
  const [, nombre1, , precio1] = producto1;
  const [, nombre2, , precio2] = producto2;
  const [, nombre3, , precio3] = producto3;

  console.log("Nombre del producto 1:", nombre1, "| Precio unitario:", precio1.toFixed(2));
  console.log("Nombre del producto 2:", nombre2, "| Precio unitario:", precio2.toFixed(2));
  console.log("Nombre del producto 3:", nombre3, "| Precio unitario:", precio3.toFixed(2));
}
