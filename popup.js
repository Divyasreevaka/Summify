const summarizeBtn = document.getElementById("summarizeBtn");
const summaryText = document.getElementById("summaryText");
const loader = document.getElementById("loader");
const copyBtn = document.getElementById("copyBtn");
const modeSelect = document.getElementById("mode");

// Your Groq API Key
const API_KEY = "your_groq_api_key_here"; // Replace with your actual Groq API key

summarizeBtn.addEventListener("click", async () => {
  loader.classList.remove("hidden");
  summaryText.innerText = "";
  copyBtn.classList.add("hidden");

  try {
    // Get active tab
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true
    });

    // Extract webpage text
    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => document.body.innerText.substring(0, 12000)
    });

    const pageText = results[0].result;

    // Validate content
    if (!pageText || pageText.length < 100) {
      summaryText.innerText = "Not enough content to summarize.";
      loader.classList.add("hidden");
      return;
    }

    // Set up the prompt instructions based on the selected mode
    let systemInstruction = "";
    if (modeSelect.value === "short") {
      systemInstruction = "Summarize this webpage briefly in 5 concise lines. Also provide an estimated reading time and the main topic.";
    } else if (modeSelect.value === "detailed") {
      systemInstruction = "Provide a detailed summary of this webpage. Include the main topic, key insights, and a reading time estimate.";
    } else if (modeSelect.value === "bullets") {
      systemInstruction = "Summarize this webpage into clear bullet points. Include the main topic and a reading time estimate.";
    }

    // UPDATED: Fetch request pointing to Groq's API endpoint
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}` // Required Authorization header for Groq
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant", // Fast, highly capable free model on Groq
        messages: [
          {
            role: "system",
            content: systemInstruction
          },
          {
            role: "user",
            content: `Webpage Content:\n${pageText}`
          }
        ],
        temperature: 0.3
      })
    });

    const data = await response.json();
    console.log(data);

    // Handle Groq API errors
    if (data.error) {
      summaryText.innerText = "API Error: " + data.error.message;
      loader.classList.add("hidden");
      return;
    }

    // UPDATED: Extract the response using Groq/OpenAI data mapping structure
    const summary = data?.choices?.[0]?.message?.content;

    if (!summary) {
      summaryText.innerText = "Failed to generate summary.";
      loader.classList.add("hidden");
      return;
    }

    // Display result
    summaryText.innerText = summary;
    copyBtn.classList.remove("hidden");

    // Save summary locally
    chrome.storage.local.set({
      lastSummary: summary
    });

  } catch (error) {
    console.error(error);
    summaryText.innerText = "Something went wrong.";
  }

  loader.classList.add("hidden");
});

// Copy button functionality
copyBtn.addEventListener("click", async () => {
  await navigator.clipboard.writeText(summaryText.innerText);
  copyBtn.innerText = "Copied!";
  setTimeout(() => {
    copyBtn.innerText = "Copy Summary";
  }, 2000);
});