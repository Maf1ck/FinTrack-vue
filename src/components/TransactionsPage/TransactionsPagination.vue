<template lang="pug">
.transactions-pagination
  button.prev Prev
  button.active 1
  button 2
  button 3
  button.next Next
</template>

<style lang="scss" scoped>
.transactions-pagination {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: 32px;
  
  button {
    width: 32px;
    height: 32px;
    border: 1px solid #ecf0f1;
    background: white;
    border-radius: 6px;
    cursor: pointer;
    
    &.active {
      background-color: #00E396;
      color: white;
      border-color: #00E396;
    }
    
    &.prev, &.next {
      width: auto;
      padding: 0 12px;
    }
  }
}
</style>
