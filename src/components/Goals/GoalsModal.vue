<template lang="pug">
.goals-modal-overlay(v-if="show")
  .goals-modal
    h2 {{ editingId ? 'Edit Goal' : 'Add Financial Goal' }}
    form(@submit.prevent="handleSubmit")
      .goals-modal__form-group
        label Goal Name
        input(type="text" v-model="localGoal.name" placeholder="e.g. New Laptop" required)
      .goals-modal__form-group
        label Target Amount
        input(type="number" v-model="localGoal.target" placeholder="e.g. 50000" required)
      .goals-modal__form-group
        label Deadline (Optional)
        input(type="date" v-model="localGoal.deadline")
      .goals-modal__actions
        button.goals-modal__cancel-btn(type="button" @click="$emit('close')") Cancel
        button.goals-modal__submit-btn(type="submit") {{ editingId ? 'Save' : 'Add' }}
</template>

<script setup lang="ts">
import { ref, watchEffect } from 'vue'

const props = defineProps({
  show: Boolean,
  editingId: [Number, null] as any,
  item: Object as any
})

const emit = defineEmits(['close', 'submit'])

const localGoal = ref({
  name: '',
  target: null,
  deadline: ''
})

watchEffect(() => {
  if (props.item) {
    localGoal.value = { ...props.item }
  } else {
    localGoal.value = { name: '', target: null, deadline: '' }
  }
})

const handleSubmit = () => {
  emit('submit', localGoal.value)
}
</script>

<style lang="scss" scoped>
.goals-modal-overlay {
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

.goals-modal {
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
