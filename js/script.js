/* ============================================================
   Dropshipping do zero — scripts da landing page
   ============================================================

   CONFIGURAÇÃO — LINK DE COMPRA (checkout Kiwify)
   Para trocar o destino dos botões, edite a linha abaixo E os
   href dos anchors com data-compra no index.html (que já trazem
   o checkout direto, para o botão funcionar mesmo sem JS).
   ============================================================ */

const LINK_COMPRA = "https://pay.kiwify.com.br/mC7S4K5";

const linkCompraConfigurado = () => !LINK_COMPRA.includes("coloque-aqui");

/* ---------- aviso (toast) ---------- */

const toast = document.getElementById("toast");
let toastTimer;

function mostrarAviso(mensagem) {
  toast.textContent = mensagem;
  toast.classList.add("visivel");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visivel"), 4500);
}

/* ---------- botões de compra (âncoras) ---------- */

document.querySelectorAll("[data-compra]").forEach((botao) => {
  if (linkCompraConfigurado()) {
    botao.href = LINK_COMPRA;
    botao.target = "_blank";
    botao.rel = "noopener noreferrer";
  } else {
    botao.addEventListener("click", (evento) => {
      evento.preventDefault();
      mostrarAviso(
        "Link de compra ainda não configurado. Edite a constante LINK_COMPRA no arquivo js/script.js."
      );
    });
  }
});

/* ---------- cupom de desconto: copiar com um clique ---------- */

const cupomBtn = document.getElementById("cupomBtn");

if (cupomBtn) {
  cupomBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("DROPSHIPPING");
      mostrarAviso("Cupom DROPSHIPPING copiado — cole-o no checkout da Kiwify para 20% de desconto.");
    } catch {
      mostrarAviso("Cupom DROPSHIPPING: 20% de desconto no checkout da Kiwify.");
    }
  });
}

/* ---------- cabeçalho: sombra ao rolar ---------- */

const header = document.getElementById("header");

function aoRolar() {
  header.classList.toggle("scrolled", window.scrollY > 8);
}

aoRolar();
window.addEventListener("scroll", aoRolar, { passive: true });

/* ---------- menu mobile ---------- */

const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");

function fecharMenu() {
  nav.classList.remove("aberto");
  navToggle.classList.remove("ativo");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Abrir menu");
}

navToggle.addEventListener("click", () => {
  const aberto = nav.classList.toggle("aberto");
  navToggle.classList.toggle("ativo", aberto);
  navToggle.setAttribute("aria-expanded", String(aberto));
  navToggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", fecharMenu);
});

/* ---------- FAQ (acordeão) ---------- */

const itensFaq = document.querySelectorAll(".faq-item");

itensFaq.forEach((item) => {
  const botao = item.querySelector(".faq-pergunta");
  const resposta = item.querySelector(".faq-resposta");

  botao.addEventListener("click", () => {
    const estavaAberto = item.classList.contains("aberto");

    // fecha os demais itens
    itensFaq.forEach((outro) => {
      outro.classList.remove("aberto");
      outro.querySelector(".faq-pergunta").setAttribute("aria-expanded", "false");
      outro.querySelector(".faq-resposta").style.maxHeight = null;
    });

    if (!estavaAberto) {
      item.classList.add("aberto");
      botao.setAttribute("aria-expanded", "true");
      resposta.style.maxHeight = resposta.scrollHeight + "px";
    }
  });
});

// mantém a altura correta ao redimensionar a janela
window.addEventListener("resize", () => {
  document.querySelectorAll(".faq-item.aberto .faq-resposta").forEach((resposta) => {
    resposta.style.maxHeight = resposta.scrollHeight + "px";
  });
});

/* ---------- filtro de módulos ---------- */

const busca = document.getElementById("buscaModulos");
const cartoesModulo = Array.from(document.querySelectorAll(".modulo"));
const contador = document.getElementById("contadorModulos");
const semResultado = document.getElementById("semResultado");
const botaoLimpar = document.getElementById("limparBusca");

function filtrarModulos() {
  const termo = busca.value.trim().toLowerCase();
  let visiveis = 0;

  cartoesModulo.forEach((cartao) => {
    const corresponde = !termo || cartao.textContent.toLowerCase().includes(termo);
    cartao.classList.toggle("oculto", !corresponde);
    if (corresponde) visiveis += 1;
  });

  contador.innerHTML = termo
    ? `<strong>${visiveis}</strong> de ${cartoesModulo.length} módulos`
    : `<strong>${cartoesModulo.length}</strong> módulos`;

  semResultado.hidden = visiveis > 0;
}

busca.addEventListener("input", filtrarModulos);

botaoLimpar.addEventListener("click", () => {
  busca.value = "";
  filtrarModulos();
  busca.focus();
});

/* ---------- animação de entrada (reveal) ---------- */

const revelaveis = document.querySelectorAll(".reveal");
const movimentoReduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (movimentoReduzido || !("IntersectionObserver" in window)) {
  revelaveis.forEach((elemento) => elemento.classList.add("visible"));
} else {
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revelaveis.forEach((elemento) => observador.observe(elemento));
}