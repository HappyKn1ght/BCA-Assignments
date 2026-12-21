const form = document.querySelector("form");
const formMessage = document.getElementById("form-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.getElementById("email").value.trim();
  if (email === "" || !email.includes("@") || !email.includes(".")) {
    formMessage.style.color = "red";
    formMessage.textContent = "Please enter a valid email address.";
    return;
  }
  const password = document.getElementById("password").value;
  if (password === "") {
    formMessage.style.color = "red";
    formMessage.textContent = "Please enter your password.";
    return;
  }
  formMessage.style.color = "green";
  formMessage.textContent = "Login successful!";
});
