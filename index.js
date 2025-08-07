let initialEmployees = [
    {
        id: 1,
        firstName: 'Alex',
        lastName: 'Feebly',
        role: 'Senior Engineer',
        project: 'Meta AI',
    },
    {
        id: 2,
        firstName: 'John',
        lastName: 'Doe',
        role: 'Product Owner',
        project: 'Illios',
    },
    {
        id: 3,
        firstName: 'Alexandra',
        lastName: 'Chan',
        role: 'Quality Analyst',
        project: 'Illios',
    },
];

const express = require('express');
const app = express();
const cors = require('cors');

// This middleware will parse incoming JSON requests
// and make the data available on `req.body`
app.use(express.json());
app.use(cors());

// Define the port the server will run on
// We use 3001 to avoid conflicts with our React app's default port
const port = 3001;

// Defines a basic route
// This handles GET requests to the root URL ('/')
app.get('/', (req, res) => {
    res.json({
        message: 'Hello from the server!',
    });
});

// GET all employees
app.get('/api/employees', (req, res) => {
    res.json(initialEmployees);
});

// GET an employee by it's ID
app.get('/api/employees/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const employee = initialEmployees.find((employee) => employee.id === id);

    if (employee) {
        res.json(employee);
    } else {
        res.status(404).json({ message: `Employee not found with ID: ${id}` });
    }
});

// CREATES an employee
app.post('/api/employees', (req, res) => {
    const newEmployee = req.body;
    newEmployee.id = Date.now();
    initialEmployees.push(newEmployee);
    res.status(201).json(newEmployee);
});

// DELETES an employee
app.delete('/api/employees/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const newEmployeeList = initialEmployees.filter((employee) => employee.id !== id);

    if (initialEmployees.length === newEmployeeList.length) {
        return res.status(404).json({ message: `Employee not found of ID ${id}` });
    }

    initialEmployees = newEmployeeList;

    // 4. Send a "No Content" response to confirm success
    res.sendStatus(204);
});

// UPDATES an employee
app.put('/api/employees/:id', (req, res) => {
    const id = +req.params.id;
    const employeeIndex = initialEmployees.findIndex((employee) => employee.id === id);

    // 1. Validate that the employee exists
    if (employeeIndex === -1) {
        return res.status(404).json({ message: 'Employee not found.' });
    }

    // 2. Create the updated employee object, making sure to keep the original ID
    const updatedEmployee = { ...initialEmployees[employeeIndex], ...req.body };

    // 3. Update the employee in the array.
    initialEmployees[employeeIndex] = updatedEmployee;

    // 4. Send back a 200 OK with the updated resource
    res.json(updatedEmployee);
});

// 5. Start the server and listen for incoming requests
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
