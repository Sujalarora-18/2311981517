# Notification System - Affordmed OA


PROJECT VIDEO LINK-"https://drive.google.com/file/d/1xh-4xik5Id_pi3_SJ40FbrV7h6qd8eUD/view?usp=drive_link"
##  Overview

This project implements a complete notification system including:

* Logging Middleware (Stage 1)
* API Design (Stage 1)
* Database Design (Stage 2)
* Query Optimization (Stage 3)
* Performance Improvements (Stage 4)
* Scalable Architecture (Stage 5)
* Priority-based Notification System (Stage 6)
* Frontend UI using React + Material UI (Stage 7)

---

##  Priority Logic (Stage 6)

Notifications are ranked based on:

* Type Weight:

  * Placement → Highest priority
  * Result → Medium priority
  * Event → Lowest priority

* Recency:

  * Latest notifications are prioritized

### Formula:

Priority Score = Type Weight + Timestamp

---

##  Backend

Location: `/backend`

Features:

* Logging middleware
* API integration
* Priority sorting logic

Run:

```bash
cd backend
node testPriority.js
```

---

##  Frontend

Location: `/frontend`

Features:

* Responsive UI using Material UI
* Displays notifications
* Clean and minimal design

Run:

```bash
cd frontend
npm install
npm start
```

App runs on:
http://localhost:3000

---

## 📄 System Design

See:

```bash
notification_system_design.md
```

Includes:

* API Design
* DB Schema
* Optimization strategies
* Scalability design

---

## 🎥 Demo

Video demonstration includes:

* Backend execution
* Priority logic
* Frontend UI (desktop + mobile view)

---

##  Tech Stack

* Node.js
* React.js
* Material UI
* JavaScript

---

##  Notes

* API token may expire; mock data used where necessary
* Focus is on system design and logic correctness

---
