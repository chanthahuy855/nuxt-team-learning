import type { Employee } from '#shared/types/employee'

const samples = [
  ['Dara', 'Sok', 'Engineering', 'Developer'],
  ['Sophea', 'Lim', 'Operations', 'Operations Analyst'],
  ['Chantha', 'Pov', 'People', 'HR Coordinator'],
  ['Mony', 'Srey', 'Engineering', 'QA Engineer'],
  ['Rina', 'Kim', 'Finance', 'Finance Associate'],
  ['Nita', 'Vann', 'Operations', 'Project Coordinator']
] as const

const employees: Employee[] = samples.map(([firstName, lastName, department, position], index) => ({
  id: `emp-${String(index + 1).padStart(3, '0')}`,
  firstName,
  lastName,
  email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
  department,
  position,
  createdAt: '2026-12-01T09:00:00Z'
}))

export function useEmployees() {
  return useAsyncData('employee-directory', async () => employees, { lazy: true })
}
