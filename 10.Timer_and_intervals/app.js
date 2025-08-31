// let count = 10;
// let setint = setInterval(function () {
//   if (count >= 1) {
//     count--;
//     console.log(count);
//   } else {
//     clearInterval(setint);
//   }
// }, 1000);


let co = 1;
let set = setInterval(function(){
          if(100 >= co){
                    co++;
                    console.log(co)
          }
          else{
                    clearInterval(co)
          }
},1000)
