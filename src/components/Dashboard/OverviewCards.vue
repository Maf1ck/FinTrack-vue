<script setup lang="ts">
import { useFinanceStore } from '../../stores/finance';
import { storeToRefs } from 'pinia';

const financeStore = useFinanceStore();
const { totalBalance, totalIncome, totalExpense } = storeToRefs(financeStore);
</script>

<template lang="pug">
section.overview
  .overview__card
    .overview__card-header
      span.overview__card-title Total Balance
    .overview__card-body
      h2.overview__amount ₹{{ totalBalance.toLocaleString() }}
      p.overview__trend.positive
        span.overview__trend-val +₹2,150
        |  this month 
        i.fa-solid.fa-arrow-trend-up
  .overview__card
    .overview__card-header
      span.overview__card-title Total Income
    .overview__card-body
      h2.overview__amount ₹{{ totalIncome.toLocaleString() }}
      p.overview__trend.positive
        span.overview__trend-val +12%
        |  from last month 
        i.fa-solid.fa-arrow-trend-up
  .overview__card
    .overview__card-header
      span.overview__card-title Total Expense
    .overview__card-body
      h2.overview__amount ₹{{ totalExpense.toLocaleString() }}
      p.overview__trend.negative
        span.overview__trend-val -8%
        |  from last month 
        i.fa-solid.fa-arrow-trend-down
  .overview__card
    .overview__card-header
      span.overview__card-title Savings Rate
    .overview__card-body
      h2.overview__amount 28%
      p.overview__trend.positive
        span.overview__trend-val +3%
        |  improvement 
        i.fa-solid.fa-arrow-trend-up
</template>

<style lang="scss">
.overview {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  margin-bottom: 32px;

  &__card {
    background-color: #ffffff;
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.02);
    transition: transform 0.3s, box-shadow 0.3s;

    &:hover {
      transform: translateY(-5px);
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
    }

    &-header {
      margin-bottom: 16px;
    }

    &-title {
      font-size: 14px;
      color: #7f8c8d;
      font-weight: 500;
    }
    
    &-body {
      .overview__amount {
        font-size: 26px;
        font-weight: 700;
        color: #2c3e50;
        margin-bottom: 8px;
        font-family: 'Roboto', sans-serif;
      }

      .overview__trend {
        font-size: 13px;
        color: #7f8c8d;
        display: flex;
        align-items: center;
        gap: 5px;

        &.positive {
          .overview__trend-val { color: #00E396; }
          i { color: #00E396; }
        }

        &.negative {
          .overview__trend-val { color: #FF4560; }
          i { color: #FF4560; }
        }

        &-val {
          font-weight: 600;
        }
      }
    }
  }
}
</style>
