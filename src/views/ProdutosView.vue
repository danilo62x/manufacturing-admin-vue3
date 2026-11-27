<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-title-sm font-bold text-heading">Produtos</h1>
      <p class="mt-1 text-sm text-muted">
        Catálogo de produtos fabricados e gerenciados na planta.
      </p>
    </div>

    <CardComponent title="Catálogo de Produtos" subtitle="Filtre por categoria ou status" icon="package">
      <template #toolbar>
        <div class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="16" />
            </span>
            <input
              v-model="search"
              type="text"
              placeholder="Buscar produto..."
              class="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            v-model="categoryFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todas as categorias</option>
            <option value="Fixadores">Fixadores</option>
            <option value="Chapas">Chapas</option>
            <option value="Perfis">Perfis</option>
            <option value="Tubos">Tubos</option>
          </select>
          <button class="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-500 px-3 text-sm font-medium text-white hover:bg-brand-600">
            <IconBase name="plus" :size="14" /> Novo
          </button>
        </div>
      </template>

      <div v-if="selected.length > 0" class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
        <span class="font-medium text-brand-700 dark:text-brand-400">
          {{ selected.length }} {{ selected.length === 1 ? 'produto selecionado' : 'produtos selecionados' }}
        </span>
        <div class="flex gap-2">
          <button class="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">Exportar</button>
          <button class="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">Excluir</button>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
            <tr>
              <th class="w-12 py-3">
                <input
                  type="checkbox"
                  :checked="allSelected"
                  class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800"
                  @change="toggleAll"
                />
              </th>
              <th class="py-3 pr-4 font-medium">Código</th>
              <th class="py-3 pr-4 font-medium">Nome</th>
              <th class="py-3 pr-4 font-medium">Categoria</th>
              <th class="py-3 pr-4 font-medium">Unidade</th>
              <th class="py-3 pr-4 font-medium">Estoque</th>
              <th class="py-3 pr-4 font-medium">Status</th>
              <th class="py-3 pr-4 font-medium text-right">Ações</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-themed">
            <tr v-for="row in filteredRows" :key="row.id" class="text-body">
              <td class="py-3">
                <input
                  type="checkbox"
                  v-model="selected"
                  :value="row.id"
                  class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800"
                />
              </td>
              <td class="py-3 pr-4 font-mono text-xs text-muted">{{ row.code }}</td>
              <td class="py-3 pr-4 font-medium text-heading">{{ row.name }}</td>
              <td class="py-3 pr-4">{{ row.category }}</td>
              <td class="py-3 pr-4">{{ row.unit }}</td>
              <td class="py-3 pr-4">{{ row.stock.toLocaleString('pt-BR') }}</td>
              <td class="py-3 pr-4">
                <span :class="['inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', statusClass(row.status)]">
                  {{ row.status }}
                </span>
              </td>
              <td class="py-3 pr-4">
                <div class="flex items-center justify-end gap-1">
                  <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                    <IconBase name="eye" :size="16" />
                  </button>
                  <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                    <IconBase name="edit" :size="16" />
                  </button>
                  <button class="rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/15">
                    <IconBase name="trash" :size="16" />
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="filteredRows.length === 0">
              <td colspan="8" class="py-8 text-center text-sm text-muted">
                Nenhum produto encontrado.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <template #footer>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>Mostrando {{ filteredRows.length }} de {{ rows.length }} produtos</span>
          <div class="flex items-center gap-1">
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Anterior</button>
            <button class="rounded-md bg-brand-500 px-2.5 py-1 text-white">1</button>
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Próximo</button>
          </div>
        </div>
      </template>
    </CardComponent>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useUiStore } from '@/stores/ui'
import CardComponent from '@/components/ui/CardComponent.vue'
import IconBase from '@/components/ui/IconBase.vue'

const ui = useUiStore()
onMounted(() => ui.setPageTitle('Produtos'))

const rows = [
  { id: '1', code: 'PRD-0001', name: 'Parafuso M8 Inox', category: 'Fixadores', unit: 'Milheiro', stock: 85000, status: 'Ativo' },
  { id: '2', code: 'PRD-0002', name: 'Porca Sextavada M6', category: 'Fixadores', unit: 'Milheiro', stock: 120000, status: 'Ativo' },
  { id: '3', code: 'PRD-0003', name: 'Chapa Galvanizada 2mm', category: 'Chapas', unit: 'm²', stock: 3400, status: 'Ativo' },
  { id: '4', code: 'PRD-0004', name: 'Chapa Fina 1mm', category: 'Chapas', unit: 'm²', stock: 210, status: 'Estoque Baixo' },
  { id: '5', code: 'PRD-0005', name: 'Perfil Alumínio T-30', category: 'Perfis', unit: 'barra', stock: 5600, status: 'Ativo' },
  { id: '6', code: 'PRD-0006', name: 'Perfil U 40x40', category: 'Perfis', unit: 'barra', stock: 2800, status: 'Ativo' },
  { id: '7', code: 'PRD-0007', name: 'Tubo Redondo 50mm', category: 'Tubos', unit: 'metro', stock: 4100, status: 'Ativo' },
  { id: '8', code: 'PRD-0008', name: 'Tubo Quadrado 30x30', category: 'Tubos', unit: 'metro', stock: 0, status: 'Inativo' },
]

const search = ref('')
const categoryFilter = ref('')
const selected = ref<string[]>([])

const filteredRows = computed(() =>
  rows.filter((r) => {
    if (search.value && !r.name.toLowerCase().includes(search.value.toLowerCase()) && !r.code.toLowerCase().includes(search.value.toLowerCase())) return false
    if (categoryFilter.value && r.category !== categoryFilter.value) return false
    return true
  })
)

const allSelected = computed(
  () => filteredRows.value.length > 0 && filteredRows.value.every((r) => selected.value.includes(r.id))
)

function toggleAll() {
  if (allSelected.value) selected.value = []
  else selected.value = filteredRows.value.map((r) => r.id)
}

function statusClass(status: string) {
  if (status === 'Ativo') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Estoque Baixo') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}
</script>
