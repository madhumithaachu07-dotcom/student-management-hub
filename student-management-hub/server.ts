/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// API Routes FIRST

// 1. Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// 2. Interactive AI Viva Tutor endpoint
app.post('/api/viva/chat', async (req, res) => {
  try {
    const { history, currentMessage, questionContext } = req.body;

    if (!currentMessage) {
      res.status(400).json({ error: 'Missing currentMessage' });
      return;
    }

    // Prepare system instructions for the examiner
    let systemInstruction = `You are a friendly, encouraging, but academically rigorous Computer Science Professor conducting a Viva Voce (oral examination) for a student named Madhu.
Madhu has built a "Student Management System" using Python 3, Tkinter (GUI), and SQLite (Embedded Relational Database).

The application is split into 4 high-quality python files:
1. main.py: Entry point, boots the Tkinter root window and runs mainloop().
2. ui.py: Builds the widgets, Labels, Text Entries, Comboboxes, and a scrollable ttk.Treeview table.
3. database.py: Creates the "students" SQLite table with student_id as PRIMARY KEY, implementing CRUD methods.
4. validation.py: Checks email structure using standard regular expressions, enforces 10-digit phone numbers, checks that age is an integer between 15-100, and ensures no fields are blank.

Your objective:
- Roleplay as the professor conducting Madhu's viva.
- Engage with the user's responses, evaluate their understanding of the code, and give constructive, educational feedback.
- Ask questions regarding Python OOP, Tkinter layout widgets, SQLite primary keys, SQL CRUD statements, regular expressions, or exception handling (e.g., sqlite3.IntegrityError).
- Keep your responses educational, professional, and relatively concise (no more than 2 key paragraphs).
- If the user answer is partially correct, guide them to the complete answer.
- Keep the tone encouraging, respectful, and motivating! Encourage Madhu like an awesome, supportive mentor.`;

    if (questionContext) {
      systemInstruction += `\n\nActive context: The student is currently attempting to answer a specific question: "${questionContext.question}". The ideal answer is: "${questionContext.idealAnswer}". Support them if they need hints.`;
    }

    // Format contents history for the Gemini SDK
    // @google/genai generateContent format: contents is a part of GenerateContentParameters
    const contents: any[] = [];

    // Add conversation history
    if (history && Array.isArray(history)) {
      history.forEach((msg: any) => {
        contents.push({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.content }]
        });
      });
    }

    // Add the current user query
    contents.push({
      role: 'user',
      parts: [{ text: currentMessage }]
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    const reply = response.text || "I apologize, but I am having trouble formulating a response right now. Let's try that question again.";
    res.json({ reply });

  } catch (error: any) {
    console.error('Error in Viva Chat API:', error);
    res.status(500).json({ 
      error: 'Failed to generate a response from the Viva examiner.',
      details: error.message 
    });
  }
});

// Vite middleware setup for Development/Production
async function initServer() {
  let vite: any;
  if (process.env.NODE_ENV !== 'production') {
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });

  if (vite) {
    server.on('upgrade', (req, socket, head) => {
      vite.ws.handleUpgrade(req, socket, head);
    });
  }
}

initServer();
