const email = document.getElementById("email");
const password = document.getElementById("password");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const success = document.getElementById("success");

let emailValid = false;
let passwordValid = false;

function checkSuccess() {
  if (emailValid && passwordValid) {
    emailError.style.display = "none";
    passwordError.style.display = "none";
    success.textContent = "All good to go";
  } else {
    success.textContent = "";
  }
}

email.addEventListener("change", () => {
  const value = email.value;

  emailValid =
    value.length > 3 &&
    value.includes("@") &&
    value.includes(".");

  emailError.style.display = emailValid ? "none" : "block";

  checkSuccess();
});

password.addEventListener("change", () => {
  passwordValid = password.value.length > 8;

  passwordError.style.display = passwordValid ? "none" : "block";

  checkSuccess();
});

document
  .getElementById("signupForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const confirmed = confirm(
      "Are you sure you want to submit?"
    );

    if (confirmed) {
      alert("Successful signup!");
    } else {
      email.value = "";
      password.value = "";

      emailValid = false;
      passwordValid = false;

      emailError.style.display = "block";
      passwordError.style.display = "block";
      success.textContent = "";

      location.reload();
    }
  });