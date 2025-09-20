function logout() {
  alert("You have been logged out!");
  window.location.href = "login.html";
}

document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const pinInput = document.getElementById("pin");
  const errorMessage = document.getElementById("error-message");

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const pin = pinInput.value.trim();

      // Contoh PIN: 1337 -> Bisa diubah sesuai kebutuhan
      if (pin !== "1337") {
        errorMessage.textContent = "Invalid PIN. Access Denied!";
        errorMessage.style.display = "block";
        pinInput.value = "";
        pinInput.focus();
        return;
      }

      // Jika PIN benar
      errorMessage.style.display = "none";
      const button = loginForm.querySelector("button");
      button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> VERIFYING...';
      button.disabled = true;

      setTimeout(() => {
        window.location.href = "index.html";
      }, 1200);
    });
  }
});