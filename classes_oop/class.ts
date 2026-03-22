class Car {
    constructor(public make: string, public model: string, public year: number) {
    }

    getCarInfo(): string {
        return `${this.year} ${this.make} ${this.model}`;
    }
}

const myCar = new Car("Toyota", "Corolla", 2020);
console.log(myCar.getCarInfo());    