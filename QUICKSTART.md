# 🚀 Quick Start Guide - Emotional Journal with Ollama

Get your emotional journal running with free, local AI in just a few minutes!

## Step 1: Install Ollama

### macOS
```bash
brew install ollama
```

### Linux
```bash
curl -fsSL https://ollama.ai/install.sh | sh
```

### Windows
Download from [ollama.ai](https://ollama.ai/download)

## Step 2: Download Mistral 7B

```bash
ollama pull mistral
```

This downloads ~4GB. First time only!

## Step 3: Start Ollama

Open a terminal and run:
```bash
ollama serve
```

Leave this running! 🏃‍♂️

## Step 4: Set Up the Journal

In a **new terminal**:

```bash
# Navigate to the project
cd emotional-journal

# Install dependencies
npm install

# Start the app
npm run dev
```

## Step 5: Open the App

Go to: **http://localhost:4321**

## 🎉 You're Done!

Now you can:
- ✍️ Write journal entries
- 😊 Track your emotions
- 🤖 Get AI support (completely free and private!)

## 💡 Pro Tips

- **First AI response is slower** - Ollama loads the model into memory
- **Subsequent responses are faster** - Model stays in memory
- **Need to restart?** Just keep `ollama serve` running and restart the dev server
- **Privacy**: Everything runs locally - your data never leaves your computer!

## ⚠️ Troubleshooting

### AI not responding?
✅ Make sure `ollama serve` is running in a terminal

### "Connection refused" error?
✅ Ollama might not be running. Start it with `ollama serve`

### Slow performance?
✅ Mistral 7B needs at least 8GB RAM. Close other apps to free up memory.

### Want to use a different model?
✅ Try `ollama pull llama3` and update `model: 'llama3'` in the API code

---

**Need help?** Check the full README.md or open an issue!

💜 Happy journaling!

