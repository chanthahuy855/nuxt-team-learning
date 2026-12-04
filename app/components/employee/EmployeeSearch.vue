<script setup lang="ts">
const props = defineProps<{ departments: string[] }>()
const name = defineModel<string>('name', { required: true })
const department = defineModel<string | null>('department', { required: true })
const emit = defineEmits<{ reset: [] }>()

const departmentOptions = computed(() => [
  { label: 'All departments', value: null },
  ...props.departments.map(value => ({ label: value, value }))
])
</script>

<template>
  <div class="grid items-end gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(0,415px)_208px_auto]">
    <UFormField label="Search by name">
      <UInput
        v-model="name"
        type="search"
        icon="i-lucide-search"
        placeholder="e.g. Dara Sok"
        size="xl"
        class="w-full"
      />
    </UFormField>
    <UFormField label="Department">
      <USelect
        v-model="department"
        :items="departmentOptions"
        placeholder="All departments"
        size="xl"
        class="w-full"
      />
    </UFormField>
    <UButton
      v-if="name || department"
      label="Reset filters"
      variant="link"
      class="justify-self-start text-employee-link"
      @click="emit('reset')"
    />
  </div>
</template>
