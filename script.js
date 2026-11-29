const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("contactForm");
form.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const errors = {
    name: name.length < 2 ? "Please enter at least 2 characters." : "",
    email: !emailPattern.test(email) ? "Please enter a valid email address." : "",
    message: message.length < 10 ? "Please enter a message of at least 10 characters." : ""
  };

  document.getElementById("nameError").textContent = errors.name;
  document.getElementById("emailError").textContent = errors.email;
  document.getElementById("messageError").textContent = errors.message;

  const feedback = document.getElementById("formFeedback");
  if (Object.values(errors).some(Boolean)) {
    feedback.textContent = "Please correct the highlighted fields and try again.";
    feedback.style.color = "#ff9292";
    return;
  }

  feedback.textContent = "All fields look good! This demo form is validated, but it is not connected to an email service yet.";
  feedback.style.color = "#b6f36a";
  form.reset();
});