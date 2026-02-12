<script setup>
import { useListStore } from '../stores/listStore'
const store = useListStore()
</script>

<template>
  <div class="box">
    <div class="top">
      <div>
        <strong>Resultados</strong>
        <span class="meta">({{ store.total }} total)</span>
      </div>

      <div class="pager">
        <button class="btn" :disabled="store.page <= 1 || store.loading" @click="store.setPage(store.page - 1)">
          ◀
        </button>
        <span class="meta">Página {{ store.page }} / {{ store.totalPages }}</span>
        <button class="btn" :disabled="store.page >= store.totalPages || store.loading" @click="store.setPage(store.page + 1)">
          ▶
        </button>
      </div>
    </div>

    <div v-if="store.error" class="error">{{ store.error }}</div>
    <div v-if="store.loading" class="loading">Cargando…</div>

    <table class="table" v-if="!store.loading">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Estado</th>
          <th>Categoría</th>
          <th>Actualizado</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="it in store.items" :key="it.id">
          <td>{{ it.id }}</td>
          <td>{{ it.name }}</td>
          <td>
            <span class="badge" :data-status="it.status">{{ it.status }}</span>
          </td>
          <td>{{ it.category }}</td>
          <td>{{ it.updatedAt }}</td>
        </tr>
        <tr v-if="store.items.length === 0">
          <td colspan="5" class="empty">Sin resultados</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>



<style scoped>
.box { display: grid; gap: 10px; border: 2px solid rgb(167, 167, 255)}
.top { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; }
.meta { opacity: .75; margin-left: 8px; }
.pager { display: flex; align-items: center; gap: 10px; }
.btn { padding: 8px 12px; border-radius: 10px; border: 1px solid #ddd; background: rgba(255, 255, 255, 0.534); cursor: pointer; }
.btn:disabled { opacity: .5; cursor: not-allowed; }
.loading { padding: 10px; border: 1px dashed #ddd; border-radius: 12px; }
.error { padding: 10px; border: 1px solid #f2b8b8; border-radius: 12px; }
.table { width: 100%; border-collapse: collapse; }
th, td { border-bottom: 1px solid #eee; padding: 10px; text-align: left; }
.empty { text-align: center; opacity: .7; padding: 18px; }
.badge { padding: 4px 10px; border-radius: 999px; border: 1px solid #eee; font-size: 12px; }
.badge[data-status="ACTIVO"] { border-color: #cfe9d7; }
.badge[data-status="INACTIVO"] { border-color: #f3d3d3; }
</style>
