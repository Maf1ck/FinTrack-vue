<template lang="pug">
.reports-filters
  select
    option Time Period
  select
     option All Categories
</template>

<style lang="scss" scoped>
.reports-filters {
  display: flex;
  gap: 16px;
  margin-bottom: 32px;
  select {
    padding: 8px 16px;
    border: 1px solid #ecf0f1;
    border-radius: 6px;
    background-color: white;
    color: #7f8c8d;
  }
}
</style>
