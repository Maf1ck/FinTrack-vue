<script setup lang="ts">
import { ref, computed } from 'vue';
import ApexChart from 'vue3-apexcharts';
import { useFinanceStore } from '../../stores/finance';
import { storeToRefs } from 'pinia';

const financeStore = useFinanceStore();
const { transactions } = storeToRefs(financeStore);

const lineChartSeries = computed(() => {
  const incomeMap = new Map<string, number>();
  const expenseMap = new Map<string, number>();
  const allMonthsSet = new Set<string>();

  transactions.value.forEach(t => {
      if (!t.date) return;
      const date = new Date(t.date);
      const month = date.toLocaleString('default', { month: 'short' });
      allMonthsSet.add(month);
      
      const amount = Number(t.amount);
      if (t.type === 'income') {
          incomeMap.set(month, (incomeMap.get(month) || 0) + amount);
      } else {
          expenseMap.set(month, (expenseMap.get(month) || 0) + amount);
      }
  });

  const sortedTransactions = [...transactions.value].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const categories: string[] = [];
  
  sortedTransactions.forEach(t => {
      const date = new Date(t.date);
      const month = date.toLocaleString('default', { month: 'short' });
      if (!categories.includes(month)) {
          categories.push(month);
      }
  });
  
  if (categories.length === 0) {
      return [{ name: "Income", data: [] }, { name: "Expense", data: [] }];
  }

  const incomeData = categories.map(m => incomeMap.get(m) || 0);
  const expenseData = categories.map(m => expenseMap.get(m) || 0);

  return [
    { name: "Income", data: incomeData },
    { name: "Expense", data: expenseData }
  ];
});

const lineChartCategories = computed(() => {
    const sortedTransactions = [...transactions.value].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const categories: string[] = [];
    sortedTransactions.forEach(t => {
      const date = new Date(t.date);
      const month = date.toLocaleString('default', { month: 'short' });
      if (!categories.includes(month)) {
          categories.push(month);
      }
    });
    return categories.length > 0 ? categories : ['Jan', 'Feb', 'Mar', 'Apr', 'May'];
});

const lineChartOptions = computed(() => ({
  chart: {
    type: 'line',
    height: 350,
    toolbar: { show: false },
    fontFamily: 'inherit'
  },
  colors: ['#00E396', '#FF4560'],
  dataLabels: { enabled: false },
  stroke: { curve: 'smooth', width: 3 },
  grid: {
    borderColor: '#e0e0e0',
    row: { colors: ['#f3f3f3', 'transparent'], opacity: 0.5 },
  },
  xaxis: {
    categories: lineChartCategories.value,
  },
  legend: { show: true, position: 'top' },
  tooltip: { theme: 'light' },
  noData: {
      text: "No transactions yet",
      align: 'center',
      verticalAlign: 'middle',
      style: { color: '#7f8c8d', fontSize: '16px' }
  }
}));

const pieChartData = computed(() => {
    const categoryMap = new Map<string, number>();
    
    transactions.value.forEach(t => {
        if (t.type === 'expense') {
            const amount = Number(t.amount);
            categoryMap.set(t.category, (categoryMap.get(t.category) || 0) + amount);
        }
    });
    
    const labels = Array.from(categoryMap.keys());
    const series = Array.from(categoryMap.values());
    
    if (series.length === 0) {
        return { series: [], labels: [] };
    }
    
    return { labels, series };
});

const pieChartSeries = computed(() => pieChartData.value.series);

const pieChartOptions = computed(() => ({
  chart: {
    type: 'pie',
    width: 450,
    fontFamily: 'inherit'
  },
  labels: pieChartData.value.labels.length > 0 ? pieChartData.value.labels : ["No Data"],
  colors: ["#2ECC71", "#3B82F6", "#FFA500", "#EF4444", "#6B7280", "#8E44AD", "#F39C12"],
  legend: {
    show: true,
    position: 'right',
    fontSize: '14px',
    fontFamily: 'inherit',
    markers: {
      width: 12,
      height: 12,
      radius: 12
    },
    itemMargin: {
      vertical: 8
    }
  },
  dataLabels: {
    enabled: true,
    formatter: function (val: any) {
      return val.toFixed(1) + "%";
    },
    style: {
      fontSize: '14px',
      fontFamily: 'inherit',
      fontWeight: 'bold',
      colors: ['#fff']
    },
    dropShadow: { enabled: false }
  },
  tooltip: {
    theme: 'light',
    y: {
      formatter: function (val: any) {
        return "₹" + val;
      }
    }
  },
  noData: {
      text: "No expenses to display",
      align: 'center',
      verticalAlign: 'middle',
      style: { color: '#7f8c8d', fontSize: '16px' }
  }
}));
</script>

<template lang="pug">
section.charts-section
  .section-header
    h2 Spending Overview
    .dropdown
      button.dropdown-btn
        | This Month 
        i.fa-solid.fa-caret-down
  .charts-container
    .chart-card
      .chart-header
        h3 Income vs Expense
        span.chart-subtitle Monthly trend
      #line-chart-wrapper
        ApexChart(type="line" height="350" :options="lineChartOptions" :series="lineChartSeries")
    .chart-card
      .chart-header
        h3 Expense Breakdown
        span.chart-subtitle This month's spending by category
      .chart-body
        .flex-center
            #pie-chart-wrapper
                ApexChart(type="pie" width="480" :options="pieChartOptions" :series="pieChartSeries")
</template>

<style lang="scss">
.charts-section {
  background-color: #ffffff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.02);
  margin-bottom: 32px;

  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
    
    h2 {
        font-size: 20px;
        font-weight: 700;
        color: #2c3e50;
    }
    
    .dropdown {
        .dropdown-btn {
            background: #f8f9fa;
            border: 1px solid #e0e0e0;
            padding: 8px 16px;
            border-radius: 6px;
            cursor: pointer;
            color: #2c3e50;
            font-size: 14px;
            display: flex;
            align-items: center;
            gap: 8px;
            
            i { font-size: 12px; color: #7f8c8d; }
        }
    }
  }

  .charts-container {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 24px;
    
    .chart-card {
        .chart-header {
            margin-bottom: 16px;
            h3 { font-size: 16px; font-weight: 600; color: #2c3e50; margin-bottom: 4px; }
            .chart-subtitle { font-size: 13px; color: #7f8c8d; }
        }
        
        .chart-body {
            height: 100%;
            &.flex-center, .flex-center {
                 display: flex;
                 justify-content: center;
                 align-items: center;
                 height: 100%;
            }
        }
    }
  }
}
</style>
