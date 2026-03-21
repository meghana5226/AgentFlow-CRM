#  AgentFlow CRM

A production-ready **Customer Relationship Management (CRM)** application to manage leads, track conversions, and visualize sales insights in real-time.

 **Live Demo:** https://agentflow-crm-ui.onrender.com/
 **Backend API:** https://agentflow-crm-server.onrender.com

---

##  Overview

AgentFlow CRM helps businesses streamline lead management with a clean dashboard, real-time updates, and actionable analytics.

This project demonstrates **end-to-end full-stack development**, including frontend UI, backend APIs, database integration, and cloud deployment.

---

##  Core Features

###  Authentication

* Simple login flow with session-based rendering

###  Dashboard

* Overview of total leads, conversions, and priorities
* Real-time metrics display

###  Lead Management (CRUD)

* Create, view, update, and delete leads
* Track lead lifecycle: **New → Contacted → Converted**

###  Search & Filtering

* Instant search by name
* Filter by priority and status

###  Analytics

* Visual insights using bar charts
* Status distribution & priority breakdown

###  Performance

* Optimized API calls with Axios
* Efficient state updates
* Responsive UI for all screen sizes

---

##  Tech Stack

**Frontend**

* React.js
* Axios
* Recharts
* Custom CSS

**Backend**

* Node.js
* Express.js

**Database**

* MongoDB Atlas

**Deployment**

* Frontend: Render / Netlify
* Backend: Render

---

##  System Architecture

Client (React) → REST API (Express) → MongoDB Atlas

* Frontend communicates with backend via REST APIs
* Backend handles business logic and database operations
* MongoDB ensures persistent cloud storage

---

##  Environment Variables

### Backend

```
MONGO_URI=your_mongodb_connection_string
PORT=10000
REACT_APP_FRONTEND_URL=https://your-frontend-url
```

---

##  Local Setup

### 1. Clone Repository

```
git clone https://github.com/meghana5226/AgentFlow-CRM.git
cd AgentFlow-CRM
```

### 2. Start Backend

```
cd server
npm install
npm start
```

### 3. Start Frontend

```
cd client
npm install
npm start
```

---

##  API Endpoints

| Method | Endpoint       | Description     |
| ------ | -------------- | --------------- |
| GET    | /api/leads     | Fetch all leads |
| POST   | /api/leads     | Create new lead |
| PUT    | /api/leads/:id | Update lead     |
| DELETE | /api/leads/:id | Delete lead     |

---

##  Key Highlights

* Full-stack **CRUD application**
* Real-time UI updates
* Clean and intuitive dashboard design
* Production deployment on cloud platforms
* Scalable backend architecture
* MongoDB cloud integration
* Robust error handling

---

## Future Enhancements

* JWT-based authentication
* Role-based access control
* Email notifications for leads
* AI-based lead scoring
* Data export (CSV / PDF)

---

##  Author

**Bommishetti Meghana**

* GitHub: https://github.com/meghana5226
* LinkedIn: https://www.linkedin.com/in/bommishetti-meghana-0a3875289/

