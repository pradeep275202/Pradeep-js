// all variables and document selections
let addNotes = document.querySelector("#addNote");
let formControle = document.querySelector(".form-container");
let closeButton = document.querySelector("#closeBtn");

const formContainer = document.querySelector(".form-container");
const fullnameInput = formContainer.querySelector("#fullname");
const hometownInput = formContainer.querySelector("#hometown");
const purposeTextarea = formContainer.querySelector("#purpose");
const imageUrlInput = formContainer.querySelector("#imageurl");
const catagrise = formContainer.querySelectorAll("input[name='category']");

// // Example usage: log each element
// console.log(fullnameInput);
// console.log(hometownInput);
// console.log(purposeTextarea);
// console.log(imageUrlInput);
// console.log(importantRadio);
// console.log(emergencyRadio);
// console.log(urgentRadio);
// console.log(noRushRadio);
// console.log(closeButton);
// console.log(createButton);

// code starts here
function saveTolocalSTorage(obj) {
  // let localvalue =  localStorage.getItem("tasks")
  if (localStorage.getItem("task") == null) {
    let oldTask = [];
    oldTask.push(obj);

    localStorage.setItem("task", JSON.stringify(oldTask));
  }
  else{
          let oldTasks = localStorage.getItem("tasks");
          oldTasks = JSON.parse(oldTasks)
          oldTasks.push(obj)
          localStorage.setItem("task",JSON.stringify(oldTasks))

  }
}

addNotes.addEventListener("click", function () {
  formControle.style.display = "block";
});
closeButton.addEventListener("click", function () {
  formControle.style.display = "none";
});

formContainer.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = fullnameInput.value.trim();
  const homeTown = hometownInput.value.trim();
  const purpose = purposeTextarea.value.trim();
  const imag = imageUrlInput.value.trim();

  let selected = false;
  catagrise.forEach(function (cat) {
    if (cat.checked) {
      let a = (selected = cat.value);
      console.log(a);
    }
  });

  if (name === "") {
    alert("please enter the name");
    return;
  }
  if (homeTown === "") {
    alert("please enter the homeTown");
    return;
  }
  if (purpose === "") {
    alert("plese enter the hime town");
    return;
  }
  if (imag === "") {
    alert("plese select the image url");
    return;
  }

  if (!selected) {
    alert("please select the category");
    return;
  }

  saveTolocalSTorage({
          fullnameInput,
          hometownInput,
          purpose,
          imageUrlInput,
          catagrise,
  })
});
