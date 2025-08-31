let likes = 1000;
function likePost(){
          return ++likes;

}
console.log(likePost());
console.log(likes)


let score = 12;
let result = score >= 20 ? "A" : score >=15 ? "B" : score >= 10 ? "C" : "fail"
console.log(result)

let x = 3;
let y = x++;
console.log(x,y)

let count = 10;

if(count--  === 5){
          console.log("matched")
}else{
          console.log("not matched")
}