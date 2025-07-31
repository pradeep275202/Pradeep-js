// var a = 20; // global

// {
//   var a = 30; // global 
// }
// console.log(a);

// console.log(a)
// var a = 20; // give me output for undifined

let a = 10;
{ 
          let a = 20;
          console.log("inside :",a)
}
console.log("outside :",a)

