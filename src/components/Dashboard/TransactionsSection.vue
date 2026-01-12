<script setup lang="ts">
import { useFinanceStore } from '../../stores/finance';
import { storeToRefs } from 'pinia';
import { computed } from 'vue';

const financeStore = useFinanceStore();
const { transactions } = storeToRefs(financeStore);

const recentTransactions = computed(() => {
    return transactions.value.slice(0, 5);
});
</script>

<template lang="pug">
section.transactions-preview
  .transactions-preview__header
    h2 Recent Transactions
    a.transactions-preview__view-all(href="#") View All
  .transactions-preview__table-container
    table
      thead
        tr
          th Transaction
          th Category
          th Date
          th Amount
      tbody
        tr(v-for="t in recentTransactions" :key="t.id")
          td {{ t.description }}
          td {{ t.category }}
          td {{ t.date }}
          td.transactions-preview__amount(:class="t.type === 'income' ? 'positive' : 'negative'")
              | {{ t.type === 'income' ? '+' : '-' }} ₹{{ t.amount }}
</template>

<style lang="scss">
.transactions-preview {
  background-color: #ffffff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.02);
  margin-bottom: 32px;

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;

    h2 {
      font-size: 20px;
      font-weight: 700;
      color: #2c3e50;
    }
  }

  &__view-all {
    color: #00E396;
    text-decoration: none;
    font-size: 14px;
    font-weight: 600;

    &:hover {
      text-decoration: underline;
    }
  }

  &__table-container {
    overflow-x: auto;
    
    table {
        width: 100%;
        border-collapse: collapse;
        
        th {
            text-align: left;
            padding: 12px 16px;
            color: #7f8c8d;
            font-size: 13px;
            font-weight: 600;
            border-bottom: 1px solid #f1f2f6;
        }
        
        td {
            padding: 16px;
            border-bottom: 1px solid #f1f2f6;
            color: #2c3e50;
            font-size: 14px;
            vertical-align: middle;
        }

        .transactions-preview__amount {
            font-weight: 600;
            &.positive { color: #00E396; }
            &.negative { color: #FF4560; }
        }
        
        tr:last-child td {
            border-bottom: none;
        }
    }
  }
}
</style>
