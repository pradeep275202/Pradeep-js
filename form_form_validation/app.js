let form = document.querySelector("form");
let nam = document.querySelector("#name");

form.addEventListener("submit", function (dets) {
  dets.preventDefault();
  // console.log(nam.value)
  if (nam.value.length <= 2) {
    document.querySelector("#ak").style.display = "initial";
  } else {
    document.querySelector("#ak").style.display = "none";
  }
});
