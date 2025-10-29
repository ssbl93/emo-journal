# 💜 Emotional Journal - Your AI-Powered Safe Space

A beautiful, compassionate journaling application that helps you track and understand your emotions with the support of AI.

## ✨ Features

- **🎨 Beautiful UI**: Calming gradient backgrounds and smooth animations create a peaceful writing environment
- **😊 Emotion Tracking**: Select from 8 different emotions to categorize your entries
- **🤖 AI Support**: Get compassionate, empathetic responses from Mistral 7B running locally via Ollama
- **📊 Emotional Insights**: Visualize your emotional journey with stats
- **🔒 Privacy First**: All entries stored locally in your browser
- **📱 Responsive Design**: Works beautifully on desktop and mobile
- **💰 Completely Free**: Uses open-source Mistral 7B via Ollama - no API costs!

## 🚀 Getting Started

### Prerequisites

- Node.js 20 or higher
- npm or yarn
- **Ollama** installed locally ([Get it here](https://ollama.ai/))
- Mistral 7B model downloaded via Ollama (instructions below)

### Installation

1. **Install Ollama**
   
   **macOS:**
   ```bash
   brew install ollama
   ```
   
   **Linux:**
   ```bash
   curl -fsSL https://ollama.ai/install.sh | sh
   ```
   
   **Windows:** Download from [ollama.ai](https://ollama.ai/download)

2. **Download Mistral 7B model**
   ```bash
   ollama pull mistral
   ```
   
   This will download the ~4GB Mistral 7B model to your machine.

3. **Start Ollama service**
   ```bash
   ollama serve
   ```
   
   Keep this running in a separate terminal. By default, it runs on `http://localhost:11434`.

4. **Navigate to the project**
   ```bash
   cd emotional-journal
   ```

5. **Install dependencies**
   ```bash
   npm install
   ```

6. **Run the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   
   Navigate to `http://localhost:4321`

## 🌐 Deployment Notes

**Important:** This app runs Mistral 7B locally via Ollama, which means it's designed for **local development** rather than cloud deployment. 

If you want to deploy this to production, you have a few options:

### Option 1: Deploy Frontend Only (No AI Support)
Deploy to Netlify without AI features - users can still journal without AI responses.

### Option 2: Use a Remote Ollama Instance
Set up Ollama on a server and point your deployed app to it via the `OLLAMA_API_URL` environment variable.

### Option 3: Switch to Cloud AI API
Replace Ollama with a cloud AI service like OpenAI, Anthropic, or Mistral AI's API (will incur costs).

For most users, **running locally is recommended** for privacy and zero cost!

## 🎯 How to Use

1. **Select Your Emotion**: Choose from 8 different emotions (Happy, Sad, Anxious, Angry, Grateful, Confused, Excited, Peaceful)

2. **Write Your Entry**: Express yourself freely in the text area. There's no judgment here!

3. **Get AI Support** (Optional): Check the box to receive compassionate feedback from AI

4. **Save**: Click "Save Entry" to store your journal entry

5. **Review**: See your past entries and track your emotional journey over time

## 🛠️ Tech Stack

- **[Astro](https://astro.build/)** - Fast, modern web framework
- **[React](https://react.dev/)** - UI components
- **[Tailwind CSS](https://tailwindcss.com/)** - Styling
- **[Mistral AI](https://mistral.ai/)** - Open-source Mistral 7B model
- **[Ollama](https://ollama.ai/)** - Local AI model runner
- **[Netlify](https://www.netlify.com/)** - Hosting and deployment
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety

## 📂 Project Structure

```
emotional-journal/
├── public/
│   └── favicon.svg
├── src/
│   ├── layouts/
│   │   └── Layout.astro          # Main layout with header/footer
│   ├── pages/
│   │   ├── _components/
│   │   │   └── JournalInterface.tsx  # Main journal component
│   │   ├── api/
│   │   │   ├── create-journal-session.ts
│   │   │   └── journal-support.ts    # AI support endpoint
│   │   └── index.astro           # Home page
│   └── styles/
│       └── globals.css           # Global styles
├── astro.config.mjs
├── netlify.toml
├── package.json
└── README.md
```

## 🔐 Privacy & Security

- **Local Storage**: All journal entries are stored in your browser's local storage
- **No Database**: We don't store your entries on any server
- **Local AI**: Mistral 7B runs completely on your machine via Ollama - your data never leaves your computer
- **No API Keys**: No cloud services, no tracking, no data collection
- **Optional AI**: You can choose whether or not to use AI support for each entry

## 🤝 Contributing

Contributions are welcome! This is a safe space for learning and growth.

## ⚠️ Important Notes

- This app is for personal reflection and emotional support, not a replacement for professional therapy
- If you're experiencing a mental health crisis, please seek professional help
- **Completely Free**: Uses open-source Mistral 7B locally - no API costs!
- **Hardware Requirements**: Mistral 7B runs best with at least 8GB RAM
- Make sure Ollama is running (`ollama serve`) before using AI features

## 📄 License

This project is open source and available for personal and educational use.

## 🙏 Acknowledgments

- Built with love using Astro + local AI stack
- Inspired by the need for accessible emotional support tools
- Powered by open-source Mistral 7B via Ollama
- 100% free and private - your data stays on your machine

---

**Remember**: Your emotions are valid. You're doing great by taking time to understand and express them. 💜

