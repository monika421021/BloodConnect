# 🩸 BloodConnect – Blood Donor Finder

**BloodConnect** is a full-stack web application developed to simplify the process of finding blood donors and managing blood donation requests. The platform connects people who need blood with potential donors through a centralized digital system.

The application provides dedicated functionality for donor registration, blood donor searching, blood request management, user dashboards, and administrative operations.

BloodConnect aims to make donor discovery more accessible, improve communication between donors and recipients, and support the blood donation community through technology.

---

## 📌 Table of Contents

- About the Project
- Project Objectives
- Key Features
- Tech Stack
- Application Modules
- User Roles
- Project Architecture
- Database Design
- API Architecture
- Installation and Setup
- Environment Configuration
- Security Implementation
- Future Enhancements
- Learning Outcomes
- Developer

---

## 🎯 About the Project

Finding a suitable blood donor during an emergency can be challenging. People often depend on personal contacts or scattered information to find donors with the required blood group.

BloodConnect addresses this challenge by providing a web-based platform where users can register as donors, search for available donors, and manage blood requests.

The application follows a client-server architecture. The React frontend provides an interactive user interface, while the Node.js and Express backend handles business logic, authentication, and API requests. MongoDB is used to store application data.

---

## 🎯 Project Objectives

- Create a centralized platform for blood donor discovery.
- Allow users to register and manage their accounts.
- Make donor searching easier using blood group and location.
- Provide a system for managing blood requests.
- Support administrative management of platform activities.
- Maintain organized donor and request information.
- Promote awareness and participation in blood donation.

---

## ✨ Key Features

### 1. User Authentication
- User Registration.
- Secure Login functionality.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected routes for authenticated users.
- Secure access to authorized application modules.

### 2. Donor Registration
- Register as a blood donor.
- Maintain donor-related information.
- Store donor details in MongoDB.
- Manage donor information through the application.

### 3. Search Blood Donors
- Search for donors based on blood group.
- Filter donor information using location.
- Display matching donor information.
- Simplify the process of finding potential donors.

### 4. User Dashboard
- Access the application dashboard.
- Navigate between different modules.
- Manage donor-related activities.
- Access available blood request functionality.

### 5. Blood Request Management
- Create blood requests.
- View personal blood requests.
- Manage request-related information.
- Access the My Requests module.

### 6. Donor Information Display
- Display donor information through reusable donor cards.
- Organize donor search results.
- Provide a structured interface for viewing donor details.

### 7. Admin Dashboard
- Dedicated administrative dashboard.
- Manage donor-related information.
- Access blood request management.
- Monitor platform data and statistics.

### 8. Statistics Management
- Backend statistics module.
- Organized access to application-related statistics.
- Administrative data management.

### 9. Protected Application Routes
- JWT-based route protection.
- Authentication middleware.
- Restricted access to protected application modules.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend build tool |
| JavaScript | Application functionality |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| JWT | Authentication |
| bcrypt | Password hashing |
| React Router | Frontend navigation |
| npm | Package management |
| Git & GitHub | Version control |

---

## 👥 User Roles

### 1. Registered Users
- Create an account.
- Log in securely.
- Register as a blood donor.
- Search for donors.
- Create blood requests.
- View personal requests.

### 2. Administrator
- Access the admin dashboard.
- Manage donor and request-related data.
- Access administrative statistics.
- Monitor application activities.

---

## 🏗️ Project Architecture

BloodConnect follows a Client-Server Architecture.

### Frontend – Client

Developed using React.js and Vite.

Responsibilities:
- User interface and page rendering.
- User registration and login screens.
- Donor registration.
- Blood donor search.
- Blood request management.
- Dashboard and navigation.
- Communication with backend APIs.

### Backend – Server

Developed using Node.js and Express.js.

Responsibilities:
- Authentication and authorization.
- Donor management.
- Blood request operations.
- Administrative operations.
- Statistics management.
- REST API handling.
- Database communication.

### Database – MongoDB

MongoDB is used to store application information.

Main data models:
- User
- Donor
- BloodRequest

---

## 📁 Project Structure

```text
BloodConnect/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── DonorCard
│   │   │   ├── SearchForm
│   │   │   └── ProtectedRoute
│   │   │
│   │   ├── pages/
│   │   │   ├── AdminDashboard
│   │   │   ├── Dashboard
│   │   │   ├── DonorRegistration
│   │   │   ├── Login
│   │   │   ├── Register
│   │   │   ├── Search
│   │   │   ├── RequestBlood
│   │   │   └── MyRequests
│   │   │
│   │   └── ...
│   │
│   ├── package.json
│   └── ...
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── validation/
│   │   ├── constants/
│   │   └── server.js
│   │
│   ├── package.json
│   └── .env.example
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

Before running the application, install:

- Node.js
- npm
- MongoDB
- Git
- Code Editor (VS Code recommended)

### Step 1: Clone the Repository

```bash
git clone https://github.com/monika421021/BloodConnect.git
```

Navigate to the project directory:

```bash
cd BloodConnect
```

### Step 2: Backend Setup

Open a terminal:

```bash
cd server
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the server directory using the provided `.env.example` file.

Configure the required values for:

- MongoDB connection string.
- JWT authentication secret.
- Backend port.

Use your own local configuration. Do not upload actual passwords or secrets to GitHub.

### Step 4: Start the Backend

```bash
npm run dev
```

The backend development server is configured to run on port **5000**.

### Step 5: Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

Start the frontend using the development script configured in the client's `package.json`.

---

## 🔐 Security Implementation

BloodConnect includes several security-related implementations:

- JWT-based authentication.
- Password hashing using bcrypt.
- Authentication middleware.
- Protected frontend routes.
- Backend request validation.
- Environment-based configuration for sensitive values.

These implementations help protect user accounts and restrict access to authorized application functionality.

---

## 🔄 Application Workflow

1. A user visits the BloodConnect web application.
2. The user registers or logs in.
3. The authenticated user accesses the dashboard.
4. Users can register as donors.
5. People searching for blood can filter donors by blood group and location.
6. Users can create and manage blood requests.
7. Administrators access the admin dashboard to manage platform information.

---

## 🚀 Future Enhancements

The application can be further improved with:

- Real-time donor availability updates.
- Email and SMS notifications.
- Advanced donor search filters.
- Google Maps integration for nearby donor discovery.
- Blood request status tracking.
- Donor verification system.
- Emergency blood request alerts.
- Improved analytics and reporting.
- Mobile application integration.
- Cloud deployment and scalable infrastructure.

---

## 📚 Learning Outcomes

Through the development of BloodConnect, I gained practical experience in:

- Full-stack web application development.
- React.js component-based development.
- Building RESTful APIs using Express.js.
- Backend development using Node.js.
- MongoDB database management.
- Implementing JWT authentication.
- Password hashing using bcrypt.
- Managing frontend and backend integration.
- Implementing protected routes.
- Organizing controllers, models, and routes.
- Working with Git and GitHub.
- Understanding client-server architecture.

---

## 👩‍💻 Developer

**Monika Patidar**

Master of Computer Applications (MCA)

**Project:** BloodConnect – Blood Donor Finder

**Technologies:** React.js, Vite, Node.js, Express.js, MongoDB

**GitHub:** https://github.com/monika421021

---

⭐ If you find this project useful, feel free to explore the repository and share your feedback.

**Disclaimer:** BloodConnect is a software project intended to support blood donor discovery. It does not replace medical advice or professional blood bank verification.
