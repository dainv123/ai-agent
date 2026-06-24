<script setup lang="ts">
import { ref, onMounted } from 'vue';

const items = ref<{ id: string; name: string; amount: number }[]>([]);
const name = ref('');
const amount = ref('');

async function load() {
  const res = await fetch('/api/items');
  items.value = await res.json();
}

async function addItem() {
  await fetch('/api/items', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: name.value, amount: Number(amount.value) }),
  });
  name.value = '';
  amount.value = '';
  await load();
}

onMounted(load);
</script>

<template>
  <section>
    <h1>Vibe App</h1>
    <p>Quản lý khoản chi — demo template.</p>

    <form class="form" @submit.prevent="addItem">
      <input v-model="name" placeholder="Tên khoản chi" required />
      <input v-model="amount" type="number" placeholder="Số tiền" required />
      <button type="submit">Thêm</button>
    </form>

    <ul>
      <li v-for="item in items" :key="item.id">
        {{ item.name }} — {{ item.amount }}
      </li>
    </ul>
  </section>
</template>

<style scoped>
.form {
  display: flex;
  gap: 0.5rem;
  margin: 1rem 0;
}
input {
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
}
button {
  padding: 0.5rem 1rem;
  background: #4f46e5;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>
