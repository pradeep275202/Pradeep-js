//                  ====== Function ke prakar =====

// 1. Function declaration
function ak() {
  console.log("hello");
}
ak();

// 2.function expression
let a = function () {
  console.log("this is a function expression");
};
a();

// 3.Fat Arrow function

let arrow = (a, b) => {
  return a * b;
};
let result = arrow(5, 10);
console.log(result);

//Parameter and arguments
function add(v1, v2) {
  // yaha par v1 aur v2 parmeters hai
  console.log(v1 + v2);
}
add(5, 10); //ese arguments kahte hai

// 4.rest(...)
function abcd(...value) {
  console.log(value);
}
abcd(5, 10, 20, 5, 1, 90, 25);

// 5. return valuse and early returns
// return mtlb jaha se aaya hai wahi daal dega
function ak() {
  return 12;
}
let jk = ak();
console.log(jk);

// 6. first class function -> function ko value ki trh treat kar sakta hai
function val(abcs) {
  abcs();
}
val(function () {
  console.log("this is a first class function");
});

// 7.High order function -> o function hota hai jo koe return kare function ya fir
// accept kare ek function apen parametr me

function highOrder() {
  return function () {
    console.log("hey");
  };
}
highOrder()();

// Pure impure function
//pure -> Aisa function jo bahar ki value ko naa badle wo hai pure function
// impure -> Aisa function jo bahar ki vakue ko badal de wo hai impure function

let value = 12;
function pure() {
  console.log("Pure function");
}
pure();

let sk = 12;
function hui() {
  sk++;
  console.log(sk);
}
hui();

// Closure
// ek esa function jo return kare ek aur function aur return hone wala function
//  hmesa use karega parent function ka koe variable

function closure() {
  let name = "Abhishek";
  return function () {
    console.log(name);
  };
}
closure()();

//lexical scoping
function lexical() {
  let ab = 12;
  function defg() {
    let b = 13;
    function ghi() {
      let c = 14;
    }
  }
}

//IIFE (immediately invoked function expression )

(function(){
          console.log("shyam")

}) ()

//Hoisting difference between declaration and expression

ash()
function ash(){
          console.log("hello")
}

