// 1-masala
Array.prototype.double = function() {
  return this.map(num => num * 2);
};

// 2-masala
String.prototype.reverse = function() {
  return this.split('').reverse().join('');
};

// 3-masala
function User(name) {
  this.name = name;
}

User.prototype.sayHello = function() {
  return `Hello ${this.name}`;
};

// 4-masala
function Car(name) {
  this.name = name;
}

Car.prototype.getName = function() {
  return this.name;
};

// 5-masala
Array.prototype.myConcat = function(arr) {
  return [...this, ...arr];
};

// 6-masala
Object.prototype.myKeys = function() {
  return Object.keys(this);
};

// 7-masala
Object.prototype.sayHi = function() {
  return "Hi";
};

delete Object.prototype.sayHi;

const obj = {};
const checkDeleted = !obj.sayHi; // true

// 8-masala
String.prototype.toUpperCustom = function() {
  return this.toUpperCase();
};

// 9-masala
Array.prototype.sum = function() {
  return this.reduce((acc, val) => acc + val, 0);
};

// 10-masala
Object.prototype.valuesSum = function() {
  return Object.values(this).reduce((acc, val) => acc + val, 0);
};