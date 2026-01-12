import { defineStore } from 'pinia';
import { ref, computed, watch } from 'vue';
import { useAuthStore } from './auth';

export const useFinanceStore = defineStore('finance', () => {
    const authStore = useAuthStore();


    const transactions = ref<any[]>([]);
    const budgets = ref<any[]>([]);
    const goals = ref<any[]>([]);


    const getStorageKey = () => {
        if (!authStore.user || !authStore.user.email) return null;
        return `fin_data_${authStore.user.email}`;
    };


    function loadUserData() {
        const key = getStorageKey();
        if (!key) {
            transactions.value = [];
            budgets.value = [];
            goals.value = [];
            return;
        }

        const data = localStorage.getItem(key);
        if (data) {
            const parsed = JSON.parse(data);
            transactions.value = parsed.transactions || [];
            budgets.value = parsed.budgets || [];
            goals.value = parsed.goals || [];
        } else {
            transactions.value = [];
            budgets.value = [];
            goals.value = [];
        }
    }


    function saveData() {
        const key = getStorageKey();
        if (!key) return;

        const data = {
            transactions: transactions.value,
            budgets: budgets.value,
            goals: goals.value
        };
        localStorage.setItem(key, JSON.stringify(data));
    }


    watch(() => authStore.user, () => {
        loadUserData();
    }, { immediate: true, deep: true });


    const totalIncome = computed(() => {
        return transactions.value
            .filter((t: any) => t.type === 'income')
            .reduce((sum: any, t: any) => sum + Number(t.amount), 0);
    });

    const totalExpense = computed(() => {
        return transactions.value
            .filter((t: any) => t.type === 'expense')
            .reduce((sum: any, t: any) => sum + Number(t.amount), 0);
    });

    const totalBalance = computed(() => totalIncome.value - totalExpense.value);


    function addTransaction(transaction: any) {
        transactions.value.unshift({
            id: Date.now(),
            ...transaction
        });
        saveData();
    }

    function editTransaction(updatedTransaction: any) {
        const index = transactions.value.findIndex((t: any) => t.id === updatedTransaction.id);
        if (index !== -1) {
            transactions.value[index] = { ...updatedTransaction };
            saveData();
        }
    }

    function deleteTransaction(id: any) {
        transactions.value = transactions.value.filter((t: any) => t.id !== id);
        saveData();
    }

    function addBudget(budget: any) {
        budgets.value.push({ id: Date.now(), ...budget, spent: 0 });
        saveData();
    }

    function editBudget(updatedBudget: any) {
        const index = budgets.value.findIndex((b: any) => b.id === updatedBudget.id);
        if (index !== -1) {
            budgets.value[index] = { ...updatedBudget };
            saveData();
        }
    }

    function deleteBudget(id: any) {
        budgets.value = budgets.value.filter((b: any) => b.id !== id);
        saveData();
    }

    function addGoal(goal: any) {
        goals.value.push({ id: Date.now(), ...goal, saved: 0 });
        saveData();
    }

    function editGoal(updatedGoal: any) {
        const index = goals.value.findIndex((g: any) => g.id === updatedGoal.id);
        if (index !== -1) {
            goals.value[index] = { ...updatedGoal };
            saveData();
        }
    }

    function deleteGoal(id: any) {
        goals.value = goals.value.filter((g: any) => g.id !== id);
        saveData();
    }

    return {
        transactions,
        budgets,
        goals,
        totalIncome,
        totalExpense,
        totalBalance,
        addTransaction,
        editTransaction,
        deleteTransaction,
        addBudget,
        editBudget,
        deleteBudget,
        addGoal,
        editGoal,
        deleteGoal
    };
});
