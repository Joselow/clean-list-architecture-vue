<template>
  <div class="wrap">
    <h1>Lista profesional - Estados globales</h1>

    <div class="grid">
      <SearchBar />
      <FilterPanel />
    </div>

    <ResultsTable />

    <p class="foot">
      componentes consumen y modifican un mismo store (sin props entre ellos).
    </p>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useListStore } from './stores/listStore'
import SearchBar from './components/SearchBar.vue'
import FilterPanel from './components/FilterPanel.vue'
import ResultsTable from './components/ResultsTable.vue'

const store = useListStore()

onMounted(() => {
  store.init()
})
</script>

<style scoped>
.wrap { max-width: 1100px; margin: 0 auto; padding: 24px; display: grid; gap: 14px; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
@media (max-width: 900px) { .grid { grid-template-columns: 1fr; } }
.foot { opacity: .7; }
</style>
