// use map() to square each numbers
let arr = [1,2,3,4,5,6]
let newarr = arr.map(function(val){
          return val*val
                  

})
console.log(newarr)


// use filter() to keep numbers greater than 10:
let arr1 = [1,2,35,2,4,5,20,2]
let newarr1 = arr1.filter(function(val1){
          return val1 > 10

})
console.log(newarr1)

//  use .reduce() to find the sum of this array
let arr2 = [1,2,35,2,4,5,20,2]
let add = arr2.reduce(function(a,b){
          return a+b

},0)
console.log(add)

// use .some() to  check if any student has scored below 35:
let arr4 = [5,22,45,42,34,114]
let som = arr4.some(function(val3){
          return val3 < 35

})
console.log(som)

// use .every() to check if all numbers are even
let arr5 = [5,21,63,35,56] 
let even = arr5.every(function(val5){
          return arr5%2 ==0 

})
console.log(even)

// destructure this array to get firstname and lastname

let dest = ["firstName","LastName"]
let[firatname,lastname ] = dest
console.log(firatname)
console.log(lastname)


// merge two arrays using spread operator
let a = [1,2,3]
let b = [4,5,6]

let c =[...a,...b]
console.log(c )


// clone this array  properly ( not refrence)
let arr6 = [1,2,3]
let newar = [...arr6]
console.log(newar)
