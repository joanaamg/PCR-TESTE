document.addEventListener("DOMContentLoaded", () => {
  // ======================================
  // 🔹 Dados fictícios – substitui com dados reais
  // ======================================
  const lastGames = ['V', 'D', 'E', 'V', 'V']; // últimos 5 jogos
  const totalWins = 18;
  const totalLosses = 7;
  const totalDraws = 5;
  
  const jogos = [
    { jogo: 1, golos: 2 },
    { jogo: 2, golos: 0 },
    { jogo: 3, golos: 1 },
    { jogo: 4, golos: 3 },
    { jogo: 5, golos: 1 },
    { jogo: 6, golos: 2 }
  ];

  // ======================================
  // 🔹 Render últimos 5 jogos
  // ======================================
  const lastResultsDiv = document.getElementById("lastResults");

  lastResultsDiv.innerHTML = lastGames.map(r => {
    return `<div class="result ${r}">${r}</div>`;
  }).join("");

  // ======================================
  // 🔹 Gráfico de vitórias/derrotas (Donut)
  // ======================================
  const winLossCtx = document.getElementById('winLossChart').getContext('2d');
  new Chart(winLossCtx, {
    type: 'doughnut',
    data: {
      labels: ['Vitórias', 'Derrotas', 'Empates'],
      datasets: [{
        data: [totalWins, totalLosses, totalDraws],
        backgroundColor: ['#55a630', '#D00000', '#daa520'], // cores do projeto
        borderWidth: 0
      }]
    },
    options: {
      cutout: '70%',
      plugins: {
        legend: { position: 'bottom' },
        tooltip: {
          callbacks: {
            label: function(context) {
              const total = context.dataset.data.reduce((a,b) => a+b, 0);
              const value = context.raw;
              const percent = ((value/total)*100).toFixed(1);
              return `${context.label}: ${value} (${percent}%)`;
            }
          }
        }
      }
    }
  });

  // ======================================
  // 🔹 Gráfico de golos por jogo (Line Chart)
  // ======================================
  const root = getComputedStyle(document.documentElement);
  const blue = root.getPropertyValue('--blue').trim();

  const labels = jogos.map(j => `Jogo ${j.jogo}`);
  const data = jogos.map(j => j.golos);

  const goalsCtx = document.getElementById('goalsChart').getContext('2d');
  new Chart(goalsCtx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: 'Golos por Jogo',
        data: data,
        borderColor: blue,
        backgroundColor: blue + '33', // preenchimento transparente
        fill: true,
        tension: 0.4,
        pointBackgroundColor: blue,
        pointBorderColor: '#fff',
        pointRadius: 5
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: function(context) {
              return `${context.dataset.label}: ${context.raw} golos`;
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          stepSize: 1,
          title: {
            display: true,
            text: 'Número de Golos'
          }
        },
        x: {
          title: {
            display: true,
            text: 'Jogo'
          }
        }
      }
    }
  });
});