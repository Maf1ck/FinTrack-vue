<template lang="pug">
.profile-card
    .profile-card__avatar-placeholder
    
    div(v-if="!isEditing")
        h2.profile-card__user-name {{ user?.name || 'User Name' }}
        p.profile-card__user-email {{ user?.email || 'email@example.com' }}
    div(v-else).profile-card__edit-fields
        input.profile-card__edit-input(v-model="editedName" placeholder="Name")
        input.profile-card__edit-input(v-model="editedEmail" placeholder="Email")
    
    .profile-card__actions
        button.profile-card__btn-primary(@click="toggleEdit") {{ isEditing ? 'Save Profile' : 'Edit Profile' }}
        button.profile-card__btn-secondary Change Password
</template>

<script setup lang="ts">
import { ref, watchEffect } from 'vue'

const props = defineProps({
  user: Object as any
})

const emit = defineEmits(['update'])

const isEditing = ref(false)
const editedName = ref('')
const editedEmail = ref('')

watchEffect(() => {
  if (props.user) {
    editedName.value = props.user.name
    editedEmail.value = props.user.email
  }
})

const toggleEdit = () => {
    if (isEditing.value) {
        emit('update', {
            name: editedName.value,
            email: editedEmail.value
        })
    }
    isEditing.value = !isEditing.value
}
</script>

<style lang="scss" scoped>
.profile-card {
  background: white;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.02);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  &__avatar-placeholder {
      width: 100px;
      height: 100px;
      background-color: #f1f2f6;
      border-radius: 50%;
      margin-bottom: 24px;
      background-image: radial-gradient(#e0e0e0 1px, transparent 1px);
      background-size: 10px 10px;
  }

  &__user-name {
      font-size: 18px;
      font-weight: 700;
      margin-bottom: 8px;
      color: #2c3e50;
  }

  &__user-email {
      font-size: 14px;
      color: #7f8c8d;
      margin-bottom: 32px;
  }

  &__edit-fields {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-bottom: 24px;
      width: 100%;
  }
      
  &__edit-input {
      padding: 8px;
      border: 1px solid #ecf0f1;
      border-radius: 6px;
      width: 100%;
  }

  &__actions {
      display: flex;
      gap: 12px;
      width: 100%;
      justify-content: center;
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
  
  &__btn-primary {
      background-color: #00E396;
      color: white;
  }
  
  &__btn-secondary {
      background-color: #e2e8f0;
      color: #2c3e50;
  }
}
</style>
