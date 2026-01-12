<template lang="pug">
.budget-charts
  .budget-charts__box
    h3 Budget vs Spending
    ApexChart(type="bar" height="300" :options="barChartOptions" :series="barChartSeries")
  .budget-charts__box
    h3 Budget Allocation
    .budget-charts__wrapper(style="display: flex; justify-content: center;")
       ApexChart(type="pie" width="380" :options="pieChartOptions" :series="pieChartSeries")
</template>

<script setup lang="ts">
import { computed } from 'vue'
import ApexChart from 'vue3-apexcharts'

const props = defineProps({
  budgets: Array as any
})

const barChartSeries = computed(() => {
    const limits = props.budgets.map((b: any) => b.limit)
    const spents = props.budgets.map((b: any) => b.spent)
    return [
        { name: 'Limit', data: limits },
        { name: 'Spent', data: spents }
    ]
})

const barChartOptions = computed(() => ({
    chart: { type: 'bar' as const, height: 300, toolbar: { show: false } },
    plotOptions: { bar: { horizontal: false, columnWidth: '55%', endingShape: 'rounded' } },
    dataLabels: { enabled: false },
    stroke: { show: true, width: 2, colors: ['transparent'] },
    xaxis: { categories: props.budgets.map((b: any) => b.category) },
    fill: { opacity: 1 },
    colors: ['#00E396', '#FF4560']
}))

const pieChartSeries = computed(() => props.budgets.map((b: any) => b.limit))
const pieChartOptions = computed(() => ({
    chart: { type: 'pie' as const, width: 380 },
    labels: props.budgets.map((b: any) => b.category),
    responsive: [{
      breakpoint: 480,
      options: { chart: { width: 200 }, legend: { position: 'bottom' } }
    }]
}))
</script>

<style lang="scss" scoped>
.budget-charts {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;

  &__box {
    background: white;
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.02);
    height: 300px;
    
    h3 { font-size: 16px; font-weight: 600; margin-bottom: 16px; }
  }
}
</style>
