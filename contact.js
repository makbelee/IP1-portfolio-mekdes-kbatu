// js/contact.js
const form = document.getElementById("contact-form");
const statusBox = document.getElementById("form-status");

function setFieldError(inputId, errorId, message) {
  const errEl = document.getElementById(errorId);
  const inputEl = document.getElementById(inputId);
  if (errEl) errEl.textContent = message;
  if (inputEl) inputEl.setAttribute("aria-invalid", String(Boolean(message)));
}

function validateForm() {
  let valid = true;

  const nameInput = document.getElementById("name");
  if (!nameInput || nameInput.value.trim().length < 2) {
    setFieldError("name", "name-error", "Please enter at least 2 characters.");
    valid = false;
  } else {
    setFieldError("name", "name-error", "");
  }

  const emailInput = document.getElementById("email");
  if (!emailInput || !emailInput.checkValidity()) {
    setFieldError("email", "email-error", "Enter a valid email address.");
    valid = false;
  } else {
    setFieldError("email", "email-error", "");
  }

  const serviceInput = document.getElementById("service");
  if (!serviceInput || !serviceInput.value) {
    setFieldError("service", "service-error", "Select a service option.");
    valid = false;
  } else {
    setFieldError("service", "service-error", "");
  }

  const modeChecked = form ? form.querySelector('input[name="mode"]:checked') : null;
  const modeErr = document.getElementById("mode-error");
  if (!modeChecked) {
    if (modeErr) modeErr.textContent = "Choose a work mode.";
    valid = false;
  } else if (modeErr) {
    modeErr.textContent = "";
  }

  const msgInput = document.getElementById("message");
  if (!msgInput || msgInput.value.trim().length < 15) {
    setFieldError("message", "message-error", "Write at least 15 characters.");
    valid = false;
  } else {
    setFieldError("message", "message-error", "");
  }

  const privacyInput = document.getElementById("privacy");
  if (!privacyInput || !privacyInput.checked) {
    setFieldError("privacy", "privacy-error", "Confirm local-only submission.");
    valid = false;
  } else {
    setFieldError("privacy", "privacy-error", "");
  }

  return valid;
}

if (form && statusBox) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validateForm()) {
      statusBox.hidden = false;
      statusBox.textContent = "Please fix the highlighted fields above.";
      return;
    }

    const nameVal = document.getElementById("name").value.trim();
    statusBox.hidden = false;
    statusBox.textContent = `Thank you, ${nameVal}. Your inquiry was validated locally and was not sent to any server.`;
    form.reset();
  });
}