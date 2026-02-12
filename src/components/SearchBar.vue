<script setup>
import { useListStore } from '../stores/listStore'

const store = useListStore()

function onInput(e) {
  store.setQuery(e.target.value)
}
</script>

<template>
  <div class="box">
    <label class="label">Búsqueda</label>
    <input
      class="input"
      type="text"
      :value="store.query"
      @input="onInput"
      placeholder="Buscar por nombre… (debounce)"
    />
    <small class="hint">Escribe y observa cómo se actualiza la tabla sin pasar props.</small>
  </div>
</template>



<style scoped>
.box { display: grid; gap: 6px;border: 2px solid rgb(167, 167, 255); }
.label { font-weight: 700; }
.input { padding: 10px; border: 1px solid #ddd; border-radius: 10px; }
.hint { opacity: .75; }
</style>
