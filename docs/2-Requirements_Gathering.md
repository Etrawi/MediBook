# 📋 Requirements Gathering - MediBook

## 1. Functional Requirements

### 🧑‍⚕️ 1.1 Patient Module
- [x] Secure user registration and authentication.
- [x] Advanced search capabilities for doctors by specialty and location.
- [x] Comprehensive view of doctor profiles, patient ratings, and real-time availability.
- [x] Seamless appointment booking system (Online Video Consultation & Offline Clinic Visits).
- [x] Dashboard to view, track, and manage upcoming and historical appointments.

### 🩺 1.2 Doctor Module
- [x] Professional doctor registration and profile onboarding.
- [x] Analytical dashboard displaying quick statistics (upcoming sessions, financial earnings).
- [x] Dynamic schedule management (setting working days, hours, and slot durations).
- [x] Detailed view of booked appointments and patient medical summaries.

### 🛡️ 1.3 Admin Module *(Handled implicitly via DB/Future Scope)*
- [x] Approval/Rejection workflow for new doctor registrations.
- [x] Global management of platform users (Patients & Doctors).

---

## 2. Non-Functional Requirements
To ensure a high-quality user experience, the system adheres to the following metrics:

* 📱 **Responsiveness:** The UI is fluid and adapts flawlessly across mobile, tablet, and desktop viewports.
* 🎯 **Usability:** A highly intuitive interface designed to minimize cognitive load, requiring minimal clicks to finalize an appointment.
* ⚡ **Performance:** Optimized React components, lazy loading, and efficient database indexing to guarantee sub-second load times.
* 🔒 **Security:** Implementation of bcrypt for password hashing, JWT for stateless session management, and robust data protection protocols.