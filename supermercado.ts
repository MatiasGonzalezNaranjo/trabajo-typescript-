class Product {
  constructor(public name: string, public price: number) {}
}

class Cart {
  private items: Product[] = [];

  add(product: Product): void {
    this.items.push(product);
    console.log(`${product.name} agregado al carrito.`);
  }

  total(): number {
    return this.items.reduce((sum, item) => sum + item.price, 0);
  }
}

// Ejemplo
const cart = new Cart();
cart.add(new Product("Leche", 3500));
cart.add(new Product("Pan", 2500));
console.log("Total a pagar: $" + cart.total());