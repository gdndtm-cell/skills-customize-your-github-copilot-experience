# 📘 Assignment: Consuming REST APIs with Python

## 🎯 Objective

Use Python's `requests` library to retrieve data from a REST API and work with the JSON response. You will practice making GET requests, checking responses, and presenting useful information.

## 📝 Tasks

### 🛠️ Fetch a Task from an API

#### Description

Write a Python program that requests a sample task from the JSONPlaceholder API and displays its title and completion status.

#### Requirements

Completed program should:

- Install and import the `requests` library.
- Send a GET request to `https://jsonplaceholder.typicode.com/todos/1`.
- Check that the response status code is `200` before using its data.
- Convert the JSON response to Python data and print the task title and whether it is completed.

### 🛠️ Display a List of Tasks

#### Description

Update the program to request tasks for a user and display the first five task titles with their completion status.

#### Requirements

Completed program should:

- Send a GET request to `https://jsonplaceholder.typicode.com/todos?userId=1`.
- Check that the response was successful before processing the results.
- Loop through and display up to five tasks, showing each title and whether it is completed.
- Clearly label completed tasks and tasks that are still incomplete.
