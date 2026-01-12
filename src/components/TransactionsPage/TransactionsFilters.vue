<template lang="pug">
.transactions-filters
  select
    option This Month
  select
    option All Category
  select
    option All Types
  select
    option Newest First
</template>

<style lang="scss" scoped>
.transactions-filters {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
  
  select {
    padding: 8px 16px;
    border: 1px solid #ecf0f1;
    border-radius: 6px;
    background-color: white;
    color: #7f8c8d;
  }
}
</style>
