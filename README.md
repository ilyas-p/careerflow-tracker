# CareerFlow — Job Application Tracker

## 1. Project Name and Description
**CareerFlow** is a full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application designed to help job seekers track their applications, manage interview stages, and organize their job search workflow in one centralized dashboard. It solves the common problem of losing track of applications across multiple platforms by providing a clean, intuitive interface with real-time status updates.

## 2. Features and Functionality
- **Dashboard Stats:** Real-time overview of application counts by status (Applied, Interviewing, Offer, Rejected)
- **Full CRUD Operations:** Create, read, update, and delete job applications seamlessly
- **Status Filtering:** Filter applications by status to focus on specific stages of the job hunt
- **Form Validation:** Client-side and server-side validation to ensure data integrity
- **Responsive Dark-Mode UI:** Modern, accessible interface optimized for all screen sizes
- **RESTful API:** Clean API architecture with proper error handling and HTTP status codes

## 3. Technologies Used
- **Frontend:** React.js (Vite), Axios, CSS3
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Development Tools:** Git, GitHub, VS Code, ESLint
- **AI Development Tool:** Code0 VS Code Extension (CodeZero AI IDE by Frigga Labs)

## 4. Application Architecture
CareerFlow follows a decoupled client-server architecture:

- **Frontend (React + Vite):** Handles UI rendering, state management, and user interactions. Communicates with the backend via RESTful API calls using Axios. Built with modern React hooks (useState, useEffect) and component-based architecture.
  
- **Backend (Express + Node.js):** Serves as the API layer on port 5000, handling business logic, request validation, and database operations. Uses Express Router for modular route handling.
  
- **Database (MongoDB + Mongoose):** Stores job application data using Mongoose schemas with strict validation rules, custom error messages, and indexes for query performance.

**Data Flow:** User interacts with React UI → Axios sends HTTP request → Express route validates input → Mongoose model saves/queries MongoDB → Response sent back to frontend.

## 5. Setup and Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas account)

### Installation Steps

1. **Clone the repository:**