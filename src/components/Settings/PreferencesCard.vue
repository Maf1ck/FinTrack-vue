<template lang="pug">
.preferences-card
    .preferences-card__row
        span.preferences-card__label Preferred Currency:
        select.preferences-card__select(v-model="preferences.currency")
            option(value="INR") INR (₹)
            option(value="USD") USD ($)
            option(value="EUR") EUR (€)
    .preferences-card__row
        span.preferences-card__label Language:
        select.preferences-card__select(v-model="preferences.language")
            option(value="EN") English (EN)
            option(value="ES") Spanish (ES)
            option(value="FR") French (FR)
    .preferences-card__row
        span.preferences-card__label Monthly Start Date:
        span.preferences-card__value 1st of every month
    
    .preferences-card__row.preferences-card__notifications
        span.preferences-card__label Notifications Preferences:
        .preferences-card__checkbox-group
            label
                input(type="checkbox" v-model="preferences.notifications.budgetAlerts") 
                |  Budget Limit Alerts
            label
                input(type="checkbox" v-model="preferences.notifications.goalReminders") 
                |  Goal Reminders
            label
                input(type="checkbox" v-model="preferences.notifications.weeklySummary") 
                |  Weekly Summary Emails

    .preferences-card__actions
        button.preferences-card__btn-success Export Data
        button.preferences-card__btn-danger(@click="$emit('clear')") Clear All Data
</template>

<script setup lang="ts">
import { reactive } from 'vue'

defineEmits(['clear'])

const preferences = reactive({
    currency: 'INR',
    language: 'EN',
    notifications: {
        budgetAlerts: true,
        goalReminders: true,
        weeklySummary: true
    }
})
</script>

<style lang="scss" scoped>
.preferences-card {
  background: white;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.02);

  &__row {
      display: flex;
      margin-bottom: 24px;
      font-size: 14px;
      align-items: center;
      
      &.preferences-card__notifications {
          align-items: flex-start;
      }
  }
      
  &__label {
      width: 200px;
      font-weight: 600;
      color: #2c3e50;
  }
  
  &__value {
      color: #2c3e50;
      font-weight: 500;
  }
  
  &__select {
      padding: 8px;
      border: 1px solid #ecf0f1;
      border-radius: 6px;
      background-color: white;
      color: #2c3e50;
      font-family: inherit;
      min-width: 150px;
  }

  &__checkbox-group {
      display: flex;
      flex-direction: column;
      gap: 12px;
      
      label {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #2c3e50;
          font-weight: 500;
          cursor: pointer;
          
          input[type="checkbox"] {
              accent-color: #00E396;
              width: 16px;
              height: 16px;
              cursor: pointer;
          }
      }
  }

  &__actions {
      display: flex;
      gap: 12px;
      margin-top: 40px;
      padding-left: 200px;

      @media (max-width: 768px) {
            padding-left: 0; 
            justify-content: center; 
      }
  }

  button {
      padding: 10px 24px;
      border-radius: 6px;
      border: none;
      font-weight: 600;
      font-size: 14px;
      cursor: pointer;
      transition: opacity 0.2s;
      
      &:hover { opacity: 0.9; }
  }

  &__btn-success {
      background-color: #00E396;
      color: white;
  }
  
  &__btn-danger {
      background-color: #ef4444;
      color: white;
  }
}
</style>
