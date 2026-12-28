<div align="center">

# 🍯 HoneyCloud

### AI-Powered Cloud Honeypot Detection & Incident Response Platform

[![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://mongodb.com/)
[![Python](https://img.shields.io/badge/Python-AI%20Engine-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org/)
> **Real-time threat detection, behavioral analysis, and automated incident lifecycle management — all in one SOC-style command center.**

**Live Demos**
- [SOC Dashboard Demo](https://www.youtube.com/watch?v=0eqxbyLfynk)
- [Data Storytelling Dashboard](https://www.youtube.com/watch?v=hm2uRhmnGJc)

</div>

---

## 🧠 What is HoneyCloud?

**HoneyCloud** is a production-grade cybersecurity platform that combines the power of **honeypot deception technology** with an **AI-driven incident response engine**. It monitors malicious activity, classifies threats using machine learning models, and walks security analysts through the full PICERL incident lifecycle — all from a sleek, real-time dashboard.

Whether you're a SOC analyst, a researcher, or a student studying adversarial behavior, HoneyCloud gives you the tools to **detect, contain, and understand attacks** in depth.

---

## ✨ Key Features

| Feature | Description |
|--------|-------------|
| 🎯 **Honeypot Integration** | Ingests and parses Cowrie SSH/Telnet honeypot logs in real-time |
| 🤖 **AI Threat Engine** | ML-based classification, anomaly detection, and behavior analysis |
| 🔥 **Incident Response** | Full PICERL lifecycle (Detection → Containment → Eradication → Recovery → Review → Prevention) |
| 📡 **Live SOC Dashboard** | Real-time attack map, threat feed, and KPI panels |
| 🗺️ **Geo-IP Attack Map** | Interactive Leaflet map pinpointing attacker origins worldwide |
| 📊 **Data Storytelling** | Visual analytics dashboard with Recharts and animated insights |
| 🔔 **Smart Alerting** | Context-aware alerts with severity scoring and auto-triage |
| 🧬 **Behavioral Fingerprinting** | Identifies attacker patterns, TTPs, and command sequences |

---

## 🏗️ Architecture

```
HoneyCloudfinal/
│
├── HoneyCloud/
│   ├── honeycloud-frontend/     # React 18 SOC Dashboard (CRA)
│   │   ├── src/
│   │   │   ├── components/      # UI components (Dashboard, Map, Panels...)
│   │   │   ├── pages/           # Route-level pages
│   │   │   └── utils/
│   │   │       └── IncidentEngine.js  # 🔥 Core incident lifecycle engine
│   │   └── public/
│   │
│   ├── honeycloud-backend/      # Node.js + Express REST API
│   │   ├── routes/              # API route handlers
│   │   ├── models/              # Mongoose schemas (Attack, Incident...)
│   │   ├── config/              # DB & server configuration
│   │   └── server.js            # Entry point
│   │
│   ├── ai/                      # Python AI/ML pipeline
│   │   ├── main_ai_pipeline.py  # Orchestrates full analysis pipeline
│   │   ├── feature_extractor.py # Extracts features from raw log data
│   │   ├── behavior_analyzer.py # Behavioral sequence analysis
│   │   ├── classifier.py        # Threat classification model
│   │   ├── anomaly_detector.py  # Isolation forest / statistical anomalies
│   │   ├── threat_score.py      # Risk scoring engine
│   │   ├── pattern_detector.py  # TTP & pattern matching
│   │   └── predictor.py         # Predictive threat intelligence
│   │
│   └── storytelling/            # React data storytelling dashboard
│       └── src/                 # Animated analytics & visual reports
│
└── .gitignore
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **Python** ≥ 3.10
- **MongoDB** (local or Atlas)
- **npm** or **yarn**

---

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/NandiniObulagari/HoneyCloud.git
cd HoneyCloud
```

---

### 2️⃣ Backend Setup

```bash
cd HoneyCloud/honeycloud-backend

# Install dependencies
npm install

# Create your environment file
cp .env.example .env
# Edit .env with your MongoDB URI and settings

# Start the server
node server.js
```

The API will be running at **`http://localhost:5000`**

---

### 3️⃣ Frontend Setup

```bash
cd HoneyCloud/honeycloud-frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The dashboard will open at **`http://localhost:3000`**

---

### 4️⃣ AI Pipeline Setup

```bash
cd HoneyCloud/ai

# Create and activate a virtual environment
python -m venv hvenv
source hvenv/bin/activate       # Linux/Mac
hvenv\Scripts\activate          # Windows

# Install Python dependencies
pip install -r requirements.txt

# Run the AI pipeline
python main_ai_pipeline.py
```

---

### 5️⃣ Data Storytelling Dashboard (Optional)

```bash
cd HoneyCloud/storytelling

npm install
npm start
```

---

## ⚙️ Environment Variables

Create a `.env` file in `honeycloud-backend/` based on `.env.example`:

```env
MONGO_URI=mongodb://127.0.0.1:27017/honeycloud
PORT=5000
NODE_ENV=development
```

> ⚠️ **Never commit your `.env` file.** It is already excluded by `.gitignore`.

---

## 🤖 AI/ML Pipeline — How It Works

```
Raw Cowrie Logs (JSON)
        │
        ▼
 Feature Extraction  ──→  behavior_analyzer.py  ──→  Pattern Detection
        │
        ▼
  Threat Classifier  ──→  Anomaly Detector  ──→  Threat Scoring
        │
        ▼
  Incident Engine (Frontend)  ──→  PICERL Lifecycle  ──→  SOC Dashboard
```

1. **Ingestion** — Raw Cowrie SSH honeypot logs are parsed and normalized
2. **Feature Extraction** — IP metadata, session length, command sequences extracted
3. **Behavioral Analysis** — Attacker fingerprinting and TTP identification
4. **Classification** — ML model scores threat severity (Low / Medium / High / Critical)
5. **Incident Creation** — Auto-created incidents flow into the React Incident Engine
6. **PICERL Workflow** — Analysts walk through response phases with guided actions

---

## 🛡️ Incident Response Engine (PICERL)

The `IncidentEngine.js` drives the full incident lifecycle:

| Phase | Description |
|-------|-------------|
| 🔍 **Detection** | Alert triggered from AI scoring or rule match |
| 🔒 **Containment** | Isolate affected systems, block malicious IPs |
| 🧹 **Eradication** | Remove malware, close attack vectors |
| 🔄 **Recovery** | Restore systems, validate integrity |
| 📋 **Review** | Post-incident analysis and lessons learned |
| 🛡️ **Prevention** | Update rules, patch known vulnerabilities |

---

##  Tech Stack

**Frontend**
- React 18 · React Router v6 · Framer Motion
- Recharts · React Leaflet · Lucide Icons
- React Hot Toast · PapaParse · Axios

**Backend**
- Node.js · Express 5 · Mongoose
- MongoDB · dotenv · CORS

**AI / ML (Python)**
- scikit-learn · pandas · numpy
- Custom feature engineering & scoring pipeline

---

---

<div align="center">

*Built for cybersecurity research and education*

</div>
