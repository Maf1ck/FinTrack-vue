<template lang="pug">
.budget-modal-overlay(v-if="show")
  .budget-modal
    h2 {{ editingId ? 'Edit Budget' : 'Add Budget' }}
    form(@submit.prevent="handleSubmit")
      .budget-modal__form-group
        label Category
        select(v-model="localBudget.category" required)
          option(value="Food & Dining") Food & Dining
          option(value="Transportation") Transportation
          option(value="Shopping") Shopping
          option(value="Bills & Utilities") Bills & Utilities
          option(value="Entertainment") Entertainment
          option(value="Others") Others
      .budget-modal__form-group
        label Limit Amount
        input(type="number" v-model="localBudget.limit" required)
      .budget-modal__actions
        button.budget-modal__cancel-btn(type="button" @click="$emit('close')") Cancel
        button.budget-modal__submit-btn(type="submit") {{ editingId ? 'Save' : 'Add' }}
</template>

<script setup lang="ts">
import { ref, watchEffect } from 'vue'

const props = defineProps({
  show: Boolean,
  editingId: [Number, null] as any,
  item: Object as any
})

const emit = defineEmits(['close', 'submit'])

const localBudget = ref({
  category: '',
  limit: null
})

watchEffect(() => {
  if (props.item) {
    localBudget.value = { ...props.item }
  } else {
    localBudget.value = { category: '', limit: null }
  }
})

const handleSubmit = () => {
  emit('submit', localBudget.value)
}
</script>

<style lang="scss" scoped>
.budget-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.budget-modal {
  background: white;
  padding: 24px;
  border-radius: 12px;
  width: 400px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.1);
  
  h2 { margin-bottom: 16px; font-size: 20px; color: #2c3e50; }

  &__form-group {
    margin-bottom: 16px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    
    label { font-size: 14px; color: #7f8c8d; }
    input, select {
      padding: 10px;
      border: 1px solid #ecf0f1;
      border-radius: 6px;
      font-size: 14px;
      outline: none;
      
      &:focus { border-color: #00E396; }
    }
  }
  
  &__actions {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    margin-top: 24px;
  }
  
  &__cancel-btn { 
    padding: 8px 16px; border-radius: 6px; border: none; cursor: pointer; font-weight: 600;
    background: #ecf0f1; color: #7f8c8d; 
  }
  
  &__submit-btn { 
    padding: 8px 16px; border-radius: 6px; border: none; cursor: pointer; font-weight: 600;
    background: #00E396; color: white; 
  }
}
</style>
