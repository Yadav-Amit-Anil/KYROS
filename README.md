# KYROS – AI Toy Companion 🧸🇮🇳

### A Smart, Screen-Free Cultural Learning Companion for Children

**KYROS** is an AI-powered interactive smart toy designed to make learning fun, engaging, and screen-free for children aged 3–10 years.

It combines conversational AI, multilingual voice interaction, storytelling, and gamified cultural activities to introduce children to India's rich heritage, regional languages, traditions, and folklore.

Developed by **Team Heisen-De-Bug** for **Smart India Hackathon 2026**.

---

## 🌟 Key Features

- **AI-Powered Voice Conversations:** Interactive conversations through speech-based AI.
- **Multilingual Learning:** Introduces children to Indian regional languages and local greetings.
- **28 States Cultural Journey:** Gamified exploration of India's 28 states, traditions, cuisines, and heritage.
- **Interactive Storytelling:** Audio stories inspired by Indian mythology, Panchatantra, and traditional folklore.
- **Dance & Music Activities:** Encourages physical movement through traditional dance rhythms like Bhangra and Bharatnatyam.
- **Educational Quizzes:** Festival riddles, cultural challenges, and interactive learning activities.
- **Parental Monitoring Dashboard:** Designed to help parents monitor engagement, manage usage, and send remote voice messages.
- **Screen-Free Experience:** Encourages learning through voice interaction instead of prolonged screen usage.

## 🏗️ System Architecture

The proposed KYROS architecture follows this workflow:

```text
       CHILD
         |
         v
   KYROS SMART TOY
         |
         v
    ESP32-S3 / MCU
         |
    Wi-Fi Connection
         |
         v
     BACKEND SERVER
         |
    +----+----+
    |         |
    v         v
   STT     DATABASE
    |
    v
 CULTURAL KNOWLEDGE
    |
    v
 CONVERSATIONAL AI
    |
    v
   TEXT-TO-SPEECH
    |
    v
   TOY SPEAKER

    PARENT DASHBOARD
         |
         v
    BACKEND / DATABASE
```

## 🛠️ Technology Stack

The proposed technology stack includes:

| Component | Technologies |
|---|---|
| Embedded Hardware | ESP32-S3, Microphone, Speaker |
| Backend | Python, FastAPI, Node.js, Express.js |
| Frontend / Mobile | Flutter / React Native |
| Speech-to-Text | Whisper |
| Text-to-Speech | Piper / Coqui |
| Conversational AI | Llama / Gemma |
| Knowledge Retrieval | RAG, ChromaDB |
| Database | Firebase / MongoDB |
| Localization | Bhashini API |
| Communication | REST APIs, WebSockets |

*Note: These are technologies proposed in the project design. Actual implementation choices may differ.*

## 📂 Project Structure

```text
KYROS/
│
├── backend/
│   └── Backend services and APIs
│
├── frontend/
│   └── Parent dashboard interface
│
├── .gitignore
├── package-lock.json
└── README.md
```

## 🎯 Target Audience

- Children aged 3–10 years.
- Working parents looking for screen-free educational alternatives.
- Families interested in Indian culture and regional languages.
- Educational institutions and preschools.

## 🌍 Impact & Benefits

- Promotes Indian cultural awareness among children.
- Encourages multilingual learning.
- Reduces dependence on screen-based entertainment.
- Makes storytelling and traditional knowledge interactive.
- Encourages physical activities through music and dance.
- Helps parents stay connected with their children's learning journey.

## 🔮 Future Scope

- Expansion of all 28 Indian state-based learning modules.
- Improved regional language recognition.
- Offline storytelling and learning capabilities.
- Personalized AI learning experiences.
- Physical collectible badges and rewards.
- Enhanced parental controls and activity analytics.

## 👥 Team

**Team Name:** Heisen-De-Bug

**Event:** Smart India Hackathon 2026

**Problem Theme:** Toys & Games

## 📜 License

This project is currently developed as an innovation prototype for Smart India Hackathon 2026. Licensing details can be added when finalized.

---

**KYROS – Learn. Play. Discover India.** 🇮🇳🧸