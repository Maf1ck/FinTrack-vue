<template lang="pug">
.settings-page
  Header
  main.container
    h1.settings-page__title My Profile
    
    .settings-page__grid
        ProfileCard(:user="authStore.user" @update="authStore.updateProfile")
        PreferencesCard(@clear="handleClearData")

  Footer
</template>

<script setup lang="ts">
import Header from '../components/Dashboard/Header.vue'
import Footer from '../components/Dashboard/Footer.vue'
import ProfileCard from '../components/Settings/ProfileCard.vue'
import PreferencesCard from '../components/Settings/PreferencesCard.vue'
import { useAuthStore } from '../stores/auth'
import { useFinanceStore } from '../stores/finance'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const financeStore = useFinanceStore()
const router = useRouter()

const handleClearData = () => {
    if (confirm('Are you sure you want to delete ALL your data? This cannot be undone.')) {
        const key = `fin_data_${authStore.user?.email}`
        localStorage.removeItem(key)
        
        financeStore.transactions = []
        financeStore.budgets = []
        financeStore.goals = []
        
        alert('All data cleared.')
    }
}
</script>

<style lang="scss">
.settings-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f8f9fa;

  &__title {
      font-size: 24px;
      margin-bottom: 32px;
      color: #2c3e50;
      font-weight: 700;
  }

  &__grid {
      display: grid;
      grid-template-columns: 1fr 2fr;
      gap: 32px;
      align-items: start;

      @media (max-width: 768px) {
          grid-template-columns: 1fr;
      }
  }
}
</style>
