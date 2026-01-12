<template lang="pug">
.budget-header
  div
    h1 Budget Planner
    p Plan and monitor your monthly limits
  button.budget-header__add-btn(@click="$emit('add')") + Add New Budget
</template>

<script setup lang="ts">
defineEmits(['add'])
</script>

<style lang="scss" scoped>
.budget-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  
  h1 { font-size: 24px; font-weight: 700; color: #2c3e50; }
  p { color: #7f8c8d; font-size: 14px; }

  &__add-btn {
    background-color: #00E396;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 6px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.3s;
    
    &:hover {
        background-color: #00c684;
    }
  }
}
</style>
