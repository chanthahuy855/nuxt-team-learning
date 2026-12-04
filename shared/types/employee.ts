export interface Employee {
  id: string
  firstName: string
  lastName: string
  email: string
  department: string
  position: string
  createdAt: string
}

// Fields required when creating or updating an employee
export interface EmployeeInput {
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  position: string;
}