# Mini AI Agent Web App (WordPress + Node.js)

> A lightweight web app integrated within WordPress that lets users **register**, **log in**, and **interact with an AI agent** powered by **LangChain**.  
> The front end lives inside WordPress as a simple plugin, and communicates with a **Node.js backend API**.

---

## Overview

This project demonstrates:
-**User authentication** (JWT)
-**LangChain integration** for AI summarization
-**Email simulation** (logs payloads)
-**WordPress front end** via a custom plugin (HTML + JS)
-**Full-stack integration** between WordPress and Node.js

---

## Architecture

WordPress (Frontend Plugin)
 ┣━━ HTML + CSS + JS (Vanilla)
 ┗━━ Communicates via REST → Node.js API

Node.js (Backend)
 ┣━━ Express + LangChain
 ┣━━ JWT Authentication
 ┗━━ Email simulation (console log)

---

## Features

### Authentication
- User registration and login endpoints.
- JWT-based authentication.
- Token stored in browser’s `localStorage`.

### LangChain Integration
- Uses a simple **LLMChain** to summarize user-submitted questions.
- Returns the summary to the WordPress interface.

### Email Integration
- After summarizing, the backend **simulates sending an email**.
- Email payload logged to the console for testing.

### WordPress Front End
- Implemented as a lightweight custom plugin.
- Handles:
  - Register/login
  - Question submission
  - AI response display
- All using **plain HTML, CSS, and vanilla JS** (no build step).

---

## Tech Stack

| Layer | Technology |
|--------|-------------|
| **Backend** | Node.js, Express, LangChain, JWT |
| **Frontend** | WordPress plugin (HTML, CSS, Vanilla JS) |
| **Email** | Simulated via console.log() |
| **Auth** | JWT Bearer tokens |

---

## Project Structure

### WordPress Plugin (`/wp-content/plugins/ai-agent/`)
ai-agent/
 ┣━━ ai-agent.php         # Main plugin file
 ┣━━ assets/
 ┃   ┣━━ app.js           # Frontend logic (fetch, auth, AI calls)
 ┃   ┗━━ styles.css       # Optional styles
 ┗━━ templates/
     ┗━━ app.html         # HTML structure

### Node.js Backend
server/
 ┣━━ index.js             # Express server
 ┣━━ routes/
 ┃   ┣━━ auth.js          # /register, /login
 ┃   ┗━━ ai.js            # /ask endpoint (LangChain logic)
 ┣━━ utils/
 ┃   ┣━━ jwt.js           # JWT helpers
 ┃   ┗━━ mailer.js        # Email simulation
 ┣━━ package.json
 ┗━━ .env

---

## Setup Instructions

### WordPress Front End Setup
1. Install **Local by Flywheel**, **MAMP**, or any local WordPress setup.  
2. Inside `/wp-content/plugins/`, create a folder named `ai-agent`.  
3. Copy the following plugin files:  
   - `ai-agent.php`  
   - `/assets/app.js`  
   - `/templates/app.html`  
4. Go to **WordPress Admin → Plugins → Activate “AI Agent Web App”**.  
5. Create a new WordPress Page and insert the shortcode:
   ```php
   [ai_agent_app]
   ```
6. Visit the page in your browser — the app should appear.

### Backend Setup (Node.js + LangChain)
1. Create a new folder for your backend project.  
2. Initialize it and install dependencies:
   ```bash
   npm init -y
   npm install express cors jsonwebtoken bcryptjs langchain dotenv
   ```
3. Create a `.env` file:
   ```env
   JWT_SECRET=your-secret-key
   PORT=8000
   ```
4. Run the server:
   ```bash
   node index.js
   ```
5. Make sure the WordPress plugin points to your backend API in `ai-agent.php`:
   ```php
   wp_localize_script('ai-agent-script', 'AI_AGENT_CONFIG', [
       'API_URL' => 'http://localhost:8000'
   ]);
   ```

### 🧪 3️⃣ Testing the App
1. Open your WordPress page with `[ai_agent_app]`.  
2. Register a new user.  
3. Log in.  
4. Ask a question (e.g., *“What are the benefits of sleeping early?”*).  
5. The backend:
   - Summarizes it using LangChain.
   - Returns the summary.
   - Logs a fake email payload to the console.

---

## Example Backend Output

[EMAIL SIMULATION]
To: user@example.com
Subject: AI Question Summary
Body: "Summary: Sleeping early improves productivity and health."

---

## API Endpoints

| Method | Endpoint | Description |
|---------|-----------|-------------|
| `POST` | `/register` | Register new user |
| `POST` | `/login` | Log in and get JWT |
| `POST` | `/ask` | Send question → get summarized response |

---

## CORS Setup (Node)

```js
const cors = require("cors");
app.use(cors({ origin: "*" }));
```

---

## Deployment

| Component | Recommended Host |
|------------|------------------|
| **WordPress** | Kinsta, SiteGround, or any managed WP host |
| **Node Backend** | Render, Railway, or VPS |
| **Domain Linking** | Update API URL in `ai-agent.php` to your live backend URL |

---

## 👨‍💻 Author

**Jared Robles**  
Mobile & Web Developer  

---

>*"Built for the Trial Project: Mini AI Agent Web App (WordPress Front End)"*  
> Functional focus over design. Lightweight, fast, and fully integrated.
