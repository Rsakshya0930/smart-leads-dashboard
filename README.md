# Smart Leads Dashboard

A full-stack Lead Management Dashboard built using the MERN stack (MongoDB, Express.js, React.js, Node.js) and strict TypeScript. This project fulfills all requirements for the internship assignment, focusing on clean architecture, scalable code practices, and a professional user experience.

## Tech Stack

**Frontend**
* React.js
* TypeScript (Strict)
* TailwindCSS
* Vite (Bundler)
* Axios (API Client)

**Backend**
* Node.js
* Express.js
* TypeScript (Strict)
* MongoDB + Mongoose
* JSON Web Tokens (JWT) & bcrypt (Authentication)

**Infrastructure**
* Docker & Docker Compose

---

## Core Features

* **Authentication System:** Secure JWT-based registration and login flow with bcrypt password hashing and protected routes.
* **Role-Based Access Control (RBAC):** Differentiated access for `Admin` and `Sales User` roles.
* **Leads Management (CRUD):** Complete interface to Create, Read, Update, and Delete leads. 
* **Advanced Filtering & Search:** * Filter leads by **Status** (New, Contacted, Qualified, Lost) and **Source** (Website, Instagram, Referral).
  * **Debounced Search** by Name or Email to optimize API calls.
  * Sort by Latest or Oldest.
  * *Note: Multiple filters can be applied simultaneously.*
* **Backend Pagination:** Efficient data loading limited to 10 records per page using MongoDB `skip` and `limit`.
* **CSV Export:** Mandatory feature allowing users to download lead data in CSV format directly from the UI.
* **Professional UI/UX:** Fully responsive design built with TailwindCSS, featuring reusable components, loading states, empty states, and comprehensive error handling.

---

## Setup Instructions

### Option 1: Run with Docker (Recommended)
The easiest way to get the application running is using Docker Compose, which will spin up the frontend, backend, and MongoDB database simultaneously.

1. Ensure [Docker](https://docs.docker.com/get-docker/) and Docker Compose are installed on your machine.
2. Clone the repository:
   ```
   git clone https://github.com/Rsakshya0930/smart-leads-dashboard.git
   cd smart-leads-dashboard
Set up your environment variables:
backend/.env.example to backend/.env and update the JWT_SECRET.Copy frontend/.env.example to frontend/.env.Build and start the containers:Bashdocker-compose up --build
Access the application:Frontend: http://localhost:5173Backend API: http://localhost:5000Option 

### Option 2: Local Development Setup (Without Docker)

PrerequisitesNode.js (v18+)MongoDB running locally or a MongoDB Atlas URI Backend

1. Setup: Open a terminal and navigate to the backend directory:
   ```
   cd backend

2. Install dependencies:
   ```
   npm install

3. Copy the environment variables template and configure your MONGO_URI and JWT_SECRET:
   ```
   cp .env.example .env

4. Start the backend development server:
   ```
   npm run dev

4. Frontend Setup
Open a new terminal instance and navigate to the frontend directory:
   ```
   cd frontend

5. Install dependencies:
   ```
   npm install

6. Copy the environment variables template:
   ```
   cp .env.example .env

7. Start the frontend development server:
   ```
   npm run dev