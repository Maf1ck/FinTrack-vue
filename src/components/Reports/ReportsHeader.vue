<template lang="pug">
.reports-header
  h1 Reports / Analytics
  button.reports-header__export-btn Export
</template>

<style lang="scss" scoped>
.reports-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  
  h1 { font-size: 24px; font-weight: 700; color: #2c3e50; }

  &__export-btn {
    background-color: #00E396;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 6px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.3s;
    
    &:hover { background-color: #00c684; }
  }
}
</style>
