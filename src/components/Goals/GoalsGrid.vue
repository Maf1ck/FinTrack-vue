<template lang="pug">
.goals-grid
  .goals-card(v-for="g in goals" :key="g.id")
    button.goals-card__edit-icon(@click="$emit('edit', g)") ✎
    button.goals-card__delete-icon(@click="$emit('delete', g.id)") ×
    .goals-card__top
      h3 {{ g.name }}
      span.goals-card__status(:class="g.status.toLowerCase()") {{ g.status }}
    .goals-card__amount-info
      span.goals-card__target ₹{{ g.target.toLocaleString() }} Target
      span.goals-card__saved | ₹{{ g.saved.toLocaleString() }} Saved
    .goals-card__progress-container
      .goals-card__progress-bar
        .goals-card__progress-fill(:style="{ width: Math.min((g.saved / g.target) * 100, 100) + '%' }")
      span.goals-card__percent {{ Math.round((g.saved / g.target) * 100) }}%
</template>

<script setup lang="ts">
defineProps({
  goals: Array as any
})
defineEmits(['edit', 'delete'])
</script>

<style lang="scss" scoped>
.goals-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
}

.goals-card {
  background: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.02);
  position: relative;

  &__delete-icon {
    position: absolute;
    top: 10px;
    right: 10px;
    border: none;
    background: none;
    font-size: 20px;
    color: #ecf0f1;
    cursor: pointer;
    &:hover { color: #e74c3c; }
  }
  
  &__edit-icon {
    position: absolute;
    top: 10px;
    right: 40px;
    border: none;
    background: none;
    font-size: 16px; 
    color: #ecf0f1;
    cursor: pointer;
    &:hover { color: #f1c40f; }
  }
  
  &__top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 16px;
    h3 { font-size: 16px; font-weight: 600; color: #2c3e50; }
  }
  
  &__status {
    font-size: 12px;
    padding: 4px 8px;
    border-radius: 4px;
    background: #f1f2f6; color: #7f8c8d;
    &.ongoing { background: rgba(0, 227, 150, 0.1); color: #00E396; }
    &.completed { background: rgba(59, 130, 246, 0.1); color: #3B82F6; }
  }
  
  &__amount-info {
    font-size: 14px;
    color: #7f8c8d;
    margin-bottom: 12px;
  }
  
  &__saved { color: #2c3e50; font-weight: 500; }
  
  &__progress-container {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  
  &__progress-bar {
    flex: 1;
    height: 8px;
    background: #f1f2f6;
    border-radius: 4px;
  }
  
  &__progress-fill { height: 100%; background: #00E396; border-radius: 4px; }
  
  &__percent { font-size: 12px; font-weight: 600; color: #2c3e50; }
}
</style>
