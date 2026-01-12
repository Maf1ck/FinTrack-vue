<template lang="pug">
.transactions-modal-overlay(v-if="show")
  .transactions-modal
    h2 {{ editingId ? 'Edit Transaction' : 'Add Transaction' }}
    form(@submit.prevent="handleSubmit")
      .transactions-modal__form-group
        label Description
        input(type="text" v-model="localTransaction.description" required)
      .transactions-modal__form-group
        label Amount
        input(type="number" v-model="localTransaction.amount" required)
      .transactions-modal__form-group
        label Category
        select(v-model="localTransaction.category")
          option(value="Food & Dining") Food & Dining
          option(value="Transportation") Transportation
          option(value="Shopping") Shopping
          option(value="Bills & Utilities") Bills & Utilities
          option(value="Income") Income
          option(value="General") General
      .transactions-modal__form-group
        label Type
        select(v-model="localTransaction.type")
          option(value="expense") Expense
          option(value="income") Income
      .transactions-modal__form-group
        label Date
        input(type="date" v-model="localTransaction.date")
      .transactions-modal__actions
        button.transactions-modal__cancel-btn(type="button" @click="$emit('close')") Cancel
        button.transactions-modal__submit-btn(type="submit") Submit
</template>

<script setup lang="ts">
import { ref, watchEffect } from 'vue'

const props = defineProps({
  show: Boolean,
  editingId: [Number, null] as any,
  item: Object as any
})

const emit = defineEmits(['close', 'submit'])

const localTransaction = ref({
  date: '',
  category: '',
  description: '',
  amount: null,
  type: 'expense'
})

watchEffect(() => {
  if (props.item) {
    localTransaction.value = { ...props.item }
  } else {
    localTransaction.value = {
      date: '',
      category: '',
      description: '',
      amount: null,
      type: 'expense'
    }
  }
})

const handleSubmit = () => {
  emit('submit', localTransaction.value)
}
</script>

<style lang="scss" scoped>
.transactions-modal-overlay {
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

.transactions-modal {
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
      &:focus {
        border-color: #00E396;
      }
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
