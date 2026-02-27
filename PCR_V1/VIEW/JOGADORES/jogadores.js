document.addEventListener("DOMContentLoaded", () => {

  let jogadores = [
    { nome: "João Silva", numero: 10, golos: 12, foto: "https://randomuser.me/api/portraits/men/32.jpg" },
    { nome: "Pedro Costa", numero: 7, golos: 8, foto: "https://randomuser.me/api/portraits/men/45.jpg" },
    { nome: "Miguel Santos", numero: 23, golos: 3, foto: "https://randomuser.me/api/portraits/men/22.jpg" },
    { nome: "Rafael Gomes", numero: 5, golos: 15, foto: "https://randomuser.me/api/portraits/men/11.jpg" },
    { nome: "João Silva", numero: 10, golos: 12, foto: "https://randomuser.me/api/portraits/men/32.jpg" },
    { nome: "Pedro Costa", numero: 7, golos: 8, foto: "https://randomuser.me/api/portraits/men/45.jpg" },
    { nome: "Miguel Santos", numero: 23, golos: 3, foto: "https://randomuser.me/api/portraits/men/22.jpg" },
    { nome: "Rafael Gomes", numero: 5, golos: 15, foto: "https://randomuser.me/api/portraits/men/11.jpg" },
    { nome: "Martim Gomes", numero: 15, golos: 5, foto: "https://randomuser.me/api/portraits/men/11.jpg" }
  ];

  const lista = document.getElementById("listaJogadores");
  const searchInput = document.getElementById("searchInput");
  const filters = document.querySelectorAll(".filter");

  /* =========================
     CAROUSEL
  ========================== */

  const carousel = document.querySelector(".carousel");
  const track = document.querySelector(".carousel-track");
  const cards = document.querySelectorAll(".highlight-card");
  const nextBtn = document.querySelector(".carousel-btn.next");
  const prevBtn = document.querySelector(".carousel-btn.prev");

  let index = 0;
  const total = cards.length;

function updateSlide() {
  const gap = 20;
  const cardWidth = cards[0].offsetWidth + gap;

  track.style.transform = `translateX(-${index * cardWidth}px)`;

  cards.forEach(card => card.classList.remove("active"));
  cards[index].classList.add("active");

  updateButtons(); 
}

  function nextSlide() {
    if (index < total - 1) {
      index++;
      updateSlide();
    }
  }

  function prevSlide() {
    if (index > 0) {
      index--;
      updateSlide();
    }
  }

  function updateButtons() {
  prevBtn.style.opacity = index === 0 ? "0.05" : "1";
  nextBtn.style.opacity = index === total - 1 ? "0.05" : "1";

  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === total - 1;
  }

  // auto slide
  let autoSlide = setInterval(nextSlide, 20000);

  // setas
  nextBtn?.addEventListener("click", () => {
    clearInterval(autoSlide);
    nextSlide();
  });

  prevBtn?.addEventListener("click", () => {
    clearInterval(autoSlide);
    prevSlide();
  });

  // mostrar botões no mobile ao tocar
  carousel.addEventListener("click", () => {
    document.querySelectorAll(".carousel-btn").forEach(btn => {
      btn.style.opacity = "1";
      btn.style.pointerEvents = "auto";
    });

    setTimeout(() => {
      document.querySelectorAll(".carousel-btn").forEach(btn => {
        btn.style.opacity = "0";
        btn.style.pointerEvents = "none";
      });
    }, 3000);
  });

  // recalcular ao redimensionar
  window.addEventListener("resize", updateSlide);

  updateSlide();

  /* =========================
     RENDER LISTA
  ========================== */

  function render(listaJogadores) {
    lista.innerHTML = listaJogadores.map(jogador => `
      <div class="player-row">
        <div class="col-left">
          <img src="${jogador.foto}" class="player-photo">
          <span class="player-name">${jogador.nome}</span>
        </div>

        <div class="col-number">
          #${jogador.numero}
        </div>

        <div class="col-goals">
          ${jogador.golos}
        </div>
      </div>
    `).join("");
  }

  function updateHighlights() {
    let melhor = [...jogadores].sort((a,b) => b.golos - a.golos)[0];
    let totalGolos = jogadores.reduce((acc,j) => acc + j.golos, 0);

    document.getElementById("melhorMarcador").innerHTML = `
      <div class="highlight-title">Melhor Marcador</div>
      <div class="highlight-main">
        ${melhor.nome}<br>
        ${melhor.golos} golos
      </div>
    `;

    document.getElementById("totalGolos").innerHTML = `
      <div class="highlight-title">Total de Golos da Equipa</div>
      <div class="highlight-main">
        ${totalGolos} golos marcados
      </div>
    `;
  }

  /* =========================
     FILTROS
  ========================== */

  filters.forEach(btn => {
    btn.addEventListener("click", () => {

      filters.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      let filtro = btn.dataset.filter;
      let copia = [...jogadores];

      if (filtro === "asc") copia.sort((a,b) => a.golos - b.golos);
      if (filtro === "desc") copia.sort((a,b) => b.golos - a.golos);
      if (filtro === "numero") copia.sort((a,b) => a.numero - b.numero);

      render(copia);
    });
  });
/* =========================
   🔄 FILTROS INTELIGENTES
========================== */

let golosOrder = null;   // null | asc | desc
let numeroOrder = null;  // null | asc | desc

filters.forEach(btn => {
  btn.addEventListener("click", () => {

    let copia = [...jogadores];

    // Reset visual das outras setas
    filters.forEach(b => {
      if (b !== btn) {
        b.classList.remove("active");
        b.innerHTML = b.innerHTML
          .replace(" ↑", "")
          .replace(" ↓", "");
      }
    });

    if (btn.dataset.filter === "golos") {

      // alternar estado
      golosOrder = golosOrder === "asc" ? "desc" : "asc";
      numeroOrder = null;

      copia.sort((a,b) =>
        golosOrder === "asc"
          ? a.golos - b.golos
          : b.golos - a.golos
      );

      btn.classList.add("active");
      btn.innerHTML = `Golos ${golosOrder === "asc" ? "↑" : "↓"}`;

    }

    else if (btn.dataset.filter === "numero") {

      numeroOrder = numeroOrder === "asc" ? "desc" : "asc";
      golosOrder = null;

      copia.sort((a,b) =>
        numeroOrder === "asc"
          ? a.numero - b.numero
          : b.numero - a.numero
      );

      btn.classList.add("active");
      btn.innerHTML = `Nº Camisola ${numeroOrder === "asc" ? "↑" : "↓"}`;

    }

    else {

      golosOrder = null;
      numeroOrder = null;
      btn.classList.add("active");

    }

    render(copia);
  });
});

  /* =========================
     SEARCH
  ========================== */

  searchInput.addEventListener("input", () => {
    const termo = searchInput.value.toLowerCase();

    const filtrados = jogadores.filter(j =>
      j.nome.toLowerCase().includes(termo)
    );

    render(filtrados);
  });

  updateHighlights();
  render(jogadores);

});

