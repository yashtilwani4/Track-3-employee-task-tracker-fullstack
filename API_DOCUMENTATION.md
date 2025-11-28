# Employee Task Tracker - API Documentation

Complete REST API documentation with request/response examples.

## Base URL

```
http://localhost:3000
```

## Authentication

All endpoints except `/api/auth/login` require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

---

## Authentication Endpoints

### POST /api/auth/login

Login and receive a JWT token.

**Request:**
```json
{
  "email": "admin@company.com",
  "password": "admin123"
}
```

**Response (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "Admin User",
    "email": "admin@company.com",
    "role": "admin"
  }
}
```

**Error (401):**
```json
{
  "error": "Invalid credentials"
}
```

---

### POST /api/auth/register

Register a new employee (Admin only).

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Request:**
```json
{
  "name": "New Employee",
  "role": "Developer",
  "email": "new@company.com",
  "password": "password123",
  "userRole": "user"
}
```

**Response (201):**
```json
{
  "id": 6,
  "name": "New Employee",
  "role": "Developer",
  "email": "new@company.com",
  "userRole": "user",
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

---

## Employee Endpoints

### GET /api/employees

Get all employees with task counts.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
[
  {
    "id": 1,
    "name": "Admin User",
    "role": "System Administrator",
    "email": "admin@company.com",
    "userRole": "admin",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z",
    "_count": {
      "tasks": 1
    }
  },
  {
    "id": 2,
    "name": "John Doe",
    "role": "Frontend Developer",
    "email": "john@company.com",
    "userRole": "user",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z",
    "_count": {
      "tasks": 3
    }
  }
]
```

---

### GET /api/employees/:id

Get a specific employee with their tasks.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "id": 2,
  "name": "John Doe",
  "role": "Frontend Developer",
  "email": "john@company.com",
  "userRole": "user",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z",
  "tasks": [
    {
      "id": 1,
      "title": "Implement user authentication UI",
      "description": "Create login and registration forms with validation",
      "status": "Completed",
      "employeeId": 2,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-10T00:00:00.000Z"
    }
  ]
}
```

**Error (404):**
```json
{
  "error": "Employee not found"
}
```

---

### POST /api/employees

Create a new employee (Admin only).

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Request:**
```json
{
  "name": "Jane Smith",
  "role": "Backend Developer",
  "email": "jane@company.com",
  "password": "secure123",
  "userRole": "user"
}
```

**Response (201):**
```json
{
  "id": 7,
  "name": "Jane Smith",
  "role": "Backend Developer",
  "email": "jane@company.com",
  "userRole": "user",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

**Error (400):**
```json
{
  "error": "A record with this value already exists",
  "field": ["email"]
}
```

---

### PUT /api/employees/:id

Update an employee (Admin only).

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Request:**
```json
{
  "name": "Jane Smith Updated",
  "role": "Senior Backend Developer"
}
```

**Response (200):**
```json
{
  "id": 7,
  "name": "Jane Smith Updated",
  "role": "Senior Backend Developer",
  "email": "jane@company.com",
  "userRole": "user",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T11:00:00.000Z"
}
```

---

### DELETE /api/employees/:id

Delete an employee (Admin only). All associated tasks will be deleted.

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Response (200):**
```json
{
  "message": "Employee deleted successfully"
}
```

---

## Task Endpoints

### GET /api/tasks

Get all tasks with optional filters.

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `status` (optional): Filter by status (Pending, InProgress, Completed)
- `employeeId` (optional): Filter by employee ID
- `search` (optional): Search in title and description

**Examples:**
```
GET /api/tasks
GET /api/tasks?status=Completed
GET /api/tasks?employeeId=2
GET /api/tasks?status=InProgress&employeeId=2
GET /api/tasks?search=authentication
```

**Response (200):**
```json
[
  {
    "id": 1,
    "title": "Implement user authentication UI",
    "description": "Create login and registration forms with validation",
    "status": "Completed",
    "employeeId": 2,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-10T00:00:00.000Z",
    "employee": {
      "id": 2,
      "name": "John Doe",
      "role": "Frontend Developer",
      "email": "john@company.com"
    }
  }
]
```

---

### GET /api/tasks/:id

Get a specific task.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "id": 1,
  "title": "Implement user authentication UI",
  "description": "Create login and registration forms with validation",
  "status": "Completed",
  "employeeId": 2,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-10T00:00:00.000Z",
  "employee": {
    "id": 2,
    "name": "John Doe",
    "role": "Frontend Developer",
    "email": "john@company.com"
  }
}
```

**Error (404):**
```json
{
  "error": "Task not found"
}
```

---

### POST /api/tasks

Create a new task (Admin only).

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Request:**
```json
{
  "title": "Implement dark mode",
  "description": "Add dark mode toggle to user settings",
  "status": "Pending",
  "employeeId": 2
}
```

**Response (201):**
```json
{
  "id": 16,
  "title": "Implement dark mode",
  "description": "Add dark mode toggle to user settings",
  "status": "Pending",
  "employeeId": 2,
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z",
  "employee": {
    "id": 2,
    "name": "John Doe",
    "role": "Frontend Developer",
    "email": "john@company.com"
  }
}
```

**Validation Error (400):**
```json
{
  "error": "Validation error",
  "details": [
    "\"title\" is required",
    "\"employeeId\" must be a number"
  ]
}
```

---

### PUT /api/tasks/:id

Update a task. Users can update their own tasks, admins can update any task.

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "status": "InProgress"
}
```

**Response (200):**
```json
{
  "id": 16,
  "title": "Implement dark mode",
  "description": "Add dark mode toggle to user settings",
  "status": "InProgress",
  "employeeId": 2,
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T11:00:00.000Z",
  "employee": {
    "id": 2,
    "name": "John Doe",
    "role": "Frontend Developer",
    "email": "john@company.com"
  }
}
```

**Error (403):**
```json
{
  "error": "You can only update your own tasks"
}
```

---

### DELETE /api/tasks/:id

Delete a task (Admin only).

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Response (200):**
```json
{
  "message": "Task deleted successfully"
}
```

---

## Dashboard Endpoint

### GET /api/dashboard

Get aggregate statistics for the dashboard.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "totalTasks": 15,
  "pendingTasks": 5,
  "inProgressTasks": 6,
  "completedTasks": 4,
  "completionPercentage": 26.67,
  "totalEmployees": 5,
  "tasksByStatus": {
    "Pending": 5,
    "InProgress": 6,
    "Completed": 4
  }
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Validation error",
  "details": ["Field is required"]
}
```

### 401 Unauthorized
```json
{
  "error": "Authentication required"
}
```

### 403 Forbidden
```json
{
  "error": "Insufficient permissions"
}
```

### 404 Not Found
```json
{
  "error": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error"
}
```

---

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (missing or invalid token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Internal Server Error

---

## Data Models

### Employee
```typescript
{
  id: number
  name: string
  role: string
  email: string (unique)
  password: string (hashed)
  userRole: "admin" | "user"
  createdAt: DateTime
  updatedAt: DateTime
}
```

### Task
```typescript
{
  id: number
  title: string
  description: string | null
  status: "Pending" | "InProgress" | "Completed"
  employeeId: number
  createdAt: DateTime
  updatedAt: DateTime
}
```

---

## Rate Limiting

Currently not implemented. For production, consider adding rate limiting:
- 100 requests per 15 minutes per IP
- 1000 requests per hour per authenticated user

---

## Pagination

Currently not implemented. All endpoints return full result sets. For production with large datasets, consider adding:
- `?page=1&limit=20` query parameters
- Response metadata: `{ data: [], total: 100, page: 1, pages: 5 }`
