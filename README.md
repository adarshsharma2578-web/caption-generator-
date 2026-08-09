# Social Media Caption Generator 🚀

An AI-powered **Social Media Caption Generator** that helps users create engaging captions for different social media platforms based on their topic, content, and target audience.

## ✨ Features

* 🤖 AI-powered caption generation
* 📱 Support for multiple social media platforms

  * LinkedIn
  * Instagram
  * Twitter/X
* 🎯 Audience-based caption generation
* ✍️ Generate captions from a user-provided prompt
* ⚡ Fast API-based backend
* 🧠 Uses LangChain and Groq for AI generation
* 💻 Modern React + Vite frontend

## 🛠️ Tech Stack

### Frontend

* React
* Vite
* JavaScript

### Backend

* Python
* FastAPI
* Uvicorn

### AI

* LangChain
* Groq LLM

## 📂 Project Structure

```text
social-media-caption-generator/
│
├── frontend/
│   ├── src/
│   ├── app.jsx
│   ├── main.jsx
│   └── package.json
│
├── backend/
│   ├── main.py
│   ├── .env
│   └── requirements.txt
│
└── README.md
```

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd social-media-caption-generator
```

### 2. Backend Setup

Create and activate a virtual environment:

```bash
python -m venv venv
```

Windows:

```bash
venv\Scripts\activate
```

Install the required packages:

```bash
pip install -r requirements.txt
```

### 3. Environment Variables

Create a `.env` file in the backend directory:

```env
GROQ_API_KEY=your_groq_api_key
```

Replace `your_groq_api_key` with your actual Groq API key.

### 4. Run the Backend

```bash
python -m uvicorn main:app --reload
```

The FastAPI server will start locally.

You can open the API documentation at:

```text
http://127.0.0.1:8000/docs
```

### 5. Run the Frontend

Open a new terminal and move to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## 🔄 How It Works

```text
User Input
    ↓
Select Social Media Platform
    ↓
Select Target Audience
    ↓
FastAPI Backend
    ↓
LangChain
    ↓
Groq LLM
    ↓
Generated Caption
    ↓
Display Caption to User
```

## 🎯 Use Cases

This project can be useful for:

* Social media creators
* Students
* Developers
* Digital marketers
* Businesses
* Content creators

## 🚀 Future Improvements

* Improve caption personalization
* Add more social media platforms
* Add better prompt engineering
* Add user authentication
* Add caption history
* Add analytics for generated content

## 👨‍💻 Author

**Adarsh Sharma**

B.Tech Student | AI & Backend Developer

### Skills

* Python
* FastAPI
* LangChain
* LangGraph
* RAG
* LLMs
* React
* Generative AI

---

⭐ If you find this project useful, consider giving the repository a star!
