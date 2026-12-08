const toast = document.getElementById("toast");
let toastTimer;
function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

document.querySelectorAll(".eye").forEach(button => {
  button.addEventListener("click", () => {
    const input = button.parentElement.querySelector("input");
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    button.setAttribute("aria-label", show ? "Hide password" : "Show password");
    button.textContent = show ? "◎" : "◉";
  });
});

document.querySelectorAll(".signup-form").forEach(form => {
  form.addEventListener("submit", event => {
    event.preventDefault();
    const feedback = form.querySelector(".form-feedback");
    feedback.classList.remove("error");
    feedback.textContent = "";

    if (!form.reportValidity()) return;
    const password = form.elements.password.value;
    const confirm = form.elements.confirm.value;
    if (password !== confirm) {
      feedback.textContent = "Passwords do not match. Please try again.";
      feedback.classList.add("error");
      form.elements.confirm.focus();
      return;
    }
    if (form.dataset.form === "premium" && !form.elements.terms.checked) {
      feedback.textContent = "Please agree to the Terms & Privacy Policy.";
      feedback.classList.add("error");
      form.elements.terms.focus();
      return;
    }

    feedback.textContent = "Account details validated successfully!";
    notify("Signup form submitted successfully (demo only).");
    form.reset();
    form.querySelectorAll(".field input[type=text]").forEach(input => {
      if (input.name === "password" || input.name === "confirm") input.type = "password";
    });
  });
});

document.querySelectorAll(".social").forEach(button => {
  button.addEventListener("click", () => {
    notify(`${button.dataset.provider} sign-in is a UI demo. Connect OAuth to enable it.`);
  });
});

document.querySelectorAll('a[href="#login"], a[href="#terms"]').forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    notify(link.getAttribute("href") === "#login"
      ? "Connect this link to your login page."
      : "Add your Terms & Privacy Policy page URL here.");
  });
});
