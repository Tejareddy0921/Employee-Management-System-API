# Employee Management System

A full stack employee management application with a Python FastAPI backend and a React frontend. The REST API provides full CRUD functionality with 7 endpoints for managing employee records, backed by a PostgreSQL database.

## Features

- Add, view, update and delete employee records (full CRUD)
- 7 RESTful API endpoints built with FastAPI
- Database models and queries handled with SQLAlchemy
- Data stored in PostgreSQL
- React frontend connected to the API
- Interactive API documentation generated automatically by FastAPI

## Tech Stack

- **Backend:** Python, FastAPI, SQLAlchemy
- **Database:** PostgreSQL
- **Frontend:** React.js (Vite), JavaScript, HTML, CSS

## Project Structure

```
Employee-Management-System-API/
├── Employee_Management_System_API_BE/              # FastAPI backend
└── Employee_Management_System_API_FE/frontend/     # React + Vite frontend
```

## How to Run

### 1. Clone the repository

```bash
git clone https://github.com/Tejareddy0921/Employee-Management-System-API.git
cd Employee-Management-System-API
```

### 2. Set up the database

Install PostgreSQL, create a database for the project, and update the database connection settings in the backend code.

### 3. Start the backend

```bash
cd Employee_Management_System_API_BE
pip install -r requirements.txt
uvicorn main:app --reload
```

The API runs at `http://localhost:8000`.
Interactive API documentation is available at `http://localhost:8000/docs`.

### 4. Start the frontend

```bash
cd Employee_Management_System_API_FE/frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Author

**Bheemireddy Teja Bhanu Prakash Reddy**
[GitHub](https://github.com/Tejareddy0921) | [LinkedIn](https://www.linkedin.com/in/bheemireddyteja-bhanu-prakash-reddy-python)
