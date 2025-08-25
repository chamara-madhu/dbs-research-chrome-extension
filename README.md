# Chrome Extension: Facebook Marketplace, Real-time Scam Detection (React + Vite)

This project is a **Chrome extension built with React and Vite** that performs **real-time scam detection** on online marketplace listings (e.g., Facebook Marketplace). It integrates with **OpenAI’s GPT models** to classify listings as *legitimate* or *potential scams*, providing users with immediate feedback while browsing.

---

## 🚀 Features
- 🛡️ **Real-time scam detection** on listings
- 🤖 **LLM-powered analysis** using GPT API (via `src/lib/chatgpt.js`)
- 🎨 Modern **React + Vite** frontend for UI components
- 🔔 **Icons and visual indicators** for scam vs. legitimate listings
- 🔄 **Background & content scripts** for seamless browser integration

---

## 📂 Project Structure
```
chrome_extention_react_code/
├── manifest.json            # Chrome Extension configuration
├── index.html               # Entry point for React
├── package.json             # Dependencies and scripts
├── vite.config.js           # Vite bundler configuration
├── src/
│   ├── App.jsx              # Main React component
│   ├── content.jsx          # Content script for DOM injection
│   ├── content/Background.jsx # Background service worker
│   ├── lib/chatgpt.js       # OpenAI GPT integration
│   ├── assets/              # Scam/legitimate icons
│   └── utils/path.js        # Helper utilities
└── public/                  # Static assets
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/chamara-madhu/dbs-research-chrome-extension.git
cd chrome-extention-react-code
```

### 2. Install dependencies
```bash
npm install
```

### 3. Build the extension
```bash
npm run build
```
This will generate a `dist/` folder with the production build.

### 4. Load into Chrome
1. Open **Chrome** → go to `chrome://extensions/`
2. Enable **Developer mode** (toggle top-right)
3. Click **Load unpacked**
4. Select the `dist/` folder

✅ The extension is now installed!

---

## 🔑 API Configuration
This extension requires an **OpenAI API key**:
1. Create a `.env` file in the project root
2. Add your API key:
```env
VITE_OPENAI_API_KEY=your_api_key_here
```

---

## 🖼️ Usage
- Browse listings on supported sites (e.g., Facebook Marketplace)
- The extension will analyze titles, descriptions, and metadata
- Scam/legitimate indicators will appear next to listings

---

## 🛠️ Tech Stack
- **React 18 + Vite** – UI framework and bundler
- **Chrome Extension Manifest V3**
- **OpenAI GPT API** – scam detection intelligence
- **JavaScript (ES6+)**

---