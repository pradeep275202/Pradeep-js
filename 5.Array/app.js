let arr = [1, 2, 3, 4, 5];
console.log(arr);

//Accese value
let arr1 = [1, 2, 3, 4, 5, 6, 7, 8];
console.log(arr1[0]);

//Modify array
let arr2 = [1, 2, 3, 4, 5, 6, 7, 8];
arr2[2] = 555;
console.log(arr2);

//              ========== Array Methods ===============

// 1.push ->  array ke last me ek new value ko jodta hai
let arr3 = [1, 2, 3, 4, 5, 6];
arr3.push(10);
console.log(arr3);

// 2.pop method -> array ke last value ko hatata hai
let arr4 = [1, 2, 3, 4, 5, 6];
arr4.pop();
console.log(arr4);

// 3.shift method -> shift method suru ki value ko hatata hai
let arr5 = [1, 2, 3, 4, 5, 6];
arr5.shift();
console.log(arr5);

// 4.unshift ->yah method suru me value ko jodta hai
let arr6 = [1, 2, 3, 4, 5, 6];
arr6.unshift(0);
console.log(arr6);

//splice -> slice method se hm value ko kha se kaha tak hatana hai
let arr7 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
arr7.splice(0, 4);
console.log(arr7);

//slice -> es method se kha se kha tak value htana hai aur yah ek new array deta hai
let arr8 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let newArr = arr8.slice(0, 5);
console.log("old arr", arr8);
console.log("this is a new arr", newArr);

//reverce method -> yah array ko reverce karta hai
let arr9 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
arr9.reverse();
console.log(arr9);

// sort -> sort method hmes function accept karta hai jo 2 value dena padta hai aur
// return karna padta hai agr a-b diya tho assending hoga aur b-a diya tho dessending hoga

let arr10 = [5, 22, 25, 633, 45, 20, 90, 0];
let sr = arr10.sort(function (a, b) {
  return a - b;
});
console.log(sr);

// foreach
let arr11 = [90, 1, 23, 45, 11, 22];
arr11.forEach(function (val1) {
  console.log(val1 + 5);
});

//map -> jab bhi aapko aisa koe case dikh jaye jaha par ek array se naya array banaega
// and wo naya array valuse ko rkhega tab map lagega

// map sirph tab use karna jab aapko ek new array banaya hai picchle data base par
// map dikhte hi saath man mein me ek blank array bna liya karo

let arr12 = [25, 665, 21, 0, 10, 30, 22];
let newmap = arr12.map(function (val) {
  return 12;
});
console.log(newmap);

let arr13 = [25, 665, 21, 0, 10, 30, 22];
let newmap1 = arr13.map(function (val) {
  if (val > 20) return val;
});
console.log(newmap1);

//Filter -> yah true aur false me return karta hai
let arr14 = [25, 665, 21, 0, 10, 30, 22];
let filArr = arr14.filter(function (val12) {
  if (val12 > 20) return true;
});
console.log("d", filArr);

// reduce ->reduce method ka use jab ek array se ek value banani hi tab
let arr15 = [20, 23, 0, 25, 8888, 12, 62];
let ans = arr15.reduce(function (accumlator, Val3) {
  return accumlator + Val3;
}, 0);
console.log(ans);

// Find -> kisi bhi value ko dhundhne ke liye kiya jata hai
let arr16 = [1, 2, 3, 4, 5, 6];
let va = arr16.find(function (val5) {
  return val5 === 5;
});

// some ->
let arr17 = [1, 2, 3, 4, 5, 6];
let any = arr17.some(function (val6) {
  return val6 > 2;
});
console.log(any);

// every -> ager ek bhi condition glt hua tho false return karega
let arr18 = [1, 2, 3, 4, 5, 6];
let ev = arr18.every(function (val8) {
  return val8 > 3;
});
console.log(ev);
