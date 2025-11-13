# 🧩 How the WordPress Front End Communicates with the Backend

The WordPress front end (plugin) interacts with the **Node.js backend** using **REST API calls** made through the Fetch API in JavaScript.

---

## Communication Flow

1. **WordPress Plugin Setup**
   - The backend base URL is passed from PHP to JavaScript using `wp_localize_script`:
     ```php
     wp_localize_script('ai-agent-script', 'AI_AGENT_CONFIG', [
         'API_URL' => 'http://localhost:8000'
     ]);
     ```

2. **Frontend JavaScript**
   - The JS file (`/assets/app.js`) handles user actions such as registration, login, and asking questions.
   - It uses `fetch()` to send HTTP requests to the backend endpoints.

   Example (register user):
   ```js
   fetch(`${AI_AGENT_CONFIG.API_URL}/register`, {
       method: 'POST',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify({ email, password })
   })
   .then(res => res.json())
   .then(data => console.log(data));
   ```

3. **Authentication**
   - On login, the backend returns a **JWT token**.
   - The token is stored in `localStorage` and included in the Authorization header for protected requests.
     ```js
     fetch(`${AI_AGENT_CONFIG.API_URL}/ask`, {
         method: 'POST',
         headers: {
             'Content-Type': 'application/json',
             'Authorization': `Bearer ${localStorage.getItem('token')}`
         },
         body: JSON.stringify({ question })
     });
     ```

4. **Response Handling**
   - The backend returns the summarized response (generated via LangChain).
   - The frontend displays it directly in the WordPress page.

---

## Summary
- Communication is **stateless** and **REST-based**.
- WordPress acts only as a **frontend shell**.
- Node.js handles **logic, AI processing, and authentication**.
- The connection is seamless and works across local or deployed environments.
