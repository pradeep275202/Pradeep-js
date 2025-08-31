let form = document.querySelector("form");
let nam = document.querySelector("name")
let role  = document.querySelector("role")
let bio = document.querySelector("bio")
let url = document.querySelector("url")

const userManager = {
  user: [],
  init: function () {
    form.addEventListener("submit", this.submitForm.bind(this));
  },
  submitForm: function (even) {
    even.preventDefault();
    this.user.push({
          name : nam.value,
          role: role.value,
          bio: bio.value,
          url:url.value,  


    })
  },
  addUser: function () {},
  removeUser: function () {},
};
userManager.init();
