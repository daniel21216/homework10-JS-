// Показывать/скрывать пароль
document.querySelectorAll(".icon-password").forEach(icon => {
  icon.addEventListener("click", () => {
    const input = document.getElementById(icon.dataset.target);
    const isPassword = input.type === "password";

    input.type = isPassword ? "text" : "password";
    icon.classList.toggle("fa-eye");
    icon.classList.toggle("fa-eye-slash");
  });
});

// Проверка совпадения паролей
document.getElementById("passwordForm").addEventListener("submit", e => {
  e.preventDefault();

  const pass1 = document.getElementById("password1").value.trim();
  const pass2 = document.getElementById("password2").value.trim();
  const error = document.getElementById("error");

  if (pass1 === pass2 && pass1 !== "") {
    alert("You are welcome");
    error.textContent = "";
  } else {
    error.textContent = "Нужно ввести одинаковые значения";
  }
});
