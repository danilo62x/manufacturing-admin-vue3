<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-title-sm font-bold text-heading">Máquinas</h1>
      <p class="mt-1 text-sm text-muted">
        Monitoramento e manutenção do parque de máquinas e equipamentos.
      </p>
    </div>

    <CardComponent title="Parque de Máquinas" subtitle="Filtre por linha ou status operacional" icon="wrench">
      <template #toolbar>
        <div class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="16" />
            </span>
            <input
              v-model="search"
              type="text"
              placeholder="Buscar máquina..."
              class="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            v-model="statusFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todos os status</option>
            <option value="Operacional">Operacional</option>
            <option value="Em Manutenção">Em Manutenção</option>
            <option value="Parada">Parada</option>
            <option value="Inativa">Inativa</option>
          </select>
          <button class="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-500 px-3 text-sm font-medium text-white hover:bg-brand-600">
            <IconBase name="plus" :size="14" /> Cadastrar
          </button>
        </div>
      </template>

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
              <th class="py-3 pr-4 font-medium">ID</th>
              <th class="py-3 pr-4 font-medium">Nome / Modelo</th>
              <th class="py-3 pr-4 font-medium">Linha</th>
              <th class="py-3 pr-4 font-medium">Tipo</th>
              <th class="py-3 pr-4 font-medium">Status</th>
              <th class="py-3 pr-4 font-medium">Últ. Manutenção</th>
              <th class="py-3 pr-4 font-medium">Próx. Manutenção</th>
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
              <td class="py-3 pr-4 font-mono text-xs text-muted">{{ row.machineId }}</td>
              <td class="py-3 pr-4 font-medium text-heading">{{ row.name }}</td>
              <td class="py-3 pr-4">{{ row.line }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.type }}</td>
              <td class="py-3 pr-4">
                <span :class="['inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', statusClass(row.status)]">
                  {{ row.status }}
                </span>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.lastMaintenance }}</td>
              <td class="py-3 pr-4">
                <span :class="isOverdue(row.nextMaintenance) ? 'font-medium text-error-600' : 'text-muted'">
                  {{ row.nextMaintenance }}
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
                Nenhuma máquina encontrada.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <template #footer>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>Mostrando {{ filteredRows.length }} de {{ rows.length }} máquinas</span>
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
onMounted(() => ui.setPageTitle('Máquinas'))

const rows = [
  { id: '1', machineId: 'MAQ-001', name: 'Prensa Hidráulica 200T', line: 'Linha A', type: 'Prensa', status: 'Operacional', lastMaintenance: '10/06/2026', nextMaintenance: '10/09/2026' },
  { id: '2', machineId: 'MAQ-002', name: 'Torno CNC Romi i26', line: 'Linha A', type: 'Usinagem', status: 'Operacional', lastMaintenance: '15/05/2026', nextMaintenance: '15/08/2026' },
  { id: '3', machineId: 'MAQ-003', name: 'Fresadora Vertical BM-40', line: 'Linha B', type: 'Usinagem', status: 'Em Manutenção', lastMaintenance: '28/06/2026', nextMaintenance: '28/09/2026' },
  { id: '4', machineId: 'MAQ-004', name: 'Soldadora MIG 350A', line: 'Linha B', type: 'Solda', status: 'Operacional', lastMaintenance: '01/06/2026', nextMaintenance: '01/07/2026' },
  { id: '5', machineId: 'MAQ-005', name: 'Laser Fiber 3kW', line: 'Linha C', type: 'Corte', status: 'Operacional', lastMaintenance: '20/06/2026', nextMaintenance: '20/09/2026' },
  { id: '6', machineId: 'MAQ-006', name: 'Guilhotina Hidráulica 4m', line: 'Linha C', type: 'Corte', status: 'Parada', lastMaintenance: '05/05/2026', nextMaintenance: '05/06/2026' },
  { id: '7', machineId: 'MAQ-007', name: 'Dobradeira CNC 160T', line: 'Linha D', type: 'Conformação', status: 'Operacional', lastMaintenance: '12/06/2026', nextMaintenance: '12/09/2026' },
  { id: '8', machineId: 'MAQ-008', name: 'Compressor Atlas 50cv', line: 'Linha E', type: 'Utilitário', status: 'Inativa', lastMaintenance: '01/01/2026', nextMaintenance: '01/04/2026' },
]

const search = ref('')
const statusFilter = ref('')
const selected = ref<string[]>([])

const filteredRows = computed(() =>
  rows.filter((r) => {
    if (search.value && !r.name.toLowerCase().includes(search.value.toLowerCase()) && !r.machineId.toLowerCase().includes(search.value.toLowerCase())) return false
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
  if (status === 'Operacional') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Em Manutenção') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  if (status === 'Parada') return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
  return 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
}

function isOverdue(dateStr: string): boolean {
  const [day, month, year] = dateStr.split('/').map(Number)
  return new Date(year, month - 1, day) < new Date()
}
</script>
