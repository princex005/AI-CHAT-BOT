## Iron Lady Chatbot

A single-page web chatbot UI that answers FAQs and calls Google's Gemini API for other queries.

### Features
- Clean chat UI (Tailwind via CDN)
- FAQ fallbacks for common questions
- Gemini API calls with exponential backoff and source links
- Safe Markdown rendering (bold, italics, code, links) and HTML escaping

### Files
- `index.html` — Frontend (no build tools required)
- `server.js` — Optional Express server (not required for basic use)

### Requirements
- Internet connection (Tailwind CDN + Gemini API)
- Valid Gemini API key

### Important
The API key is currently hardcoded inside `index.html` for convenience. Do not deploy this as-is publicly. For production, move API calls to a backend and load the key from environment variables.

### Run (no install)
1. Open `index.html` in your browser.
2. Start chatting. Formatting like **bold**, _italics_, `inline code`, and links should render correctly.

### Change the API key
In `index.html` near the top of the script:
```html
const API_KEY = 'YOUR_API_KEY_HERE';
```

### Optional: Local server (Node/Express)
1. Install Node.js.
2. In the project folder, run:
```bash
npm init -y
npm install express cors dotenv node-fetch@3
```
3. Create a `.env` file:
```env
GEMINI_API_KEY=your_key_here
PORT=3000
```
4. Start the server:
```bash
node server.js
```
5. Open `http://localhost:3000`.

### Troubleshooting
- Empty/error responses: Check API key validity and model access.
- CORS/file URL issues: Serve the file via any static server (VS Code Live Server, Python `http.server`, or `server.js`).
- Styling off: Ensure the Tailwind CDN is reachable.


