// Frases motivacionais
const frases = [
  "Você é mais forte do que imagina.",
  "Cada dia é uma nova chance.",
  "Respire fundo. Você está indo bem.",
  "A calma é poder.",
  "Seu bem-estar importa."
];
document.getElementById("fraseMotivacional").textContent =
  frases[Math.floor(Math.random() * frases.length)];

// Modo escuro
document.getElementById("toggleTema").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Humor
document.querySelectorAll(".humor-opcoes button").forEach(btn => {
  btn.addEventListener("click", () => {
    localStorage.setItem("humorHoje", btn.textContent);
    document.getElementById("humorSalvo").textContent = "Você registrou: " + btn.textContent;
  });
});
const humorSalvo = localStorage.getItem("humorHoje");
if (humorSalvo) {
  document.getElementById("humorSalvo").textContent = "Você registrou: " + humorSalvo;
}

// Diário
function salvarDiario() {
  const texto = document.querySelector("textarea").value;
  localStorage.setItem("diarioHoje", texto);
  alert("Diário salvo!");
}

// Gráfico de humor (valores simulados)
const ctx = document.getElementById("graficoHumor").getContext("2d");
new Chart(ctx, {
  type: "bar",
  data: {
    labels: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"],
    datasets: [{
      label: "Humor (1=Ruim, 4=Ótimo)",
      data: [3, 2, 4, 1, 3, 4, 2],
      backgroundColor: "#8fd3f4"
    }]
  }
});

// Notificação para beber água
if (Notification.permission !== "granted") {
  Notification.requestPermission();
}
setInterval(() => {
  if (Notification.permission === "granted") {
    new Notification("💧 Hora de beber água!");
  }
}, 7200000); // a cada 2 horas