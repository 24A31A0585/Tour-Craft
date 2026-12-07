from datetime import datetime
from typing import List, Optional

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel


app = FastAPI(
    title="TourCraft API",
    version="1.0.0"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


DESTINATIONS = {
    "Visakhapatnam": {
        "state": "Andhra Pradesh",
        "lat": 17.6868,
        "lng": 83.2185,
        "price": 6500
    },
    "Araku Valley": {
        "state": "Andhra Pradesh",
        "lat": 18.3273,
        "lng": 82.8775,
        "price": 8000
    },
    "Goa": {
        "state": "India",
        "lat": 15.2993,
        "lng": 74.1240,
        "price": 12000
    },
    "Munnar": {
        "state": "Kerala",
        "lat": 10.0889,
        "lng": 77.0595,
        "price": 10500
    },
    "Jaipur": {
        "state": "Rajasthan",
        "lat": 26.9124,
        "lng": 75.7873,
        "price": 9500
    },
    "Ooty": {
        "state": "Tamil Nadu",
        "lat": 11.4064,
        "lng": 76.6932,
        "price": 9000
    }
}


class TripRequest(BaseModel):
    destination: str
    startDate: Optional[str] = None
    days: int = 3
    travelers: int = 2
    budget: str = "medium"
    interests: List[str] = []
    tripType: str = "Friends"
    transport: str = "Car"


class AIRequest(BaseModel):
    message: str


@app.get("/")
def root():
    return {
        "message": "TourCraft API is running",
        "status": "ok"
    }


@app.get("/api/health")
def health():
    return {
        "status": "healthy",
        "service": "TourCraft"
    }


@app.get("/api/destinations")
def get_destinations():
    return {
        "destinations": [
            {
                "name": name,
                **details
            }
            for name, details in DESTINATIONS.items()
        ]
    }


@app.post("/api/generate-trip")
def generate_trip(request: TripRequest):
    destination_name = request.destination

    destination = DESTINATIONS.get(
        destination_name,
        DESTINATIONS["Visakhapatnam"]
    )

    days = max(1, min(request.days, 15))

    activities = [
        {
            "morning": f"Explore the main attractions of {destination_name}.",
            "breakfast": "Breakfast at your hotel or a nearby local cafe.",
            "lunch": "Try a popular local restaurant and taste regional food.",
            "evening": "Visit a scenic viewpoint and enjoy the evening.",
            "dinner": "Enjoy a traditional local dinner.",
            "stay": "Stay at a comfortable hotel close to the sightseeing area."
        },
        {
            "morning": "Start with a relaxed breakfast and local sightseeing.",
            "breakfast": "Fresh local breakfast at a nearby cafe.",
            "lunch": "Enjoy regional specialities for lunch.",
            "evening": "Explore local markets, photography spots and hidden places.",
            "dinner": "Try a different local restaurant.",
            "stay": "Stay at your selected hotel."
        },
        {
            "morning": "Visit a famous nearby attraction.",
            "breakfast": "Hotel breakfast.",
            "lunch": "Local lunch experience.",
            "evening": "Relax, explore and enjoy the sunset.",
            "dinner": "Farewell dinner with local cuisine.",
            "stay": "Hotel stay."
        }
    ]

    itinerary = []

    for index in range(days):
        activity = activities[index % len(activities)]

        itinerary.append({
            "day": index + 1,
            "title": (
                "Arrival & Main Highlights"
                if index == 0
                else (
                    "Local Experience & Departure"
                    if index == days - 1
                    else "Explore & Experience"
                )
            ),
            "morning": activity["morning"],
            "breakfast": activity["breakfast"],
            "lunch": activity["lunch"],
            "evening": activity["evening"],
            "dinner": activity["dinner"],
            "stay": activity["stay"],
            "estimatedCost": round(
                destination["price"] / days
            )
        })

    total_cost = (
        destination["price"] *
        max(1, request.travelers)
    )

    route = [
        [
            destination["lat"],
            destination["lng"]
        ],
        [
            destination["lat"] + 0.025,
            destination["lng"] + 0.020
        ],
        [
            destination["lat"] - 0.018,
            destination["lng"] + 0.035
        ]
    ]

    return {
        "destination": destination_name,
        "state": destination["state"],
        "lat": destination["lat"],
        "lng": destination["lng"],
        "days": itinerary,
        "totalCost": total_cost,
        "route": route,
        "generatedAt": datetime.now().isoformat()
    }


@app.post("/api/ai")
def ai(request: AIRequest):
    message = request.message.lower()

    if "beach" in message:
        answer = (
            "For a beach trip, consider Visakhapatnam or Goa. "
            "You can open Inspire Me to generate a complete itinerary."
        )

    elif "hill" in message or "mountain" in message:
        answer = (
            "For hills and nature, Araku Valley, Munnar and Ooty "
            "are good destinations to explore."
        )

    elif "budget" in message:
        answer = (
            "For a budget trip, choose fewer days, local food, "
            "comfortable stays and economical transport."
        )

    elif "food" in message:
        answer = (
            "TourCraft includes breakfast, lunch and dinner "
            "recommendations in every generated itinerary."
        )

    else:
        answer = (
            "I can help you with destinations, beaches, hills, "
            "food, budget trips, activities and complete itineraries."
        )

    return {
        "reply": answer
    }