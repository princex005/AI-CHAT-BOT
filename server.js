/* eslint-disable */
const path = require('path');
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve static files (index.html, assets) from project root
app.use(express.static(__dirname));

app.post('/api/chat', async (req, res) => {
    try {
        const { query } = req.body || {};
        if (!query || typeof query !== 'string') {
            return res.status(400).json({ error: 'Missing query' });
        }

        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            return res.status(500).json({ error: 'Server misconfigured: GEMINI_API_KEY not set' });
        }

        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

        const payload = {
            contents: [{ parts: [{ text: query }] }],
            tools: [{ google_search: {} }]
        };

        const fetchResponse = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!fetchResponse.ok) {
            const text = await fetchResponse.text();
            return res.status(fetchResponse.status).json({ error: 'Upstream error', detail: text });
        }

        const result = await fetchResponse.json();
        const candidate = result.candidates?.[0];

        let text = "I'm sorry, I couldn't find an answer.";
        let sources = [];
        if (candidate?.content?.parts?.[0]?.text) {
            text = candidate.content.parts[0].text;
        }
        if (candidate?.groundingMetadata?.groundingAttributions?.length) {
            sources = candidate.groundingMetadata.groundingAttributions
                .map(a => ({ uri: a.web?.uri, title: a.web?.title }))
                .filter(s => s.uri && s.title);
        }

        res.json({ text, sources });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// Fallback to index.html for any other route
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});


