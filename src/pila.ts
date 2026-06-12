// inciso 3: pila - historial de navegacion

// interfaz e implementacion

interface IPila<T> {
  apilar(elemento: T): void;
  desapilar(): T | undefined;
  tope(): T | undefined;
  tamanio(): number;
  estaVacia(): boolean;
}

class PilaArreglo<T> implements IPila<T> {
  private elementos: T[] = [];

  apilar(elemento: T): void {
    this.elementos.push(elemento);
  }

  desapilar(): T | undefined {
    return this.elementos.pop();
  }

  tope(): T | undefined {
    return this.elementos[this.elementos.length - 1];
  }

  tamanio(): number {
    return this.elementos.length;
  }

  estaVacia(): boolean {
    return this.elementos.length === 0;
  }
}

// simulacion de navegacion

export function pila(): void {
  const historial = new PilaArreglo<string>();

  historial.apilar("google.com");
  historial.apilar("unah.edu.hn");
  historial.apilar("campus.unah.edu.hn");
  historial.apilar("correo.unah.edu.hn");

  console.log("Pagina actual:", historial.tope());

  console.log("Atras:", historial.desapilar());
  console.log("Atras:", historial.desapilar());

  console.log("Paginas en historial:", historial.tamanio());
}
