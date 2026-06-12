
// inciso 2: lista enlazada simple

// nodo e interfaz

class Nodo<T> {
  public valor: T;
  public siguiente: Nodo<T> | null;

  constructor(valor: T) {
    this.valor = valor;
    this.siguiente = null;
  }
}

interface ILista<T> {
  insertarAlFinal(valor: T): void;
  eliminarPrimero(): T | null;
  buscar(valor: T): boolean;
  tamaño(): number;
  imprimir(): void;
}

// implementacion

class ListaEnlazada<T> implements ILista<T> {
  private cabeza: Nodo<T> | null = null;

  insertarAlFinal(valor: T): void {
    const nuevo = new Nodo(valor);
    if (this.cabeza === null) {
      this.cabeza = nuevo;
    } else {
      let nodo = this.cabeza;
      while (nodo.siguiente !== null) {
        nodo = nodo.siguiente;
      }
      nodo.siguiente = nuevo;
    }
  }

  eliminarPrimero(): T | null {
    if (this.cabeza === null) return null;
    const eliminado = this.cabeza.valor;
    this.cabeza = this.cabeza.siguiente;
    return eliminado;
  }

  buscar(valor: T): boolean {
    let nodo = this.cabeza;
    while (nodo !== null) {
      if (nodo.valor === valor) return true;
      nodo = nodo.siguiente;
    }
    return false;
  }

  tamaño(): number {
    let total = 0;
    let nodo = this.cabeza;
    while (nodo !== null) {
      total++;
      nodo = nodo.siguiente;
    }
    return total;
  }

  imprimir(): void {
    let nodo = this.cabeza;
    while (nodo !== null) {
      console.log(nodo.valor);
      nodo = nodo.siguiente;
    }
  }
}

export function listaEnlazada(): void {
  const clientes = new ListaEnlazada<string>();

  clientes.insertarAlFinal("Roberto");
  clientes.insertarAlFinal("Diana");
  clientes.insertarAlFinal("Miguel");
  clientes.insertarAlFinal("Sofia");

  console.log("Existe Diana?", clientes.buscar("Diana"));
  console.log("Existe Andres?", clientes.buscar("Andres"));

  console.log("Primer cliente eliminado:", clientes.eliminarPrimero());

  console.log("Lista resultante:");
  clientes.imprimir();
}
