# 📘 Assignment: Handling API Responses and Errors

## 🎯 Objective

Improve a Python API client by checking HTTP responses and handling common request failures. You will practice making the program give clear feedback instead of trying to use unavailable or invalid data.

## 📝 Tasks

### 🛠️ Check HTTP Response Status

#### Description

Update a Python program that uses `requests` to retrieve tasks from JSONPlaceholder. Check the response before displaying data, including what happens when the requested task does not exist.

#### Requirements

Completed program should:

- Send a GET request to `https://jsonplaceholder.typicode.com/todos/1` and check for a successful response.
- Send a second request to `https://jsonplaceholder.typicode.com/todos/999999` to practice handling a not-found response.
- Display the task title only when the response status code is `200`.
- Display a clear message when the status code is `404` or another unsuccessful status.

### 🛠️ Handle Request Failures

#### Description

Extend the program to handle problems that can happen while making a request, such as a timeout or a connection failure.

#### Requirements

Completed program should:

- Set a timeout of five seconds for each request.
- Use `try` and `except` to handle a timeout separately from other request errors.
- Display a helpful message when a request fails instead of stopping with an unhandled exception.
- Verify the error handling by trying a deliberately unavailable URL or a very short timeout.
