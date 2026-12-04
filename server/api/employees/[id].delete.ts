//7
import { deleteEmployee } from "../../utils/employees";

export default defineEventHandler(async (event) => {
  // 1. Get employee ID from the URL
  const id = getRouterParam(event, "id");

  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: "Employee ID is required"
    });
  }

  // 2. Delete the employee
  const deleted = await deleteEmployee(id);

  // 3. Check whether the employee existed
  if (!deleted) {
    throw createError({
      statusCode: 404,
      statusMessage: "Employee not found"
    });
  }

  // 4. Return success response
  return {
    message: "Employee deleted successfully"
  };
});
