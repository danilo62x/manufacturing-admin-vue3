<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-title-sm font-bold text-heading">Materiais</h1>
      <p class="mt-1 text-sm text-muted">
        Controle de matérias-primas e insumos do estoque.
      </p>
    </div>

    <CardComponent title="Estoque de Materiais" subtitle="Filtre por tipo ou status de estoque" icon="layers">
      <template #toolbar>
        <div class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="16" />
            </span>
            <input
              v-model="search"
              type="text"
              placeholder="Buscar material..."
              class="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            v-model="typeFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todos os tipos</option>
            <option value="Metal">Metal</option>
            <option value="Polímero">Polímero</option>
            <option value="Químico">Químico</option>
            <option value="Embalagem">Embalagem</option>
          </select>
          <button class="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-500 px-3 text-sm font-medium text-white hover:bg-brand-600">
            <IconBase name="plus" :size="14" /> Cadastrar
          </button>
        </div>
      </template>

      <div v-if="selected.length > 0" class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
        <span class="font-medium text-brand-700 dark:text-brand-400">
          {{ selected.length }} {{ selected.length === 1 ? 'material selecionado' : 'materiais selecionados' }}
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
              <th class="py-3 pr-4 font-medium">Material</th>
              <th class="py-3 pr-4 font-medium">Tipo</th>
              <th class="py-3 pr-4 font-medium">Unidade</th>
              <th class="py-3 pr-4 font-medium">Estoque</th>
              <th class="py-3 pr-4 font-medium">Ponto de Reposição</th>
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
              <td class="py-3 pr-4">{{ row.type }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.unit }}</td>
              <td class="py-3 pr-4">
                <span :class="row.stock <= row.reorder ? 'font-medium text-warning-600 dark:text-warning-500' : ''">
                  {{ row.stock.toLocaleString('pt-BR') }}
                </span>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.reorder.toLocaleString('pt-BR') }}</td>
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
              <td colspan="9" class="py-8 text-center text-sm text-muted">
                Nenhum material encontrado.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <template #footer>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>Mostrando {{ filteredRows.length }} de {{ rows.length }} materiais</span>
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
onMounted(() => ui.setPageTitle('Materiais'))

const rows = [
  { id: '1', code: 'MAT-0001', name: 'Aço Carbono SAE 1020', type: 'Metal', unit: 'kg', stock: 18500, reorder: 5000, status: 'Normal' },
  { id: '2', code: 'MAT-0002', name: 'Alumínio Liga 6061', type: 'Metal', unit: 'kg', stock: 4200, reorder: 3000, status: 'Normal' },
  { id: '3', code: 'MAT-0003', name: 'Aço Inoxidável 304', type: 'Metal', unit: 'kg', stock: 1800, reorder: 2000, status: 'Reposição' },
  { id: '4', code: 'MAT-0004', name: 'Zinco Eletrolítico', type: 'Metal', unit: 'kg', stock: 320, reorder: 500, status: 'Crítico' },
  { id: '5', code: 'MAT-0005', name: 'Poliamida PA6', type: 'Polímero', unit: 'kg', stock: 2500, reorder: 800, status: 'Normal' },
  { id: '6', code: 'MAT-0006', name: 'Fluido de Corte Sintético', type: 'Químico', unit: 'litro', stock: 780, reorder: 300, status: 'Normal' },
  { id: '7', code: 'MAT-0007', name: 'Tinta Epóxi Cinza', type: 'Químico', unit: 'litro', stock: 145, reorder: 200, status: 'Reposição' },
  { id: '8', code: 'MAT-0008', name: 'Caixa Papelão 30x20x15', type: 'Embalagem', unit: 'unid.', stock: 12000, reorder: 3000, status: 'Normal' },
]

const search = ref('')
const typeFilter = ref('')
const selected = ref<string[]>([])

const filteredRows = computed(() =>
  rows.filter((r) => {
    if (search.value && !r.name.toLowerCase().includes(search.value.toLowerCase()) && !r.code.toLowerCase().includes(search.value.toLowerCase())) return false
    if (typeFilter.value && r.type !== typeFilter.value) return false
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
  if (status === 'Normal') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Reposição') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}
</script>
