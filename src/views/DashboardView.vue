<template>
  <div class="space-y-6">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-title-sm font-bold text-heading">Dashboard de Produção</h1>
        <p class="mt-1 text-sm text-muted">
          Visão geral da manufatura dos últimos 30 dias.
        </p>
      </div>
      <div class="flex items-center gap-2">
        <select class="h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card">
          <option>Últimos 30 dias</option>
          <option>Últimos 7 dias</option>
          <option>Este mês</option>
          <option>Este ano</option>
        </select>
        <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" :size="16" /> Nova ordem
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatsCard title="Produção do Mês" value="48.320 un." icon="package" accent="brand" trend="up" trend-value="7,4%" />
      <StatsCard title="Ordens em Andamento" value="34" icon="clipboard" accent="success" trend="up" trend-value="12,5%" />
      <StatsCard title="Eficiência de Linha" value="87,3%" icon="activity" accent="warning" trend="down" trend-value="1,8%" />
      <StatsCard title="Paradas (h)" value="14,5 h" icon="wrench" accent="info" trend="down" trend-value="6,2%" />
    </div>

    <div class="grid grid-cols-1 gap-6 xl:grid-cols-3">
      <CardComponent title="Volume de Produção Mensal" subtitle="Unidades produzidas por mês" icon="chart" class="xl:col-span-2">
        <div class="space-y-4">
          <div v-for="row in productionChart" :key="row.label" class="flex items-center gap-4">
            <span class="w-12 text-xs font-medium text-muted">{{ row.label }}</span>
            <div class="flex h-3 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
              <div
                class="bg-brand-500 transition-all"
                :style="{ width: row.value + '%' }"
              />
            </div>
            <span class="w-24 text-right text-sm font-medium text-heading">
              {{ row.units }} un.
            </span>
          </div>
        </div>
      </CardComponent>

      <CardComponent title="Utilização por Linha" subtitle="Top 5 linhas de produção" icon="activity">
        <ul class="space-y-4">
          <li v-for="line in lineUtilization" :key="line.label" class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <span
                class="flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold"
                :class="line.bg"
              >
                {{ line.label.charAt(0) }}
              </span>
              <div>
                <p class="text-sm font-medium text-heading">{{ line.label }}</p>
                <p class="text-xs text-muted">{{ line.hours }}h operadas</p>
              </div>
            </div>
            <span
              class="text-xs font-semibold"
              :class="line.delta.startsWith('-') ? 'text-error-500' : 'text-success-600'"
            >
              {{ line.delta }}
            </span>
          </li>
        </ul>
      </CardComponent>
    </div>

    <CardComponent title="Ordens de Produção Recentes" subtitle="Últimas ordens registradas" icon="clipboard">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
            <tr>
              <th class="py-3 pr-4 font-medium">Ordem</th>
              <th class="py-3 pr-4 font-medium">Produto</th>
              <th class="py-3 pr-4 font-medium">Qtd. Planejada</th>
              <th class="py-3 pr-4 font-medium">Status</th>
              <th class="py-3 pr-4 font-medium">Data</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-themed">
            <tr v-for="row in recentOrders" :key="row.id" class="text-body">
              <td class="py-3 pr-4 font-mono text-xs text-muted">{{ row.id }}</td>
              <td class="py-3 pr-4 font-medium text-heading">{{ row.product }}</td>
              <td class="py-3 pr-4">{{ row.qty }} un.</td>
              <td class="py-3 pr-4">
                <span
                  :class="[
                    'inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium',
                    statusClass(row.status),
                  ]"
                >
                  {{ row.status }}
                </span>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.date }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </CardComponent>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useUiStore } from '@/stores/ui'
import StatsCard from '@/components/ui/StatsCard.vue'
import CardComponent from '@/components/ui/CardComponent.vue'
import IconBase from '@/components/ui/IconBase.vue'

const ui = useUiStore()

onMounted(() => ui.setPageTitle('Dashboard de Produção'))

const productionChart = [
  { label: 'Jan', value: 58, units: '38.240' },
  { label: 'Fev', value: 72, units: '44.810' },
  { label: 'Mar', value: 65, units: '40.630' },
  { label: 'Abr', value: 85, units: '52.190' },
  { label: 'Mai', value: 90, units: '55.700' },
  { label: 'Jun', value: 78, units: '48.320' },
]

const lineUtilization = [
  { label: 'Linha A', hours: '520', delta: '+5,2%', bg: 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400' },
  { label: 'Linha B', hours: '498', delta: '+2,8%', bg: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500' },
  { label: 'Linha C', hours: '430', delta: '-3,1%', bg: 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500' },
  { label: 'Linha D', hours: '310', delta: '+9,4%', bg: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500' },
  { label: 'Linha E', hours: '280', delta: '+1,7%', bg: 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500' },
]

const recentOrders = [
  { id: 'OP-2026-0341', product: 'Parafuso M8 Inox', qty: '5.000', status: 'Em Andamento', date: 'Hoje, 07:30' },
  { id: 'OP-2026-0340', product: 'Porca Sextavada M6', qty: '10.000', status: 'Concluída', date: 'Ontem, 16:45' },
  { id: 'OP-2026-0339', product: 'Chapa Galvanizada 2mm', qty: '800', status: 'Em Andamento', date: 'Ontem, 09:00' },
  { id: 'OP-2026-0338', product: 'Tubo Redondo 50mm', qty: '1.200', status: 'Pausada', date: '25/06/2026' },
  { id: 'OP-2026-0337', product: 'Perfil Alumínio T-30', qty: '2.500', status: 'Concluída', date: '24/06/2026' },
]

function statusClass(status: string) {
  if (status === 'Concluída') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Em Andamento') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  if (status === 'Pausada') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}
</script>
