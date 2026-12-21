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
  formMessage.style.color = "green";
  formMessage.textContent = "Password reset link has been sent to your email.";
});
