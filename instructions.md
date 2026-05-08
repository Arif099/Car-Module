I've prepared a simple coding exercise for you based on your requirements:

**Objective:** Create a module called `vehicle.js` that includes a `Car` class with fields and methods. Use camel case, template literals with `console.log`, and follow the given guidelines for variable names and loops.

## Steps
1. Create a file called `vehicle.js` and define a `Car` class.
```javascript
class Car {
```
2. Add a constructor with `make`, `model`, and `year` parameters, and assign them to instance variables inside the constructor.
```javascript
  constructor(make, model, year) {
    this.make = make;
    this.model = model;
    this.year = year;
  }
```
3. Create a `getCarInfo` method for the `Car` class that outputs car information using template literals.
```javascript
  getCarInfo() {
    console.log(`Make: ${this.make}, Model: ${this.model}, Year: ${this.year}`);
  }
}
```
4. Export the `Car` class.
```javascript
module.exports = Car;
```
5. In another file (e.g., `index.js`), import the `Car` class and create a few instances of the class.
```javascript
const Car = require('./vehicle');

const car1 = new Car('Toyota', 'Corolla', 2019);
const car2 = new Car('Honda', 'Civic', 2020);
```
6. Use the `getCarInfo` method on each instance of the `Car` class.
```javascript
car1.getCarInfo();
car2.getCarInfo();
```

Expected Outputs:
```
Make: Toyota, Model: Corolla, Year: 2019
Make: Honda, Model: Civic, Year: 2020
```

<details>
<summary>Full Code</summary>

`vehicle.js`

```javascript
class Car {
  constructor(make, model, year) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  getCarInfo() {
    console.log(`Make: ${this.make}, Model: ${this.model}, Year: ${this.year}`);
  }
}

module.exports = Car;
```

`index.js`

```javascript
const Car = require('./vehicle');

const car1 = new Car('Toyota', 'Corolla', 2019);
const car2 = new Car('Honda', 'Civic', 2020);

car1.getCarInfo();
car2.getCarInfo(),
```

</details>