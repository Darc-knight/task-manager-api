# Task Manager API – Dockerized Node.js Application with CI/CD

## 1. Project Overview

The Task Manager API is a simple REST API built with Node.js and Express. It allows users to retrieve, create and delete tasks.

The application is containerized using Docker, tested with Jest and Supertest, and integrated with GitHub Actions for Continuous Integration and Docker image publishing.

The Docker image is stored on Docker Hub and deployed manually to an AWS EC2 instance.

This project demonstrates how several DevOps tools work together in a practical application deployment workflow.

## 2. Project Objectives

The main objectives of this project are to:

- Build a simple REST API using Node.js and Express.
- Create API endpoints for task management.
- Write automated tests using Jest and Supertest.
- Containerize the application using Docker.
- Store the source code on GitHub.
- Configure GitHub Actions to automate testing and Docker image publishing.
- Push the Docker image to Docker Hub.
- Deploy the containerized application on AWS EC2.
- Verify that the API is accessible over the internet.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Building the REST API |
| Jest | Automated testing |
| Supertest | Testing HTTP endpoints |
| Git | Version control |
| GitHub | Source code repository |
| GitHub Actions | CI pipeline automation |
| Docker | Application containerization |
| Docker Hub | Docker image registry |
| AWS EC2 | Cloud deployment environment |
| Ubuntu Linux | EC2 operating system |
| cURL | Testing API responses |

## 4. Project Structure

The project has the following structure:

```text
task-manager-api/
│
├── .github/
│   └── workflows/
│       └── docker-build.yml
│
├── tests/
│   └── app.test.js
│
├── app.js
├── package.json
├── package-lock.json
├── Dockerfile
├── .dockerignore
├── .gitignore
└── README.md
```

### Explanation of Important Files

- `app.js`: Contains the Express application and API routes.
- `package.json`: Contains project dependencies and scripts.
- `package-lock.json`: Locks dependency versions for consistent installations.
- `Dockerfile`: Defines how the Docker image is built.
- `.dockerignore`: Prevents unnecessary files from being included in the Docker build context.
- `.gitignore`: Prevents files such as `node_modules` and `.env` from being committed.
- `tests/app.test.js`: Contains automated API tests.
- `.github/workflows/docker-build.yml`: Defines the GitHub Actions CI/CD workflow.

## 5. Application Development

The application was developed using Node.js and Express.

It uses an in-memory array to store tasks.

Example task data:

```json
[
  {
    "id": 1,
    "title": "Learn Node.js",
    "completed": false
  },
  {
    "id": 2,
    "title": "Learn Docker",
    "completed": false
  }
]
```

### API Endpoints

The application contains four endpoints:

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Retrieves all tasks |
| GET | `/tasks/:id` | Retrieves a task by ID |
| POST | `/tasks` | Creates a new task |
| DELETE | `/tasks/:id` | Deletes a task by ID |

The application listens on port `3000`.

### Running the Application Locally

Install the dependencies:

```bash
npm install
```

Start the application:

```bash
npm start
```

The API will be available at:

```text
http://localhost:3000
```

Test the endpoint:

```bash
curl http://localhost:3000/tasks
```

## 6. Automated Testing

Jest and Supertest were installed as development dependencies.

```bash
npm install --save-dev jest supertest
```

Four automated tests were created:

1. Verify that `GET /tasks` returns all tasks.
2. Verify that `GET /tasks/1` returns the correct task.
3. Verify that `POST /tasks` successfully creates a task.
4. Verify that `DELETE /tasks/2` successfully deletes a task.

The test script was configured in `package.json`:

```json
"scripts": {
  "start": "node app.js",
  "test": "jest --runInBand"
}
```

Run the tests using:

```bash
npm test
```

The tests must pass before the Docker image publishing job can proceed in GitHub Actions.

## 7. Docker Configuration

### Dockerfile

The following Dockerfile was created:

```dockerfile
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY app.js ./

EXPOSE 3000

CMD ["npm", "start"]
```

### Explanation

- `FROM node:22-alpine`: Uses a lightweight Node.js base image.
- `WORKDIR /app`: Sets the working directory inside the container.
- `COPY package*.json ./`: Copies the dependency manifests.
- `RUN npm ci --omit=dev`: Installs production dependencies only.
- `COPY app.js ./`: Copies the application code.
- `EXPOSE 3000`: Documents the port used by the application.
- `CMD ["npm", "start"]
