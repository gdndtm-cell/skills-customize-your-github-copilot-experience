# 📘 Assignment: Building REST APIs with FastAPI

## 🎯 Objective

Build a small REST API with FastAPI to practice defining endpoints, validating request data, and handling common CRUD operations. You will use an in-memory collection so you can focus on HTTP behavior without setting up a database.

## 📝 Tasks

### 🛠️ Create the FastAPI App

#### Description

Create a `main.py` application with a health-check endpoint and an endpoint for listing tasks. Install FastAPI and Uvicorn, then run the app locally so you can explore its interactive API documentation.

#### Requirements

Completed program should:

- Create a FastAPI application named `app`.
- Define `GET /health` that returns `{"status": "ok"}`.
- Define `GET /tasks` that returns a JSON list, initially empty.
- Install the dependencies with `python -m pip install fastapi uvicorn`.
- Run the app with `python -m uvicorn main:app --reload` and make the interactive documentation available at `/docs`.

### 🛠️ Create and Retrieve Tasks

#### Description

Add request and response models, then implement endpoints for creating a task and retrieving one task by its ID. Store tasks in memory; each task should have an integer ID, a title, and a completion status.

#### Requirements

Completed program should:

- Use Pydantic models to validate task data and require a non-empty title.
- Define `POST /tasks` to create a task, assign its ID, and return it with HTTP status `201`.
- Define `GET /tasks/{task_id}` to return the matching task.
- Return HTTP status `404` when a requested task ID does not exist.

### 🛠️ Update and Delete Tasks

#### Description

Extend the API so clients can update a task's title or completion status and remove a task when it is no longer needed.

#### Requirements

Completed program should:

- Define `PUT /tasks/{task_id}` to update the selected task's title and completion status.
- Define `DELETE /tasks/{task_id}` to remove the selected task.
- Return HTTP status `404` when an update or delete request uses an unknown task ID.
- Verify the create, list, retrieve, update, and delete endpoints using `/docs`.
