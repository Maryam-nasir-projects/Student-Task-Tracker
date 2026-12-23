STUDENT TASK TRACKER - API DOCUMENTATION

Base URL:
https://student-task-tracker-api-nu.vercel.app

1. GET /api/tasks
   Retrieves all student tasks.
   Success: 200 OK

2. GET /api/tasks/:id
   Retrieves a single task by ID.
   Success: 200 OK
   Error: 404 Not Found

3. POST /api/tasks
   Creates a new student task.
   Success: 201 Created
   Error: 400 Bad Request

4. PATCH /api/tasks/:id
   Updates an existing task.
   Success: 200 OK
   Errors: 400 Bad Request, 404 Not Found

5. DELETE /api/tasks/:id
   Deletes a task.
   Success: 200 OK
   Error: 404 Not Found

6. GET /api/health
   Checks backend API status.