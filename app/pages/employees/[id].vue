<script setup lang="ts">
definePageMeta({ colorMode: 'light' })

const route = useRoute()
const { data, status, refresh } = await useEmployees()
const employee = computed(() => data.value?.find(item => item.id === route.params.id))
const title = computed(() => employee.value ? employeeName(employee.value) : 'Employee profile')
useSeoMeta({ title })

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC'
})

const details = computed(() => {
  const item = employee.value
  if (!item) return []

  return [
    { label: 'First name', value: item.firstName },
    { label: 'Last name', value: item.lastName },
    { label: 'Work email', value: item.email },
    { label: 'Department', value: item.department },
    { label: 'Employee ID', value: item.id },
    { label: 'Record created', value: dateFormat.format(new Date(item.createdAt)) }
  ]
})

if (import.meta.server && status.value === 'success' && !employee.value) {
  setResponseStatus(404)
}
</script>

<template>
  <UPage
    as="section"
    aria-label="Employee profile"
  >
    <UBreadcrumb
      :items="[{ label: 'Employees', to: '/employees' }, { label: 'Profile' }]"
      class="text-sm font-semibold text-employee-link"
    />
    <UPageHeader
      :title="title"
      description="Employee profile"
      class="mt-1"
      :ui="{
        title: 'text-[42px] leading-tight font-bold tracking-tight',
        description: 'text-employee-muted'
      }"
    />

    <UAlert
      v-if="status === 'pending' || status === 'idle'"
      role="status"
      title="Loading employee…"
      icon="i-lucide-loader-circle"
      color="neutral"
      variant="subtle"
      class="mt-4"
    />
    <div
      v-else-if="status === 'error'"
      role="alert"
      class="mt-4"
    >
      <UAlert
        title="We couldn’t load this employee."
        icon="i-lucide-circle-alert"
        color="error"
        variant="subtle"
      />
      <UButton
        label="Try again"
        variant="link"
        class="mt-2 px-0 text-employee-link"
        @click="refresh()"
      />
    </div>
    <UAlert
      v-else-if="!employee"
      title="Employee not found"
      description="Check the URL or return to the directory."
      icon="i-lucide-user-x"
      color="warning"
      variant="subtle"
      class="mt-4"
    />
    <UCard
      v-else
      :as="{ root: 'article' }"
      class="mt-5 border-employee-border bg-white"
      :ui="{ header: 'p-5 sm:px-7 sm:py-6', body: 'p-5 sm:p-7' }"
    >
      <template #header>
        <div class="flex flex-wrap items-center gap-4">
          <UAvatar
            :text="employeeInitials(employee)"
            :alt="title"
            size="3xl"
            class="bg-employee-mint text-employee-link"
          />
          <div>
            <p class="text-2xl font-bold">
              {{ title }}
            </p>
            <p class="text-employee-muted">
              {{ employee.position }}
            </p>
          </div>
          <UBadge
            :label="employee.department"
            color="neutral"
            variant="soft"
            size="lg"
            class="bg-employee-mint text-employee-link"
          />
        </div>
      </template>

      <h2 class="text-2xl font-bold">
        Employee details
      </h2>
      <dl class="mt-5 grid max-w-2xl gap-5 sm:grid-cols-2">
        <div
          v-for="detail in details"
          :key="detail.label"
        >
          <dt class="text-sm font-semibold text-employee-muted">
            {{ detail.label }}
          </dt>
          <dd class="mt-1 font-semibold break-words">
            {{ detail.value }}
          </dd>
        </div>
      </dl>
    </UCard>

    <UButton
      to="/employees"
      label="Back to employees"
      icon="i-lucide-arrow-left"
      variant="soft"
      size="lg"
      class="mt-5 bg-employee-button text-employee-link"
    />
  </UPage>
</template>
