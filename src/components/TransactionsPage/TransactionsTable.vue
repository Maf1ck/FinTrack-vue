<template lang="pug">
.transactions-table-container
  table
    thead
      tr
        th Date
        th Category
        th Description
        th Amount
        th Type
        th Actions
    tbody
      tr(v-for="t in transactions" :key="t.id")
        td {{ t.date }}
        td.transactions-table__category-cell
          .transactions-table__icon-box
            i.fa-solid.fa-utensils
          | {{ t.category }}
        td {{ t.description }}
        td.transactions-table__amount(:class="t.type === 'income' ? 'positive' : 'negative'")
            | ₹{{ t.amount }}
        td
            span.transactions-table__badge(:class="t.type === 'income' ? 'income' : 'expense'") {{ t.type }}
        td.transactions-table__actions
          button.transactions-table__edit-btn(@click="$emit('edit', t)")
            i.fa-solid.fa-pen
          button.transactions-table__delete-btn(@click="$emit('delete', t.id)")
            i.fa-solid.fa-trash
</template>

<script setup lang="ts">
defineProps({
  transactions: Array as any
})
defineEmits(['edit', 'delete'])
</script>

<style lang="scss" scoped>
.transactions-table-container {
  background-color: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.02);
  margin-bottom: 24px;

  table {
    width: 100%;
    border-collapse: collapse;

    th {
      text-align: left;
      padding: 16px;
      color: #7f8c8d;
      font-weight: 600;
      border-bottom: 1px solid #ecf0f1;
    }

    td {
      padding: 16px;
      border-bottom: 1px solid #ecf0f1;
      color: #2c3e50;
      vertical-align: middle;
    }
    
    tr:last-child td {
        border-bottom: none;
    }
  }
}

.transactions-table {
  &__category-cell {
      display: flex;
      align-items: center;
      gap: 12px;
  }

  &__icon-box {
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: #e0f2f1;
      color: #009688;
      border-radius: 6px;
  }

  &__amount {
    font-weight: 600;
    &.negative { color: #e74c3c; } 
    &.positive { color: #2ecc71; }
  }

  &__badge {
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;

    &.expense {
      background-color: rgba(231, 76, 60, 0.1);
      color: #e74c3c;
    }

    &.income {
        background-color: rgba(46, 204, 113, 0.1);
        color: #2ecc71;
    }
  }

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
