// use the rest parameter to accept any number of scores and return total
function getSore(...scores) {
  let total = 0;
  scores.forEach(function (val) {
    total = total + val;
  });
  return total;
}
let allScore = getSore(12, 20, 22, 10, 90, 355);
console.log(allScore);

//Write a BMI calculator
function bmi(weight, height) {
  return weight / (height * height);
}
console.log(bmi(69, 1.7).toFixed(2));

//create a reusable discount calculator(HOF)
function discountCalculator(discount) {
  return function (price) {
    return price - price * (discount / 100);
  };
}
let ten = discountCalculator(10);
let twety = discountCalculator(20);
console.log(ten(1200));
console.log(twety(1200));

//Build counting using closer
function counter() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}
let c = counter();
console.log(c());
console.log(c());
console.log(c());
console.log(c());
console.log(c());

let d = counter();
console.log(d());
console.log(d());
console.log(d());

//Create a functuion  transform a value
function double(val) {
  return val * 2;
}
console.log(double(15));

// use IIFE isolate variable
(function () {
  const password = "secret password";
  console.log(password);
});
// console.log(password) 
