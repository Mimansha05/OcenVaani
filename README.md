# 🌊 OceanVaani

<div align="center">

![OceanVaani Banner](https://img.shields.io/badge/OceanVaani-AI%20Ocean%20Intelligence-0066cc?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJzNC40OCAxMCAxMCAxMCAxMC00LjQ4IDEwLTEwUzE3LjUyIDIgMTIgMnoiIGZpbGw9IiNmZmZmZmYiLz48L3N2Zz4=)

**AI-Powered Conversational Ocean Data Intelligence Platform**

[![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Python](https://img.shields.io/badge/Python-3776AB?style=flat&logo=python&logoColor=white)](https://www.python.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

[Features](#-features) • [Demo](#-demo) • [Installation](#-installation) • [Usage](#-usage) • [API](#-api-documentation) • [Contributing](#-contributing)

</div>

---

## 📖 About

**OceanVaani** is an innovative AI-powered chatbot system that revolutionizes access to oceanographic data through natural language processing. Users can query complex marine datasets using simple conversational language, receiving contextually relevant insights about ocean temperature, salinity, pressure, and geographic patterns.

### 🎯 Problem Statement

Traditional oceanographic data systems require technical expertise and complex interfaces, limiting access to marine science insights for non-experts and hindering broader ocean literacy.

### 💡 Our Solution

OceanVaani provides a conversational AI interface enabling anyone to ask questions about ocean conditions in plain English (e.g., *"What's the water temperature near Mumbai?"*) and receive intelligent, data-driven responses with geographic context.

---

## ✨ Features

### 🤖 **Conversational AI Interface**
- Natural language query processing for ocean data
- Context-aware responses with conversation history
- Powered by Groq/OpenAI LLM models

### 🎙️ **Voice Integration**
- Speech-to-text input for hands-free queries
- Text-to-speech output with intelligent filtering
- Automatically skips statistical labels and focuses on insights

### 🌍 **Real-Time Ocean Data**
- Integration with global Argo float sensor network
- Access to 1.47M+ real-time ocean measurements
- Temperature, salinity, pressure, and oxygen data

### 📊 **Advanced Analytics**
- Statistical analysis (mean, std dev, ranges)
- Geographic context and nearest location identification
- Data visualization with interactive charts and maps

### 🎨 **Modern UI/UX**
- Responsive ocean-themed design
- Dark mode support
- Real-time typing indicators
- Interactive data visualizations

### 🗺️ **Geographic Intelligence**
- Automatic location detection and mapping
- Distance calculations to major ocean features
- Regional oceanographic insights

---

## 🚀 Demo

### Live Demo
*(Add deployed URL here once deployed)*

### Screenshots

<div align="center">

| Chat Interface | Voice Interaction | Data Visualization |
|:---:|:---:|:---:|
| ![Chat](docs/images/chat-demo.png) | ![Voice](docs/images/voice-demo.png) | ![Viz](docs/images/viz-demo.png) |
| Natural language queries | Hands-free interaction | Real-time charts & maps |

</div>

### Example Queries

```
💬 "What's the ocean temperature near Mumbai?"
💬 "Show me Argo float data in the Arabian Sea"
💬 "Find the nearest ocean monitoring stations to Hawaii"
💬 "What's the salinity level in the Bay of Bengal?"
```

---

## 🛠️ Tech Stack

### Backend
- **FastAPI** - High-performance Python API framework
- **SQLite** - Oceanographic data storage
- **Groq API** - LLM-powered conversational AI
- **Python 3.10+** - Core backend logic

### Frontend
- **React 18** - Modern UI library
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Premium UI components
- **Lucide React** - Beautiful icons

### AI/ML
- **Groq LLaMA** - Conversational intelligence
- **OpenAI GPT** - Alternative LLM support
- **Web Speech API** - Voice recognition & synthesis

### Data Sources
- **Argo Float Network** - Global ocean sensor data
- **Major Ocean Locations** - 30+ curated geographic points
- **Real-time APIs** - Live oceanographic feeds

---

## 📦 Installation

### Prerequisites

- **Node.js** 18+ and pnpm
- **Python** 3.10+
- **Git**

### 1️⃣ Clone Repository

```bash
git clone https://github.com/yourusername/oceanvaani.git
cd oceanvaani
```

### 2️⃣ Backend Setup

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows PowerShell:
.\venv\Scripts\Activate.ps1
# Linux/Mac:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
# Edit .env and add your API keys:
# GROQ_API_KEY=your_groq_api_key_here
```

### 3️⃣ Frontend Setup

```bash
cd zenith-nest

# Install dependencies
pnpm install

# Or use npm
npm install
```

### 4️⃣ Database Setup

The SQLite database (`FLOAT.db`) contains Argo float data but is too large for GitHub (323 MB).

**Option 1: Download from Release**
- Go to [Releases](https://github.com/k3evlar/OceanVaani/releases)
- Download `FLOAT.db` from the latest release
- Place it in the project root directory

**Option 2: Use Your Own Data**
- Place your oceanographic data in SQLite format as `FLOAT.db`
- Ensure it has the required schema (see `TECHNICAL_ARCHITECTURE.md`)

**Option 3: Sample Database**
- For testing, you can use a smaller sample dataset
- Contact repository maintainers for access

---

## 🎮 Usage

### Running Locally

**Terminal 1: Start Backend**
```bash
# From project root
python analyze_groq.py
# Backend runs on http://localhost:8002
```

**Terminal 2: Start Frontend**
```bash
cd zenith-nest
pnpm dev
# Frontend runs on http://localhost:8080
```

### Accessing the Application

1. Open browser to `http://localhost:8080`
2. Click the chat interface
3. Try asking: *"What's the temperature near Sydney?"*
4. Enable voice by clicking the microphone icon

### Environment Variables

Create a `.env` file in the root directory:

```env
# Required
GROQ_API_KEY=your_groq_api_key_here

# Optional
OPENAI_API_KEY=your_openai_key_here
DATABASE_PATH=FLOAT.db
```

---

## 📚 API Documentation

### Base URL
```
http://localhost:8002
```

### Endpoints

#### **GET** `/health`
Health check endpoint

**Response:**
```json
{
  "status": "healthy",
  "service": "OceanVaani Pro API",
  "timestamp": "2025-11-16T10:30:00"
}
```

#### **POST** `/chat`
Main chatbot interaction endpoint

**Request:**
```json
{
  "question": "What's the temperature near Mumbai?",
  "conversation_history": []
}
```

**Response:**
```json
{
  "answer": "Based on recent Argo float data...",
  "sql": "SELECT * FROM argo_data WHERE...",
  "results": [...],
  "visualization_hints": {...}
}
```

### Interactive API Docs

Once the backend is running, visit:
- **Swagger UI**: `http://localhost:8002/docs`
- **ReDoc**: `http://localhost:8002/redoc`

---

## 🏗️ Project Structure

```
oceanvaani/
├── analyze_groq.py              # Main FastAPI backend
├── FLOAT.db                     # SQLite ocean data database
├── requirements.txt             # Python dependencies
├── .env.example                 # Environment template
├── PROTOTYPE_REPORT.md          # Technical documentation
├── TECHNICAL_ARCHITECTURE.md    # Architecture details
│
├── zenith-nest/                 # Frontend application
│   ├── client/                  # React source code
│   │   ├── components/          # Reusable UI components
│   │   │   ├── VoiceController.tsx    # Voice interface
│   │   │   ├── MarkdownRenderer.tsx   # Response formatting
│   │   │   ├── OceanMap.tsx          # Geographic visualization
│   │   │   └── ui/                    # shadcn/ui components
│   │   ├── pages/               # Route pages
│   │   │   ├── Chat.tsx         # Main chat interface
│   │   │   ├── Dashboard.tsx    # Analytics dashboard
│   │   │   └── Index.tsx        # Landing page
│   │   ├── lib/                 # Utilities
│   │   └── hooks/               # Custom React hooks
│   ├── server/                  # Express backend (optional)
│   ├── package.json             # Node dependencies
│   ├── vite.config.ts           # Vite configuration
│   └── tailwind.config.ts       # Tailwind CSS config
│
└── docs/                        # Documentation & images
```

---

## 🧪 Testing

### Backend Tests
```bash
# Run API tests
pytest tests/

# Test with sample queries
python test_azure_openai.py
```

### Frontend Tests
```bash
cd zenith-nest
pnpm test
```

### Manual Testing

Try these queries to test functionality:
1. **Temperature queries**: "Show temperature data near Tokyo"
2. **Location queries**: "Find Argo floats near the Bermuda Triangle"
3. **Statistical queries**: "What's the average salinity in the Mediterranean?"
4. **Voice testing**: Click microphone and speak your query

---

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for details.

### Quick Start for Contributors

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Code Style

- **Python**: Follow PEP 8
- **TypeScript/React**: ESLint + Prettier
- **Commits**: Use conventional commits format

---

## 🗺️ Roadmap

### Current (v1.0)
- ✅ Natural language ocean queries
- ✅ Voice interaction
- ✅ Real-time Argo data integration
- ✅ Geographic analysis

### Planned (v2.0)
- 🔄 Advanced data visualizations (3D ocean globe)
- 🔄 Multi-language support
- 🔄 User authentication & saved queries
- 🔄 Extended marine datasets (fisheries, satellite)
- 🔄 RAG pipeline for ocean science papers
- 🔄 Mobile app (React Native)

### Future (v3.0)
- 📋 Predictive ocean modeling
- 📋 Real-time alerts system
- 📋 Collaborative research tools
- 📋 API marketplace for researchers

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 👥 Authors

- **Your Name** - *Initial work* - [@yourusername](https://github.com/yourusername)

See also the list of [contributors](https://github.com/yourusername/oceanvaani/contributors) who participated in this project.

---

## 🙏 Acknowledgments

- **Argo Program** for providing global ocean data
- **Groq** for AI infrastructure
- **shadcn/ui** for beautiful UI components
- **FastAPI** community for excellent documentation
- All contributors and ocean data providers

---

## 📧 Contact

**Project Link**: [https://github.com/yourusername/oceanvaani](https://github.com/yourusername/oceanvaani)

**Email**: your.email@example.com

**Website**: [oceanvaani.io](https://oceanvaani.io) *(coming soon)*

---

## 🌟 Star History

[![Star History Chart](https://api.star-history.com/svg?repos=yourusername/oceanvaani&type=Date)](https://star-history.com/#yourusername/oceanvaani&Date)

---

<div align="center">

**Made with 💙 for Ocean Science**

[⬆ Back to Top](#-oceanvaani)

</div>
