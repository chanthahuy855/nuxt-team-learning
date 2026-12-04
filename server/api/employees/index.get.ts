//2
import { getEmployees } from "../../utils/employees";

export default defineEventHandler(async () => {
  const employees = await getEmployees();

  return employees;
});
