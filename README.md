# JobConnect – Local Job Opportunities Platform

## 1. Project Description

JobConnect is a web-based job opportunities platform designed to connect students, fresh graduates, and early-career job seekers in Kenya with employers offering internships, industrial attachments, and entry-level employment opportunities.

The platform provides a centralized place where users can discover job opportunities, apply for vacancies, upload their CVs and cover letters, and track their application progress.

Employers can also create accounts, publish job vacancies, manage listings, and review applications from potential candidates.

## 2. Problem Statement

Many students and fresh graduates in Kenya struggle to find internships, industrial attachments, and entry-level jobs because opportunities are scattered across different websites and social media platforms.

Job seekers also experience difficulties preparing application documents, accessing reliable employer information, and tracking submitted applications.

JobConnect addresses these challenges by providing a centralized platform that makes job searching and recruitment easier, more organized, and accessible.

## 3. Project Objectives

- To connect job seekers with employers.
- To make internship and entry-level opportunities easier to find.
- To simplify the job application process.
- To allow users to upload CVs and cover letters.
- To help job seekers track their application status.
- To help employers manage job vacancies and applicants.
- To provide AI-powered career assistance.

## 4. Key Features

### Job Seeker Features
- User registration and login.
- Browse available job opportunities.
- Search jobs by title, company, and location.
- Filter jobs by category and employment type.
- View detailed job descriptions and requirements.
- Save interesting job opportunities.
- Apply for jobs online.
- Upload CVs and cover letters in PDF or DOCX format.
- Track application status.

### Employer Features
- Employer registration and login.
- Create and publish job vacancies.
- Edit and manage job listings.
- View submitted applications.
- Review applicant information.
- Update application statuses.

### AI Career Helper
- Get CV improvement suggestions.
- Generate cover-letter drafts.
- Receive career guidance and application tips.

## 5. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 / Tailwind CSS | Website styling and responsive design |
| JavaScript | Application functionality |
| React.js | Frontend development |
| React Router | Navigation and routing |
| Firebase Authentication | User registration and login |
| Firebase Firestore | Database management |
| Firebase Storage | CV and cover letter uploads |
| AI Integration | Career assistance |
| Git & GitHub | Version control and project hosting |
| Vercel / Netlify | Application deployment |

## 6. User Roles

**Job Seeker:** Can browse jobs, save opportunities, submit applications, upload documents, and track application progress.

**Employer:** Can publish vacancies, manage job listings, review applications, and update applicant statuses.

## 7. Application Status Tracking

Applications can have the following statuses:

- Pending
- Under Review
- Shortlisted
- Rejected
- Accepted

## 8. Installation and Setup

Follow these steps to run JobConnect locally.

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Open the Project

```bash
cd jobconnect
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Firebase

Create a `.env` file in the root directory and add your Firebase configuration:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Replace the placeholder values with your actual Firebase project configuration.

### Step 5: Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

`http://localhost:5173`

## 9. Project Structure

```text
jobconnect/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   └── ProtectedRoute.jsx
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── JobListings.jsx
│   │   ├── JobDetails.jsx
│   │   ├── JobSeekerDashboard.jsx
│   │   ├── EmployerDashboard.jsx
│   │   └── AICareerHelper.jsx
│   │
│   ├── firebase.js
│   ├── App.jsx
│   └── main.jsx
│
├── .env
├── .gitignore
├── package.json
└── README.md
```

## 10. Target Users

- University and college students.
- Fresh graduates.
- Young professionals.
- Job seekers looking for internships and attachments.
- Employers and recruiting organizations.

## 11. Project Purpose

The main purpose of JobConnect is to reduce the difficulties associated with finding employment opportunities in Kenya by connecting job seekers and employers through one accessible digital platform.

The project also demonstrates practical application of modern frontend development, database management, authentication, file uploads, and AI integration.

## 12. Future Improvements

- Google Maps integration for job locations.
- Email notifications for application updates.
- Advanced AI-powered CV analysis.
- Employer verification.
- Mobile application development.
- Job recommendation system.

## 13. Author

**Project Name:** JobConnect – Local Job Opportunities Platform

**Project Type:** Frontend / Full-Stack Web Development Capstone

**Target Location:** Kenya

**Technologies:** React.js, JavaScript, Firebase, and AI Integration
