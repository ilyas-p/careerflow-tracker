# CareerFlow - Job Application Tracker

## 1. Project Name and Description
**CareerFlow** is a full-stack web application designed to help job seekers track their applications, manage interview stages, and organize their job search workflow. It solves the common problem of losing track of applications across multiple platforms by providing a centralized, intuitive dashboard.

## 2. Features and Functionality
- **Dashboard Stats:** Real-time overview of application statuses (Applied, Interviewing, Offer, Rejected).
- **CRUD Operations:** Create, Read, Update, and Delete job applications seamlessly.
- **Status Filtering:** Filter applications by status to focus on specific stages of the job hunt.
- **Form Validation:** Client-side and server-side validation to ensure data integrity.
- **Responsive UI:** Modern, dark-mode interface optimized for all screen sizes.

## 3. Technologies Used
- **Frontend:** React.js (Vite), Axios, CSS3
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Tools:** Git, GitHub, VS Code, Code0 AI Extension

## 4. Application Architecture
The application follows a decoupled client-server architecture:
- **Frontend (React):** Handles UI rendering, state management, and user interactions. Communicates with the backend via RESTful API calls using Axios.
- **Backend (Express/Node):** Serves as the API layer, handling business logic, request validation, and database operations.
- **Database (MongoDB):** Stores job application data using Mongoose schemas with strict validation rules.

## 5. Setup and Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/ilyas-p/careerflow-tracker.git
   cd careerflow-tracker