function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') node.className = v;
    else if (k === 'text') node.textContent = v;
    else node.setAttribute(k, v);
  }
  children.forEach(c => node.appendChild(c));
  return node;
}

function init() {
  const app = document.getElementById("app");

  const card = el("div", { class: "login-card" });
  const heading = el("h2", { text: "Login" });
  const form = el("form", {});

  // Email input
  const emailLabel = el("label", { for: "email", text: "Email" });
  const emailInput = el("input", { id: "email", type: "email", placeholder: "you@example.com" });
  const emailRow = el("div", { class: "form-row" }, [emailLabel, emailInput]);

  // Password input with eye toggle
  const passLabel = el("label", { for: "password", text: "Password" });
  const passInput = el("input", { id: "password", type: "password", placeholder: "Enter password" });
  const toggleBtn = el("button", { type: "button", id: "togglePass", text: "👁️" });
  toggleBtn.addEventListener("click", () => {
    const hidden = passInput.getAttribute("type") === "password";
    passInput.setAttribute("type", hidden ? "text" : "password");
    toggleBtn.textContent = hidden ? "🙈" : "👁️";
  });

  const passWrapper = el("div", { class: "password-wrapper" }, [passInput, toggleBtn]);
  const passRow = el("div", { class: "form-row" }, [passLabel, passWrapper]);

  // Button
  const btn = el("button", { type: "submit", id: "loginBtn", text: "Login" });

  // Helper message
  const helper = el("div", { class: "helper", text: "" });

  form.append(emailRow, passRow, btn, helper);
  card.append(heading, form);
  app.append(card);

  // Validation helpers
  function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function showError(input, msg) {
    input.classList.add("input-error");
    helper.textContent = msg;
    helper.style.color = "red";
  }

  function clearError(input) {
    input.classList.remove("input-error");
    helper.textContent = "";
  }

  [emailInput, passInput].forEach(inp => inp.addEventListener("input", () => clearError(inp)));

  // Submit handler
  form.addEventListener("submit", e => {
    e.preventDefault();

    const emailVal = emailInput.value.trim();
    const passVal = passInput.value;

    if (!emailVal) return showError(emailInput, "Email is required.");
    if (!validateEmail(emailVal)) return showError(emailInput, "Enter a valid email address.");
    if (!passVal) return showError(passInput, "Password is required.");
    if (passVal.length < 6) return showError(passInput, "Password must be at least 6 characters.");

    // ✅ Safe Alert (no credentials shown)
    alert("✅ Login Successful! Welcome back 👋");

    // Optional green helper message inside form
    helper.textContent = "✅ Login Successful!";
    helper.style.color = "green";
    helper.classList.add("success");

    form.reset();

    // Hide message after 3 seconds (optional)
    setTimeout(() => {
      helper.textContent = "";
      helper.classList.remove("success");
    }, 3000);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}