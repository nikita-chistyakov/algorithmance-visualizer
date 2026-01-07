# Big-O Visualizer ⚡

An aesthetic, AI-powered tool to visualize algorithmic efficiency and data structure performance. 

This application uses Google's Gemini models to analyze code snippets or conceptual questions, comparing the user's approach against industry-standard optimizations. It provides instant Big-O notation metrics and interactive charts to visualize scalability.

## ✨ Features

- **Instant Complexity Analysis**: Determines Big-O time complexity for code or questions.
- **Comparative Visualization**: interactive graphs showing growth rates of your approach vs. optimized alternatives.
- **AI Chat Assistant**: Follow-up chat interface to ask questions about the analysis.
- **Dual Implementation**: Source code included for both a modern React/TypeScript web app and a Python Streamlit app.

## 🚀 Getting Started

You can run this project either as a React Client-Side app or a Python Streamlit app.

### Prerequisites

You will need a Google Gemini API Key. Set it as an environment variable named `API_KEY`.

### Option A: React App (Recommended)

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run the Application**
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Option B: Python App

1. **Install Python Dependencies**
   ```bash
   pip install streamlit google-generativeai plotly
   ```

2. **Set API Key (Linux/Mac)**
   ```bash
   export API_KEY="your_actual_api_key"
   ```
   *(On Windows use `set API_KEY=your_actual_api_key`)*

3. **Run Streamlit**
   ```bash
   streamlit run app.py
   ```

## 🛠️ Technologies

- **Frontend**: React, TypeScript, Tailwind CSS, Recharts
- **Python Alternative**: Streamlit, Plotly
- **AI/Backend**: Google Gemini API (`gemini-3-flash-preview`)

## 📄 License

MIT
