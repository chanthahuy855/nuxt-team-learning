//4
import type { EmployeeInput } from "../../shared/types/employee";

export function validateEmployee(body: unknown): EmployeeInput {
  // Check that the request body is an object
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw createError({
      statusCode: 400,
      statusMessage: "Invalid request body"
    });
  }

  const data = body as Record<string, unknown>;

  // Check required fields
  const requiredFields = [
    "firstName",
    "lastName",
    "email",
    "department",
    "position"
  ] as const;

  for (const field of requiredFields) {
    if (
      typeof data[field] !== "string" ||
      data[field].trim() === ""
    ) {
      throw createError({
        statusCode: 400,
        statusMessage: `${field} is required`
      });
    }
  }

  // Clean the submitted data
  const input: EmployeeInput = {
    firstName: (data.firstName as string).trim(),
    lastName: (data.lastName as string).trim(),
    email: (data.email as string).trim().toLowerCase(),
    department: (data.department as string).trim(),
    position: (data.position as string).trim()
  };

  // Validate email format
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(input.email)) {
    throw createError({
      statusCode: 400,
      statusMessage: "Invalid email address"
    });
  }

  return input;
}
