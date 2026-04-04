# 🏙️ UrbanSaarthi — Smart City Civic Portal

<p align="center">
  <img src="public/logo.png" width="100" alt="UrbanSaarthi Logo" />
</p>

<p align="center">
  <a href="https://urbansaarthi-a2684.web.app/">
    <img src="https://img.shields.io/badge/Live-Demo-emerald?style=for-the-badge&logo=firebase" alt="Live Demo" />
  </a>
  <img src="https://img.shields.io/badge/Status-Production--Ready-blue?style=for-the-badge" alt="Status" />
  <img src="https://img.shields.io/badge/License-MIT-slate?style=for-the-badge" alt="License" />
</p>

> **A unified civic engagement platform** empowering citizens with real-time city services, emergency response, healthcare access, and direct government interaction.

**Tech Saarthi** · Built with React + Vite · Deployed on Firebase

---

## ✨ Features

| Module | Description |
|--------|------------|
| 🏠 **Home Portal** | Government services hub, live broadcasts, citizen engagement dashboard |
| 🗺️ **Live Map** | Real-time city monitoring with Leaflet-powered interactive maps |
| 🚨 **Emergency SOS** | One-tap SOS dispatching with GPS tracking and service selection |
| 🏥 **Healthcare** | Integrated healthcare portal with blood donor search and medical services |
| 📢 **City Broadcasts** | Live broadcast slider with real-time city updates |
| 📝 **Complaints** | Citizen complaint filing and tracking system |
| 🤝 **Community** | Community engagement and collaboration platform |
| 📞 **Helpline** | Comprehensive helpline directory with quick-dial access |
| 🤖 **Saarthi AI** | AI-powered civic assistant for instant guidance |
| 👤 **Profile** | Citizen dashboard with location tracking and service history |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, JSX |
| **Routing** | React Router v7 |
| **Styling** | Vanilla CSS with custom design system |
| **Maps** | Leaflet + React-Leaflet |
| **Backend** | Firebase (Auth, Realtime DB, Hosting) |
| **AI** | Google GenAI (Saarthi AI assistant) |
| **Build** | Vite 6 |
| **Animations** | Framer Motion |
| **Icons** | Lucide React |

---

## 📁 Project Structure

```
├── index.html                  # Entry point
├── vite.config.js              # Vite configuration
├── firebase.json               # Firebase hosting config
├── database.rules.json         # Firebase Realtime DB rules
├── package.json                # Dependencies
│
├── src/
│   ├── main.jsx                # App bootstrap
│   ├── App.jsx                 # Root component with routing
│   ├── firebase.js             # Firebase initialization
│   ├── index.css               # Global styles & design system
│   │
│   ├── components/             # Reusable UI components
│   │   ├── Navbar.jsx          # Main navigation bar
│   │   ├── Footer.jsx          # Site footer
│   │   ├── HeroSection.jsx     # Landing hero
│   │   ├── SaarthiAI.jsx       # AI chatbot assistant
│   │   └── SOS/                # Emergency SOS sub-components
│   │
│   ├── pages/                  # Route-level page components
│   │   ├── HomePage.jsx
│   │   ├── LiveMapPage.jsx
│   │   └── ...
│   │
│   └── utils/                  # Utility functions
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/Tech-Saarthi.git
cd Tech-Saarthi

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173` and the production deployment can be visited at [urbansaarthi-a2684.web.app](https://urbansaarthi-a2684.web.app/).

### Deployment

To deploy the application to Firebase Hosting:

```bash
npm run build
firebase deploy
```

---

## 🔐 Authentication

Private modules (Live Map, Healthcare, Broadcasts, Complaints, Community) are gated behind citizen authentication. Public pages (Home, Emergency SOS, Helpline, Profile/Login) are accessible without signing in.

---

## 📄 Mission

Tech Saarthi is committed to bridging the gap between citizens and urban governance through innovative AI solutions and real-time civic intelligence. Our platform focuses on transparency, rapid response, and data-driven city management.

---

<p align="center">
  <strong>Built with ❤️ for smarter cities</strong>
</p>
