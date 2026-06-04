# Summify 🚀 | AI-Powered Chrome Extension

Summify is a modern, dark-themed Google Chrome Extension that instantly extracts and summarizes the contents of any active browser tab. Built on **Chrome Extension Manifest V3**, it leverages the ultra-fast **Groq API** and Meta's **Llama 3.1** model to deliver highly accurate web summaries in real-time.

---

## ✨ Features

- **3 Dynamic Summary Modes:**
  - **Short:** A quick, 5-line abstract abstracting the main concept.
  - **Detailed:** An in-depth deep dive capturing major insights and core arguments.
  - **Bullets:** A scannable list outlining key actionable takeaways.
- **Context-Aware Text Extraction:** Dynamically filters out web boilerplate like navigation panels, footers, scripts, and stylesheets to only pass high-value text to the model.
- **Reading Time Estimator:** Automatically calculates and prints the reading length of the source page.
- **Persistent Local Caching:** Utilizes `chrome.storage` to cache and load the last generated summary for an active URL so you don't waste API tokens reloading.
- **Modern Dark UI:** Glassmorphism-inspired interface built with clean gradients, native animations, a copy-to-clipboard shortcut, and responsive layouts.

---

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3 (Custom properties & Flexbox), JavaScript (ES6+, Async/Await)
- **Extension Architecture:** Chrome Extensions API (Manifest V3)
- **AI Engine:** Groq API (`llama-3.1-8b-instant` Model)

---

## 🚀 Installation & Local Setup

### 1. Prerequisites & API Key
Before installing, you need an API key from Groq (which is free for developer tiers).
1. Go to the [Groq Console](https://console.groq.com/).
2. Create a free account and generate an API key.
3. Open `popup.js` in your project folder and replace the `API_KEY` placeholder variable with your live key:
   ```javascript
   const API_KEY = "your_actual_groq_key_here";