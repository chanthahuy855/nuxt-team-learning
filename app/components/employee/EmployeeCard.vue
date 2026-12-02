<script setup lang="ts">
import type { Employee } from '#shared/types/employee'

defineProps<{ employee: Employee }>()
</script>

<template>
  <UPageCard
    :to="employeeProfilePath(employee)"
    :title="employeeName(employee)"
    :description="employee.position"
    class="rounded-2xl ring-employee-border outline-employee-link hover:ring-employee-link"
    :ui="{
      container: 'px-3.5 py-2.5 sm:px-3.5 sm:py-2.5',
      wrapper: 'flex-row items-center gap-3',
      leading: 'mb-0',
      body: 'min-w-0',
      description: 'mt-0 text-sm text-employee-muted',
      footer: 'mt-0 pt-0 text-right text-sm font-semibold text-employee-link'
    }"
  >
    <template #leading>
      <UAvatar
        :text="employeeInitials(employee)"
        size="lg"
        aria-hidden="true"
        class="bg-employee-mint"
        :ui="{ fallback: 'text-sm font-semibold text-employee-link' }"
      />
    </template>
    <template #footer>
      {{ employee.department }}
    </template>
  </UPageCard>
</template>
