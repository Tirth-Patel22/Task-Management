# Node.js Interns Interview Practical - To-Do API

This project is a Task Management REST API built with **Node.js + Express + MongoDB** for the internship practical.

## Features Implemented

- Create a task with `title` and `description`
- View all tasks
- Edit task details
- Mark task as completed
- Delete a task
- MongoDB persistence with Mongoose
- Validation and meaningful error messages

## Bonus Features Included

- `dueDate` field for tasks
- `category` field for tasks

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv

## Project Structure

```txt
.
+-- src
�   +-- app.js
�   +-- config
�   �   +-- db.js
�   +-- controllers
�   �   +-- taskController.js
�   +-- middleware
�   �   +-- errorHandler.js
�   +-- models
�   �   +-- Task.js
�   +-- routes
�       +-- taskRoutes.js
+-- server.js
+-- test-all-operations.js
+-- .env
+-- package.json
```

## Setup Instructions

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and update values if needed:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017/task-management
   ```
4. Ensure MongoDB is running locally.
5. Run in development mode:
   ```bash
   npm run dev
   ```

## API Endpoints

Base URL: `http://localhost:3000/api/tasks`

### 1. Create Task
- **POST** `/`
- Body example:
  ```json
  {
    "title": "Prepare interview",
    "description": "Practice Node.js CRUD",
    "dueDate": "2026-05-10T00:00:00.000Z",
    "category": "Interview"
  }
  ```

### 2. Get All Tasks
- **GET** `/`

### 3. Update Task
- **PATCH** `/:id`
- Body can include: `title`, `description`, `dueDate`, `category`, `completed`

### 4. Mark Task Completed
- **PATCH** `/:id/complete`
- Prevents marking an already completed task again.

### 5. Delete Task
- **DELETE** `/:id`

## Validation and Error Handling

- `title` cannot be empty when creating/updating.
- Invalid MongoDB IDs return a clear 400 response.
- Attempting to complete an already completed task returns a meaningful 400 response.
- Missing resources return 404 responses.

## Key Design Decisions

- **Controller/Route separation** was used to keep code maintainable.
- **Centralized error middleware** provides consistent API error responses.
- **Mongoose schema + runtime checks** enforce business rules and input validation.

## Submission Checklist

- Push this code to your GitHub repository.
- Share the repository link in the provided Google Form.
