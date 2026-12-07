import React, { useMemo, useState } from "react";

import {
  ArrowRight,
  ArrowLeft,
  MapPin,
  CalendarDays,
  Users,
  Wallet,
  Sparkles,
  Compass,
  Heart,
  Bookmark,
  BookmarkCheck,
  Check,
  X,
  Navigation,
  Utensils,
  Hotel,
  Coffee,
  Sun,
  Moon,
  Clock3,
  IndianRupee,
  Menu,
  Search,
  LayoutDashboard,
  Map,
  Bot,
  Trash2,
  Plus,
  Minus,
  Plane,
  Mountain,
  Camera,
  Star,
  ChevronRight,
  LogOut,
  User,
  Send,
  Home,
  Info,
  Phone,
  Mail
} from "lucide-react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline
} from "react-leaflet";

import L from "leaflet";

const API_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const defaultIcon = new L.Icon({
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

const destinations = [
  {
    id: "vizag",
    name: "Visakhapatnam",
    state: "Andhra Pradesh",
    description:
      "Beautiful beaches, hills, viewpoints, temples and coastal experiences.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
    lat: 17.6868,
    lng: 83.2185,
    tags: ["Beach", "Nature", "Food", "Family"],
    price: 6500
  },
  {
    id: "araku",
    name: "Araku Valley",
    state: "Andhra Pradesh",
    description:
      "A peaceful hill destination filled with valleys, coffee plantations and waterfalls.",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1000&q=80",
    lat: 18.3273,
    lng: 82.8775,
    tags: ["Hills", "Nature", "Adventure", "Coffee"],
    price: 8000
  },
  {
    id: "goa",
    name: "Goa",
    state: "India",
    description:
      "Relax on beaches, explore old streets and enjoy local food and sunsets.",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=80",
    lat: 15.2993,
    lng: 74.124,
    tags: ["Beach", "Food", "Relax", "Friends"],
    price: 12000
  },
  {
    id: "munnar",
    name: "Munnar",
    state: "Kerala",
    description:
      "Tea estates, misty mountains, waterfalls and peaceful viewpoints.",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=80",
    lat: 10.0889,
    lng: 77.0595,
    tags: ["Hills", "Nature", "Couple", "Photography"],
    price: 10500
  },
  {
    id: "jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    description:
      "Historic forts, colourful markets, royal architecture and traditional food.",
    image:
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1000&q=80",
    lat: 26.9124,
    lng: 75.7873,
    tags: ["History", "Culture", "Food", "Shopping"],
    price: 9500
  },
  {
    id: "ooty",
    name: "Ooty",
    state: "Tamil Nadu",
    description:
      "Cool weather, gardens, lakes and beautiful mountain landscapes.",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=80",
    lat: 11.4064,
    lng: 76.6932,
    tags: ["Hills", "Nature", "Family", "Relax"],
    price: 9000
  }
];

const wayPlaces = [
  {
    id: "way1",
    name: "Scenic View Point",
    type: "Viewpoint",
    distance: "2.4 km",
    description: "A beautiful stop for photos and a short break."
  },
  {
    id: "way2",
    name: "Local Food Street",
    type: "Food",
    distance: "4.1 km",
    description: "Try local snacks and regional specialities."
  },
  {
    id: "way3",
    name: "Hill Waterfall",
    type: "Nature",
    distance: "6.8 km",
    description: "A refreshing nature stop surrounded by greenery."
  },
  {
    id: "way4",
    name: "Heritage Temple",
    type: "Culture",
    distance: "8.2 km",
    description: "A peaceful cultural stop with local history."
  }
];

const initialPlanner = {
  destination: "",
  startDate: "",
  days: 3,
  travelers: 2,
  budget: "medium",
  interests: [],
  tripType: "Friends",
  transport: "Car"
};

function App() {
  const [page, setPage] = useState("home");
  const [mobileMenu, setMobileMenu] = useState(false);

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("tourcraft_user")) || null;
    } catch {
      return null;
    }
  });

  const [planner, setPlanner] = useState(initialPlanner);
  const [inspireDetails, setInspireDetails] = useState({
    days: 3,
    travelers: 2,
    budget: "medium",
    interest: "Nature",
    tripType: "Friends"
  });

  const [suggestions, setSuggestions] = useState([]);
  const [generatedTrip, setGeneratedTrip] = useState(null);

  const [selectedWayPlaces, setSelectedWayPlaces] = useState([]);
  const [savedTrips, setSavedTrips] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("tourcraft_saved_trips")) || [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");
  const [aiMessages, setAiMessages] = useState([
    {
      role: "assistant",
      text: "Hi! I’m TourCraft AI. Tell me where you want to go or what kind of trip you want."
    }
  ]);
  const [aiInput, setAiInput] = useState("");

  const filteredDestinations = useMemo(() => {
    const value = search.toLowerCase().trim();

    if (!value) return destinations;

    return destinations.filter(
      (item) =>
        item.name.toLowerCase().includes(value) ||
        item.state.toLowerCase().includes(value) ||
        item.tags.some((tag) =>
          tag.toLowerCase().includes(value)
        )
    );
  }, [search]);

  function showToast(message) {
    setToast(message);

    window.setTimeout(() => {
      setToast("");
    }, 2600);
  }

  function navigate(nextPage) {
    setPage(nextPage);
    setMobileMenu(false);
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  function updatePlanner(field, value) {
    setPlanner((previous) => ({
      ...previous,
      [field]: value
    }));
  }

  function toggleInterest(interest) {
    setPlanner((previous) => {
      const exists = previous.interests.includes(interest);

      return {
        ...previous,
        interests: exists
          ? previous.interests.filter((item) => item !== interest)
          : [...previous.interests, interest]
      };
    });
  }

  function startInspireFlow() {
    setPage("inspire");
  }

  function submitInspire() {
    const ranked = destinations
      .map((destination) => {
        let score = 0;

        if (
          destination.tags.some(
            (tag) =>
              tag.toLowerCase() ===
              inspireDetails.interest.toLowerCase()
          )
        ) {
          score += 5;
        }

        if (
          inspireDetails.tripType === "Family" &&
          destination.tags.includes("Family")
        ) {
          score += 4;
        }

        if (
          inspireDetails.tripType === "Couple" &&
          destination.tags.includes("Couple")
        ) {
          score += 4;
        }

        if (
          inspireDetails.tripType === "Friends" &&
          destination.tags.includes("Friends")
        ) {
          score += 4;
        }

        if (
          inspireDetails.budget === "low" &&
          destination.price <= 8000
        ) {
          score += 3;
        }

        if (
          inspireDetails.budget === "medium" &&
          destination.price <= 11000
        ) {
          score += 3;
        }

        if (
          inspireDetails.budget === "high" &&
          destination.price >= 9000
        ) {
          score += 3;
        }

        return {
          ...destination,
          score
        };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    setSuggestions(ranked);
    setPage("suggestions");
  }

  function selectDestination(destination) {
    setPlanner((previous) => ({
      ...previous,
      destination: destination.name,
      days: inspireDetails.days,
      travelers: inspireDetails.travelers,
      budget: inspireDetails.budget,
      tripType: inspireDetails.tripType
    }));

    setPage("planner");
  }

  function planDestination(destination) {
    selectDestination(destination);
  }

  async function generateTrip() {
    if (!planner.destination) {
      showToast("Please select a destination first.");
      return;
    }

    if (!planner.startDate) {
      showToast("Please choose your travel date.");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/generate-trip`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(planner)
      });

      if (response.ok) {
        const data = await response.json();

        setGeneratedTrip({
          ...data,
          selectedWayPlaces: []
        });

        setSelectedWayPlaces([]);
        setPage("trip");
        return;
      }
    } catch {
      // Frontend fallback below.
    }

    const destination =
      destinations.find(
        (item) => item.name === planner.destination
      ) || destinations[0];

    const fallback = createLocalTrip(destination, planner);

    setGeneratedTrip({
      ...fallback,
      selectedWayPlaces: []
    });

    setSelectedWayPlaces([]);
    setPage("trip");
  }

  function createLocalTrip(destination, config) {
    const totalDays = Number(config.days) || 3;

    const activities = [
      {
        morning: `Explore ${destination.name} main attractions`,
        lunch: "Try a popular local restaurant",
        evening: "Visit a scenic viewpoint and enjoy sunset",
        dinner: "Enjoy a traditional local dinner",
        stay: "Comfortable hotel near the main sightseeing area"
      },
      {
        morning: "Start with a relaxed breakfast and local sightseeing",
        lunch: "Taste regional specialities",
        evening: "Shopping and photography walk",
        dinner: "Try another local cuisine experience",
        stay: "Stay at the same hotel or a nearby property"
      },
      {
        morning: "Visit a famous nearby attraction",
        lunch: "Local lunch experience",
        evening: "Relax and explore hidden local spots",
        dinner: "Farewell dinner",
        stay: "Hotel stay"
      }
    ];

    const days = Array.from(
      { length: totalDays },
      (_, index) => {
        const activity = activities[index % activities.length];

        return {
          day: index + 1,
          title:
            index === 0
              ? "Arrival & Main Highlights"
              : index === totalDays - 1
                ? "Local Experience & Departure"
                : "Explore & Experience",
          morning: activity.morning,
          breakfast: "Breakfast at your hotel / nearby cafe",
          lunch: activity.lunch,
          evening: activity.evening,
          dinner: activity.dinner,
          stay: activity.stay,
          estimatedCost:
            Number(destination.price || 7000) / totalDays
        };
      }
    );

    return {
      destination: destination.name,
      state: destination.state,
      image: destination.image,
      lat: destination.lat,
      lng: destination.lng,
      days,
      totalCost:
        Number(destination.price || 7000) *
        Math.max(1, Number(config.travelers || 1)),
      route: [
        [destination.lat, destination.lng],
        [destination.lat + 0.025, destination.lng + 0.02],
        [destination.lat - 0.018, destination.lng + 0.035]
      ]
    };
  }

  function toggleWayPlace(place) {
    setSelectedWayPlaces((previous) => {
      const exists = previous.some((item) => item.id === place.id);

      if (exists) {
        return previous.filter((item) => item.id !== place.id);
      }

      return [...previous, place];
    });
  }

  function saveTrip() {
    if (!generatedTrip) {
      showToast("Generate a trip first.");
      return;
    }

    const tripToSave = {
      id: Date.now(),
      createdAt: new Date().toISOString(),
      ...generatedTrip,
      selectedWayPlaces
    };

    const updated = [tripToSave, ...savedTrips];

    setSavedTrips(updated);

    localStorage.setItem(
      "tourcraft_saved_trips",
      JSON.stringify(updated)
    );

    showToast("Trip saved successfully!");
  }

  function deleteSavedTrip(id) {
    const updated = savedTrips.filter(
      (trip) => trip.id !== id
    );

    setSavedTrips(updated);

    localStorage.setItem(
      "tourcraft_saved_trips",
      JSON.stringify(updated)
    );

    showToast("Saved trip removed.");
  }

  function handleLogin(email, password) {
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password) {
      showToast("Please enter your email and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      showToast("Please enter a valid email address.");
      return;
    }

    const username = cleanEmail.split("@")[0];
    const displayName = username
      .replace(/[._-]+/g, " ")
      .replace(/\d+$/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .split(" ")
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
      .join(" ") || "Traveller";

    const user = { email: cleanEmail, displayName };
    setCurrentUser(user);
    localStorage.setItem("tourcraft_user", JSON.stringify(user));
    setPage("home");
  }

  function handleLogout() {
    localStorage.removeItem("tourcraft_user");
    setCurrentUser(null);
    setPage("home");
    setMobileMenu(false);
  }

  function sendAIMessage() {
    const text = aiInput.trim();

    if (!text) return;

    setAiMessages((previous) => [
      ...previous,
      {
        role: "user",
        text
      }
    ]);

    setAiInput("");

    const lower = text.toLowerCase();

    let answer =
      "I can help you choose destinations, plan a trip, suggest food, stays and activities. Try asking about beaches, hills, family trips or budget trips.";

    const destinationMatch = destinations.find((item) =>
      lower.includes(item.name.toLowerCase())
    );

    if (destinationMatch) {
      answer = `${destinationMatch.name} is a great option. You can explore ${destinationMatch.tags.join(
        ", "
      )}. Tap "Plan This Trip" to create a complete itinerary.`;
    } else if (
      lower.includes("beach") ||
      lower.includes("sea")
    ) {
      answer =
        "For a beach-focused trip, you can explore Visakhapatnam or Goa. I can also create a day-by-day plan for you.";
    } else if (
      lower.includes("hill") ||
      lower.includes("mountain")
    ) {
      answer =
        "For hills and nature, Araku Valley, Munnar and Ooty are available in TourCraft.";
    } else if (lower.includes("budget")) {
      answer =
        "For a lower-budget trip, choose 2-3 days, local restaurants, public/shared transport and comfortable stays.";
    }

    window.setTimeout(() => {
      setAiMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: answer
        }
      ]);
    }, 350);
  }

  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <Navbar
        page={page}
        navigate={navigate}
        mobileMenu={mobileMenu}
        setMobileMenu={setMobileMenu}
        savedCount={savedTrips.length}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      <main>
        {page === "home" && (
          <HomePage
            navigate={navigate}
            startInspireFlow={startInspireFlow}
            search={search}
            setSearch={setSearch}
            destinations={filteredDestinations}
            planDestination={planDestination}
          />
        )}

        {page === "inspire" && (
          <InspirePage
            details={inspireDetails}
            setDetails={setInspireDetails}
            onSubmit={submitInspire}
            onBack={() => navigate("home")}
          />
        )}

        {page === "suggestions" && (
          <SuggestionsPage
            suggestions={suggestions}
            onPlan={selectDestination}
            onBack={() => navigate("inspire")}
          />
        )}

        {page === "planner" && (
          <PlannerPage
            planner={planner}
            updatePlanner={updatePlanner}
            toggleInterest={toggleInterest}
            generateTrip={generateTrip}
            onBack={() => navigate("suggestions")}
          />
        )}

        {page === "trip" && generatedTrip && (
          <TripPage
            trip={generatedTrip}
            selectedWayPlaces={selectedWayPlaces}
            toggleWayPlace={toggleWayPlace}
            saveTrip={saveTrip}
            onBack={() => navigate("planner")}
          />
        )}

        {page === "explore" && (
          <ExplorePage
            destinations={filteredDestinations}
            search={search}
            setSearch={setSearch}
            planDestination={planDestination}
          />
        )}

        {page === "saved" && (
          <SavedTripsPage
            trips={savedTrips}
            deleteTrip={deleteSavedTrip}
            openTrip={(trip) => {
              setGeneratedTrip(trip);
              setSelectedWayPlaces(
                trip.selectedWayPlaces || []
              );
              navigate("trip");
            }}
          />
        )}

        {page === "dashboard" && (
          <DashboardPage
            savedTrips={savedTrips}
            navigate={navigate}
            currentUser={currentUser}
          />
        )}

        {page === "ai" && (
          <AIPage
            messages={aiMessages}
            input={aiInput}
            setInput={setAiInput}
            sendMessage={sendAIMessage}
            navigate={navigate}
          />
        )}

        {page === "about" && <AboutPage navigate={navigate} />}
      </main>

      {toast && <div className="toast">{toast}</div>}

      <Footer navigate={navigate} />
    </div>
  );
}

function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const submit = (event) => {
    event.preventDefault();
    onLogin(email, password);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        background: "linear-gradient(135deg, #f6efe7 0%, #eee2d3 52%, #dfe9df 100%)",
        fontFamily: "Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "460px",
          background: "rgba(255,255,255,0.96)",
          border: "1px solid rgba(111, 78, 55, 0.12)",
          borderRadius: "28px",
          padding: "42px 34px",
          boxShadow: "0 24px 70px rgba(82, 60, 42, 0.16)"
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <div style={{ width: "64px", height: "64px", margin: "0 auto 16px", borderRadius: "20px", display: "grid", placeItems: "center", background: "#315c45", color: "white" }}>
            <Compass size={32} />
          </div>
          <div style={{ fontSize: "13px", letterSpacing: "3px", fontWeight: 800, color: "#d97835", marginBottom: "8px" }}>
            TOUR CRAFT
          </div>
          <h1 style={{ margin: 0, color: "#2e3b32", fontSize: "32px", lineHeight: 1.15 }}>
            Welcome to Tour Craft
          </h1>
          <p style={{ color: "#756c64", margin: "12px 0 0", lineHeight: 1.6 }}>
            Sign in to start planning your next memorable journey.
          </p>
        </div>

        <form onSubmit={submit}>
          <label style={{ display: "block", marginBottom: "18px" }}>
            <span style={{ display: "block", marginBottom: "8px", fontSize: "14px", fontWeight: 700, color: "#3f493f" }}>
              Email
            </span>
            <div style={{ position: "relative" }}>
              <Mail size={18} style={{ position: "absolute", left: "15px", top: "50%", transform: "translateY(-50%)", color: "#8b8178" }} />
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
                style={{ width: "100%", boxSizing: "border-box", padding: "14px 15px 14px 44px", border: "1px solid #ded5cb", borderRadius: "14px", outline: "none", fontSize: "15px", background: "#fffdfb" }}
              />
            </div>
          </label>

          <label style={{ display: "block", marginBottom: "24px" }}>
            <span style={{ display: "block", marginBottom: "8px", fontSize: "14px", fontWeight: 700, color: "#3f493f" }}>
              Password
            </span>
            <div style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                style={{ width: "100%", boxSizing: "border-box", padding: "14px 48px 14px 15px", border: "1px solid #ded5cb", borderRadius: "14px", outline: "none", fontSize: "15px", background: "#fffdfb" }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", border: 0, background: "transparent", color: "#756c64", cursor: "pointer", padding: "7px" }}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <X size={18} /> : <User size={18} />}
              </button>
            </div>
          </label>

          <button
            type="submit"
            style={{ width: "100%", border: 0, borderRadius: "14px", padding: "15px 20px", background: "#315c45", color: "white", fontSize: "16px", fontWeight: 800, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "9px", boxShadow: "0 10px 24px rgba(49, 92, 69, 0.22)" }}
          >
            Login
            <ArrowRight size={18} />
          </button>
        </form>

        <p style={{ textAlign: "center", color: "#91877e", fontSize: "12px", margin: "22px 0 0", lineHeight: 1.5 }}>
          Prototype login — enter any valid email and a password to continue.
        </p>
      </div>
    </div>
  );
}

function Navbar({
  page,
  navigate,
  mobileMenu,
  setMobileMenu,
  savedCount,
  currentUser,
  onLogout
}) {
  return (
    <header className="navbar">
      <div className="nav-inner">
        <button
          className="brand"
          onClick={() => navigate("home")}
        >
          <span className="brand-icon">
            <Compass size={22} />
          </span>

          <span>
            <strong>TourCraft</strong>
            <small>Plan. Explore. Remember.</small>
          </span>
        </button>

        <nav className={`nav-links ${mobileMenu ? "open" : ""}`}>
          <button
            className={page === "home" ? "active" : ""}
            onClick={() => navigate("home")}
          >
            Home
          </button>

          <button
            className={page === "explore" ? "active" : ""}
            onClick={() => navigate("explore")}
          >
            Explore
          </button>

          <button
            className={page === "saved" ? "active" : ""}
            onClick={() => navigate("saved")}
          >
            Saved Trips
            {savedCount > 0 && (
              <span className="nav-count">{savedCount}</span>
            )}
          </button>

          <button
            className={page === "dashboard" ? "active" : ""}
            onClick={() => navigate("dashboard")}
          >
            Dashboard
          </button>

          <button
            className={page === "ai" ? "active" : ""}
            onClick={() => navigate("ai")}
          >
            AI Assistant
          </button>

          <button
            className={page === "about" ? "active" : ""}
            onClick={() => navigate("about")}
          >
            About
          </button>
        </nav>

        <div className="nav-actions">
          <button
            className="profile-btn"
            onClick={() => navigate("dashboard")}
            title={currentUser?.email || "Profile"}
          >
            <User size={18} />
            <span>{currentUser?.displayName || "Profile"}</span>
          </button>

          <button
            className="profile-btn"
            onClick={onLogout}
            title="Logout"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>

          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenu((value) => !value)}
          >
            <Menu />
          </button>
        </div>
      </div>
    </header>
  );
}

function HomePage({
  navigate,
  startInspireFlow,
  search,
  setSearch,
  destinations,
  planDestination
}) {
  return (
    <>
      <section className="hero">
        <div className="hero-overlay">
          <div className="hero-content">
            <div className="eyebrow">
              <Sparkles size={17} />
              YOUR SMART TRAVEL COMPANION
            </div>

            <h1>
              Your next adventure
              <br />
              <span>starts here.</span>
            </h1>

            <p>
              Discover places, build personalised itineraries,
              explore routes and create trips you'll remember.
            </p>

            <div className="hero-buttons">
              <button
                className="primary-btn large"
                onClick={startInspireFlow}
              >
                <Sparkles size={19} />
                Inspire Me
              </button>

              <button
                className="secondary-btn large"
                onClick={() => navigate("explore")}
              >
                <Compass size={19} />
                I Know Where to Go
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="quick-planner section">
        <div className="section-heading center">
          <span className="section-label">
            START PLANNING
          </span>

          <h2>Where do you want to go?</h2>

          <p>
            Already have a destination in mind? Start directly.
          </p>
        </div>

        <div className="search-box">
          <Search size={21} />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search destination, state or experience..."
          />
        </div>

        <div className="destination-grid">
          {destinations.slice(0, 4).map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              onPlan={planDestination}
            />
          ))}
        </div>
      </section>

      <section className="why section">
        <div className="section-heading center">
          <span className="section-label">WHY TOURCRAFT?</span>
          <h2>Everything you need for your journey</h2>
        </div>

        <div className="feature-grid">
          <FeatureCard
            icon={<Sparkles />}
            title="Smart Inspiration"
            text="Tell us your interests, budget and trip style and discover destinations."
          />

          <FeatureCard
            icon={<Map />}
            title="Interactive Maps"
            text="See your destination, route and optional places along the way."
          />

          <FeatureCard
            icon={<CalendarDays />}
            title="Day-by-Day Plans"
            text="Get activities, food, stays and travel details for every day."
          />

          <FeatureCard
            icon={<Bookmark />}
            title="Save Your Trips"
            text="Save generated trips and access them whenever you need."
          />
        </div>
      </section>
    </>
  );
}

function InspirePage({
  details,
  setDetails,
  onSubmit,
  onBack
}) {
  const update = (field, value) => {
    setDetails((previous) => ({
      ...previous,
      [field]: value
    }));
  };

  return (
    <section className="page-section">
      <div className="form-shell">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="section-heading">
          <span className="section-label">
            PERSONALISE YOUR JOURNEY
          </span>

          <h1>Let TourCraft inspire you</h1>

          <p>
            Give us a few details and we'll suggest trips
            that match your travel style.
          </p>
        </div>

        <div className="form-card">
          <div className="form-grid">
            <FormField
              label="How many days?"
              icon={<CalendarDays size={18} />}
            >
              <input
                type="number"
                min="1"
                max="15"
                value={details.days}
                onChange={(event) =>
                  update(
                    "days",
                    Number(event.target.value)
                  )
                }
              />
            </FormField>

            <FormField
              label="Travellers"
              icon={<Users size={18} />}
            >
              <input
                type="number"
                min="1"
                max="20"
                value={details.travelers}
                onChange={(event) =>
                  update(
                    "travelers",
                    Number(event.target.value)
                  )
                }
              />
            </FormField>

            <FormField
              label="Budget"
              icon={<Wallet size={18} />}
            >
              <select
                value={details.budget}
                onChange={(event) =>
                  update("budget", event.target.value)
                }
              >
                <option value="low">Budget friendly</option>
                <option value="medium">Comfortable</option>
                <option value="high">Premium</option>
              </select>
            </FormField>

            <FormField
              label="Travel style"
              icon={<Heart size={18} />}
            >
              <select
                value={details.tripType}
                onChange={(event) =>
                  update("tripType", event.target.value)
                }
              >
                <option>Friends</option>
                <option>Family</option>
                <option>Couple</option>
                <option>Solo</option>
              </select>
            </FormField>
          </div>

          <div className="interest-section">
            <h3>What are you interested in?</h3>

            <div className="choice-grid">
              {[
                "Nature",
                "Beach",
                "Hills",
                "Food",
                "History",
                "Culture",
                "Adventure",
                "Shopping"
              ].map((item) => (
                <button
                  key={item}
                  className={
                    details.interest === item
                      ? "choice selected"
                      : "choice"
                  }
                  onClick={() => update("interest", item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <button
            className="primary-btn full-btn"
            onClick={onSubmit}
          >
            <Sparkles size={19} />
            Inspire Me
            <ArrowRight size={19} />
          </button>
        </div>
      </div>
    </section>
  );
}

function SuggestionsPage({
  suggestions,
  onPlan,
  onBack
}) {
  return (
    <section className="page-section">
      <div className="content-wide">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={18} />
          Change preferences
        </button>

        <div className="section-heading">
          <span className="section-label">
            YOUR INSPIRATION
          </span>

          <h1>Trips we think you'll love</h1>

          <p>
            Choose a destination and we'll build the complete
            trip plan for you.
          </p>
        </div>

        <div className="suggestion-grid">
          {suggestions.length > 0 ? (
            suggestions.map((destination) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
                onPlan={onPlan}
                featured
              />
            ))
          ) : (
            <div className="empty-state">
              <Sparkles size={40} />
              <h3>No suggestions yet</h3>
              <p>Go back and tell us your preferences.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function PlannerPage({
  planner,
  updatePlanner,
  toggleInterest,
  generateTrip,
  onBack
}) {
  return (
    <section className="page-section">
      <div className="form-shell">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="section-heading">
          <span className="section-label">
            PLAN YOUR TRIP
          </span>

          <h1>Create your perfect itinerary</h1>

          <p>
            Confirm your destination and preferences before
            generating your complete trip.
          </p>
        </div>

        <div className="form-card">
          <div className="form-grid">
            <FormField
              label="Destination"
              icon={<MapPin size={18} />}
            >
              <input
                value={planner.destination}
                onChange={(event) =>
                  updatePlanner(
                    "destination",
                    event.target.value
                  )
                }
                placeholder="e.g. Visakhapatnam"
              />
            </FormField>

            <FormField
              label="Start date"
              icon={<CalendarDays size={18} />}
            >
              <input
                type="date"
                value={planner.startDate}
                onChange={(event) =>
                  updatePlanner(
                    "startDate",
                    event.target.value
                  )
                }
              />
            </FormField>

            <FormField
              label="Number of days"
              icon={<Clock3 size={18} />}
            >
              <input
                type="number"
                min="1"
                max="15"
                value={planner.days}
                onChange={(event) =>
                  updatePlanner(
                    "days",
                    Number(event.target.value)
                  )
                }
              />
            </FormField>

            <FormField
              label="Travellers"
              icon={<Users size={18} />}
            >
              <input
                type="number"
                min="1"
                max="20"
                value={planner.travelers}
                onChange={(event) =>
                  updatePlanner(
                    "travelers",
                    Number(event.target.value)
                  )
                }
              />
            </FormField>

            <FormField
              label="Budget"
              icon={<Wallet size={18} />}
            >
              <select
                value={planner.budget}
                onChange={(event) =>
                  updatePlanner(
                    "budget",
                    event.target.value
                  )
                }
              >
                <option value="low">Budget</option>
                <option value="medium">Comfortable</option>
                <option value="high">Premium</option>
              </select>
            </FormField>

            <FormField
              label="Transport"
              icon={<Plane size={18} />}
            >
              <select
                value={planner.transport}
                onChange={(event) =>
                  updatePlanner(
                    "transport",
                    event.target.value
                  )
                }
              >
                <option>Car</option>
                <option>Train</option>
                <option>Bus</option>
                <option>Flight</option>
                <option>Bike</option>
              </select>
            </FormField>
          </div>

          <div className="interest-section">
            <h3>Interests</h3>

            <div className="choice-grid">
              {[
                "Nature",
                "Beach",
                "Food",
                "History",
                "Culture",
                "Adventure",
                "Shopping",
                "Photography"
              ].map((item) => (
                <button
                  key={item}
                  className={
                    planner.interests.includes(item)
                      ? "choice selected"
                      : "choice"
                  }
                  onClick={() => toggleInterest(item)}
                >
                  {planner.interests.includes(item) && (
                    <Check size={15} />
                  )}
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="generate-box">
            <div>
              <Sparkles size={28} />
              <div>
                <strong>Ready to explore?</strong>
                <span>
                  TourCraft will generate your complete
                  day-by-day trip.
                </span>
              </div>
            </div>

            <button
              className="primary-btn"
              onClick={generateTrip}
            >
              Generate My Trip
              <ArrowRight size={19} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function TripPage({
  trip,
  selectedWayPlaces,
  toggleWayPlace,
  saveTrip,
  onBack
}) {
  const destination =
    destinations.find(
      (item) => item.name === trip.destination
    ) || destinations[0];

  return (
    <section className="page-section">
      <div className="content-wide">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={18} />
          Edit Trip
        </button>

        <div className="trip-header">
          <div>
            <span className="section-label">
              YOUR GENERATED TRIP
            </span>

            <h1>{trip.destination}</h1>

            <p>
              Your personalised journey is ready. Add
              optional places along the way if you want.
            </p>
          </div>

          <button
            className="primary-btn"
            onClick={saveTrip}
          >
            <BookmarkCheck size={19} />
            Save Trip
          </button>
        </div>

        <div className="map-layout">
          <div className="map-card">
            <MapContainer
              center={[
                trip.lat || destination.lat,
                trip.lng || destination.lng
              ]}
              zoom={10}
              scrollWheelZoom={true}
              className="trip-map"
            >
              <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <Marker
                position={[
                  trip.lat || destination.lat,
                  trip.lng || destination.lng
                ]}
                icon={defaultIcon}
              >
                <Popup>{trip.destination}</Popup>
              </Marker>

              {trip.route && (
                <Polyline
                  positions={trip.route}
                />
              )}
            </MapContainer>
          </div>

          <div className="way-stops">
            <div className="card-heading">
              <div>
                <span className="section-label">
                  ALONG THE WAY
                </span>
                <h2>Want to add a stop?</h2>
              </div>

              <Navigation size={25} />
            </div>

            <p className="muted">
              These optional places can be added to your
              journey. The choice is completely yours.
            </p>

            <div className="way-list">
              {wayPlaces.map((place) => {
                const added = selectedWayPlaces.some(
                  (item) => item.id === place.id
                );

                return (
                  <div
                    className={
                      added
                        ? "way-place added"
                        : "way-place"
                    }
                    key={place.id}
                  >
                    <div className="way-icon">
                      {place.type === "Food" ? (
                        <Utensils size={18} />
                      ) : (
                        <MapPin size={18} />
                      )}
                    </div>

                    <div className="way-info">
                      <strong>{place.name}</strong>
                      <span>
                        {place.type} · {place.distance}
                      </span>
                      <small>{place.description}</small>
                    </div>

                    <button
                      className={
                        added
                          ? "skip-btn"
                          : "add-btn"
                      }
                      onClick={() =>
                        toggleWayPlace(place)
                      }
                    >
                      {added ? (
                        <>
                          <Check size={15} />
                          Added
                        </>
                      ) : (
                        <>
                          <Plus size={15} />
                          Add
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {selectedWayPlaces.length > 0 && (
          <div className="selected-stops">
            <strong>
              Added stops ({selectedWayPlaces.length})
            </strong>

            <div className="chips">
              {selectedWayPlaces.map((place) => (
                <span key={place.id}>
                  {place.name}
                  <button
                    onClick={() =>
                      toggleWayPlace(place)
                    }
                  >
                    <X size={13} />
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="itinerary-heading">
          <div>
            <span className="section-label">
              YOUR COMPLETE PLAN
            </span>
            <h2>Day-by-day itinerary</h2>
          </div>

          <div className="cost-pill">
            <IndianRupee size={16} />
            Estimated ₹
            {Number(trip.totalCost || 0).toLocaleString(
              "en-IN"
            )}
          </div>
        </div>

        <div className="itinerary">
          {(trip.days || []).map((day) => (
            <ItineraryDay
              key={day.day}
              day={day}
              selectedWayPlaces={selectedWayPlaces}
              dayNumber={day.day}
            />
          ))}
        </div>

        <div className="final-save">
          <div>
            <BookmarkCheck size={30} />
            <div>
              <strong>Love this plan?</strong>
              <span>
                Save it so you can access it from your
                Dashboard anytime.
              </span>
            </div>
          </div>

          <button
            className="primary-btn large"
            onClick={saveTrip}
          >
            Save My Trip
          </button>
        </div>
      </div>
    </section>
  );
}

function ItineraryDay({
  day,
  selectedWayPlaces,
  dayNumber
}) {
  return (
    <article className="day-card">
      <div className="day-number">
        <span>DAY</span>
        <strong>{day.day || dayNumber}</strong>
      </div>

      <div className="day-content">
        <div className="day-title">
          <div>
            <h3>
              {day.title ||
                `Day ${day.day} - Explore`}
            </h3>
            <span>
              A balanced day of sightseeing, food and
              experiences
            </span>
          </div>
        </div>

        <div className="timeline">
          <TimelineItem
            icon={<Coffee />}
            title="Breakfast"
            text={day.breakfast}
          />

          <TimelineItem
            icon={<Sun />}
            title="Morning"
            text={day.morning}
          />

          <TimelineItem
            icon={<Utensils />}
            title="Lunch"
            text={day.lunch}
          />

          <TimelineItem
            icon={<Camera />}
            title="Afternoon & Evening"
            text={day.evening}
          />

          <TimelineItem
            icon={<Moon />}
            title="Dinner"
            text={day.dinner}
          />

          <TimelineItem
            icon={<Hotel />}
            title="Where to stay"
            text={day.stay}
          />
        </div>

        {dayNumber === 1 &&
          selectedWayPlaces.length > 0 && (
            <div className="added-itinerary">
              <strong>Added along-the-way stops</strong>

              <div className="chips">
                {selectedWayPlaces.map((place) => (
                  <span key={place.id}>
                    <MapPin size={13} />
                    {place.name}
                  </span>
                ))}
              </div>
            </div>
          )}

        <div className="day-cost">
          <IndianRupee size={16} />
          Estimated day cost: ₹
          {Number(day.estimatedCost || 0).toLocaleString(
            "en-IN",
            {
              maximumFractionDigits: 0
            }
          )}
        </div>
      </div>
    </article>
  );
}

function TimelineItem({ icon, title, text }) {
  return (
    <div className="timeline-item">
      <div className="timeline-icon">{icon}</div>

      <div>
        <strong>{title}</strong>
        <p>{text}</p>
      </div>
    </div>
  );
}

function ExplorePage({
  destinations,
  search,
  setSearch,
  planDestination
}) {
  return (
    <section className="page-section">
      <div className="content-wide">
        <div className="section-heading">
          <span className="section-label">EXPLORE</span>
          <h1>Find your next destination</h1>
          <p>
            Search destinations and directly start planning.
          </p>
        </div>

        <div className="search-box large-search">
          <Search size={21} />
          <input
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder="Search destinations..."
          />
        </div>

        <div className="destination-grid">
          {destinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              onPlan={planDestination}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function SavedTripsPage({
  trips,
  deleteTrip,
  openTrip
}) {
  return (
    <section className="page-section">
      <div className="content-wide">
        <div className="section-heading">
          <span className="section-label">
            YOUR JOURNEYS
          </span>
          <h1>Saved Trips</h1>
          <p>
            All the trips you've saved are available here.
          </p>
        </div>

        {trips.length === 0 ? (
          <div className="empty-state large-empty">
            <Bookmark size={50} />
            <h2>No saved trips yet</h2>
            <p>
              Generate a trip and tap "Save Trip" to see it
              here.
            </p>
          </div>
        ) : (
          <div className="saved-grid">
            {trips.map((trip) => (
              <article className="saved-card" key={trip.id}>
                <img
                  src={
                    trip.image ||
                    destinations[0].image
                  }
                  alt={trip.destination}
                />

                <div className="saved-card-body">
                  <span className="section-label">
                    SAVED JOURNEY
                  </span>

                  <h3>{trip.destination}</h3>

                  <p>
                    {trip.days?.length || 0} days ·{" "}
                    {trip.selectedWayPlaces?.length || 0}{" "}
                    added stops
                  </p>

                  <div className="saved-actions">
                    <button
                      className="primary-btn"
                      onClick={() => openTrip(trip)}
                    >
                      View Trip
                    </button>

                    <button
                      className="icon-danger"
                      onClick={() =>
                        deleteTrip(trip.id)
                      }
                      title="Delete trip"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function DashboardPage({
  savedTrips,
  navigate,
  currentUser
}) {
  const totalDays = savedTrips.reduce(
    (sum, trip) => sum + (trip.days?.length || 0),
    0
  );

  return (
    <section className="page-section">
      <div className="content-wide">
        <div className="dashboard-welcome">
          <div>
            <span className="section-label">
              YOUR TRAVEL DASHBOARD
            </span>

            <h1>Welcome back, {currentUser?.displayName || "Traveller"}!</h1>

            <p>
              Manage your journeys and discover your next
              adventure.
            </p>
          </div>

          <div className="avatar">
            <User size={32} />
          </div>
        </div>

        <div className="stats-grid">
          <StatCard
            icon={<BookmarkCheck />}
            number={savedTrips.length}
            label="Saved Trips"
          />

          <StatCard
            icon={<CalendarDays />}
            number={totalDays}
            label="Travel Days Planned"
          />

          <StatCard
            icon={<MapPin />}
            number={
              savedTrips.reduce(
                (sum, trip) =>
                  sum +
                  (trip.selectedWayPlaces?.length || 0),
                0
              )
            }
            label="Added Stops"
          />

          <StatCard
            icon={<Compass />}
            number={destinations.length}
            label="Destinations"
          />
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-panel">
            <div className="panel-heading">
              <h2>Quick Actions</h2>
            </div>

            <div className="quick-actions">
              <button
                onClick={() => navigate("inspire")}
              >
                <Sparkles />
                <span>
                  <strong>Inspire Me</strong>
                  <small>
                    Discover a new trip
                  </small>
                </span>
                <ChevronRight />
              </button>

              <button
                onClick={() => navigate("explore")}
              >
                <Compass />
                <span>
                  <strong>Explore</strong>
                  <small>
                    Browse destinations
                  </small>
                </span>
                <ChevronRight />
              </button>

              <button
                onClick={() => navigate("ai")}
              >
                <Bot />
                <span>
                  <strong>Ask TourCraft AI</strong>
                  <small>
                    Get travel suggestions
                  </small>
                </span>
                <ChevronRight />
              </button>
            </div>
          </div>

          <div className="dashboard-panel">
            <div className="panel-heading">
              <h2>Recent Trips</h2>

              <button
                className="text-btn"
                onClick={() => navigate("saved")}
              >
                View all
              </button>
            </div>

            {savedTrips.length === 0 ? (
              <div className="mini-empty">
                <Bookmark size={30} />
                <p>No saved trips yet.</p>
              </div>
            ) : (
              <div className="recent-list">
                {savedTrips.slice(0, 3).map((trip) => (
                  <button
                    key={trip.id}
                    className="recent-trip"
                    onClick={() => navigate("saved")}
                  >
                    <div>
                      <MapPin size={18} />
                    </div>

                    <span>
                      <strong>
                        {trip.destination}
                      </strong>
                      <small>
                        {trip.days?.length || 0} days
                      </small>
                    </span>

                    <ChevronRight />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function AIPage({
  messages,
  input,
  setInput,
  sendMessage,
  navigate
}) {
  return (
    <section className="page-section">
      <div className="ai-shell">
        <div className="ai-header">
          <div className="ai-logo">
            <Bot size={30} />
          </div>

          <div>
            <span className="section-label">
              TOURCRAFT AI
            </span>
            <h1>Your travel assistant</h1>
            <p>
              Ask anything about destinations, food,
              activities or trip planning.
            </p>
          </div>
        </div>

        <div className="ai-chat">
          {messages.map((message, index) => (
            <div
              key={index}
              className={
                message.role === "user"
                  ? "message user-message"
                  : "message assistant-message"
              }
            >
              {message.role === "assistant" && (
                <div className="message-avatar">
                  <Bot size={17} />
                </div>
              )}

              <div className="message-content">
                {message.text}
              </div>
            </div>
          ))}
        </div>

        <div className="ai-input">
          <input
            value={input}
            onChange={(event) =>
              setInput(event.target.value)
            }
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                sendMessage();
              }
            }}
            placeholder="Ask TourCraft AI..."
          />

          <button
            className="primary-btn"
            onClick={sendMessage}
          >
            <Send size={18} />
          </button>
        </div>

        <div className="ai-shortcuts">
          <button
            onClick={() => {
              setInput("Suggest a beach trip");
            }}
          >
            Beach trip
          </button>

          <button
            onClick={() => {
              setInput("Suggest a hill station");
            }}
          >
            Hill station
          </button>

          <button
            onClick={() => {
              setInput("Plan a budget trip");
            }}
          >
            Budget trip
          </button>

          <button
            onClick={() => navigate("inspire")}
          >
            Open trip planner
          </button>
        </div>
      </div>
    </section>
  );
}

function AboutPage({ navigate }) {
  return (
    <section className="page-section">
      <div className="about-shell">
        <div className="about-hero">
          <span className="section-label">ABOUT TOURCRAFT</span>

          <h1>Travel planning made simple.</h1>

          <p>
            TourCraft helps you turn an idea into a complete
            journey — from inspiration to itinerary.
          </p>

          <button
            className="primary-btn"
            onClick={() => navigate("inspire")}
          >
            Start Planning
            <ArrowRight size={18} />
          </button>
        </div>

        <div className="about-grid">
          <FeatureCard
            icon={<Sparkles />}
            title="Discover"
            text="Get destination ideas based on your preferences."
          />

          <FeatureCard
            icon={<Map />}
            title="Plan"
            text="Build a detailed itinerary and explore your route."
          />

          <FeatureCard
            icon={<Heart />}
            title="Remember"
            text="Save your favourite journeys for later."
          />
        </div>

        <div className="contact-card">
          <h2>Need help?</h2>

          <p>
            TourCraft keeps your planning experience simple
            and organised.
          </p>

          <div className="contact-items">
            <span>
              <Mail size={17} />
              hello@tourcraft.app
            </span>

            <span>
              <Phone size={17} />
              Travel support available
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function DestinationCard({
  destination,
  onPlan,
  featured
}) {
  return (
    <article
      className={
        featured
          ? "destination-card featured"
          : "destination-card"
      }
    >
      <div className="destination-image">
        <img
          src={destination.image}
          alt={destination.name}
        />

        <button className="heart-btn">
          <Heart size={18} />
        </button>
      </div>

      <div className="destination-body">
        <div className="destination-location">
          <MapPin size={15} />
          {destination.state}
        </div>

        <h3>{destination.name}</h3>

        <p>{destination.description}</p>

        <div className="tag-row">
          {destination.tags.slice(0, 4).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="card-bottom">
          <div className="price">
            <small>From</small>
            <strong>
              ₹
              {destination.price.toLocaleString(
                "en-IN"
              )}
            </strong>
          </div>

          <button
            className="small-primary"
            onClick={() => onPlan(destination)}
          >
            Plan This Trip
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}

function FeatureCard({ icon, title, text }) {
  return (
    <div className="feature-card">
      <div className="feature-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

function FormField({ label, icon, children }) {
  return (
    <label className="form-field">
      <span>
        {icon}
        {label}
      </span>

      {children}
    </label>
  );
}

function StatCard({ icon, number, label }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>
      <strong>{number}</strong>
      <span>{label}</span>
    </div>
  );
}

function Footer({ navigate }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <button
            className="brand footer-logo"
            onClick={() => navigate("home")}
          >
            <span className="brand-icon">
              <Compass size={21} />
            </span>

            <span>
              <strong>TourCraft</strong>
              <small>Travel smarter.</small>
            </span>
          </button>

          <p>
            Plan beautiful journeys with smart
            recommendations and personalised itineraries.
          </p>
        </div>

        <div className="footer-column">
          <h4>Explore</h4>

          <button onClick={() => navigate("explore")}>
            Destinations
          </button>

          <button onClick={() => navigate("inspire")}>
            Inspire Me
          </button>

          <button onClick={() => navigate("saved")}>
            Saved Trips
          </button>
        </div>

        <div className="footer-column">
          <h4>TourCraft</h4>

          <button onClick={() => navigate("dashboard")}>
            Dashboard
          </button>

          <button onClick={() => navigate("ai")}>
            AI Assistant
          </button>

          <button onClick={() => navigate("about")}>
            About
          </button>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} TourCraft. Plan your
        next adventure.
      </div>
    </footer>
  );
}

export default App;