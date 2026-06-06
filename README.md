Markdown
# MediBook – Full-Stack Medical Booking Platform 🩺

MediBook is a comprehensive medical booking platform (Vezeeta-like) developed as a **Graduation Project** under the **DEPI Scholarship**. 

The project has successfully transitioned from a static UI into a fully functional **MERN Stack** (MongoDB, Express.js, React, Node.js) application, featuring secure authentication, payment gateways, and role-based dashboards.

---

## 🚀 Tech Stack

**Frontend:**
- React.js (Vite), Redux Toolkit, React-Bootstrap, i18next (En/Ar), Recharts.

**Backend:**
- Node.js, Express.js, MongoDB & Mongoose, JWT, Stripe API, Multer.

---

## ✨ Key Features

- **Role-Based Access Control (RBAC):** Distinct interfaces for Patients, Doctors, and Admins.
- **Doctor Appointments:** Browse specialties, view profiles, and book appointments.
- **Secure Payments:** Integrated with Stripe.
- **Multi-language & Theme:** English/Arabic (RTL) and Dark/Light Mode.
- **Admin Dashboard:** Full management and financial statistics.

---

## 👥 Team Members & Responsibilities 

Developed and finalized by the core team:

* **Eng. Anwr Mohamed (Team Leader)**
    * **Role:** Full-Stack Developer 
    * **Responsibilities:** System Architecture, Database Design, API Development, Doctor & Admin Modules, Stripe Integration, UI/UX consistency.
* **Eng. Nourhan Abdelrahman**
    * **Role:** Full-Stack Developer 
    * **Responsibilities:** Patient Module, Search functionality, Appointments processing, UI components.

---

## 💻 System Requirements
- Node.js (v26.3.0 recommended - `.nvmrc` included)
- MongoDB (Local or Atlas Cluster)
- Stripe Account (for payment testing)

---

## 🛠️ Installation & Configuration

### 1. Backend Setup
```bash
cd backend
nvm use # Optional: uses the Node version specified in .nvmrc
npm install
Create a .env file in the backend directory (refer to .env.example)

Bash
# Inject mock doctors and specialties (Optional)
node seed.js 
# Start the server
npm run dev


2. Frontend Setup
Bash
cd frontend
nvm use
npm install
# Start the client
npm run dev


📚 API Documentation
Detailed API documentation and testing environments are provided via Postman.

Navigate to docs/postman/MediBook-API.postman_collection.json.

Import the collection into Postman to explore endpoints for Auth, Users, Specialties, Doctors, Appointments, and Payments.


© MediBook – DEPI Graduation Project