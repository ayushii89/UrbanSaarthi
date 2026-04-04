# 🏙️ UrbanSaarthi — Smart City Civic Portal

> **A unified civic engagement platform** empowering citizens with real-time city services, emergency response, healthcare access, and direct government interaction.

**Team NITR MetaMinds** · Built with React + Vite · Deployed on Firebase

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
│   │   ├── TopInfoBar.jsx      # Top info strip
│   │   ├── Footer.jsx          # Site footer
│   │   ├── HeroSection.jsx     # Landing hero
│   │   ├── SaarthiAI.jsx       # AI chatbot assistant
│   │   ├── FloatingProfile.jsx # Floating profile widget
│   │   ├── Profile/            # Profile dashboard components
│   │   └── SOS/                # Emergency SOS sub-components
│   │
│   ├── pages/                  # Route-level page components
│   │   ├── HomePage.jsx
│   │   ├── LiveMapPage.jsx
│   │   ├── EmergencySOSPage.jsx
│   │   ├── ComplaintsPage.jsx
│   │   ├── CommunityPage.jsx
│   │   ├── ProfilePage.jsx
│   │   ├── HealthcareFrame.jsx
│   │   └── HelplinePage.jsx
│   │
│   ├── context/                # React context providers
│   │   ├── LangContext.jsx     # Internationalization
│   │   └── ThemeContext.jsx    # Theme management
│   │
│   └── utils/                  # Utility functions
│       ├── profileUtils.js
│       ├── sosUtils.js
│       └── stateData.js
│
└── public/                     # Static assets
    ├── healthcare/             # Healthcare portal (standalone)
    ├── driver-portal/          # Driver portal
    ├── slides/                 # Hero slideshow images
    └── *.png, *.jpg            # Media assets
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/NITR-MetaMinds.git
cd NITR-MetaMinds

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

### Deploy to Firebase

```bash
npm run build
firebase deploy
```

---

## 🔐 Authentication

Private modules (Live Map, Healthcare, Broadcasts, Complaints, Community) are gated behind citizen authentication. Public pages (Home, Emergency SOS, Helpline, Profile/Login) are accessible without signing in.

---

## 📄 License

This project was developed by **Team NITR MetaMinds** for the Smart India Hackathon / civic tech competition.

---

<p align="center">
  <strong>Built with ❤️ for smarter cities</strong>
</p>
