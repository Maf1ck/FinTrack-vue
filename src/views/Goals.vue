<template lang="pug">
.goals-page
  Header
  main.container
    GoalsHeader(@add="openModal()")
    
    GoalsModal(
      :show="showModal" 
      :editingId="editingGoalId" 
      :item="editingGoalId ? goals.find(g => g.id === editingGoalId) : null"
      @close="closeModal" 
      @submit="handleAddGoal"
    )

    .goals-page__filters
      select
        option Status
      select
        option Time Period

    GoalsGrid(:goals="goals" @edit="openModal" @delete="financeStore.deleteGoal")
    GoalsCharts(:goals="goals")

  Footer
</template>

<script setup lang="ts">
import Header from '../components/Dashboard/Header.vue'
import Footer from '../components/Dashboard/Footer.vue'
import GoalsHeader from '../components/Goals/GoalsHeader.vue'
import GoalsModal from '../components/Goals/GoalsModal.vue'
import GoalsGrid from '../components/Goals/GoalsGrid.vue'
import GoalsCharts from '../components/Goals/GoalsCharts.vue'
import { useFinanceStore } from '../stores/finance'
import { storeToRefs } from 'pinia'
import { ref } from 'vue'

const financeStore = useFinanceStore()
const { goals } = storeToRefs(financeStore)

const showModal = ref(false)
const editingGoalId = ref<number | null>(null)

const openModal = (goalObj: any = null) => {
    if (goalObj) {
        editingGoalId.value = goalObj.id
    } else {
        editingGoalId.value = null
    }
    showModal.value = true
}

const closeModal = () => {
    showModal.value = false
    editingGoalId.value = null
}

const handleAddGoal = (data: any) => {
    if (data.name && data.target) {
        if (editingGoalId.value) {
             const original = goals.value.find((g: any) => g.id === editingGoalId.value)
             financeStore.editGoal({
                 ...data,
                 id: editingGoalId.value,
                 status: original ? original.status : 'Ongoing',
                 saved: original ? original.saved : 0
             })
        } else {
            financeStore.addGoal({
                ...data,
                status: 'Ongoing'
            })
        }
        closeModal()
    } else {
        alert('Please enter goal name and target amount')
    }
}
</script>

<style lang="scss">
.goals-page {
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
