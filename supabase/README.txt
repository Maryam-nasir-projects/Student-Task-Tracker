STUDENT TASK TRACKER - DATABASE DOCUMENTATION

Database Provider: Supabase PostgreSQL
Table Name: tasks

Table Fields:
1. id - Unique task ID
2. title - Task title
3. description - Task details
4. priority - Low, Medium, High
5. dueDate - Task deadline
6. status - Pending or Done
7. created_at - Task creation timestamp

The database stores student tasks permanently.
The backend connects to Supabase using environment variables.