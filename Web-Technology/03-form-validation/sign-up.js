const formMessage = document.getElementById("form-message");
const form = document.querySelector("form");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fullName = document.getElementById("full-name").value.trim();
  if (fullName === "" || fullName.length < 3) {
    formMessage.style.color = "red";
    formMessage.textContent =
      "Please enter a valid full name (at least 3 characters)";
    return;
  }
  const email = document.getElementById("email").value.trim();
  if (email === "" || !email.includes("@") || !email.includes(".")) {
    formMessage.style.color = "red";
    formMessage.textContent = "Please enter a valid email address.";
    return;
  }
  const phone = document.getElementById("phone").value.trim();
  if (phone.length !== 10 || isNaN(phone)) {
    formMessage.style.color = "red";
    formMessage.textContent = "Please enter a valid 10-digit phone number.";
    return;
  }
  const dob = document.getElementById("dob").value;
  if (dob === "") {
    formMessage.style.color = "red";
    formMessage.textContent = "Please select your date of birth.";
    return;
  }
  const gender = document.querySelector('input[name="gender"]:checked');
  if (gender === null) {
    formMessage.style.color = "red";
    formMessage.textContent = "Please select your gender.";
    return;
  }
  const course = document.getElementById("course").value;
  if (course === "") {
    formMessage.style.color = "red";
    formMessage.textContent = "Please select your course.";
    return;
  }
  const password = document.getElementById("password").value;
  if (password === "" || password.length < 6) {
    formMessage.style.color = "red";
    formMessage.textContent = "Password must be at least 6 characters long.";
    return;
  }
  const confirmPassword = document.getElementById("confirm-password").value;
  if (confirmPassword === "" || confirmPassword !== password) {
    formMessage.style.color = "red";
    formMessage.textContent = "Passwords do not match.";
    return;
  }
  const terms = document.getElementById("terms").checked;
  if (!terms) {
    formMessage.style.color = "red";
    formMessage.textContent = "You must agree to the Terms and Conditions.";
    return;
  }
  formMessage.style.color = "green";
  formMessage.textContent = "Registration successful!";
});

form.addEventListener("reset", () => {
  formMessage.style.color = "gray";
  formMessage.textContent = "Reset successful!";
});
