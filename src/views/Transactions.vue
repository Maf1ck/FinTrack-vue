<script setup lang="ts">
import Header from '../components/Dashboard/Header.vue'
import Footer from '../components/Dashboard/Footer.vue'
import TransactionsHeader from '../components/TransactionsPage/TransactionsHeader.vue'
import TransactionsModal from '../components/TransactionsPage/TransactionsModal.vue'
import TransactionsFilters from '../components/TransactionsPage/TransactionsFilters.vue'
import TransactionsTable from '../components/TransactionsPage/TransactionsTable.vue'
import TransactionsPagination from '../components/TransactionsPage/TransactionsPagination.vue'
import { useFinanceStore } from '../stores/finance'
import { storeToRefs } from 'pinia'
import { ref } from 'vue'

const financeStore = useFinanceStore()
const { transactions } = storeToRefs(financeStore)

const showModal = ref(false)
const editingTransactionId = ref<number | null>(null)

const openModal = (transactionObj: any = null) => {
    if (transactionObj) {
        editingTransactionId.value = transactionObj.id
    } else {
        editingTransactionId.value = null
    }
    showModal.value = true
}

const closeModal = () => {
    showModal.value = false
    editingTransactionId.value = null
}

const handleAddTransaction = (data: any) => {
    if (data.description && data.amount) {
        const payload = {
            ...data,
            date: data.date || new Date().toISOString().split('T')[0],
            category: data.category || 'General'
        }
        if (editingTransactionId.value) {
            financeStore.editTransaction({
                id: editingTransactionId.value,
                ...payload
            })
        } else {
            financeStore.addTransaction(payload)
        }
        closeModal()
    } else {
        alert('Please enter description and amount')
    }
}
</script>

<template lang="pug">
.transactions-page
  Header
  main.container
    TransactionsHeader(@add="openModal()")
    
    TransactionsModal(
      :show="showModal" 
      :editingId="editingTransactionId" 
      :item="editingTransactionId ? transactions.find(t => t.id === editingTransactionId) : null"
      @close="closeModal" 
      @submit="handleAddTransaction"
    )

    TransactionsFilters
    TransactionsTable(:transactions="transactions" @edit="openModal" @delete="financeStore.deleteTransaction")
    TransactionsPagination

  Footer
</template>



<style lang="scss">
.transactions-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>
