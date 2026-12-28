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

This section should document actual use of the Code0 VS Code extension.

For each activity, include:
- Development task
- How Code0 assisted
- What was independently verified
- Final outcome

## Project Limitations

MediShare is an educational prototype and is not intended for real-world medicine distribution without additional safety, regulatory, and verification controls.