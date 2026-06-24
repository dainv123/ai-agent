<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { buildExportText } from '../lib/export';

type Expense = { id: string; name: string; amount: number; createdAt: string };

const expenses = ref<Expense[]>([]);
const totalMonth = ref(0);
const name = ref('');
const amount = ref('');

async function load() {
  const [listRes, summaryRes] = await Promise.all([
    fetch('/api/expenses'),
    fetch('/api/expenses/summary'),
  ]);
  expenses.value = await listRes.json();
  const summary = await summaryRes.json();
  totalMonth.value = summary.total;
}

async function addExpense() {
  await fetch('/api/expenses', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: name.value, amount: Number(amount.value) }),
  });
  name.value = '';
  amount.value = '';
  await load();
}

async function removeExpense(id: string) {
  await fetch(`/api/expenses/${id}`, { method: 'DELETE' });
  await load();
}

function exportTxt() {
  const text = buildExportText(expenses.value);
  const blob = new Blob([text], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'chi-tieu.txt';
  a.click();
  URL.revokeObjectURL(url);
}

onMounted(load);
</script>

<template>
  <section>
    <h1>Chi tiêu gia đình</h1>
    <p class="summary">Tổng tháng này: <strong>{{ totalMonth.toLocaleString('vi-VN') }} đ</strong></p>

    <form class="form" @submit.prevent="addExpense">
      <input v-model="name" placeholder="Tên khoản chi" required />
      <input v-model="amount" type="number" placeholder="Số tiền" required />
      <button type="submit">Thêm</button>
      <button type="button" class="secondary" @click="exportTxt">Xuất TXT</button>
    </form>

    <ul>
      <li v-for="item in expenses" :key="item.id" class="row">
        <span>{{ item.name }} — {{ item.amount.toLocaleString('vi-VN') }} đ</span>
        <button type="button" class="delete" @click="removeExpense(item.id)">Xóa</button>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.summary { margin-bottom: 1rem; color: #374151; }
.form { display: flex; gap: 0.5rem; margin: 1rem 0; }
.row { display: flex; justify-content: space-between; align-items: center; padding: 0.25rem 0; }
input { padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; }
button { padding: 0.5rem 1rem; background: #4f46e5; color: #fff; border: none; border-radius: 4px; cursor: pointer; }
.secondary { background: #6b7280; }
.delete { background: #dc2626; padding: 0.25rem 0.75rem; font-size: 0.875rem; }
</style>
