<template lang="pug">
.budget-page
  Header
  main.container
    BudgetHeader(@add="openModal()")
    
    BudgetModal(
      :show="showModal" 
      :editingId="editingBudgetId" 
      :item="editingBudgetId ? budgets.find(b => b.id === editingBudgetId) : null"
      @close="closeModal" 
      @submit="handleAddBudget"
    )

    .budget-page__filters
      select
        option October 2025
      select
        option All Categories

    BudgetSummary(:budgets="budgets")
    BudgetList(:budgets="budgets" @edit="openModal" @delete="financeStore.deleteBudget")
    BudgetCharts(:budgets="budgets")

  Footer
</template>

<script setup lang="ts">
import Header from '../components/Dashboard/Header.vue'
import Footer from '../components/Dashboard/Footer.vue'
import BudgetHeader from '../components/Budget/BudgetHeader.vue'
import BudgetModal from '../components/Budget/BudgetModal.vue'
import BudgetSummary from '../components/Budget/BudgetSummary.vue'
import BudgetList from '../components/Budget/BudgetList.vue'
import BudgetCharts from '../components/Budget/BudgetCharts.vue'
import { useFinanceStore } from '../stores/finance'
import { storeToRefs } from 'pinia'
import { ref } from 'vue'

const financeStore = useFinanceStore()
const { budgets } = storeToRefs(financeStore)

const showModal = ref(false)
const editingBudgetId = ref<number | null>(null)

const openModal = (budgetObj: any = null) => {
    if (budgetObj) {
        editingBudgetId.value = budgetObj.id
    } else {
        editingBudgetId.value = null
    }
    showModal.value = true
}

const closeModal = () => {
    showModal.value = false
    editingBudgetId.value = null
}

const handleAddBudget = (data: any) => {
    if (data.category && data.limit) {
        if (editingBudgetId.value) {
            financeStore.editBudget({
                ...data,
                id: editingBudgetId.value
            })
        } else {
            financeStore.addBudget({
                ...data,
                spent: 0
            })
        }
        closeModal()
    } else {
        alert('Please enter category and limit')
    }
}
</script>

<style lang="scss">
.budget-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;

  &__filters {
    display: flex;
    gap: 16px;
    margin-bottom: 24px;
    
    select {
        padding: 8px 16px;
        border: 1px solid #ecf0f1;
        border-radius: 6px;
        background-color: white;
        color: #7f8c8d;
    }
  }
}
</style>
