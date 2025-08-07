# Project Synapse - Back-End API

This repository contains the Node.js and Express.js back-end API for Project Synapse, an employee management application. This server is responsible for all data operations, including creating, reading, updating, and deleting employee records.

## Tech Stack

-   **Runtime:** Node.js
-   **Framework:** Express.js
-   **Middleware:** CORS

## API Endpoints

The following are the available endpoints for this API.

### Get All Employees

-   **Method:** `GET`
-   **Path:** `/api/employees`
-   **Description:** Retrieves a list of all employees.
-   **Success Response:** `200 OK` with an array of employee objects.

---

### Get a Single Employee

-   **Method:** `GET`
-   **Path:** `/api/employees/:id`
-   **Description:** Retrieves a single employee by their unique ID.
-   **Success Response:** `200 OK` with the employee object.
-   **Error Response:** `404 Not Found` if the employee does not exist.

---

### Create a New Employee

-   **Method:** `POST`
-   **Path:** `/api/employees`
-   **Description:** Creates a new employee.
-   **Request Body:** A JSON object with `firstName`, `lastName`, `role`, and `project`.
    ```json
    {
        "firstName": "Jane",
        "lastName": "Doe",
        "role": "Designer",
        "project": "New Initiative"
    }
    ```
-   **Success Response:** `201 Created` with the newly created employee object, including its new `id`.

---

### Update an Employee

-   **Method:** `PUT`
-   **Path:** `/api/employees/:id`
-   **Description:** Completely replaces an existing employee's data.
-   **Request Body:** A JSON object with all employee fields.
-   **Success Response:** `200 OK` with the updated employee object.
-   **Error Response:** `404 Not Found` if the employee does not exist.

---

### Delete an Employee

-   **Method:** `DELETE`
-   **Path:** `/api/employees/:id`
-   **Description:** Deletes an employee by their unique ID.
-   **Success Response:** `204 No Content`.
-   **Error Response:** `404 Not Found` if the employee does not exist.

## Getting Started

To run this project locally:

1.  Clone the repository.
2.  Navigate to the project directory.
3.  Install dependencies: `npm install`
4.  Start the development server: `npm run dev`
