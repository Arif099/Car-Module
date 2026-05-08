// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

const Car = require('./vehicle');

const car1 = new Car('Toyota', 'Corolla', 2019);
const car2 = new Car('Honda', 'Civic', 2020);

car1.getCarInfo();
car2.getCarInfo();
