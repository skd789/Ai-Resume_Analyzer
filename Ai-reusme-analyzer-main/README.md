# ResumeAI - AI-Powered Resume Analyzer

ResumeAI is a modern, premium web application helping job seekers optimize their resumes with instant AI analysis. It extracts text from PDF resumes, evaluates them against industry standards, and provides actionable feedback on skills, strengths, and areas for improvement.

![Project Screenshot](https://via.placeholder.com/1200x600?text=ResumeAI+Dashboard)

## 🚀 Features

- **Instant PDF Parsing**: Secure server-side processing using `pdf2json`.
- **AI Analysis**: Scores resumes (0-100) and detects technical skills.
- **Detailed Feedback**: Provides specific strengths and "fix-it" suggestions.
- **Premium UI**: Dark mode, glassmorphism design, and responsive layout.
- **Privacy First**: Files are processed in memory and not stored.

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Styling**: Vanilla CSS (Variables, Flexbox/Grid, Glassmorphism)
- **Icons**: [Lucide React](https://lucide.dev/)
- **PDF Processing**: `pdf2json`
- **Language**: TypeScript

## 🏁 Getting Started

### Prerequisites
- Node.js 18+ installed

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/resume-ai.git
   cd resume-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open the app**
   Visit [http://localhost:3000](http://localhost:3000)

## 🔑 API Keys & Configuration

**Currently, this project uses a Mock AI engine.** 
You do **NOT** need any API keys to run the project as-is. The analysis logic is contained within `src/lib/mock-ai.ts` and runs locally based on keyword matching and heuristic algorithms.

### Future Integration (OpenAI / Gemini)
If you wish to fork this project and add real LLM capabilities:

1. Create a `.env.local` file in the root directory.
2. Add your API key:
   ```env
   OPENAI_API_KEY=sk-your-key-here
   # or
   GEMINI_API_KEY=your-key-here
   ```
3. Update `src/lib/mock-ai.ts` to call the respective API instead of the mock logic.

## 🤝 Contributing

Contributions are welcome!
1. Fork the project.
2. Create your feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
