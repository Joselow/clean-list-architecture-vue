<script setup>
import { useListStore } from '../stores/listStore'

const store = useListStore()

function setStatus(e) {
  store.setFilter('status', e.target.value)
}
function setCategory(e) {
  store.setFilter('category', e.target.value)
}
function setPageSize(e) {
  store.setPageSize(Number(e.target.value))
}
</script>

<template>
  <div class="box">
    <div class="row">
      <div class="col">
        <label class="label">Estado</label>
        <select class="select" :value="store.filters.status" @change="setStatus">
          <option value="ALL">ALL</option>
          <option value="ACTIVO">ACTIVO</option>
          <option value="INACTIVO">INACTIVO</option>
        </select>
      </div>

      <div class="col">
        <label class="label">Categoría</label>
        <select class="select" :value="store.filters.category" @change="setCategory">
          <option value="ALL">ALL</option>
          <option value="A">A</option>
          <option value="B">B</option>
          <option value="C">C</option>
        </select>
      </div>

      <div class="col">
        <label class="label">Tamaño página</label>
        <select class="select" :value="store.pageSize" @change="setPageSize">
          <option :value="5">5</option>
          <option :value="10">10</option>
          <option :value="20">20</option>
        </select>
      </div>
    </div>

    <div class="row actions">
      <button class="btn" @click="store.clearFilters">Limpiar</button>
      <div class="chips" v-if="store.hasFiltersApplied">
        <span class="chip" v-for="c in store.activeFilters" :key="c">{{ c }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.box { display: grid; gap: 10px;border: 2px solid rgb(167, 167, 255) }
.row { display: flex; gap: 10px; flex-wrap: wrap; align-items: end; }
.col { display: grid; gap: 6px; }
.label { font-weight: 700; }
.select { padding: 10px; border: 1px solid #ddd; border-radius: 10px; min-width: 160px; }
.actions { align-items: center; justify-content: space-between; }
.btn { color: #000; padding: 10px 14px; border-radius: 10px; border: 1px solid #ddd; background: white; cursor: pointer; }
.chips { display: flex; gap: 8px; flex-wrap: wrap; justify-content: flex-end; }
.chip { padding: 6px 10px; border: 1px solid #eee; border-radius: 999px; font-size: 12px; opacity: .85; }
</style>
