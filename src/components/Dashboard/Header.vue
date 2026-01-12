<template>
  <header>
    <div class="container header-content">
      <div class="logo-nav">
        <div class="logo">
          <img src="/media/logo.png" alt="FinTrack Logo"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='block'">
        </div>
        <nav>
          <ul class="nav-list">
            <li class="nav-item active"><router-link to="/">Dashboard</router-link></li>
            <li class="nav-item"><router-link to="/transactions">Transactions</router-link></li>
            <li class="nav-item"><router-link to="/budget">Budget</router-link></li>
            <li class="nav-item"><router-link to="/goals">Goals</router-link></li>
            <li class="nav-item"><router-link to="/reports">Reports</router-link></li>
          </ul>
        </nav>
      </div>
      <div class="user-actions">
        <button class="icon-btn"><i class="fa-solid fa-print"></i></button>
        <button class="icon-btn" @click="handleUserIconClick"><i class="fa-regular fa-circle-user"></i></button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const handleUserIconClick = () => {
    if (authStore.user) {
        router.push('/settings');
    } else {
        router.push('/login');
    }
};
</script>

<style lang="scss">
header {
  background-color: #ffffff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  padding: 16px 0;
  margin-bottom: 32px;

  .header-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .logo-nav {
    display: flex;
    align-items: center;
    gap: 48px;

    .logo {
      display: flex;
      align-items: center;
      gap: 12px;
      font-weight: 700;
      font-size: 20px;
      color: #2c3e50;

      img {
        height: 32px;
      }
      
      .logo-text {
          display: block;
      }
    }

    .nav-list {
      display: flex;
      list-style: none;
      gap: 32px;
      margin: 0;
      padding: 0;

      .nav-item {
        a {
          text-decoration: none;
          color: #7f8c8d;
          font-weight: 500;
          font-size: 14px;
          transition: color 0.3s;

          &:hover {
            color: #00E396;
          }
          
           &.router-link-active {
            color: #00E396;
            font-weight: 600;
          }
        }
      }
    }
  }

  .user-actions {
    display: flex;
    gap: 16px;

    .icon-btn {
      background: none;
      border: none;
      font-size: 19px;
      color: #7f8c8d;
      cursor: pointer;
      transition: color 0.3s;

      &:hover {
        color: #2c3e50;
      }
    }
  }
}
</style>
