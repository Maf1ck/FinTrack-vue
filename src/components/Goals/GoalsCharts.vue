<template lang="pug">
.goals-charts
  .goals-charts__box
    h3 Goal Progress Overview
    ApexChart(type="bar" height="300" :options="barChartOptions" :series="barChartSeries")
  .goals-charts__box
    h3 Completed vs Ongoing Goals
    .goals-charts__wrapper(style="display: flex; justify-content: center;")
       ApexChart(type="pie" width="380" :options="pieChartOptions" :series="pieChartSeries")
</template>

<script setup lang="ts">
import { computed } from 'vue'
import ApexChart from 'vue3-apexcharts'

const props = defineProps({
  goals: Array as any
})

const barChartSeries = computed(() => {
    const targets = props.goals.map((g: any) => g.target)
    const saved = props.goals.map((g: any) => g.saved)
    return [
        { name: 'Target', data: targets },
        { name: 'Saved', data: saved }
    ]
})

const barChartOptions = computed(() => ({
    chart: { type: 'bar' as const, height: 300, toolbar: { show: false } },
    plotOptions: { bar: { horizontal: true, dataLabels: { position: 'top' } } },
    dataLabels: { enabled: true, offsetX: -6, style: { fontSize: '12px', colors: ['#fff'] } },
    stroke: { show: true, width: 1, colors: ['#fff'] },
    xaxis: { categories: props.goals.map((g: any) => g.name) },
    colors: ['#008FFB', '#00E396']
}))

const pieChartSeries = computed(() => {
    const completed = props.goals.filter((g: any) => g.status === 'Completed').length
    const ongoing = props.goals.filter((g: any) => g.status === 'Ongoing').length
    if (completed === 0 && ongoing === 0) return [0, 0]
    return [ongoing, completed]
})

const pieChartOptions = computed(() => ({
    chart: { type: 'pie' as const, width: 380 },
    labels: ['Ongoing', 'Completed'],
    colors: ['#00E396', '#008FFB'],
    responsive: [{
      breakpoint: 480,
      options: { chart: { width: 200 }, legend: { position: 'bottom' } }
    }]
}))
</script>

<style lang="scss" scoped>
.goals-charts {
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
