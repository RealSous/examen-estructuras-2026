// inciso 4: cola - sistema de atencion al cliente

// interfaz e implementacion

interface ICola<T> {
  encolar(elemento: T): void;
  desencolar(): T | undefined;
  frente(): T | undefined;
  tamanio(): number;
  estaVacia(): boolean;
}

class ColaArreglo<T> implements ICola<T> {
  private elementos: T[] = [];

  encolar(elemento: T): void {
    this.elementos.push(elemento);
  }

  desencolar(): T | undefined {
    return this.elementos.shift();
  }

  frente(): T | undefined {
    return this.elementos[0];
  }

  tamanio(): number {
    return this.elementos.length;
  }

  estaVacia(): boolean {
    return this.elementos.length === 0;
  }
}

// simulacion de la caja

export function cola(): void {
  const caja = new ColaArreglo<string>();

  caja.encolar("Juan");
  caja.encolar("Maria");
  caja.encolar("Pedro");
  caja.encolar("Ana");
  caja.encolar("Carlos");

  console.log("Al frente de la fila:", caja.frente());

  console.log("Atendido:", caja.desencolar());
  console.log("Atendido:", caja.desencolar());
  console.log("Atendido:", caja.desencolar());

  console.log("Clientes esperando:", caja.tamanio());
}
