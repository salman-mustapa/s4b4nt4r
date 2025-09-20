// Tab Switching
document.querySelectorAll(".nav-link").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach(btn => btn.classList.remove("active"));
    document.querySelectorAll(".tab-pane").forEach(tab => tab.classList.remove("active"));

    button.classList.add("active");
    document.getElementById(button.dataset.tab).classList.add("active");
  });
});

// Simulate running commands
function runCommand(cmd) {
  const terminal = document.getElementById("terminal");
  terminal.innerHTML += `\n> Running: ${cmd}...`;
  setTimeout(() => {
    terminal.innerHTML += `\n[+] ${cmd} completed successfully!`;
    terminal.scrollTop = terminal.scrollHeight;
  }, 1000);
}
