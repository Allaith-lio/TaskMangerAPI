# Task Manager API

A small REST API built with Node.js, Express, and MongoDB using Mongoose. It supports creating, listing, retrieving, updating, and deleting tasks.

## Requirements

- Node.js and npm
- MongoDB running locally, or a MongoDB connection URI

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root:

   ```env
   PORT=8000
   MONGO_URI=mongodb://127.0.0.1:27017/taskmanager
   ```

   Replace `MONGO_URI` with your own MongoDB connection URI if needed. Keep `.env` private; it is excluded by `.gitignore`.

3. Start the server:

   ```bash
   npm start
   ```

   The app connects to MongoDB before it starts listening. The terminal prints the server URL after a successful connection.

## Base URL

By default, the API is available at:

```text
http://localhost:8000
```

If you set a different `PORT` in `.env`, use that port instead.

## Endpoints

All task endpoints use the `/api/v1/tasks` base path. JSON request bodies must use the `Content-Type: application/json` header.

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/v1/tasks` | Get all tasks |
| `POST` | `/api/v1/tasks` | Create a task |
| `GET` | `/api/v1/tasks/:id` | Get one task by MongoDB ID |
| `PATCH` | `/api/v1/tasks/:id` | Update a task by MongoDB ID |
| `DELETE` | `/api/v1/tasks/:id` | Delete a task by MongoDB ID |

### Get all tasks

```http
GET /api/v1/tasks
```

Success response (`200`):

```json
{
  "message": "Success",
  "results": 1,
  "data": {
    "data": [
      {
        "_id": "665f1a2b3c4d5e6f78901234",
        "name": "Read a book",
        "value": "High",
        "__v": 0
      }
    ]
  }
}
```

### Create a task

```http
POST /api/v1/tasks
```

Request body (both fields are required):

```json
{
  "name": "Read a book",
  "value": "High"
}
```

Success response (`201`):

```json
{
  "message": "success"
}
```

If `name` or `value` is missing, the endpoint responds with status `400`.

### Get one task

Replace `:id` with the task's MongoDB `_id`:

```http
GET /api/v1/tasks/665f1a2b3c4d5e6f78901234
```

Success response (`200`):

```json
{
  "message": "Success",
  "data": {
    "data": {
      "_id": "665f1a2b3c4d5e6f78901234",
      "name": "Read a book",
      "value": "High",
      "__v": 0
    }
  }
}
```

If no task matches the ID, the endpoint responds with status `404`.

### Update a task

The current PATCH handler requires both `name` and `value`:

```http
PATCH /api/v1/tasks/665f1a2b3c4d5e6f78901234
Content-Type: application/json
```

Request body:

```json
{
  "name": "Read two books",
  "value": "Medium"
}
```

Success response (`200`):

```json
{
  "message": "success"
}
```

The endpoint responds with status `404` when the ID does not match a task.

### Delete a task

```http
DELETE /api/v1/tasks/665f1a2b3c4d5e6f78901234
```

Success response (`200`):

```json
{
  "message": "Deleted!"
}
```

## Root route

```http
GET /
```

Returns the plain-text response `Hi from the server`.

## Current limitations

- The PATCH endpoint requires both task fields, so it does not currently support changing only one field.
- Successful create and update responses do not include the created or updated task.
- There is no custom JSON error handler. Some unexpected errors, such as a malformed MongoDB ID, may be returned using Express's default HTML error response.
- When a DELETE ID is valid but no task exists, the current controller returns `404` with a message that says to provide an ID, which is misleading.
