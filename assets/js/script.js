const form = document.getElementById("contactForm");
const successMsg = document.getElementById("formSuccess");

const fields = {
  name: { el: document.getElementById("name"), error: document.getElementById("nameError") },
  email: { el: document.getElementById("email"), error: document.getElementById("emailError") },
  message: { el: document.getElementById("message"), error: document.getElementById("messageError") }
};

function setError(field, msg) {
  fields[field].error.textContent = msg;
  fields[field].el.style.borderColor = msg ? "#EF4444" : "";
}

function clearErrors() {
  Object.keys(fields).forEach(key => setError(key, ""));
  successMsg.textContent = "";
}

function validateForm() {
  let valid = true;
  clearErrors();

  const name = fields.name.el.value.trim();
  const email = fields.email.el.value.trim();
  const message = fields.message.el.value.trim();

  if (!name) { setError("name", "Please enter your name."); valid = false; }
  if (!email) { setError("email", "Please enter your email."); valid = false; }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setError("email", "Please enter a valid email address.");
    valid = false;
  }
  if (!message) { setError("message", "Please enter your message."); valid = false; }
  else if (message.length < 10) {
    setError("message", "Message must be at least 10 characters.");
    valid = false;
  }
  return valid;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validateForm()) return;
  successMsg.textContent = "✓ Message sent successfully! We'll get back to you soon.";
  form.reset();
});

Object.values(fields).forEach(({ el }) => {
  el.addEventListener("input", () => {
    clearErrors();
    el.style.borderColor = "";
  });
});
