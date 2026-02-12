import { defineStore } from 'pinia'

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms))
}

function makeDb(total = 137) {
  const statuses = ['ACTIVO', 'INACTIVO']
  const categories = ['A', 'B', 'C']
  const db = []

  for (let i = 1; i <= total; i++) {
    db.push({
      id: i,
      name: `Item ${i}`,
      status: statuses[i % 2],
      category: categories[i % 3],
      updatedAt: new Date(Date.now() - i * 60_000).toISOString().slice(0, 19).replace('T', ' ')
    })
  }
  return db
}

const DB = makeDb()

export const useListStore = defineStore('list', {
  state: () => ({
    query: '',
    filters: {
      status: 'ALL',     // ALL | ACTIVO | INACTIVO
      category: 'ALL'    // ALL | A | B | C
    },
    page: 1,
    pageSize: 10,
    items: [],
    total: 0,
    loading: false,
    error: null,

    _debounceTimer: null,
    _requestSeq: 0
  }),

  getters: {
    totalPages(state) {
      return Math.max(1, Math.ceil(state.total / state.pageSize))
    },
    hasFiltersApplied(state) {
      return state.filters.status !== 'ALL' || state.filters.category !== 'ALL' || state.query.trim().length > 0
    },
    activeFilters(state) {
      const out = []
      if (state.query.trim()) out.push(`Búsqueda: "${state.query.trim()}"`)
      if (state.filters.status !== 'ALL') out.push(`Estado: ${state.filters.status}`)
      if (state.filters.category !== 'ALL') out.push(`Categoría: ${state.filters.category}`)
      return out
    }
  },

  actions: {
    init() {
      this.fetch()
    },

    setQuery(q) {
      this.query = q
      this.page = 1
      this._debouncedFetch()
    },

    setFilter(key, value) {
      this.filters[key] = value
      this.page = 1
      this.fetch()
    },

    clearFilters() {
      this.query = ''
      this.filters.status = 'ALL'
      this.filters.category = 'ALL'
      this.page = 1
      this.fetch()
    },

    setPage(p) {
      this.page = Math.min(Math.max(1, p), this.totalPages)
      this.fetch()
    },

    setPageSize(size) {
      this.pageSize = size
      this.page = 1
      this.fetch()
    },

    _debouncedFetch() {
      if (this._debounceTimer) clearTimeout(this._debounceTimer)
      this._debounceTimer = setTimeout(() => this.fetch(), 350)
    },

    async fetch() {
      const currentReq = ++this._requestSeq

      try {
        this.loading = true
        this.error = null

        // simula latencia de API
        await sleep(350)

        // filtro por query
        const q = this.query.trim().toLowerCase()
        let data = DB

        if (q) {
          data = data.filter((x) => x.name.toLowerCase().includes(q))
        }

        // filtro por estado
        if (this.filters.status !== 'ALL') {
          data = data.filter((x) => x.status === this.filters.status)
        }

        // filtro por categoría
        if (this.filters.category !== 'ALL') {
          data = data.filter((x) => x.category === this.filters.category)
        }

        const total = data.length

        // paginación
        const start = (this.page - 1) * this.pageSize
        const end = start + this.pageSize
        const pageItems = data.slice(start, end)

        // evita “carreras” si llega una respuesta vieja
        if (currentReq !== this._requestSeq) return

        this.total = total
        this.items = pageItems

        // si la página quedó fuera de rango por un filtro, corrige
        const pages = Math.max(1, Math.ceil(total / this.pageSize))
        if (this.page > pages) {
          this.page = pages
          // vuelve a cargar ya corregido
          await this.fetch()
        }
      } catch (e) {
        if (currentReq !== this._requestSeq) return
        this.error = 'Error cargando datos'
      } finally {
        if (currentReq === this._requestSeq) this.loading = false
      }
    }
  }
})
