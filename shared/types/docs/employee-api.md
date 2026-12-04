# Employee API Documentation

## 1. Overview

This API provides basic employee management operations using Nuxt 3 server API routes.

The API currently uses temporary in-memory data for learning and demonstration purposes. Data will reset when the development server restarts.

## 2. Employee Data Structure

Each employee contains:

| Field | Type | Description |
|---|---|---|
| id | String | Unique employee ID |
| firstName | String | Employee's first name |
| lastName | String | Employee's last name |
| email | String | Employee's email address |
| department | String | Employee's department |
| position | String | Employee's job position |
| createdAt | String | Employee creation date |

## 3. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/employees` | Retrieve all employees |
| GET | `/api/employees/:id` | Retrieve one employee |
| POST | `/api/employees` | Create a new employee |
| PUT | `/api/employees/:id` | Update an employee |
| DELETE | `/api/employees/:id` | Delete an employee |

## 4. Request Examples

### GET All Employees

`GET http://localhost:3000/api/employees`

### GET Employee by ID

`GET http://localhost:3000/api/employees/EMP001`

### POST Create Employee

`POST http://localhost:3000/api/employees`

Request body:

```json
{
  "firstName": "Sok",
  "lastName": "Sothea",
  "email": "sothea@example.com",
  "department": "IT",
  "position": "System Engineer"
}
```

### PUT Update Employee

`PUT http://localhost:3000/api/employees/EMP001`

Request body:

```json
{
  "firstName": "Sok",
  "lastName": "Sothea",
  "email": "sothea@example.com",
  "department": "IT",
  "position": "Senior System Engineer"
}
```

### DELETE Employee

`DELETE http://localhost:3000/api/employees/EMP001`

## 5. Validation and Error Handling

The API validates employee input before creating or updating records.

- Required fields cannot be empty.
- Email addresses must have a valid format.
- Duplicate email addresses are not allowed.
- Missing employee IDs return a 404 error.

### HTTP Status Codes

| Status | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Employee created successfully |
| 400 | Invalid request or input |
| 404 | Employee not found |
| 409 | Email address already exists |

## 6. Future Database Integration

The current implementation uses an in-memory array for demonstration.

Data operations are separated into `server/utils/employees.ts`. In the future, these functions can be updated to use a database while keeping the API endpoint structure mostly unchanged.