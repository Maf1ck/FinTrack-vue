import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';

export const useAuthStore = defineStore('auth', () => {
    const user = ref(JSON.parse(localStorage.getItem('user') || 'null'));
    const isAuthenticated = computed(() => !!user.value);
    const router = useRouter();

    function login(email: any, password: any) {
        if (email && password) {
            const userData = {
                name: "Test User",
                email: email,
                avatar: null
            };
            user.value = userData;
            localStorage.setItem('user', JSON.stringify(userData));
            return true;
        }
        return false;
    }

    function signup(name: any, email: any, password: any) {
        if (name && email && password) {
            const userData = {
                name: name,
                email: email,
                avatar: null
            };
            user.value = userData;
            localStorage.setItem('user', JSON.stringify(userData));
            return true;
        }
        return false;
    }

    function logout() {
        user.value = null;
        localStorage.removeItem('user');
    }

    function updateProfile(updatedData: any) {
        user.value = { ...user.value, ...updatedData };
        localStorage.setItem('user', JSON.stringify(user.value));
    }

    return {
        user,
        isAuthenticated,
        login,
        signup,
        logout,
        updateProfile
    };
});
