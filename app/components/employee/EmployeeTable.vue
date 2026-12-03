<script setup lang="ts">
import type { TableColumn } from '@nuxt/ui'
import type { Employee } from '#shared/types/employee'

defineProps<{ employees: Employee[] }>()

const columns: TableColumn<Employee>[] = [
  {
    id: 'employee',
    header: 'Employee',
    meta: { class: { th: 'w-[34%] px-5', td: 'px-5' } }
  },
  {
    accessorKey: 'department',
    header: 'Department',
    meta: { class: { td: 'font-semibold text-employee-link' } }
  },
  { accessorKey: 'position', header: 'Position' },
  { id: 'profile', header: 'Profile' }
]
</script>

<template>
  <UTable
    :data="employees"
    :columns="columns"
    :get-row-id="employee => employee.id"
    caption="Employee directory"
    :ui="{
      thead: 'bg-employee-table',
      th: 'px-3 py-3 text-employee-muted',
      tbody: 'divide-employee-border',
      td: 'px-3 py-2 text-employee-muted'
    }"
  >
    <template #employee-cell="{ row }">
      <div class="flex items-center gap-3">
        <UAvatar
          :text="employeeInitials(row.original)"
          size="lg"
          aria-hidden="true"
          class="bg-employee-mint"
          :ui="{ fallback: 'text-sm font-semibold text-employee-link' }"
        />
        <div>
          <p class="text-base font-semibold text-employee-ink">
            {{ employeeName(row.original) }}
          </p>
          <p>{{ row.original.email }}</p>
        </div>
      </div>
    </template>
    <template #profile-header>
      <span class="sr-only">Profile</span>
    </template>
    <template #profile-cell="{ row }">
      <UButton
        :to="employeeProfilePath(row.original)"
        :aria-label="`View profile for ${employeeName(row.original)}`"
        label="View profile"
        variant="link"
        class="px-0 font-semibold text-employee-link"
      />
    </template>
  </UTable>
</template>
