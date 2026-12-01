# SAHAYA Backend API & AI Voice Intake

> **SAHAYA — Your First Response to Cybercrime**  
> *"When a scam happens, know what to do next."*

This is the Node.js + Express backend for **SAHAYA**, an independent cybercrime first-response companion for India.  
SAHAYA provides step-by-step guidance, deterministic rule-based action plans, evidence checklists, and AI-assisted voice-to-questionnaire prefilling. It is **not** an official government portal, police reporting system, or banking application, and it never stores incident answers, audio, or credentials permanently.

---

## 1. Architecture Overview

The backend is intentionally simple, modular, JSON-based (no database), and split into two distinct processing layers:

1. **Deterministic Rule-Based Assessment Engine (`services/assessmentEngine.js` + `rules/`):**
   - Evaluates questionnaire answers synchronously using explicit rules per incident category (`financial-fraud`, `otp-pin-shared`, `suspicious-app`, `online-threats`).
   - Never uses an AI model to generate or invent emergency instructions.
   - Deduplicates actions, sorts by priority (`URGENT` → `HIGH` → `RECOMMENDED`), translates into English (`en`), Kannada (`kn`), or Hindi (`hi`) with English fallback, and attaches relevant evidence checklist items and official Indian support channels (`1930`, `cybercrime.gov.in`, `112`, RBI Sachet, Sanchar Saathi, StopNCII).
2. **Groq AI Voice-to-Questionnaire Extraction (`services/groqService.js` + `services/voiceExtractionService.js`):**
   - Accepts a victim-confirmed speech/text transcript in English, Kannada, or Hindi.
   - Sends the untrusted transcript alongside the exact questionnaire schema to Groq's Chat Completions API (`response_format: { type: "json_object" }`).
   - Strictly validates every returned field against the schema: unknown question IDs, invalid option values, low-confidence fields, and sensitive digit sequences (card/account/OTP/PIN) are rejected before sending the prefill draft back to the frontend.
   - Leaves unmentioned or ambiguous questions unanswered so the victim stays in full control and reviews/completes the questionnaire before submitting.

---

## 2. Folder Structure

```text
backend/
├── app.js                         # Express app assembly (security, CORS, routes, errors)
├── server.js                      # HTTP server entrypoint (loads .env)
├── package.json
├── .env.example                   # Environment variable template (no real secrets)
├── README.md
├── controllers/
│   ├── assessController.js        # POST /api/assess handler
│   ├── healthController.js        # GET /api/health handler
│   ├── incidentController.js      # GET /api/incidents handler
│   ├── languageController.js      # GET /api/languages handler
│   └── voiceIntakeController.js   # POST /api/voice-intake handler
├── data/
│   ├── evidenceItems.js           # Evidence checklist definitions
│   ├── incidents.js               # 4 incident category definitions
│   ├── languages.js               # Supported languages (en, kn, hi)
│   ├── officialResources.js       # Verified Indian helplines & portals
│   └── questions.js               # Questionnaire schemas (source of truth)
├── middleware/
│   ├── corsConfig.js              # CORS restricted to FRONTEND_ORIGIN
│   ├── errorHandler.js            # Safe error responses (no stack/transcript leaks)
│   ├── rateLimiter.js             # API & voice-intake rate limiting
│   └── validation.js              # Request payload & sensitive-digit validation
├── routes/
│   ├── assessRoutes.js
│   ├── healthRoutes.js
│   ├── incidentRoutes.js
│   ├── languageRoutes.js
│   └── voiceIntakeRoutes.js
├── rules/
│   ├── actionCatalog.js           # Priority ranks and template factory
│   ├── financialFraudRules.js
│   ├── onlineThreatsRules.js
│   ├── otpPinSharedRules.js
│   └── suspiciousAppRules.js
├── services/
│   ├── assessmentEngine.js        # Rule orchestration, sorting, localization
│   ├── groqService.js             # Groq Chat Completions HTTP client
│   ├── translationService.js      # EN/KN/HI lookup with EN fallback
│   └── voiceExtractionService.js  # Prompt construction & strict schema validation
├── tests/
│   ├── api.test.js                # HTTP endpoint, CORS, Helmet & validation tests
│   ├── assessmentEngine.test.js   # Deterministic rule engine tests
│   └── voiceExtraction.test.js    # AI extraction & schema guard tests
└── translations/
    ├── en.js
    ├── hi.js
    └── kn.js
```

---

## 3. Installation & Dependencies

**Prerequisites:** Node.js `>= 20.0.0` (tested on Node `24.11.0`) and `npm`.

```bash
cd backend
npm install
```

**Production dependencies:**
- `express` — HTTP server & routing
- `cors` — Origin-restricted CORS middleware
- `helmet` — Security HTTP headers
- `dotenv` — Loads environment variables from `backend/.env`
- `express-rate-limit` — Request rate limiting for API and Groq endpoints

---

## 4. Environment Variables & Groq API Key Setup

1. Copy `.env.example` to `.env` inside `backend/`:
   ```bash
   cp .env.example .env
   ```
   *(On Windows PowerShell: `Copy-Item .env.example .env`)*
2. Obtain a free or paid API key from [Groq Console](https://console.groq.com/keys).
3. Edit `backend/.env` and set your real `GROQ_API_KEY`:

```env
PORT=5000
NODE_ENV=development
FRONTEND_ORIGIN=http://localhost:5173
GROQ_API_KEY=gsk_your_actual_groq_api_key
GROQ_MODEL=llama-3.3-70b-versatile
GROQ_TIMEOUT_MS=15000
```

> **Security Note:** Never commit `backend/.env` or expose `GROQ_API_KEY` in frontend code.

---

## 5. API Endpoints

Base URL (default): `http://localhost:5000/api`

### 1. `GET /api/health`
Verifies backend availability.

**Response (`200 OK`):**
```json
{
  "success": true,
  "message": "SAHAYA backend is running"
}
```

### 2. `GET /api/languages`
Returns supported UI and assessment languages.

**Response (`200 OK`):**
```json
{
  "success": true,
  "languages": [
    { "code": "en", "name": "English", "nativeLabel": "English", "speechLocale": "en-IN" },
    { "code": "kn", "name": "Kannada", "nativeLabel": "ಕನ್ನಡ", "speechLocale": "kn-IN" },
    { "code": "hi", "name": "Hindi", "nativeLabel": "हिन्दी", "speechLocale": "hi-IN" }
  ]
}
```

### 3. `GET /api/incidents?language=en`
Returns all four incident categories and their questionnaire definitions, localized in `en`, `kn`, or `hi`.

**Response (`200 OK`):**
```json
{
  "success": true,
  "language": "en",
  "incidents": [ ... ],
  "questionsByIncident": {
    "financial-fraud": [ ... ],
    "otp-pin-shared": [ ... ],
    "suspicious-app": [ ... ],
    "online-threats": [ ... ]
  }
}
```

### 4. `POST /api/assess`
Runs the deterministic assessment engine for a selected incident and questionnaire answers.

**Request:**
```json
{
  "incidentId": "financial-fraud",
  "answers": {
    "whenHappened": "within-2-hours",
    "moneyTransferred": "yes",
    "paymentMethod": "upi",
    "contactedBank": "no",
    "hasTransactionId": "yes"
  },
  "language": "en"
}
```

**Response (`200 OK`):**
```json
{
  "success": true,
  "incidentId": "financial-fraud",
  "language": "en",
  "prioritySummary": {
    "highestPriority": "URGENT",
    "counts": { "URGENT": 3, "HIGH": 1, "RECOMMENDED": 1 },
    "totalActions": 5,
    "headline": "Time-Critical Financial Action Required",
    "summary": "..."
  },
  "actions": [
    {
      "id": "ff-contact-bank",
      "number": 1,
      "priority": "URGENT",
      "titleKey": "recommendations.financialFraud.contactBank.title",
      "descriptionKey": "recommendations.financialFraud.contactBank.desc",
      "whyItMattersKey": "recommendations.financialFraud.contactBank.why",
      "title": "Contact Your Bank Immediately",
      "description": "...",
      "whyItMatters": "...",
      "link": {
        "labelKey": "recommendations.links.rbiSachet",
        "label": "RBI Sachet Portal",
        "url": "https://sachet.rbi.org.in/"
      }
    }
  ],
  "evidenceChecklist": [ ... ],
  "officialResources": [ ... ]
}
```

### 5. `POST /api/voice-intake`
Uses Groq AI to classify the incident and prefill only explicitly supported answers from a confirmed transcript.

**Request:**
```json
{
  "transcript": "Yesterday I transferred 5000 rupees through Google Pay to someone selling a phone. They stopped responding. I haven't contacted my bank yet.",
  "language": "en"
}
```

**Response (`200 OK`):**
```json
{
  "success": true,
  "incidentId": "financial-fraud",
  "answers": {
    "whenHappened": "1-to-3-days",
    "moneyTransferred": "yes",
    "paymentMethod": "upi",
    "contactedBank": "no",
    "bankOrAppNote": "Google Pay"
  },
  "unansweredQuestions": ["hasTransactionId"],
  "draftSummary": "...",
  "requiresReview": true,
  "needsManualSelection": false,
  "confidence": "high",
  "contradictionsDetected": false,
  "warnings": []
}
```

If the category is ambiguous (`needsManualSelection: true`), `incidentId` is `null` and the frontend prompts the user to select the category manually.

---

## 6. How Frontend & Backend Communicate

- The React frontend uses `src/services/api.ts`, reading `VITE_API_BASE_URL` (default `http://localhost:5000/api`).
- On load/language change, `AppContext` syncs incidents and languages from `/api/incidents` and `/api/languages`, retaining static definitions as a fallback if offline.
- In `VoiceIncidentModal`, after the user speaks (Web Speech API) or types and confirms the transcript, the frontend calls `POST /api/voice-intake`, applies extracted answers via `applyVoiceIntake()`, and navigates to `/questions` with prefilled fields visually badged for review.
- Only when the user completes and submits `/questions` does the frontend call `POST /api/assess` to populate `/plan` and `/summary`.

---

## 7. Running Both Applications

Open two terminals from the repository root:

**Terminal 1 — Backend (`http://localhost:5000`):**
```bash
cd backend
npm install
npm start
```

**Terminal 2 — Frontend (`http://localhost:5173`):**
```bash
npm install
npm run dev
```

*(Optional)* Configure frontend `.env` if the backend runs on a non-default URL:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## 8. Running Tests

**Backend tests (Node built-in test runner):**
```bash
cd backend
npm test
```

**Frontend tests & production build (from repo root):**
```bash
npm test
npm run build
```

---

## 9. Common Errors & Solutions

| Error | Cause | Solution |
| :--- | :--- | :--- |
| `502 VOICE_PROVIDER_AUTH_ERROR` | Groq rejected the configured API key (HTTP 401/403) | Replace `GROQ_API_KEY` in `backend/.env` with an active Groq key and restart the backend. Startup diagnostics report key source/length only, never its value. |
| `502 VOICE_PROVIDER_MODEL_ERROR` | Groq rejected the model/request configuration (HTTP 400/404) | Check `GROQ_MODEL` and Groq request compatibility. |
| `429 VOICE_PROVIDER_RATE_LIMITED` | Groq rate limit or quota reached | Wait and retry or check account limits. |
| `503 VOICE_PROVIDER_NETWORK_ERROR` / `504 VOICE_PROVIDER_TIMEOUT` | Backend cannot reach Groq or the request timed out | Check network access and try again. |
| `503 VOICE_PROVIDER_UNAVAILABLE` | Groq returned a server error | Retry later; victims can still click **Continue Manually**. |
| `CORS` blocked in browser | Frontend running on a different origin/port | Update `FRONTEND_ORIGIN` in `backend/.env` (e.g., `http://localhost:5173`) and restart the backend. |
| `400 INVALID_ANSWER_VALUE` | Long digit sequence (>= 9 digits) in a free-text note or invalid option value | Remove card/account/phone numbers from free-text notes and use valid option values. |
| `429 RATE_LIMITED` | Too many requests within 1 minute | Wait briefly and retry; limits are 120 req/min general and 30 req/min for voice intake. |
