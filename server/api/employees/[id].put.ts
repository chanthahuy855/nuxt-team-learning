//6
import {
  updateEmployee,
  emailExists,
  getEmployeeById
} from "../../utils/employees";

import { validateEmployee } from "../../utils/employee-validation";

export default defineEventHandler(async (event) => {
  // 1. Get employee ID from the URL
  const id = getRouterParam(event, "id");

  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: "Employee ID is required"
    });
  }

  // 2. Read and validate the request body
  const body = await readBody(event);
  const input = validateEmployee(body);

  // 3. Check whether employee exists
  const existingEmployee = await getEmployeeById(id);

  if (!existingEmployee) {
    throw createError({
      statusCode: 404,
      statusMessage: "Employee not found"
    });
  }

  // 4. Check duplicate email, excluding this employee
  if (await emailExists(input.email, id)) {
    throw createError({
      statusCode: 409,
      statusMessage: "Email address already exists"
    });
  }

  // 5. Update employee
  const employee = await updateEmployee(id, input);

  return {
    message: "Employee updated successfully",
    data: employee
  };
});
