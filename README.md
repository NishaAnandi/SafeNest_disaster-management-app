# 🌍 Disaster Management Web App

A React-based platform designed to help people request and provide help during emergencies.  
The system enables volunteer coordination and stores critical medical information through a Digital Disaster ID.

---

## 🚀 Features

- Request help during disasters
- Volunteer registration and coordination
- Digital Disaster ID Card with medical details
- Fast and accessible emergency support platform

---

## 🛠️ Tech Stack

Frontend: React.js, HTML, CSS, JavaScript  
Database: DBMS  
Tools: Git, GitHub, VS Code

---

## 📁 Project Structure

```
Project
├─ README.md
├─ safenest
│  ├─ client
│  │  ├─ package-lock.json
│  │  ├─ package.json
│  │  ├─ public
│  │  │  ├─ favicon.ico
│  │  │  ├─ images
│  │  │  │  ├─ blankets.jpg
│  │  │  │  ├─ clothes.jpg
│  │  │  │  ├─ food.jpg
│  │  │  │  ├─ hero-bg.jpg
│  │  │  │  ├─ hygiene.jpg
│  │  │  │  ├─ logo.png
│  │  │  │  ├─ medicine.jpg
│  │  │  │  └─ water.jpg
│  │  │  ├─ index.html
│  │  │  ├─ logo192.png
│  │  │  ├─ logo512.png
│  │  │  ├─ manifest.json
│  │  │  └─ robots.txt
│  │  ├─ README.md
│  │  └─ src
│  │     ├─ App.css
│  │     ├─ App.js
│  │     ├─ App.test.js
│  │     ├─ components
│  │     │  ├─ Footer.css
│  │     │  ├─ Footer.js
│  │     │  ├─ IDCard.css
│  │     │  ├─ IDCard.js
│  │     │  ├─ Navbar.css
│  │     │  ├─ Navbar.js
│  │     │  ├─ ResourceCard.css
│  │     │  ├─ ResourceCard.js
│  │     │  ├─ ThemeToggle.css
│  │     │  ├─ ThemeToggle.js
│  │     │  ├─ VolunteerCard.css
│  │     │  ├─ VolunteerCard.js
│  │     │  ├─ WeatherCard.css
│  │     │  └─ WeatherCard.js
│  │     ├─ context
│  │     │  ├─ AuthContext.js
│  │     │  └─ ThemeContext.js
│  │     ├─ index.css
│  │     ├─ index.js
│  │     ├─ logo.svg
│  │     ├─ pages
│  │     │  ├─ Alerts.css
│  │     │  ├─ Alerts.js
│  │     │  ├─ Dashboard.css
│  │     │  ├─ Dashboard.js
│  │     │  ├─ EmergencyInfo.css
│  │     │  ├─ EmergencyInfo.js
│  │     │  ├─ IDCardForm.css
│  │     │  ├─ IDCardForm.js
│  │     │  ├─ Landing.css
│  │     │  ├─ Landing.js
│  │     │  ├─ NeedVolunteer.css
│  │     │  ├─ NeedVolunteer.js
│  │     │  ├─ Resources.css
│  │     │  ├─ Resources.js
│  │     │  ├─ SignIn.css
│  │     │  ├─ SignIn.js
│  │     │  ├─ SignUp.css
│  │     │  ├─ SignUp.js
│  │     │  ├─ VolunteerRegister.css
│  │     │  ├─ VolunteerRegister.js
│  │     │  ├─ Volunteers.css
│  │     │  └─ Volunteers.js
│  │     ├─ reportWebVitals.js
│  │     ├─ services
│  │     │  ├─ api.js
│  │     │  └─ weatherApi.js
│  │     └─ setupTests.js
│  └─ server
│     ├─ .env
│     ├─ config
│     │  └─ db.js
│     ├─ controllers
│     │  ├─ authController.js
│     │  ├─ resourceController.js
│     │  ├─ userController.js
│     │  └─ volunteerController.js
│     ├─ middleware
│     │  └─ authMiddleware.js
│     ├─ models
│     │  ├─ IDCard.js
│     │  ├─ Resource.js
│     │  ├─ User.js
│     │  └─ Volunteer.js
│     ├─ package-lock.json
│     ├─ package.json
│     ├─ routes
│     │  ├─ authRoutes.js
│     │  ├─ resourceRoutes.js
│     │  ├─ userRoutes.js
│     │  └─ volunteerRoutes.js
│     ├─ server.js
│     └─ uploads
│        ├─ aadhaar
│        │  ├─ 1774539761830-Resume.pdf
│        │  ├─ 1774540539331-Resume.pdf
│        │  ├─ 1774540954242-Resume.pdf
│        │  ├─ 1774542911354-Resume.pdf
│        │  ├─ 1774542918338-Resume.pdf
│        │  ├─ 1774543845661-Resume.pdf
│        │  └─ 1774552906412-Resume.pdf
│        └─ photos
│           ├─ 1774539761829-image_(35).png
│           ├─ 1774540539326-image_(35).png
│           ├─ 1774540954239-image_(35).png
│           ├─ 1774542911351-image_(35).png
│           ├─ 1774542918338-image_(35).png
│           ├─ 1774543845552-Screenshot_2025-08-17_094409.png
│           └─ 1774552906410-107.png
└─ safenest.zip

```

---

## ⚙️ Installation & Setup

1. Clone the repository
```
git clone <repo-link>
```

2. Install dependencies
```
npm install
```

3. Run the application
```
npm start
```

App runs on: http://localhost:3000

---

## 💡 Motivation

This project aims to improve community-driven disaster response by making help accessible, organized, and fast.