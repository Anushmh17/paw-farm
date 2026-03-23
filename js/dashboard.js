/* ─────────────────────────────────────────────
   dashboard.js  —  Charts for Dashboard page
   ───────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {

  const green   = '#4caf7d';
  const greenFade = 'rgba(76,175,125,0.15)';
  const orange  = '#f28c38';
  const blue    = '#5ba4e8';
  const gray    = '#e4e2de';

  /* ── Sales Line Chart ── */
  const lineCtx = document.getElementById('salesLineChart');
  if (!lineCtx) return;

  const datasets = {
    daily: {
      labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
      data:   [4200, 6100, 5200, 8300, 7100, 9400, 7800]
    },
    weekly: {
      labels: ['Wk 1','Wk 2','Wk 3','Wk 4'],
      data:   [28000, 34500, 29000, 42000]
    },
    monthly: {
      labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
      data:   [82000,74000,91000,88000,102000,115000,98000,121000,108000,134000,119000,145000]
    }
  };

  let lineChart = new Chart(lineCtx, {
    type: 'line',
    data: {
      labels: datasets.daily.labels,
      datasets: [{
        label: 'Revenue (₹)',
        data:  datasets.daily.data,
        borderColor: green,
        backgroundColor: greenFade,
        borderWidth: 2.5,
        pointRadius: 4,
        pointBackgroundColor: green,
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        fill: true,
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#252320',
          titleColor: '#fff',
          bodyColor: 'rgba(255,255,255,.75)',
          cornerRadius: 10,
          padding: 12,
          callbacks: {
            label: ctx => ` ₹${ctx.parsed.y.toLocaleString('en-IN')}`
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: '#a8a49e', font: { size: 12 } }
        },
        y: {
          grid: { color: '#f2f1ef' },
          ticks: {
            color: '#a8a49e',
            font: { size: 12 },
            callback: v => '₹' + (v >= 1000 ? (v/1000).toFixed(0)+'k' : v)
          },
          beginAtZero: true
        }
      }
    }
  });

  /* Chart tab switching */
  document.querySelectorAll('.chart-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.chart-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const period = btn.dataset.period;
      lineChart.data.labels = datasets[period].labels;
      lineChart.data.datasets[0].data = datasets[period].data;
      lineChart.update('active');
    });
  });

  /* ── Category Bar Chart ── */
  const barCtx = document.getElementById('categoryBarChart');
  if (!barCtx) return;

  new Chart(barCtx, {
    type: 'bar',
    data: {
      labels: ['Dogs','Cats','Birds','Fish','Rabbits','Reptiles','Other'],
      datasets: [{
        label: 'Units Sold',
        data:  [18, 12, 22, 9, 7, 4, 3],
        backgroundColor: [green, blue, orange, '#9b7ee8', '#f28c38', '#5ba4e8', gray],
        borderRadius: 8,
        borderSkipped: false
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#252320',
          titleColor: '#fff',
          bodyColor: 'rgba(255,255,255,.75)',
          cornerRadius: 10,
          padding: 12
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: '#a8a49e', font: { size: 11 } }
        },
        y: {
          grid: { color: '#f2f1ef' },
          ticks: { color: '#a8a49e', font: { size: 12 } },
          beginAtZero: true,
          stepSize: 5
        }
      }
    }
  });

});
