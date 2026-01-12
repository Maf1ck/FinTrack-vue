<template lang="pug">
.top-expenses-chart
  h3 Top 5 Expenses
  .top-expenses-chart__body.flex-center
    p(style="color: #7f8c8d;") Chart Placeholder
</template>

<style lang="scss" scoped>
.top-expenses-chart {
  background: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.02);
  min-height: 300px;
  margin-top: 32px;
  
  h3 { font-size: 16px; margin-bottom: 16px; font-weight: 600; }

  &__body {
    height: 250px;
    background: #f8f9fa;
    border-radius: 8px; 
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
</style>
