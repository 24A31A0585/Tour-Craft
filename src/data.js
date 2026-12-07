export const destinations = [
  {
    id: 1,
    name: "Araku Valley",
    state: "Andhra Pradesh",
    type: "Hill Station",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=80",
    rating: 4.7,
    crowd: "Medium",
    budget: 4500,
    description:
      "A beautiful hill destination known for valleys, coffee plantations and waterfalls."
  },
  {
    id: 2,
    name: "Munnar",
    state: "Kerala",
    type: "Hill Station",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
    rating: 4.8,
    crowd: "Medium",
    budget: 6500,
    description:
      "Green tea gardens, misty mountains and peaceful landscapes."
  },
  {
    id: 3,
    name: "Jaipur",
    state: "Rajasthan",
    type: "Famous Destination",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80",
    rating: 4.6,
    crowd: "High",
    budget: 7000,
    description:
      "A heritage destination famous for forts, palaces and local culture."
  },
  {
    id: 4,
    name: "Goa",
    state: "Goa",
    type: "Beach Destination",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
    rating: 4.7,
    crowd: "High",
    budget: 8000,
    description:
      "Beaches, heritage streets, local food and relaxing experiences."
  },
  {
    id: 5,
    name: "Hampi",
    state: "Karnataka",
    type: "Heritage",
    image:
      "https://images.unsplash.com/photo-1600100397608-f010f3d0f3d6?auto=format&fit=crop&w=1200&q=80",
    rating: 4.8,
    crowd: "Low",
    budget: 5000,
    description:
      "Historic ruins, temples and landscapes surrounded by heritage."
  },
  {
    id: 6,
    name: "Ooty",
    state: "Tamil Nadu",
    type: "Hill Station",
    image:
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80",
    rating: 4.6,
    crowd: "Medium",
    budget: 5500,
    description:
      "A peaceful hill station with gardens, lakes and scenic mountain views."
  }
];

export const hotels = [
  {
    name: "Valley View Resort",
    location: "Araku Valley",
    rating: 4.5,
    price: 1800,
    facility: "Breakfast • Wi-Fi • Parking"
  },
  {
    name: "Green Hills Stay",
    location: "Munnar",
    rating: 4.6,
    price: 2200,
    facility: "Breakfast • Mountain View"
  },
  {
    name: "Heritage Palace Stay",
    location: "Jaipur",
    rating: 4.4,
    price: 2500,
    facility: "Wi-Fi • Restaurant • AC"
  }
];

export const restaurants = [
  {
    name: "Local Spice Kitchen",
    location: "Araku Valley",
    rating: 4.5,
    price: "₹₹",
    food: "Local & Indian"
  },
  {
    name: "Green Leaf Restaurant",
    location: "Munnar",
    rating: 4.6,
    price: "₹₹",
    food: "South Indian"
  },
  {
    name: "Heritage Food House",
    location: "Jaipur",
    rating: 4.5,
    price: "₹₹₹",
    food: "Rajasthani"
  }
];

export const itinerary = {
  "Araku Valley": [
    {
      day: "Day 1",
      places: [
        "Borra Caves",
        "Coffee Museum",
        "Araku Tribal Museum"
      ]
    },
    {
      day: "Day 2",
      places: [
        "Katiki Waterfalls",
        "Galikonda View Point",
        "Local Coffee Plantation"
      ]
    },
    {
      day: "Day 3",
      places: [
        "Padmapuram Gardens",
        "Local Market",
        "Return Journey"
      ]
    }
  ],

  Munnar: [
    {
      day: "Day 1",
      places: [
        "Mattupetty Dam",
        "Tea Museum",
        "Munnar Town"
      ]
    },
    {
      day: "Day 2",
      places: [
        "Eravikulam National Park",
        "Tea Gardens",
        "Top Station"
      ]
    },
    {
      day: "Day 3",
      places: [
        "Echo Point",
        "Local Market",
        "Return Journey"
      ]
    }
  ],

  Jaipur: [
    {
      day: "Day 1",
      places: [
        "Amber Fort",
        "Jal Mahal",
        "City Palace"
      ]
    },
    {
      day: "Day 2",
      places: [
        "Hawa Mahal",
        "Jantar Mantar",
        "Local Market"
      ]
    },
    {
      day: "Day 3",
      places: [
        "Nahargarh Fort",
        "Albert Hall Museum",
        "Return Journey"
      ]
    }
  ]
};