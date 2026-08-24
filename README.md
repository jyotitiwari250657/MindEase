# MindEase® — Before the storm, we notice the quiet. 🌿

<p align="center">
  <img src="public/logo.png" alt="MindEase Logo" width="96" height="96" style="border-radius: 20px;" />
</p>

<p align="center">
  <strong>A free, always-on AI mental wellness ally designed for youth and adults in India.</strong><br>
  <em>Checks in on how you're really doing, spots early signs of stress before they grow, and offers gentle, judgment-free coping tools.</em>
</p>

<p align="center">
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19.0-61DAFB?logo=react&logoColor=black" alt="React 19" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white" alt="TypeScript" /></a>
  <a href="https://vite.dev/"><img src="https://img.shields.io/badge/Vite-6.2-646CFF?logo=vite&logoColor=white" alt="Vite" /></a>
  <a href="https://ai.google.dev/"><img src="https://img.shields.io/badge/Google_Gemini-3.5_Flash-4285F4?logo=google&logoColor=white" alt="Gemini AI" /></a>
  <a href="https://supabase.com/"><img src="https://img.shields.io/badge/Supabase-Auth_&_DB-3ECF8E?logo=supabase&logoColor=white" alt="Supabase" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/TailwindCSS-v4.0-38B2AC?logo=tailwind-css&logoColor=white" alt="Tailwind CSS" /></a>
  <a href="https://vercel.com/"><img src="https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white" alt="Vercel" /></a>
</p>

---

## 🌟 Key Features

### 1. 🧘 Gentle Early Check-Ins
* Guided reflective assessments designed to spot emotional tension and stress patterns before they escalate.
* Calculates a personal **0–100 Well-Being Index** with longitudinal history and trends.
* Generates personalized, empathetic AI narrative summaries with actionable self-care micro-steps.

### 2. 💬 24×7 AI Companion Studio
* Powered by **Google Gemini AI** with multi-model failover (`gemini-3.5-flash`, `gemini-3.5-flash-lite`, `gemini-3.1-flash-lite`).
* **Multimodal Support:** Attach photos, journal notes, or study materials to discuss with the companion.
* **Natural Language Mirroring:** Converses seamlessly in **Hindi**, **Hinglish**, or **English** matching your preferred communication style.

### 3. 🛡️ Clinical Safety Guardrails & SOS Emergency Bridge
* Instant keyword and intent safety checks detecting self-harm, severe distress, or hopelessness.
* Interactive 1-tap call cards for verified 24×7 national Indian helplines:
  * 📞 **Tele-MANAS (Govt of India):** `14416` / `1800-891-4416`
  * 📞 **Kiran (Ministry of Social Justice):** `1800-599-0019`
  * 📞 **National Emergency:** `112`
  * 📞 **Vandrevala Foundation:** `+91 9999 666 555`

### 4. 🌬️ Interactive Coping Tools Studio
* **Box Breathing:** 4-4-4-4 visual and audio rhythm for instant anxiety relief.
* **4-7-8 Sleep Rhythm:** Clinically backed breathing cycle for deep rest and quieting racing thoughts.
* **5-4-3-2-1 Sensory Grounding:** Guided mindfulness exercise to anchor in the present moment.

### 5. 🔒 Privacy, Security & Data Sovereignty
* **Supabase Authentication:** Secure session management with Google OAuth & Email authentication.
* **72-Hour Grace Period for Account Deletion:** Full user data sovereignty with instant cancellation options.
* No diagnostic labeling or medical prescriptions — safe, empathetic peer-level wellness support.

### 6. 🌐 Full Bilingual Localization
* Native support for both **English** and **Hindi (`हिन्दी`)** across all questionnaires, navigation, tools, and crisis resources.

---

## 🛠️ Tech Stack

* **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Lucide Icons
* **AI & Intelligence:** Google Gemini REST API (Multimodal Flash models)
* **Backend & Auth:** Supabase (PostgreSQL, Row-Level Security, OAuth)
* **Media & Cloud Storage:** Cloudinary
* **Alerts & Emails:** Resend API
* **Deployment:** Vercel

---

## 🚀 Getting Started Locally

### 1. Prerequisites
* **Node.js** (v18 or higher)
* **npm** or **pnpm** / **yarn**

### 2. Clone the Repository
```bash
git clone https://github.com/jyotitiwari250657/MindEase.git
cd MindEase/mindease
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Configure Environment Variables
Copy `.env.example` to create your local `.env`:
```bash
cp .env.example .env
```
Fill in your credentials:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_GEMINI_API_KEY=your_google_gemini_api_key
VITE_CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
VITE_CLOUDINARY_API_KEY=your_cloudinary_api_key
VITE_RESEND_API_KEY=your_resend_api_key
VITE_ADMIN_EMAILS=your_email@example.com
```

### 5. Start Development Server
```bash
npm run dev
```
Open **[http://localhost:5173](http://localhost:5173)** in your browser.

---

## 📦 Building for Production

```bash
npm run build
npm run preview
```

---

## 🚀 Deploying to Vercel

1. Push your repository to GitHub.
2. Import the project in [Vercel Dashboard](https://vercel.com/new).
3. Set your environment variables in Vercel project settings (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_GEMINI_API_KEY`, etc.).
4. Deploy!

---

## 📜 Safety Disclaimer

> **Important:** MindEase is a digital companion for emotional reflection, relaxation, and self-care. It is **not** a licensed healthcare provider, diagnostic tool, or suicide prevention hotline. If you or someone you know is in immediate crisis, please call **112**, **14416 (Tele-MANAS)**, or visit the nearest emergency healthcare facility.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
