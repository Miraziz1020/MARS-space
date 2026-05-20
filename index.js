let form = document.querySelector("form");
let id = document.querySelector("#id");
let pass = document.querySelector("#pass");
let alt = document.querySelector(".alert");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log(id.value);
  console.log(pass.value);

  if (id.value == 1234 && pass.value == 4321) {
    window.location.href = "./dashboard.html";
  } else {
   alert('id yoki parol notogri')
  }
});

let eye = document.querySelector("#eye");
let eyeslash = document.querySelector("#eyeslash");
eye.addEventListener("click", () => {
  pass.type = "text";
  eye.style.display = "none";
    eyeslash.style.display = "inline"
});
eyeslash.addEventListener("click", () => {
  pass.type = "password";
  eye.style.display = "inline";
  eyeslash.style.display = "none";
});


function chiqish() {
  window.location.href = "./index.html"
}