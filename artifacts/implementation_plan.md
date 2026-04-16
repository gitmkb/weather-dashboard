# Weather Dashboard Implementation Plan

A beautiful, dynamic weather dashboard using a Python (FastAPI) backend and a pure HTML/CSS/JS frontend to demonstrate full-stack capabilities with premium design aesthetics. The backend will run directly in your currently open Windows Subsystem for Linux (WSL) terminal environment.

## User Review Required

> [!IMPORTANT]
> **Getting your OpenWeatherMap API Key:**
> Please follow these steps to get your free API key before we begin execution:
> 1. Go to [https://home.openweathermap.org/users/sign_up](https://home.openweathermap.org/users/sign_up) and create a free account.
> 2. Once logged in, go to the **API keys** tab in your profile dashboard, or navigate directly to [https://home.openweathermap.org/api_keys](https://home.openweathermap.org/api_keys).
> 3. You will see a default key generated for you (it might take a few minutes to activate).
> 4. Copy this key.
> 
> *Once you have the key, just provide it to me in the chat and I will set it up securely in a `.env` file!*

> [!NOTE]
> **WSL Development Environment:**
> Since you are already connected to your remote WSL connection and have the terminal open, I will create all project files within a `weather-dashboard` directory right here in your current workspace `/mnt/c/Users/MukeshKumar/.gemini/antigravity/playground/solitary-perseverance/`.

## Proposed Changes

### Backend (Python/FastAPI in WSL)
We will use `fastapi`, `uvicorn`, and `httpx` to create a fast API that proxies requests to OpenWeatherMap.

#### [NEW] `weather-dashboard/backend/main.py`(file:///c:/Users/MukeshKumar/.gemini/antigravity/playground/solitary-perseverance/weather-dashboard/backend/main.py)
- Set up FastAPI app.
- Load API key from environment variables (`.env`).
- Create an API endpoint (`/api/weather/{city}`) that makes an asynchronous HTTP request to the OpenWeatherMap API and returns the formatted data.

#### [NEW] `weather-dashboard/.env.example`(file:///c:/Users/MukeshKumar/.gemini/antigravity/playground/solitary-perseverance/weather-dashboard/.env.example)
- Template for the API key `OPENWEATHER_API_KEY=your_key_here`.

#### [NEW] `weather-dashboard/requirements.txt`(file:///c:/Users/MukeshKumar/.gemini/antigravity/playground/solitary-perseverance/weather-dashboard/requirements.txt)
- Dependencies: `fastapi`, `uvicorn`, `httpx`, `python-dotenv`.

---

### Frontend (Static Files)
A visually stunning, responsive UI emphasizing glassmorphism and dynamic gradients.

#### [NEW] `weather-dashboard/frontend/index.html`(file:///c:/Users/MukeshKumar/.gemini/antigravity/playground/solitary-perseverance/weather-dashboard/frontend/index.html)
- Semantic HTML structure.
- Search bar for cities.
- Main weather display widget (temperature, condition icon).

#### [NEW] `weather-dashboard/frontend/styles.css`(file:///c:/Users/MukeshKumar/.gemini/antigravity/playground/solitary-perseverance/weather-dashboard/frontend/styles.css)
- Custom CSS variables for a curated color palette.
- Glassmorphism effects (translucent backgrounds with blur).
- Smooth transitions and hover micro-animations.

#### [NEW] `weather-dashboard/frontend/app.js`(file:///c:/Users/MukeshKumar/.gemini/antigravity/playground/solitary-perseverance/weather-dashboard/frontend/app.js)
- `fetch` calls to our local `/api/weather` FastAPI endpoint.
- DOM manipulation to update the UI based on the response.
- Logic to dynamically change the `<body>` background gradient based on the weather condition (e.g., clear, rain, clouds).

## Verification Plan

### Automated Tests
- Server will validate API responses.

### Manual Verification
1. Activate a Python virtual environment in your WSL terminal.
2. Run the FastAPI server locally (`uvicorn backend.main:app --reload`).
3. Open the browser to the provided local host address.
4. Test searching for different cities and confirm real data is returned.
5. Visually verify the glassmorphism effects and dynamic background changes.
