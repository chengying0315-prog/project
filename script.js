// ==============================
// 🥐 麵包銷售量統計長條圖
// ==============================

// 標籤與資料
const breadMonths = ['1月', '2月', '3月', '4月', '5月', '6月'];
const breadSales = [120, 150, 180, 200, 250, 300];

// 取得 canvas 元素
const ctx = document.getElementById('breadChart').getContext('2d');

// 建立 Chart.js 長條圖
new Chart(ctx, {
  type: 'bar',
  data: {
    labels: breadMonths,
    datasets: [{
      label: '銷售量（個）',
      data: breadSales,
      backgroundColor: 'rgba(218, 165, 32, 0.7)',   // 金黃色
      borderColor: 'rgba(139, 69, 19, 1)',          // 深棕邊框
      borderWidth: 2,
      borderRadius: 8
    }]
  },
  options: {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: '銷售數量（個）'
        }
      },
      x: {
        title: {
          display: true,
          text: '月份'
        }
      }
    },
    plugins: {
      legend: {
        display: true,
        position: 'top'
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `${context.parsed.y} 個`;
          }
        }
      }
    }
  }
});
