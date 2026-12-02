<script setup lang="ts">
definePageMeta({ colorMode: 'light' })
useSeoMeta({ title: 'Employees' })

const { data, status, refresh } = await useEmployees()
const name = ref('')
const department = ref<string | null>(null)
const employees = computed(() => data.value ?? [])
const departments = computed(() => [...new Set(employees.value.map(employee => employee.department))].sort())
const results = computed(() => filterEmployees(employees.value, name.value, department.value ?? ''))

function reset() {
  name.value = ''
  department.value = null
}
</script>

<template>
  <section aria-labelledby="directory-title">
    <header class="mb-4">
      <p class="hidden text-sm font-semibold text-employee-link md:block">
        Directory
      </p>
      <h1
        id="directory-title"
        class="text-[42px] leading-tight font-bold tracking-tight"
      >
        Employees
      </h1>
      <p class="mt-1 hidden text-employee-muted md:block">
        Find employees by name or department and open a profile.
      </p>
    </header>

    <div class="md:overflow-hidden md:rounded-2xl md:border md:border-employee-border md:bg-white">
      <div class="mb-3 md:mb-0 md:px-5 md:py-4">
        <EmployeeSearch
          v-model:name="name"
          v-model:department="department"
          :departments="departments"
          @reset="reset"
        />
        <p
          v-if="status === 'success'"
          role="status"
          class="mt-3 text-sm text-employee-muted"
        >
          {{ results.length }} {{ results.length === 1 ? 'employee' : 'employees' }}
        </p>
      </div>

      <p
        v-if="status === 'pending' || status === 'idle'"
        role="status"
        class="p-5"
      >
        Loading employees…
      </p>
      <div
        v-else-if="status === 'error'"
        role="alert"
        class="p-5"
      >
        <p>We couldn’t load employees.</p>
        <UButton
          label="Try again"
          variant="link"
          class="mt-2 px-0 text-employee-link"
          @click="refresh()"
        />
      </div>
      <p
        v-else-if="!employees.length"
        class="p-5"
      >
        There are no employees in the directory yet.
      </p>
      <div
        v-else-if="!results.length"
        class="p-5"
      >
        <p>No employees match your filters.</p>
        <UButton
          label="Clear filters"
          variant="link"
          class="mt-2 px-0 text-employee-link"
          @click="reset"
        />
      </div>
      <template v-else>
        <EmployeeTable
          :employees="results"
          class="hidden md:block"
        />
        <ul class="grid gap-3 md:hidden">
          <li
            v-for="employee in results"
            :key="employee.id"
          >
            <EmployeeCard :employee="employee" />
          </li>
        </ul>
      </template>
    </div>
  </section>
</template>
