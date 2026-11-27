<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-title-sm font-bold text-heading">Ordens de Produção</h1>
      <p class="mt-1 text-sm text-muted">
        Acompanhe e gerencie as ordens de produção em todas as linhas.
      </p>
    </div>

    <CardComponent title="Ordens de Produção" subtitle="Filtre por status ou linha" icon="clipboard">
      <template #toolbar>
        <div class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="16" />
            </span>
            <input
              v-model="search"
              type="text"
              placeholder="Buscar ordem..."
              class="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            v-model="statusFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todos os status</option>
            <option value="Planejada">Planejada</option>
            <option value="Em Andamento">Em Andamento</option>
            <option value="Pausada">Pausada</option>
            <option value="Concluída">Concluída</option>
            <option value="Cancelada">Cancelada</option>
          </select>
          <button class="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-500 px-3 text-sm font-medium text-white hover:bg-brand-600">
            <IconBase name="plus" :size="14" /> Nova Ordem
          </button>
        </div>
      </template>

      <div v-if="selected.length > 0" class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
        <span class="font-medium text-brand-700 dark:text-brand-400">
          {{ selected.length }} {{ selected.length === 1 ? 'ordem selecionada' : 'ordens selecionadas' }}
        </span>
        <div class="flex gap-2">
          <button class="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">Exportar</button>
          <button class="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">Cancelar</button>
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
              <th class="py-3 pr-4 font-medium">Ordem</th>
              <th class="py-3 pr-4 font-medium">Produto</th>
              <th class="py-3 pr-4 font-medium">Linha</th>
              <th class="py-3 pr-4 font-medium">Qtd. Planejada</th>
              <th class="py-3 pr-4 font-medium">Qtd. Produzida</th>
              <th class="py-3 pr-4 font-medium">Status</th>
              <th class="py-3 pr-4 font-medium">Data Início</th>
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
              <td class="py-3 pr-4 font-medium text-heading">{{ row.product }}</td>
              <td class="py-3 pr-4">{{ row.line }}</td>
              <td class="py-3 pr-4">{{ row.planned.toLocaleString('pt-BR') }}</td>
              <td class="py-3 pr-4">
                <div class="flex items-center gap-2">
                  <span>{{ row.produced.toLocaleString('pt-BR') }}</span>
                  <div class="h-1.5 w-16 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                    <div
                      class="h-full bg-brand-500 transition-all"
                      :style="{ width: Math.round((row.produced / row.planned) * 100) + '%' }"
                    />
                  </div>
                </div>
              </td>
              <td class="py-3 pr-4">
                <span :class="['inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', statusClass(row.status)]">
                  {{ row.status }}
                </span>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.startDate }}</td>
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
                Nenhuma ordem encontrada.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <template #footer>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>Mostrando {{ filteredRows.length }} de {{ rows.length }} ordens</span>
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
onMounted(() => ui.setPageTitle('Ordens de Produção'))

const rows = [
  { id: '1', code: 'OP-2026-0341', product: 'Parafuso M8 Inox', line: 'Linha A', planned: 5000, produced: 3200, status: 'Em Andamento', startDate: '28/06/2026' },
  { id: '2', code: 'OP-2026-0340', product: 'Porca Sextavada M6', line: 'Linha B', planned: 10000, produced: 10000, status: 'Concluída', startDate: '27/06/2026' },
  { id: '3', code: 'OP-2026-0339', product: 'Chapa Galvanizada 2mm', line: 'Linha C', planned: 800, produced: 520, status: 'Em Andamento', startDate: '27/06/2026' },
  { id: '4', code: 'OP-2026-0338', product: 'Tubo Redondo 50mm', line: 'Linha D', planned: 1200, produced: 600, status: 'Pausada', startDate: '25/06/2026' },
  { id: '5', code: 'OP-2026-0337', product: 'Perfil Alumínio T-30', line: 'Linha A', planned: 2500, produced: 2500, status: 'Concluída', startDate: '24/06/2026' },
  { id: '6', code: 'OP-2026-0336', product: 'Parafuso M10 Zincado', line: 'Linha B', planned: 8000, produced: 0, status: 'Planejada', startDate: '30/06/2026' },
  { id: '7', code: 'OP-2026-0335', product: 'Perfil U 40x40', line: 'Linha E', planned: 3000, produced: 0, status: 'Cancelada', startDate: '20/06/2026' },
  { id: '8', code: 'OP-2026-0334', product: 'Chapa Fina 1mm', line: 'Linha C', planned: 600, produced: 600, status: 'Concluída', startDate: '22/06/2026' },
]

const search = ref('')
const statusFilter = ref('')
const selected = ref<string[]>([])

const filteredRows = computed(() =>
  rows.filter((r) => {
    if (search.value && !r.product.toLowerCase().includes(search.value.toLowerCase()) && !r.code.toLowerCase().includes(search.value.toLowerCase())) return false
    if (statusFilter.value && r.status !== statusFilter.value) return false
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
  if (status === 'Concluída') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Em Andamento') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  if (status === 'Planejada') return 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500'
  if (status === 'Pausada') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}
</script>
