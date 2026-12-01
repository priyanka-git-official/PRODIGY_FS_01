Secure Authentication System

A full-stack MERN application featuring secure user authentication, role-based access control, and an admin dashboard for managing registered users.

Features

- User registration and login
- Password hashing using bcrypt
- JWT-based authentication using HTTP-only cookies
- Protected routes
- Role-based access control (User and Admin)
- User profile dashboard
- Admin dashboard
- View and search registered users
- Edit and delete user accounts
- Logout functionality
- Responsive user interface
- Form validation and error messages

Tech Stack

Frontend

- React.js
- Vite
- React Router DOM
- Axios
- CSS

Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Cookie Parser

Project Structure

secure-authentication/
├── frontend/
├── backend/
└── .gitignore

Installation and Setup

1. Clone the repository

git clone https://github.com/priyanka-git-official/PRODIGY_FS_01.git
cd secure-authentication

2. Set up the Backend

cd backend
npm install

Create a ".env" file inside the backend folder:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

3. Start the Backend

npm run dev

4. Set up the Frontend

Open a second terminal:

cd frontend
npm install
npm run dev

Open the local URL provided by Vite in your browser.

Security

- Passwords are hashed before being stored.
- Authentication uses JWT stored in HTTP-only cookies.
- Admin routes are protected with role-based authorization.
- Environment variables and sensitive credentials should never be committed to GitHub.

Author

Developed by Priyanka Maradana as a full-stack MERN project to practise authentication, authorization, API development, and user management.
