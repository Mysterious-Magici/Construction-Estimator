<<<<<<< HEAD
# SiteEstimate — AI Construction Material Cost & Quantity Estimator

A full MERN-stack app for contractors and civil engineering students: enter a
room's dimensions (or describe it in plain English) and instantly get a
material take-off — cement, bricks, steel, sand, aggregate — priced at
today's rates, with a downloadable PDF quotation.

## Stack

- **Frontend:** React 18 + Vite + Tailwind CSS, React Router, jsPDF
- **Backend:** Node.js + Express, civil-engineering calculation engine
- **Database:** MongoDB (Mongoose) — **optional**. If you don't set `MONGO_URI`,
  the backend automatically runs on a built-in in-memory store, so the app
  works immediately with zero database setup. Set `MONGO_URI` any time to
  switch to persistent MongoDB storage — no code changes needed.

## Project structure

```
construction-estimator/
├── backend/
│   ├── src/
│   │   ├── config/db.js               # Mongo connection + in-memory fallback
│   │   ├── controllers/estimateController.js
│   │   ├── models/Estimate.js, Material.js
│   │   ├── routes/estimateRoutes.js
│   │   ├── services/civilCalculator.js   # the math engine
│   │   ├── services/aiService.js         # natural-language dimension parser
│   │   ├── services/memoryStore.js       # zero-setup in-memory data store
│   │   └── server.js
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── components/  (Navbar, EstimateForm, CostTable, ExportPDF, Footer)
    │   ├── pages/       (Dashboard, EstimatorPage, History)
    │   ├── services/api.js
    │   └── App.jsx, main.jsx
    └── tailwind.config.js
```

## Quick start (2 terminals)

### 1. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev        # or: npm start
```

Runs on **http://localhost:5000**. Check it's alive: `curl http://localhost:5000/api/health`

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs on **http://localhost:5173** and proxies `/api/*` requests to the
backend automatically (see `vite.config.js`).

Open http://localhost:5173 in your browser.

## Using real MongoDB instead of the in-memory store

1. Install MongoDB locally or create a free cluster at mongodb.com/atlas.
2. In `backend/.env`, set:
   ```
   MONGO_URI=mongodb://127.0.0.1:27017/construction-estimator
   ```
3. Restart the backend. You'll see `✅ MongoDB connected` in the console, and
   saved estimates now persist in your database instead of memory (memory
   resets whenever the server restarts).

## Enabling the AI natural-language parser

The "Describe It (AI)" tab works out of the box using a lightweight
built-in parser (regex-based) for simple sentences like *"20x15 feet room,
10 feet height"*. For more flexible phrasing, add a free API key:

```
# backend/.env
GEMINI_API_KEY=your_key_here      # https://aistudio.google.com/apikey
# — or —
OPENAI_API_KEY=your_key_here      # https://platform.openai.com
```

The backend tries Gemini, then OpenAI, then falls back to the built-in
parser automatically — no frontend changes needed.

## Civil engineering formulas used

| Quantity | Formula |
|---|---|
| Brick wall volume | Perimeter × Height × Wall thickness, minus 10% for openings |
| Bricks needed | Wall volume ÷ 0.002 m³ per brick × 1.05 (5% wastage) |
| RCC slab cement | Slab volume (m³) × 7 bags (M20 mix, 1:1.5:3) |
| Steel reinforcement | 1.2% of concrete volume × 7850 kg/m³ steel density |
| Sand / aggregate | Dry volume (wet × 1.54) split by mix ratio parts |

These are early-stage budgeting rules of thumb. Always have a site engineer
verify before placing material orders.

## API reference

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | Server + storage status |
| POST | `/api/estimates/calculate` | Calculate quantities & cost (not saved) |
| POST | `/api/estimates/parse-prompt` | Parse a natural-language description into dimensions |
| POST | `/api/estimates` | Save an estimate |
| GET | `/api/estimates` | List saved estimates |
| GET | `/api/estimates/:id` | Get one estimate |
| DELETE | `/api/estimates/:id` | Delete an estimate |

## Deploying

- **Backend:** any Node host (Render, Railway, Fly.io, a VPS). Set
  `MONGO_URI`, `PORT`, and optional API keys as environment variables.
- **Frontend:** `npm run build` produces a static `dist/` folder — deploy to
  Vercel, Netlify, or any static host. Update the API base URL in
  `src/services/api.js` (or set up a reverse proxy) to point at your deployed
  backend instead of the local Vite proxy.

### Netlify

The repository includes a root `netlify.toml` that builds the Vite app from
`frontend/`, publishes `frontend/dist`, and redirects browser routes to the
React entry point. Link the repository to Netlify and deploy without adding
dashboard build settings.
=======
# Construction Estimator

A simple **Construction Estimator** web application built using the **MERN Stack**. The application helps users estimate the approximate construction cost for common residential spaces such as **rooms and balconies** based on dimensions, materials, and selected construction parameters.

## 🚀 Features

* Estimate construction cost for a **Room**
* Estimate construction cost for a **Balcony**
* Calculate approximate area based on length and width
* Estimate material/construction cost based on user inputs
* Simple and user-friendly interface
* Responsive design
* REST API-based backend
* MongoDB database integration

## 🛠️ Tech Stack

**Frontend**

* React.js
* HTML5
* CSS3
* JavaScript

**Backend**

* Node.js
* Express.js

**Database**

* MongoDB
* Mongoose

**Architecture**

* MERN Stack
* REST API

## 📂 Project Structure

```text
Construction-Estimator/
│
├── client/                 # React frontend
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/                 # Node.js + Express backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── config/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ How It Works

1. User selects the type of construction, such as **Room** or **Balcony**.
2. User enters required dimensions such as length and width.
3. The application calculates the approximate construction area.
4. Based on the selected construction parameters, the estimated cost is calculated.
5. The estimated result is displayed to the user.

### Example

```text
Construction Type: Room
Length: 12 ft
Width: 10 ft

Area = 12 × 10
     = 120 sq. ft.

Estimated Cost = Area × Rate per sq. ft.
```

> **Note:** The estimator provides an approximate cost and should not be treated as a professional construction quotation. Actual costs may vary depending on location, materials, labour charges, design, and market prices.

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/construction-estimator.git
cd construction-estimator
```

### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

### 3. Install Backend Dependencies

Open another terminal:

```bash
cd server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

### 5. Start the Backend

```bash
cd server
npm start
```

### 6. Start the Frontend

```bash
cd client
npm start
```

The application will then be available on the local development server.

## 🎯 Project Objective

The main objective of this project is to develop a simple web-based tool that demonstrates how construction cost estimation can be digitized using a modern full-stack JavaScript technology.

It also provides practical experience with:

* React component development
* REST API development
* Express.js routing
* MongoDB database operations
* CRUD operations
* Form handling and validation
* Frontend-backend integration

## 🔮 Future Improvements

* Add estimation for **kitchens, bathrooms, floors, and complete houses**
* Add different material quality options
* Add labour cost estimation
* Add location-based construction rates
* Generate downloadable **PDF quotations**
* Add user authentication
* Store and manage previous estimates
* Add an admin dashboard for managing construction rates

## 👨‍💻 Author

**Your Name**

Built as a MERN Stack project for learning and practical application development.

## 📄 License

This project is open-source and available for educational and personal use.
>>>>>>> 2ad3e85a7e8c78bdf5609b5305efe9b3cc598f9b
