//5
import {
  createEmployee,
  emailExists
} from "../../utils/employees";

import { validateEmployee } from "../../utils/employee-validation";

export default defineEventHandler(async (event) => {
  // 1. Read the submitted request body
  const body = await readBody(event);

  // 2. Validate the employee information
  const input = validateEmployee(body);

  // 3. Check whether the email already exists
  if (await emailExists(input.email)) {
    throw createError({
      statusCode: 409,
      statusMessage: "Email address already exists"
    });
  }

  // 4. Create the employee
  const employee = await createEmployee(input);

  // 5. Return HTTP 201 Created
  setResponseStatus(event, 201);

  return {
    message: "Employee created successfully",
    data: employee
  };
});
