<template lang="pug">
.dashboard-page
  Header
  main.container
    OverviewCards
    ChartsSection
    TransactionsSection
  Footer
</template>

<script setup lang="ts">
import Header from '../components/Dashboard/Header.vue'
import OverviewCards from '../components/Dashboard/OverviewCards.vue'
import ChartsSection from '../components/Dashboard/ChartsSection.vue'
import TransactionsSection from '../components/Dashboard/TransactionsSection.vue'
import Footer from '../components/Dashboard/Footer.vue'
</script>

<style lang="scss">
.dashboard-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>
