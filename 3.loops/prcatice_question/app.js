// Q1. print number from 1 to 10 using a for loop4
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// print numbr 10 to 1 using a while loop
let i = 10;
while (i >= 1) {
  console.log(i);
  i--;
}

//Print even number from 1 to 20 using for loop
for (let i = 1; i <= 20; i++) {
  if (i % 2 == 0) {
    console.log(i);
  }
}

// Print even  number from 1 to 15 using while loop
let j = 1;
while (j <= 15) {
  if (j % 2 == 1) {
    console.log("ak", j);
  }
  j++;
}

// Print the multiplication table of 5
for (let i = 1; i <= 10; i++) {
  console.log(`5 * ${i} ==`, i * 5);
}

// find the even  number and odd number from 0 to 100 using a loop
// let ak = prompt("please enter the your number");
// for (let i = 0; i <= 100; i++) {
//   if (i % 2 == 0) {
//     if (i == ak) {
//       console.log("this is even number");
//     }else{
//           console.log("this is not even number")
//     }
//   }
// }

// find the sum number from 0-100 using a loop
let sum = 0;
for (let i = 0; i <= 100; i++) {
  sum += i;
}
console.log(sum);

// Print all numbers between 1 to 50 that a divided by 3
for (let i = 0; i <= 50; i++) {
  if (i % 3 == 0) {
    console.log(i);
  }
}

// "1 is odd ","2 is even"
for (let i = 0; i <= 100; i++) {
  if (i % 2 == 0) {
    console.log(i, "this is even number");
  } else {
    console.log(i, "this is a odd  number");
  }
}

// stop at  first multiple of 7
// write to loop 0 to 100  that:
//     . Prints each number
//     . stop completly when it finds  the first number  divisible  by 7
for (let i = 1; i <= 100; i++) {
  console.log(i);
  if (i % 7 == 0) {
    break;
  }
}

// find the number that is even or number
let a = prompt("please enter the value");
for (let i = 0; i < a; i++) {
  if (a % 2 == 0) {
    console.log("this is a even number");
  } else {
    console.log("this is odd number");
  }
}

// skip the 3 number that in
for (let i = 0; i < 20; i++) {
  if (i == 3) continue;
  console.log(i);
}

// print the first 5 odd number
let count = 0;
for (let i = 0; i <= 100; i++) {
  if (i % 2 == 1) {
    count++;
    console.log(i);
  }
  if(count == 5) break;
}
