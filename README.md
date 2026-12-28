# MediShare

## Project Description

MediShare is a MERN-stack web application prototype designed to help users list unused medicines for donation and browse available medicine listings.

The project demonstrates full-stack development using MongoDB, Express.js, React.js, and Node.js.

## Features

- User registration
- User login with JWT authentication
- Protected dashboard
- Medicine donation form
- Available medicine listings
- Medicine search by name
- My Donations page
- Logout functionality

## Technologies Used

### Frontend
- React.js
- Vite
- React Router
- CSS

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- bcryptjs

## Project Structure

MediShare/
  backend/
    config/
    controllers/
    middleware/
    models/
    routes/
    server.js
  frontend/
    src/
      components/
      context/
      pages/
      services/
      App.jsx
  README.md

## Installation

### 1. Clone Repository

git clone YOUR_REPOSITORY_URL

cd MediShare

### 2. Backend Setup

cd backend

npm install

Create a `.env` file:

PORT=5000
MONGO_URI=YOUR_MONGODB_ATLAS_CONNECTION_STRING
JWT_SECRET=YOUR_RANDOM_SECRET

Start backend:

node server.js

### 3. Frontend Setup

Open another terminal:

cd frontend

npm install

Start frontend:

npm run dev

Open the local URL displayed by Vite.

## API Endpoints

POST /api/auth/register

POST /api/auth/login

GET /api/auth/profile

POST /api/medicines/donate

GET /api/medicines

GET /api/medicines/my-donations

## Testing

Test the following workflows:

1. Register a new user.
2. Login using registered credentials.
3. Access the protected dashboard.
4. Submit a fictional medicine donation.
5. Browse available medicine listings.
6. View donations belonging to the logged-in user.
7. Logout.

## Screenshots

### 1. Home Page
![MediShare Home Page](screenshots/home.png)

### 2. User Registration
![Registration Page](screenshots/register.png)

### 3. User Login
![Login Page](screenshots/login.png)

### 4. User Dashboard
![Dashboard](screenshots/dashboard.png)

### 5. Donate Medicine
![Donate Medicine](screenshots/donate.png)

### 6. Find Medicines
![Find Medicines](screenshots/find-medicines.png)

### 7. My Donations
![My Donations](screenshots/my-donations.png)

## AI Development Experience

### Overview

MediShare was developed as a MERN-stack application for the
Frigga Cloud Labs Software Developer Intern technical assessment.

AI-assisted development guidance was used during frontend
integration, backend API development, MongoDB connectivity,
debugging, and project documentation.

The Code0 VS Code extension was specified as part of the
assessment requirements. Code0-specific assistance is documented
below where applicable.

### Activity 1: React Frontend Development

**Development Task:**
Develop and integrate React components for the Home,
Registration, Login, and Dashboard pages.

**Development Assistance:**
Guidance was used to organize React components, configure
React Router, manage form state using useState, and connect
registration and login forms to backend API functions.

**Independent Verification:**
The frontend was started using the Vite development server.
The application was opened in a browser, and page navigation
and component rendering were checked.

**Final Outcome:**
The React frontend was developed and launched successfully.
Registration, login, and dashboard components were integrated.

### Activity 2: Express Backend API Development

**Development Task:**
Develop REST APIs for user registration, login,
and medicine donation management.

**Development Assistance:**
Guidance supported the separation of backend functionality
into routes, controllers, models, and middleware.

**Independent Verification:**
The backend was started using node server.js.
Errors involving missing controller files, function exports,
and route configuration were investigated.

**Final Outcome:**
The Express backend was configured with authentication
and medicine-management API routes.

### Activity 3: MongoDB Atlas Integration

**Development Task:**
Connect the MediShare backend to MongoDB Atlas
using Mongoose.

**Development Assistance:**
Troubleshooting guidance supported investigation of
MongoDB connection errors, network access settings,
DNS resolution, and TLS connection problems.

**Independent Verification:**
MongoDB Atlas cluster status and IP access settings
were checked. DNS and TCP connectivity tests were performed.

The backend terminal confirmed:

MongoDB Connected Successfully!
MediShare server running on port 5000

**Final Outcome:**
The backend successfully connected to MongoDB Atlas.

### Activity 4: Debugging and Error Resolution

**Development Task:**
Identify and resolve application errors during development.

**Development Assistance:**
Guidance was used to investigate React import errors,
missing Node.js modules, duplicate declarations,
and incorrect JavaScript function scope.

**Independent Verification:**
Errors were reviewed in the VS Code terminal.
Affected files were modified and the application
was restarted to verify the corrections.

**Final Outcome:**
Multiple development issues were identified and corrected,
including the incorrectly nested getMedicines function.

### Activity 5: Project Documentation and GitHub Submission

**Development Task:**
Prepare the README, application screenshots,
and public GitHub repository.

**Development Assistance:**
Guidance supported documentation structure,
Git commands, screenshot organization,
and repository preparation.

**Independent Verification:**
Git commands were executed to stage, commit,
and push project files.

The screenshot documentation was committed and
successfully pushed to the main branch.

**Final Outcome:**
The MediShare repository was updated with project
documentation and seven application screenshots.

**GitHub Repository:**
https://github.com/Akarapu-sathvika/MediShare

### Independent Development and Verification

AI-assisted suggestions were reviewed and applied
during the development process.

The project was tested through VS Code terminal commands,
browser-based frontend checks, MongoDB Atlas connection
verification, and Git repository operations.

The application is an educational prototype and requires
further verification before real-world use.

## Project Limitations

MediShare is an educational prototype and is not intended for real-world medicine distribution without additional safety, regulatory, and verification controls.