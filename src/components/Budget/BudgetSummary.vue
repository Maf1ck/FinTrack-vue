<template lang="pug">
.budget-summary
  .budget-summary__card
    span.budget-summary__card-title Total Budget
    h2.budget-summary__card-amount ₹ {{ totalLimit }}
    span.budget-summary__card-sub Total Allocated
  .budget-summary__card
    span.budget-summary__card-title Total Spent
    h2.budget-summary__card-amount ₹ {{ totalSpent }}
    span.budget-summary__card-sub.negative tracked usage
  .budget-summary__card
    span.budget-summary__card-title Remaining
    h2.budget-summary__card-amount ₹ {{ totalLimit - totalSpent }}
    .budget-summary__progress-bar
      .budget-summary__progress-fill(:style="{ width: progressPercent + '%' }")
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
  budgets: Array as any
})

const totalLimit = computed(() => props.budgets.reduce((acc: number, b: any) => acc + Number(b.limit), 0))
const totalSpent = computed(() => props.budgets.reduce((acc: number, b: any) => acc + Number(b.spent), 0))
const progressPercent = computed(() => totalLimit.value > 0 ? Math.min((totalSpent.value / totalLimit.value) * 100, 100) : 0)
</script>

<style lang="scss" scoped>
.budget-summary {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-bottom: 32px;

  &__card {
    background: white;
    padding: 24px;
    border-radius: 12px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.02);
  }
  
  &__card-title { color: #7f8c8d; font-size: 14px; display: block; margin-bottom: 8px; }
  &__card-amount { font-size: 24px; font-weight: 700; margin-bottom: 8px; color: #2c3e50; }
  &__card-sub { font-size: 14px; color: #2ecc71; 
     &.negative { color: #e74c3c; }
  }
  
  &__progress-bar {
      height: 6px;
      background: #f1f2f6;
      border-radius: 3px;
      margin-top: 8px;
  }
  
  &__progress-fill { height: 100%; background: #00E396; border-radius: 3px; }
}
</style>
