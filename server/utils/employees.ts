import type { Employee, EmployeeInput } from "../../shared/types/employee";
//1
// Store Temporary in-memory employee sample data
let employees: Employee[] = [
  {
    id: "EMP001",
    firstName: "Karona",
    lastName: "Nat",
    email: "karona@example.com",
    department: "PRE",
    position: "Senior Officer, System Engineering",
    createdAt: new Date().toISOString()
  },
  {
    id: "EMP002",
    firstName: "Soklin",
    lastName: "Reth",
    email: "soklin@example.com",
    department: "PRE",
    position: "Senior Officer, System Engineering",
    createdAt: new Date().toISOString()
  },
  {
    id: "EMP003",
    firstName: "Elodie",
    lastName: "Sok",
    email: "elodie@example.com",
    department: "PRE",
    position: "Officer, System Engineering",
    createdAt: new Date().toISOString()
  },
   {
    id: "EMP004",
    firstName: "Sothavy",
    lastName: "Nhim",
    email: "sothavy@example.com",
    department: "PRE",
    position: "Officer, System Engineering",
    createdAt: new Date().toISOString()
  },
   {
    id: "EMP005",
    firstName: "Sreypao",
    lastName: "Un",
    email: "sreypao@example.com",
    department: "PRE",
    position: "Senior Officer, Process Revamp",
    createdAt: new Date().toISOString()
  }, {
    id: "EMP006",
    firstName: "Pheakdey",
    lastName: "Khou",
    email: "pheakdey@example.com",
    department: "PRE",
    position: "Senior Officer, UX/UI Designer",
    createdAt: new Date().toISOString()
  }
];

// Get all employees
export async function getEmployees(): Promise<Employee[]> {
  return employees;
}

// Get one employee by ID
export async function getEmployeeById(
  id: string
): Promise<Employee | undefined> {
  return employees.find(employee => employee.id === id);
}


// Check whether an email address already exists
export async function emailExists(
  email: string,
  excludeId?: string
): Promise<boolean> {
  return employees.some(
    employee =>
      employee.email.toLowerCase() === email.toLowerCase() &&
      employee.id !== excludeId
  );
}


// Create a new employee
export async function createEmployee(
  input: EmployeeInput
): Promise<Employee> {
  const nextNumber = employees.reduce((max, employee) => {
    const number = Number(employee.id.replace("EMP", ""));
    return Number.isNaN(number) ? max : Math.max(max, number);
  }, 0) + 1;

  const newEmployee: Employee = {
    id: `EMP${String(nextNumber).padStart(3, "0")}`,
    ...input,
    createdAt: new Date().toISOString()
  };

  employees.push(newEmployee);

  return newEmployee;
}


//Update Employee
export async function updateEmployee(
  id: string,
  input: EmployeeInput
): Promise<Employee | undefined> {
  const employee = employees.find(
    employee => employee.id === id
  );

  if (!employee) {
    return undefined;
  }

  employee.firstName = input.firstName;
  employee.lastName = input.lastName;
  employee.email = input.email;
  employee.department = input.department;
  employee.position = input.position;

  return employee;
}

//delete employee
export async function deleteEmployee(
  id: string
): Promise<boolean> {
  const index = employees.findIndex(
    employee => employee.id === id
  );

  if (index === -1) {
    return false;
  }

  employees.splice(index, 1);

  return true;
}
