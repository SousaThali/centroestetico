// ---------- 1. Menu do celular ----------
// Pegamos os elementos do HTML pelo id
const botaoMenu = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

// Ao clicar no botão, liga/desliga a classe "aberto" (o CSS faz o resto)
botaoMenu.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  botaoMenu.setAttribute("aria-expanded", aberto);
});

// Ao clicar em um link do menu, fecha o menu
menu.addEventListener("click", (evento) => {
  if (evento.target.tagName === "A") {
    menu.classList.remove("aberto");
    botaoMenu.setAttribute("aria-expanded", "false");
  }
});

// ---------- 2. Texto do círculo de respiração ----------
const textoRespiro = document.getElementById("respiro-texto");
let inspirando = true;

// A cada 4 segundos (4000 ms) troca o texto, acompanhando a animação do CSS
setInterval(() => {
  inspirando = !inspirando;
  textoRespiro.textContent = inspirando ? "Inspire" : "Solte o ar";
}, 4000);

// ---------- 3. Validação do formulário ----------
const formulario = document.getElementById("form-agenda");
const aviso = document.getElementById("aviso");

function mostrarAviso(mensagem, erro) {
  aviso.textContent = mensagem;
  aviso.className = erro ? "aviso erro" : "aviso ok";
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault(); // impede a página de recarregar

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();

  if (nome === "") {
    mostrarAviso("Digite seu nome para continuar.", true);
    return;
  }

  if (!email.includes("@")) {
    mostrarAviso("Digite um e-mail válido, como nome@email.com.", true);
    return;
  }

  mostrarAviso(`Obrigada, ${nome}! Recebemos seu pedido e vamos responder no e-mail informado.`, false);
  formulario.reset();
});
