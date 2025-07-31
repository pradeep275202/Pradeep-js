function getGrade(score) {
  if (score >= 90 && 100 >= score) {
    console.log("grade A++");
  } else if (score >= 80 && 89 >= score) {
    console.log("grade A");
  } else if (score >= 70 && 79 >= score) {
    console.log("grade B");
  } else if (score >= 60 && 69 >= score) {
    console.log("grade C");
  } else if (score >= 50 && 59 >= score) {
    console.log("grade D");
  } else {
    console.log("faile");
  }
}
getGrade(65);

// rock paper scissors logic

function rps(user, computer) {
  if (user === computer) return "Draw";
  if (user === "rock" && computer === "scissor") return "user";
  if (user === "scisoor" && computer === "paper") return "user";
  if (user === "paper" && computer === "rock") return "user";

  return "computer";
}
console.log(rps("rock", "rock"));
