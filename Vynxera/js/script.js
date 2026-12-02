// Número do WhatsApp: 55 + DDD + número (troque só aqui)
const WHATS = "5551993300224";

// Botão flutuante do WhatsApp
document.getElementById("whats-btn").href = `https://wa.me/${WHATS}`;

// Menu do celular
const btn = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");
btn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  btn.setAttribute("aria-expanded", open);
});
menu.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => {
    menu.classList.remove("open");
    btn.setAttribute("aria-expanded", false);
  })
);

// O formulário abre o WhatsApp com a mensagem pronta
document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target;
  const texto = `Olá! Sou ${f.nome.value.trim()} (${f.email.value.trim()}).\nProjeto: ${f.tipo.value}\n${f.mensagem.value.trim()}`;
  window.open(`https://wa.me/${WHATS}?text=${encodeURIComponent(texto)}`, "_blank");
  document.getElementById("msg").textContent = "Abrindo o WhatsApp...";
  f.reset();
});

// Ano automático no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();
