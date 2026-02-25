import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from dotenv import load_dotenv
import httpx

load_dotenv()

app = FastAPI()

# Allow CORS for development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

API_KEY = os.getenv("OPENWEATHER_API_KEY")
BASE_URL = "https://api.openweathermap.org/data/2.5/weather"

# Serve the static frontend files (we will place them in ../frontend)
# Wait, static files must be mounted carefully. Let's do that after defining API routes.

class WeatherResponse(BaseModel):
    city: str
    temperature: float
    description: str
    icon: str
    humidity: int
    wind_speed: float
    feels_like: float
    condition: str # Main condition e.g. 'Rain', 'Clear'

@app.get("/api/weather/{city}", response_model=WeatherResponse)
async def get_weather(city: str):
    if not API_KEY:
        raise HTTPException(status_code=500, detail="API key not configured.")
        
    params = {
        "q": city,
        "appid": API_KEY,
        "units": "metric" # Celsius
    }
    
    async with httpx.AsyncClient() as client:
        response = await client.get(BASE_URL, params=params)
        
        if response.status_code == 404:
            raise HTTPException(status_code=404, detail="City not found.")
        elif response.status_code != 200:
            raise HTTPException(status_code=response.status_code, detail="Error fetching data from API.")
            
        data = response.json()
        
        return WeatherResponse(
            city=data["name"],
            temperature=data["main"]["temp"],
            feels_like=data["main"]["feels_like"],
            description=data["weather"][0]["description"].capitalize(),
            icon=data["weather"][0]["icon"],
            condition=data["weather"][0]["main"],
            humidity=data["main"]["humidity"],
            wind_speed=data["wind"]["speed"]
        )

# Mount the static directory
frontend_dir = os.path.join(os.path.dirname(os.path.dirname(__file__)), "frontend")
os.makedirs(frontend_dir, exist_ok=True)
app.mount("/", StaticFiles(directory=frontend_dir, html=True), name="frontend")
