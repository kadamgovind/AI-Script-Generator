🎬 AI Script Generator

An AI-powered content generation web application that helps creators generate Instagram captions, Reel scripts, and news-style content from a simple topic.

The project combines a modern React + Vite frontend with a FastAPI Python backend and the Groq API to generate engaging AI-powered content.

---

🚀 Live Project / Repository

GitHub Repository:
https://github.com/kadamgovind/AI-Script-Generator

---

✨ Features

🤖 AI Content Generation

Generate different types of social-media content from a single topic:

- 📝 Instagram Captions
- 🎬 Instagram Reel Scripts
- 📰 News-style Reel Content
- #️⃣ Trending and niche hashtags
- 🎯 Strong Calls-to-Action (CTA)
- 🎙️ Voiceover-ready scripts
- 🎥 Scene-by-scene Reel structure

The backend accepts a topic and content type and sends the request to the AI generation engine.

---

🎬 Reel Script Generation

The Reel script generator is designed to create engaging short-form video content.

A generated Reel script can include:

- ⚡ Scroll-stopping hook
- 🎥 Scene-by-scene breakdown
- 🎙️ Voiceover script
- 📢 Call-to-action
- 📱 Instagram/Reel optimized structure

This makes the tool useful for creators who want to quickly convert an idea into a structured Reel script.

---

📝 Caption Generator

The caption generator creates:

- Engaging Instagram captions
- Emojis
- Strong CTA
- Viral/niche hashtags
- Short and relatable social-media copy

The AI engine is specifically prompted to generate caption content optimized for Instagram engagement.

---

📰 News Content Generator

The application can also generate news-style social content including:

- Breaking-news style introduction
- Simple explanation
- Scene-wise Reel script
- Voiceover content
- Caption
- Hashtags

This can be useful for transforming a topic into short-form news/social-media content.

---

🏗️ Project Architecture

AI-Script-Generator/
│
├── backend/
│   ├── ai_engine.py
│   ├── main.py
│   ├── requirements.txt
│   └── .gitignore
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   ├── index.html
│   └── .gitignore
│
└── README.md

The repository currently follows a separate frontend/backend structure.

---

🧠 How It Works

User enters a topic
        │
        ▼
Select Content Type
        │
        ├── Caption
        ├── Script
        └── News
        │
        ▼
React Frontend
        │
        ▼
FastAPI Backend
        │
        ▼
AI Engine
        │
        ▼
Groq API
        │
        ▼
AI Generated Content
        │
        ▼
Display Result to User

The FastAPI backend exposes a "/generate" endpoint that receives a topic and content type, then passes them to the AI generation engine.

---

🛠️ Tech Stack

Frontend

- React
- Vite
- JavaScript
- HTML
- CSS

The current frontend package uses React 19 and Vite.

Backend

- Python
- FastAPI
- Pydantic
- Uvicorn
- Python Dotenv

AI

- Groq API
- Llama 3.1 8B Instant

The AI engine uses the Groq client and the "llama-3.1-8b-instant" model for content generation.

---

📋 Requirements

Before running the project, make sure you have:

- Python 3.10+
- Node.js
- npm
- Git
- Groq API Key

The backend dependencies are defined in "backend/requirements.txt", including FastAPI, Groq, python-dotenv and Uvicorn.

---

⚙️ Installation

1. Clone the Repository

git clone https://github.com/kadamgovind/AI-Script-Generator.git

Go inside the project:

cd AI-Script-Generator

---

🔐 Backend Setup

Go to the backend directory:

cd backend

Create a virtual environment:

Windows

python -m venv venv
venv\Scripts\activate

Linux / macOS

python3 -m venv venv
source venv/bin/activate

Install dependencies:

pip install -r requirements.txt

---

🔑 Configure Groq API

Create a ".env" file inside the "backend" directory:

GROQ_API_KEY=your_groq_api_key_here

The application loads the API key through "python-dotenv". The backend checks for "GROQ_API_KEY" before initializing the Groq client.

«⚠️ Never upload your real API key to GitHub.»

---

▶️ Start Backend

Inside the "backend" directory, run:

uvicorn main:app --reload

The backend will start locally.

You can test the root endpoint:

http://127.0.0.1:8000/

Expected response:

{
  "message": "AI Reel Tool Backend Running 🚀"
}

The backend is built using FastAPI and exposes the "/generate" API endpoint.

---

💻 Frontend Setup

Open another terminal.

From the project root:

cd frontend

Install dependencies:

npm install

Start the development server:

npm run dev

Vite will provide a local development URL in the terminal.

The frontend is configured with React and Vite and includes development, build, lint and preview scripts.

---

🔌 API

Generate Content

Endpoint

POST /generate

Request

{
  "topic": "Artificial Intelligence",
  "type": "script"
}

Supported Content Types

caption
script
news

Example Response

{
  "status": "success",
  "data": "Generated AI content..."
}

The FastAPI request model accepts "topic" and "type", and the backend returns generated content through the "/generate" endpoint.

---

🎯 Example Use Cases

Content Creators

Generate Reel scripts and captions quickly without writing everything manually.

Instagram Creators

Create:

- Reel hooks
- Scripts
- Captions
- Hashtags
- CTAs

News Creators

Convert a topic into short-form news-style social content.

Social Media Managers

Speed up repetitive content-generation tasks.

Students & Developers

Use the project as an example of integrating:

- React frontend
- FastAPI backend
- REST API
- LLM API
- Environment variables
- AI content generation

---

🔒 Security

The project uses environment variables for the Groq API key.

Create:

.env

and store your secret there.

Example:

GROQ_API_KEY=your_api_key_here

Do not commit:

.env

to GitHub.

---

📁 Backend Components

"main.py"

Responsible for:

- FastAPI application
- CORS configuration
- API routes
- Request validation
- Calling the AI engine

The application defines the "/generate" endpoint and handles the incoming topic/content-type request.

"ai_engine.py"

Responsible for:

- Loading environment variables
- Initializing Groq
- Building prompts
- Calling the AI model
- Generating captions
- Generating Reel scripts
- Generating news content
- Handling AI errors

The AI engine uses a dedicated prompt builder for the different content types.

"requirements.txt"

Contains the Python dependencies required to run the backend.

---

📁 Frontend

The frontend is built using:

React
Vite
JavaScript

Available npm scripts include:

npm run dev
npm run build
npm run lint
npm run preview

---

🧪 Development

For development, run both servers:

Terminal 1 — Backend

cd backend
uvicorn main:app --reload

Terminal 2 — Frontend

cd frontend
npm run dev

Then open the frontend URL provided by Vite.

---

🚀 Future Improvements

Possible future enhancements include:

- [ ] User authentication
- [ ] Content history
- [ ] Copy-to-clipboard button
- [ ] Download generated scripts
- [ ] Multiple AI model selection
- [ ] Custom tone selection
- [ ] Language selection
- [ ] Hindi/English content generation
- [ ] YouTube Shorts script generation
- [ ] TikTok script generation
- [ ] LinkedIn post generation
- [ ] Twitter/X post generation
- [ ] AI image generation
- [ ] Text-to-speech
- [ ] Reel video generation
- [ ] Social-media analytics
- [ ] Production deployment

---

🌟 Why This Project?

Creating social-media content manually can take significant time.

AI Script Generator simplifies the process by allowing users to enter a topic and receive structured AI-generated content within seconds.

The project demonstrates how modern web technologies and generative AI can be combined to build a practical content-creation application.

---

📸 Screenshots

Add screenshots of the application here:

screenshots/
├── home.png
├── script-generation.png
├── caption-generation.png
└── news-generation.png

Example:

![AI Script Generator](screenshots/home.png)

---

🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch

git checkout -b feature/new-feature

3. Make your changes
4. Commit your changes

git commit -m "Add new feature"

5. Push the branch

git push origin feature/new-feature

6. Open a Pull Request

---

📜 License

This project is available for educational and development purposes.

If you plan to distribute or commercialize the project, add an appropriate open-source license to the repository.

---

👨‍💻 Author

Govind Kadam

AI/ML Developer | Generative AI | Full-Stack AI Applications

GitHub:
https://github.com/kadamgovind

---

⭐ Support

If you find this project useful:

- ⭐ Star the repository
- 🍴 Fork the project
- 🐛 Report issues
- 💡 Suggest new features

---

🔗 Repository

https://github.com/kadamgovind/AI-Script-Generator

Built with ❤️ using React, FastAPI, Python and Generative AI.

