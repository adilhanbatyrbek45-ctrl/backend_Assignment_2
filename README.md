# Assignment 2: Personal Portfolio Management System

**Name:** Adilkhan Batyrbek
**Group:** SE-2513

## Objective
Build a backend application with Node.js and Express.js that manages personal portfolio data (profiles and skills) using MVC architecture, modular routing, middleware and error handling.

## Project Structure
```
app.js          - server, global middleware, error handling
routes/         - endpoints (express.Router)
controllers/    - request processing and responses
models/         - data stored in arrays
middleware/     - logger and validation
screenshots/    - Postman testing results
```

## Setup
```
npm install
npm start
```
Server address: http://localhost:3000

## API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/profiles | Get all profiles |
| GET | /api/profiles/:id | Get one profile |
| POST | /api/profiles | Create a profile |
| PUT | /api/profiles/:id | Update a profile |
| DELETE | /api/profiles/:id | Delete a profile |

Skills have the same five endpoints under `/api/skills`.

Profile body:
```json
{ "name": "Aruzhan", "email": "aruzhan@example.com", "title": "Developer", "bio": "Backend student" }
```
Skill body:
```json
{ "name": "Node.js", "level": "Beginner" }
```

Status codes: 200 OK, 201 Created, 400 Bad Request, 404 Not Found, 500 Internal Server Error.

## Tasks

### Task 1. Create a Node.js project
I created the project with `npm init -y` and installed Express with `npm install express`. The screenshot shows the dependencies being installed with `npm install`.

![Task 1](screenshots/Task%201.png)

### Task 2. Create an Express server
The server listens on port 3000 and parses JSON with `express.json()`.

![Task 2](screenshots/Task%202.png)

### Task 3. MVC architecture
Models manage data, controllers handle requests, and routes connect endpoints to controllers.

![Task 3](screenshots/Task%203.png)

### Task 4. Modular routing
Profile routes are in a separate module, `routes/profileRoutes.js`, and use `express.Router()`.

![Task 4](screenshots/Task%204.png)

### Task 5. Profile and skill management (CRUD)

#### Task 5.1. GET all profiles (200)
![Task 5.1](screenshots/Task%205.1.png)

#### Task 5.2. GET profile by ID (200)
![Task 5.2](screenshots/Task%205.2.png)

#### Task 5.3. POST create profile (201)
![Task 5.3](screenshots/Task%205.3.png)

#### Task 5.4. PUT update profile (200)
![Task 5.4](screenshots/Task%205.4.png)

#### Task 5.5. DELETE profile (200)
![Task 5.5](screenshots/Task%205.5.png)

#### Task 5.6. GET all skills (200)
![Task 5.6](screenshots/Task%205.6.png)

#### Task 5.7. POST create skill (201)
![Task 5.7](screenshots/Task%205.7.png)

#### Task 5.8. PUT update skill (200)
![Task 5.8](screenshots/Task%205.8.png)

#### Task 5.9. DELETE skill (200)
![Task 5.9](screenshots/Task%205.9.png)

### Task 6. Middleware and error handling
Validation middleware checks required fields. A centralized error handler in `app.js` returns JSON errors.

#### Task 6.1. Missing field (400)
![Task 6.1](screenshots/Task%206.1.png)

#### Task 6.2. Invalid JSON (400)
![Task 6.2](screenshots/Task%206.2.png)

#### Task 6.3. Profile not found (404)
![Task 6.3](screenshots/Task%206.3.png)

#### Task 6.4. Unknown route (404)
![Task 6.4](screenshots/Task%206.4.png)

#### Task 6.5. Server error (500)
![Task 6.5](screenshots/Task%206.5.png)

To test the 500 response, I temporarily added `throw new Error('Test error')` to a controller and removed it after the test.

### Task 7. Testing with Postman
I tested the endpoints in Postman with valid and invalid requests. The results are in the Task 5 and Task 6 screenshots.


## Summary
In this project I worked with a REST API for a personal portfolio built with Node.js and Express. It manages profiles and skills and follows the MVC pattern: routes define the endpoints, controllers handle requests, and models store the data in arrays.

The most useful part for me was seeing how a request moves through middleware, the router, the controller and the model. The most difficult part was understanding why the error handler needs four parameters.

The endpoints were tested in Postman with valid and invalid requests, and they returned the expected status codes: 200, 201, 400, 404 and 500. One limitation is that the data is lost when the server restarts, so the next step would be to connect a database.