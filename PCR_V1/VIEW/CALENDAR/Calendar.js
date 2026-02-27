document.addEventListener("DOMContentLoaded", () => {

  const container = document.getElementById("gamesContainer");
  const searchInput = document.getElementById("searchGame");

  let jogos = [
    {
      data: "2026-02-05T18:00:00",
      casa: "PCR",
      fora: "Benfica",
      pavilhao: "Pavilhão Municipal",
      resultado: "3 - 2"
    },
    {
      data: "2026-02-10T21:30:00",
      casa: "Sporting",
      fora: "PCR",
      pavilhao: "João Rocha",
      resultado: "5 - 1"
    },
    {
      data: "2026-02-25T20:00:00",
      casa: "PCR",
      fora: "Braga",
      pavilhao: "Pavilhão Municipal",
      resultado: null
    },
    {
      data: "2026-03-02T16:00:00",
      casa: "Porto",
      fora: "PCR",
      pavilhao: "Dragão Arena",
      resultado: null
    },
        {
      data: "2026-02-10T21:30:00",
      casa: "Sporting",
      fora: "PCR",
      pavilhao: "João Rocha",
      resultado: "5 - 1"
    },
    {
      data: "2026-02-25T20:00:00",
      casa: "PCR",
      fora: "Braga",
      pavilhao: "Pavilhão Municipal",
      resultado: null
    },
    {
      data: "2026-03-02T16:00:00",
      casa: "Porto",
      fora: "PCR",
      pavilhao: "Dragão Arena",
      resultado: null
    }
    
  ];

  /* =========================
     CRIAR CARD
  ========================== */

function criarCard(jogo, passado = false, destaque = false) {

  const data = new Date(jogo.data);

  const hora = data.toLocaleTimeString("pt-PT", {
    hour: "2-digit",
    minute: "2-digit"
  });

  const dia = data.toLocaleDateString("pt-PT", {
    day: "2-digit",
    month: "2-digit"
  });

  return `
    <div class="game-card 
        ${passado ? "past" : "future"} 
        ${destaque ? "next-game" : ""}">
      
      <div class="game-time">
        ${dia} • ${hora}
      </div>

      <div class="game-teams">
        <div class="team">${jogo.casa}</div>

        <div class="score">
          ${passado && jogo.resultado ? jogo.resultado : "vs"}
        </div>

        <div class="team">${jogo.fora}</div>
      </div>

      <div class="game-location">
        ${jogo.pavilhao}
      </div>

    </div>
  `;
}

  /* =========================
     RENDER
  ========================== */

function renderJogos(lista) {

  const agora = new Date();

  const passados = lista
    .filter(j => new Date(j.data) < agora)
    .sort((a,b) => new Date(b.data) - new Date(a.data));

  const futuros = lista
    .filter(j => new Date(j.data) >= agora)
    .sort((a,b) => new Date(a.data) - new Date(b.data));

  const proximoId = futuros.length > 0 ? futuros[0].data : null;

  container.innerHTML = `

    <div id="pastGames">
      <div class="section-title">RESULTADOS</div>
      ${passados.map(j => criarCard(j, true)).join("")}
    </div>

    <div id="futureGames">
      <div class="section-title">PRÓXIMOS JOGOS</div>
      ${futuros.map(j => criarCard(j, false, j.data === proximoId)).join("")}
    </div>

  `;

  setTimeout(() => {
    const futureSection = document.getElementById("futureGames");

    if (futureSection) {
      window.scrollTo({
        top: futureSection.offsetTop - 20,
        behavior: "instant"
      });
    }
  }, 50);
}

  /* =========================
     PESQUISA
  ========================== */

  if (searchInput) {
    searchInput.addEventListener("input", () => {

      const termo = searchInput.value.toLowerCase();

      const filtrados = jogos.filter(j =>
        j.casa.toLowerCase().includes(termo) ||
        j.fora.toLowerCase().includes(termo) ||
        j.pavilhao.toLowerCase().includes(termo)
      );

      renderJogos(filtrados);

    });
  }

  /* =========================
     NAVBAR SCROLL
  ========================== */

  let lastScroll = 0;

  window.addEventListener("scroll", () => {

    const navbar = document.getElementById("navBar");
    if (!navbar) return;

    const currentScroll = window.pageYOffset;

    if (currentScroll > lastScroll && currentScroll > 60) {
      navbar.classList.add("hidden");
    } else {
      navbar.classList.remove("hidden");
    }

    lastScroll = currentScroll;
  });

  renderJogos(jogos);

});