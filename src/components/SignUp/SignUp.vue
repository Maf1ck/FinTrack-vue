<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import logoUrl from '../../assets/logo.png'

const router = useRouter()
const authStore = useAuthStore()

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const errorMessage = ref('')

const handleSignup = (e: Event) => {
  e.preventDefault()
  errorMessage.value = ''

  if (!name.value || !email.value || !password.value || !confirmPassword.value) {
      errorMessage.value = 'Please fill in all fields.'
      return
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email.value)) {
      errorMessage.value = 'Please enter a valid email address.'
      return
  }
  
  if (password.value.length < 6) {
      errorMessage.value = 'Password must be at least 6 characters.'
      return
  }

  if (password.value !== confirmPassword.value) {
      errorMessage.value = 'Passwords do not match.'
      return
  }
  
  if (authStore.signup(name.value, email.value, password.value)) {
    router.push('/')
  } else {
    errorMessage.value = 'Signup failed. Try again.'
  }
}

const navigateToLogin = () => {
  router.push('/login')
}
</script>

<template lang="pug">
.auth
  .auth__container
    .auth__overlay-container
      .auth__overlay
        .auth__overlay-panel
          .auth__logo-area
               img.auth__logo-img(:src="logoUrl" alt="FinTrack Logo")
          
          h1.auth__overlay-title Welcome Back!
          p.auth__overlay-description To keep connected with us please login with your personal info
          button.auth__btn-outline(@click="navigateToLogin") SIGN IN

    .auth__form-container
      h1.auth__title Create Account
      
      .auth__social-container
        a.auth__social-link(href="#")
           svg.auth__icon-google(xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512")
             path(d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z")
      
      p.auth__subtitle or use your email for registration
      
      form.auth__form(@submit="handleSignup")
        .auth__input-group
          span.auth__icon
             i.fa-regular.fa-user
          input(type="text" placeholder="Name" v-model="name" required)
        .auth__input-group
          span.auth__icon
              i.fa-regular.fa-envelope
          input(type="email" placeholder="Email" v-model="email" required)
        .auth__input-group
           span.auth__icon
              i.fa-solid.fa-lock
           input(:type="showPassword ? 'text' : 'password'" placeholder="Password" v-model="password" required)
           span.auth__icon-toggle(@click="showPassword = !showPassword")
              i(:class="showPassword ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye'")
        .auth__input-group
           span.auth__icon
              i.fa-solid.fa-lock
           input(:type="showConfirmPassword ? 'text' : 'password'" placeholder="Confirm Password" v-model="confirmPassword" required)
           span.auth__icon-toggle(@click="showConfirmPassword = !showConfirmPassword")
              i(:class="showConfirmPassword ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye'")
        
        p.auth__error-msg(v-if="errorMessage") {{ errorMessage }}

        button.auth__btn-primary(type="submit") SIGN UP
</template>

<style scoped lang="scss">
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700;800&display=swap');

.auth {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f6f5f7;
  font-family: 'Montserrat', sans-serif;

  &__container {
    background-color: #fff;
    border-radius: 10px;
    box-shadow: 0 14px 28px rgba(0,0,0,0.25), 
                0 10px 10px rgba(0,0,0,0.22);
    position: relative;
    overflow: hidden;
    width: 900px;
    max-width: 100%;
    min-height: 550px;
    display: flex;
  }

  &__form-container {
    flex: 1;
    padding: 50px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    background-color: #ffffff;
  }

  &__title {
    font-weight: 800;
    margin-bottom: 20px;
    color: #333;
    font-size: 2rem;
  }

  &__subtitle {
    font-size: 14px;
    color: #888;
    margin-bottom: 20px;
  }

  &__error-msg {
      color: #e74c3c;
      font-size: 13px;
      margin: 10px 0;
  }

  &__social-container {
    margin: 20px 0;
  }

  &__social-link {
    border: 1px solid #ddd;
    border-radius: 50%;
    display: inline-flex;
    justify-content: center;
    align-items: center;
    margin: 0 5px;
    height: 40px;
    width: 40px;
    text-decoration: none;
    color: #333;
  }

  &__icon-google {
    width: 20px;
    height: 20px;
    fill: #555;
  }

  &__form {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  &__input-group {
    position: relative;
    width: 100%;
    margin: 8px 0;
    display: flex;
    align-items: center;
    background-color: #eee;
    border-radius: 4px;
    padding: 2px 10px;
    
    input {
      background-color: transparent;
      border: none;
      padding: 12px 10px;
      width: 100%;
      outline: none;
      font-size: 14px;
    }
  }

  &__icon {
    color: #999;
    font-size: 14px;
    margin-right: 5px;
    width: 20px; 
    text-align: center;
  }

  &__icon-toggle {
    color: #7f8c8d;
    cursor: pointer;
    font-size: 16px;
    margin-left: 5px;
    opacity: 0.7;
    transition: opacity 0.2s;
    
    &:hover {
      opacity: 1;
    }
  }

  &__btn-primary {
    border-radius: 20px;
    border: 1px solid #1abc9c;
    background-color: #1abc9c;
    color: #ffffff;
    font-size: 12px;
    font-weight: bold;
    padding: 12px 45px;
    letter-spacing: 1px;
    text-transform: uppercase;
    transition: none;
    cursor: pointer;
    margin-top: 20px;
  }

  &__overlay-container {
    flex: 1;
    background: #1abc9c;
    background: -webkit-linear-gradient(to right, #1abc9c, #16a085);
    background: linear-gradient(to right, #1abc9c, #16a085);
    color: #ffffff;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 50px;
  }

  &__overlay-panel {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
  }

  &__logo-area {
    position: absolute;
    top: 30px;
    left: 40px;
    text-align: left;
  }

  &__logo-img {
      max-height: 40px; 
      object-fit: contain;
  }

  &__brand-logo {
    font-size: 1.2rem;
    font-weight: 800;
    margin: 0;
  }

  &__overlay-title {
    font-weight: 800;
    font-size: 2.5rem; 
    margin-bottom: 20px;
  }

  &__overlay-description {
    font-size: 14px;
    font-weight: 300;
    line-height: 1.5;
    margin-bottom: 30px;
    max-width: 80%;
  }

  &__btn-outline {
    background-color: transparent;
    border-color: #ffffff;
    color: #ffffff;
    border-radius: 20px;
    border: 1px solid #ffffff;
    font-size: 12px;
    font-weight: bold;
    padding: 12px 45px;
    letter-spacing: 1px;
    text-transform: uppercase;
    transition: background-color 0.2s;
    cursor: pointer;

    &:hover {
      background-color: rgba(255,255,255,0.1);
    }
  }
}
</style>
