
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const rol = document.getElementById("rol").value;

      localStorage.setItem("rolUsuario", rol);
      
      if (rol === "admin") {
        window.location.href = "dashboardAdmin.html";
      } else if (rol === "tecnico") {
        window.location.href = "dashboardTecnico.html";
      } else if (rol === "asistente") {
        window.location.href = "dashboardAsistente.html";
      }
    });
  }
});

