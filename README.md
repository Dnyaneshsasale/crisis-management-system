# CrisisMap: Real-time Collaborative Emergency Response Map 🛡️🌐

CrisisMap is a high-performance crisis management platform designed for NGOs, government bodies, and communities to coordinate disaster relief in real-time. Built on the MERN stack, it leverages geospatial mapping and WebSockets to provide instant updates on incidents (floods, fires, medical emergencies) and manage field tasks.

## 🚀 Key Features

- **Geospatial Incident Mapping**: Interactive Leaflet.js map with urgency-based color coding.
- **Real-time Coordination**: Instant incident alerts and task updates via Socket.io.
- **Heatmap Layer**: Visualize crisis intensity based on incident density and urgency.
- **Role-Based Access**: Specialized dashboards for Admins (Dispatch), Volunteers (Responders), and Citizens (Reporters).
- **Offline Support (PWA)**: Service workers and Background Sync for data resilience in low-connectivity areas.
- **Task Management**: Admins can assign tasks, and volunteers can claim/resolve them.

---

## 🛠️ Tech Stack

**Frontend:**
- **Framework:** React.js (Vite)
- **State Management:** Redux Toolkit & RTK Query
- **Styling:** Tailwind CSS v3
- **Mapping:** Leaflet.js & React-Leaflet
- **Icons:** Lucide-react
- **Real-time:** Socket.io-client

**Backend:**
- **Runtime:** Node.js & Express.js
- **Database:** MongoDB (Local Compass)
- **Security:** JWT, BcryptJS, Helmet, Express-Rate-Limit
- **Validation:** Express-Validator
- **Real-time:** Socket.io v4

---

## 📦 Installation & Setup

### 1. MongoDB Compass Setup (Strictly Local)
Follow these exact steps to prepare the database environment:

1. **Download & Install:** Get MongoDB Community Server from [mongodb.com/try/download/community](https://www.mongodb.com/try/download/community).
2. **Start the Service:**
   - **Windows:** Run Command Prompt as Admin and type: `net start MongoDB`
   - **Mac/Linux:** `sudo systemctl start mongod` OR `mongod --dbpath /data/db`
3. **Connect:** Open MongoDB Compass and connect to: `mongodb://localhost:27017`
4. **Initialize DB:** Create a database manually named: `crisis_map_db`
5. **Collections:** You do not need to create collections; Mongoose will generate them automatically on the first API hit.

### 2. Backend Setup
```bash
cd backend
npm install
