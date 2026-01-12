<template lang="pug">
.budget-list
  .budget-list__header-row
    div Category
    div Limit
    div Spent
    div Remaining
    div Progress
    div Actions
  .budget-list__item(v-for="b in budgets" :key="b.id")
    .budget-list__category
      i.fa-solid.fa-utensils
      |  {{ b.category }}
    div ₹{{ b.limit }}
    div ₹{{ b.spent }}
    div ₹{{ b.limit - b.spent }}
    .budget-list__progress-col
      .budget-list__progress-bar
        .budget-list__progress-fill(:style="{ width: Math.min((b.spent / b.limit) * 100, 100) + '%' }")
      span.budget-list__percent {{ b.limit > 0 ? Math.round((b.spent / b.limit) * 100) : 0 }}% Used
    .budget-list__actions
      button.budget-list__edit-btn(@click="$emit('edit', b)")
        i.fa-solid.fa-pen
      button.budget-list__delete-btn(@click="$emit('delete', b.id)")
        i.fa-solid.fa-trash
</template>

<script setup lang="ts">
defineProps({
  budgets: Array as any
})
defineEmits(['edit', 'delete'])
</script>

<style lang="scss" scoped>
.budget-list {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.02);
  padding: 24px;
  margin-bottom: 32px;

  &__header-row {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr 2fr 1fr;
      padding-bottom: 16px;
      border-bottom: 1px solid #ecf0f1;
      color: #7f8c8d;
      font-weight: 600;
      font-size: 14px;
  }
  
  &__item {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr 2fr 1fr;
      padding: 16px 0;
      align-items: center;
      border-bottom: 1px solid #ecf0f1;
      font-size: 15px;
      color: #2c3e50;
      
      &:last-child { border-bottom: none; }
  }
  
  &__category {
      display: flex;
      align-items: center;
      gap: 8px;
      i { color: #00E396; }
  }
  
  &__progress-col {
      display: flex;
      align-items: center;
      gap: 12px;
  }

  &__progress-bar {
      flex: 1;
      height: 6px;
      background: #f1f2f6;
      border-radius: 3px;
  }
  
  &__progress-fill { height: 100%; background: #00E396; border-radius: 3px; }
  
  &__percent { font-size: 12px; color: #7f8c8d; }
  
  &__actions {
    display: flex;
    gap: 8px;
  }

  &__edit-btn, &__delete-btn {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: white;
      transition: opacity 0.3s;
      
      &:hover { opacity: 0.9; }
  }

  &__edit-btn { background-color: #f1c40f; }
  &__delete-btn { background-color: #e74c3c; }
}
</style>
