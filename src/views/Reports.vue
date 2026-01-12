<template lang="pug">
.reports-page
  Header
  main.container
    ReportsHeader
    ReportsFilters

    .reports-page__section
        h3 Financial Overview
        ChartsSection 
        
        TopExpensesChart
    
  Footer
</template>

<script setup lang="ts">
import Header from '../components/Dashboard/Header.vue'
import Footer from '../components/Dashboard/Footer.vue'
import ChartsSection from '../components/Dashboard/ChartsSection.vue' 
import ReportsHeader from '../components/Reports/ReportsHeader.vue'
import ReportsFilters from '../components/Reports/ReportsFilters.vue'
import TopExpensesChart from '../components/Reports/TopExpensesChart.vue'
</script>

<style lang="scss">
.reports-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;

  &__section {
    h3 { font-size: 18px; font-weight: 600; margin-bottom: 16px; color: #2c3e50; }
  }
}
</style>
