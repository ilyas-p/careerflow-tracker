# 🚀 CareerFlow – Job Application Tracker

**CareerFlow** is a full-stack MERN application designed to help job seekers organize, manage, and track their job applications in one place. It provides a centralized dashboard to monitor application progress, manage job details, and view application statistics.

The application simplifies the job search process by allowing users to maintain their application records, update statuses, and track their progress through different recruitment stages.

---

## ✨ 1. Features and Functionality

CareerFlow provides the following features:

- **Job Application Management (CRUD):** Add, view, update, and delete job applications.
- **Dashboard Statistics:** View an overview of job applications and their current statuses.
- **Application Status Tracking:** Track applications based on their recruitment stages.
- **Status Filtering:** Filter job applications according to their current status.
- **Form Validation:** Validate user inputs before submitting application details.
- **Responsive Design:** Access the application through desktop, tablet, and mobile devices.
- **Dark Mode Interface:** Enjoy a modern and comfortable dark-themed user interface.
- **REST API Integration:** Connect the React frontend with the Express backend.
- **MongoDB Database:** Store and manage job application information efficiently.

---

## 🛠️ 2. Technologies Used

The project is developed using the MERN stack.

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| Vite | Frontend development and build tool |
| CSS3 | Styling and responsive design |
| Axios | API communication |
| Node.js | Backend runtime environment |
| Express.js | Backend framework and REST APIs |
| MongoDB | Database management |
| Mongoose | MongoDB object modeling |
| Git & GitHub | Version control and project hosting |
| Code0 (CodeZero AI IDE) | AI-assisted development and code improvement |

---

## 🏗️ 3. Application Architecture

CareerFlow follows a client-server architecture using the MERN stack.

### Architecture Diagram

```text
             USER
               |
               v
      REACT FRONTEND (VITE)
               |
               v
          AXIOS API
               |
               v
       NODE.JS + EXPRESS
          BACKEND
               |
               v
        REST API ROUTES
               |
               v
       MONGOOSE MODELS
               |
               v
         MONGODB
          DATABASE
```

### Architecture Explanation

1. **User:** Interacts with the CareerFlow application.
2. **React Frontend:** Displays the dashboard, job forms, and application details.
3. **Axios:** Sends HTTP requests between the frontend and backend.
4. **Node.js and Express.js:** Handle backend operations and API requests.
5. **REST API Routes:** Process CRUD operations for job applications.
6. **Mongoose:** Manages database schemas and communicates with MongoDB.
7. **MongoDB:** Stores job application information.

---

## ⚙️ 4. Setup and Installation Instructions

Follow these steps to download and run CareerFlow on your local machine.

### Prerequisites

Make sure you have installed:

- Node.js (LTS version)
- npm (Node Package Manager)
- MongoDB (Local installation or MongoDB Atlas account)
- Git
- Visual Studio Code

### Step 1: Clone the Repository

Open your terminal and execute:

```bash
git clone https://github.com/ilyas-p/careerflow-tracker.git
```

### Step 2: Navigate to the Project Folder

```bash
cd careerflow-tracker
```

### Step 3: Install Frontend Dependencies

```bash
cd frontend
npm install
```

### Step 4: Install Backend Dependencies

Open another terminal:

```bash
cd backend
npm install
```

### Step 5: Configure Environment Variables

Create a `.env` file inside the backend folder.

Add your MongoDB connection string and backend port:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace `your_mongodb_connection_string` with your actual MongoDB connection string.


---

## ▶️ 5. Instructions to Run the Application

CareerFlow requires both the frontend and backend servers to run.

### Start the Backend Server

Open a terminal:

```bash
cd backend
npm run dev
```

The backend server will run on:

```text
http://localhost:5000
```

### Start the Frontend Server

Open another terminal:

```bash
cd frontend
npm run dev
```

Vite will provide a local development URL, usually:

```text
http://localhost:5173
```

Open the URL in your browser to access CareerFlow.

---

## 📸 6. Screenshots and Demonstration

Screenshots of the application can be added here to demonstrate its user interface and functionality.

### Dashboard

![CareerFlow Dashboard](careerflow-tracker/dashboard.png)

### Form

![Form](careerflow-tracker/form.png)



---

## 🤖 7. AI Development Experience – Code0

During the development of CareerFlow, I used **Code0 (CodeZero AI IDE)**, a VS Code AI extension, as a development assistant.

Code0 helped me understand existing code, identify possible improvements, review coding practices, and explore better implementation approaches.

I used Code0 as a supporting development tool rather than relying entirely on AI-generated code.

I independently reviewed its recommendations, checked relevant documentation, and tested important functionality before deciding which suggestions to implement.

### Benefits of Using Code0

- Improved understanding of React and Express code.
- Identified possible database validation improvements.
- Learned better API error-handling practices.
- Explored cleaner React form management approaches.
- Improved CSS responsiveness and accessibility.
- Gained practical experience in reviewing AI-generated suggestions.

---

## 📝 8. Specific Tasks Performed Using Code0

The following are four specific development tasks where I used Code0 during CareerFlow development.

### Task 1: Mongoose Schema Validation and Optimization

**File:** `backend/models/Job.js`

**Prompt Used:**

"Review this Mongoose schema. Are there any improvements for validation, indexing, or best practices?"

**How Code0 Helped:**

Code0 analyzed my Mongoose schema and suggested:

- Adding `maxlength` validation to string fields.
- Adding a custom validator to prevent future dates in `dateApplied`.
- Using compound indexes such as `{ status: 1, dateApplied: -1 }` to improve query performance.

**Independent Verification:**

I verified the suggestions against Mongoose documentation. I implemented the relevant improvements, including maximum-length validation, future-date validation, and the compound index. I avoided adding unnecessary fields such as salary and location.

**Final Outcome:**

Improved database validation and query optimization for application status filtering.

---

### Task 2: API Error Handling Robustness

**File:** `backend/routes/jobRoutes.js`

**Prompt Used:**

"Analyze the error handling in these Express routes. How can I make the error responses more robust and professional?"

**How Code0 Helped:**

Code0 identified that the existing `try/catch` blocks handled different errors as generic 500 Server Errors.

It suggested:

- Implementing a centralized global error handler.
- Creating a custom `AppError` class.
- Handling Mongoose `CastError` separately.
- Returning appropriate 400 Bad Request responses for invalid ObjectIds.

**Independent Verification:**

I tested the API using POST requests with malformed IDs to understand the existing error responses.

**Final Outcome:**

I retained the existing inline error-handling implementation for the current project scope. However, Code0 helped me understand centralized error handling and production-ready API error management.

---

### Task 3: React Form State Management

**File:** `frontend/src/components/JobForm.jsx`

**Prompt Used:**

"Refactor this React form component to improve readability and state management."

**How Code0 Helped:**

Code0 reviewed my React form component and suggested:

- Using React Hook Form with Yup for validation.
- Creating a reusable custom `useForm` hook.
- Adding individual field error messages.
- Using `aria-describedby` to improve accessibility.
- Improving form state management.

**Independent Verification:**

I reviewed React Hook Form documentation and tested the existing form under slow network conditions to ensure the loading state prevented multiple submissions.

**Final Outcome:**

I retained my existing implementation to demonstrate fundamental React hooks and form handling. Code0 helped me understand alternative approaches for building more maintainable and accessible forms.

---

### Task 4: CSS Responsiveness and Maintainability

**File:** `frontend/src/index.css`

**Prompt Used:**

"Suggest improvements for this CSS to ensure better responsiveness on mobile devices and overall maintainability."

**How Code0 Helped:**

Code0 identified several areas for improvement:

- Hardcoded colors.
- Repeated spacing values and magic numbers.
- Touch targets smaller than the recommended 44px.
- Missing keyboard focus styles.

It recommended:

- CSS Custom Properties (Design Tokens).
- Mobile-first media queries.
- Better responsive layouts.
- `:focus-visible` for keyboard accessibility.

**Independent Verification:**

I implemented mobile-first media queries and tested the application using Chrome DevTools at 320px and 375px viewport widths.

**Final Outcome:**

Improved the mobile responsiveness and maintainability of the dashboard and forms.

---

## 🎯 9. Project Objective

The main objective of CareerFlow is to simplify job application management by providing a centralized platform where job seekers can organize applications, monitor recruitment progress, and manage their job search activities efficiently.

---

## 🔮 10. Future Enhancements

The following features can be considered for future development:

- User authentication and authorization.
- Email notifications for interview schedules.
- Resume management and uploading.
- Job application reminders.
- Advanced analytics and graphical reports.
- Export job application records to PDF or Excel.
- Integration with job portals.

---

## 👨‍💻 11. Developer

**Developed by:** Mohammed Ilyas P

**GitHub:** [ilyas-p](https://github.com/ilyas-p)

**Project Repository:** [CareerFlow – Job Application Tracker](https://github.com/ilyas-p/careerflow-tracker)

---

## 📄 License

This project is developed for educational and learning purposes.

---

⭐ If you find this project useful, consider giving the repository a star!