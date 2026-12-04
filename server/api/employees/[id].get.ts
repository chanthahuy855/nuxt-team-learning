//3
import { getEmployeeById } from "../../utils/employees";

export default defineEventHandler(async (event) => {
  // Read the employee ID from the URL
  const id = getRouterParam(event, "id");

  // Check whether an ID was provided
  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: "Employee ID is required"
    });
  }

  // Find the employee
  const employee = await getEmployeeById(id);

  // Return 404 if the employee does not exist
  if (!employee) {
    throw createError({
      statusCode: 404,
      statusMessage: "Employee not found"
    });
  }

  return employee;
});
