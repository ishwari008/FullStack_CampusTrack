# 🎓 CampusConnect – College Attendance & Academic Management System

## 📌 About the Project

CampusConnect is a web-based College Attendance and Academic Management System developed using the MERN Stack (MongoDB, Express.js, React.js, and Node.js).

The main objective of this project is to simplify college academic activities by providing a centralized platform where administrators, teachers, and students can manage and access academic information.

Teachers can mark student attendance and upload marks, while students can log in to view their attendance records, examination results, and class timetable.

## 🚀 Features

### 👨‍💼 Admin
- Admin login
- Manage student accounts
- Manage teacher accounts
- Add and assign subjects
- Manage class timetables
- View attendance reports

### 👨‍🏫 Teacher
- Teacher login
- View assigned subjects
- View students in assigned classes
- Mark student attendance
- Upload examination marks
- View timetable
- Approve or reject student leave requests

### 👨‍🎓 Student
- Student login
- View attendance records
- Check attendance percentage
- View examination results
- View class timetable
- Apply for leave

## 🛠️ Technologies Used

**Frontend:**
- React.js
- HTML
- CSS
- JavaScript
- Axios
- React Router DOM

**Backend:**
- Node.js
- Express.js

**Database:**
- MongoDB
- Mongoose

**Authentication:**
- JWT (JSON Web Token)
- bcrypt.js

## 📂 Project Structure

```text
CampusConnect/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
└── backend/
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── scripts/
    ├── server.js
    └── package.json
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Backend Setup

```bash
cd CampusConnect/backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd CampusConnect/frontend
npm install
npm run dev
```

Open the frontend URL shown in your terminal, usually:

```text
http://localhost:5173
```

## 🎯 Project Objective

The objective of CampusConnect is to reduce manual academic work, improve attendance tracking, simplify marks management, and provide students with easy access to their academic information.

## 🔮 Future Enhancements

- Email notifications
- Attendance alerts
- Advanced academic analytics
- Mobile-friendly improvements
- Online assignment management

## 👩‍💻 Developed With

MERN Stack – MongoDB, Express.js, React.js and Node.js.
