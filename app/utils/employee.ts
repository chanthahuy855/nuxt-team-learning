import type { Employee } from '#shared/types/employee'

export function employeeName(employee: Employee) {
  return `${employee.firstName} ${employee.lastName}`
}

export function employeeInitials(employee: Employee) {
  return `${employee.firstName.charAt(0)}${employee.lastName.charAt(0)}`.toUpperCase()
}

export function employeeProfilePath(employee: Employee) {
  return `/employees/${encodeURIComponent(employee.id)}`
}

export function filterEmployees(employees: Employee[], name: string, department: string) {
  const query = name.trim().toLowerCase()
  return employees.filter(employee =>
    employeeName(employee).toLowerCase().includes(query)
    && (!department || employee.department === department)
  )
}
