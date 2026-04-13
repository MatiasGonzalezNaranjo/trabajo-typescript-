class Car {
  constructor(public plate: string, public entryTime: number) {}
}

class ParkingLot {
  private cars: Car[] = [];
  private ratePerHour: number = 2000;

  enter(car: Car): void {
    this.cars.push(car);
    console.log(`Vehículo ${car.plate} ingresó al parqueadero.`);
  }

  exit(plate: string, exitTime: number): void {
    const car = this.cars.find(c => c.plate === plate);
    if (!car) {
      console.log("Vehículo no encontrado.");
      return;
    }
    const hours = Math.ceil((exitTime - car.entryTime) / 3600);
    const fee = hours * this.ratePerHour;
    console.log(`Vehículo ${plate} salió. Tiempo: ${hours}h. Total a pagar: $${fee}`);
    this.cars = this.cars.filter(c => c.plate !== plate);
  }
}

// Ejemplo
const parqueadero = new ParkingLot();
parqueadero.enter(new Car("ABC123", 0));
parqueadero.exit("ABC123", 7200); // 2 horas después