export type TripPackage = {
  id: string;
  title: string;
  duration: string;
  price: string;
  location: string;
  bestTime: string;
  thumbnail: string;
  images: string[];
  shortDescription: string;
  description: string;
  inclusions: string[];
  exclusions: string[];
  itinerary: { day: string; title: string; description: string }[];
  googleFormUrl?: string;
};

export const packages: TripPackage[] = [
  {
    id: "manali-mystical-mountains",
    title: "Mystical Mountains of Manali",
    duration: "7 Days / 6 Nights",
    price: "Starting from ₹15,000",
    location: "Manali, Himachal Pradesh",
    bestTime: "Oct - Mar",
    thumbnail:
      "https://images.unsplash.com/photo-1545153996-177f2bc11359?q=80&w=1600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1545153996-177f2bc11359?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1548574505-a7f3bb1c5f74?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop",
    ],
    shortDescription: "Snow-capped peaks, pine forests, and cozy cafes.",
    description:
      "Experience the charming Himalayan town of Manali with scenic drives, Solang Valley adventures, and tranquil moments by the Beas River.",
    inclusions: [
      "Accommodation on twin sharing",
      "Daily breakfast & dinner",
      "Local sightseeing",
      "Airport/Bus stand transfers",
    ],
    exclusions: ["Flights", "Personal expenses", "Guide tips", "Visa/Permits if any"],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival & Leisure",
        description: "Arrive in Manali and relax at the hotel. Evening free to explore Mall Road.",
      },
      {
        day: "Day 2",
        title: "Solang Valley",
        description: "Enjoy paragliding, zorbing, and scenic chair lifts (seasonal).",
      },
      {
        day: "Day 3",
        title: "Atal Tunnel & Sissu",
        description: "Drive through the iconic Atal Tunnel to the picturesque village of Sissu.",
      },
      {
        day: "Day 4",
        title: "Naggar Castle & Art",
        description: "Visit the historic Naggar Castle and Roerich Art Gallery.",
      },
      { day: "Day 5", title: "Leisure Day", description: "Cafes, shopping, or spa." },
      { day: "Day 6", title: "Local Temples", description: "Hadimba Devi Temple and Vashisht hot springs." },
      { day: "Day 7", title: "Departure", description: "Return with unforgettable memories." },
    ],
    googleFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSc-2ymlPkyhi0ZbWTX4b2mdvln9Xr3T6Q6W8c6fZQzx7n4H0Q/viewform?embedded=true",
  },
  {
    id: "goa-beach-escape",
    title: "Goa Beach Escape",
    duration: "5 Days / 4 Nights",
    price: "Starting from ₹12,500",
    location: "Goa",
    bestTime: "Nov - Feb",
    thumbnail:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497106636505-0fc4c3a91e0b?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493558103817-58b2924bce98?q=80&w=1600&auto=format&fit=crop",
    ],
    shortDescription: "Sun, sand, seafood, and sunsets.",
    description:
      "Unwind on pristine beaches, explore Portuguese heritage, and savor the vibrant nightlife of Goa.",
    inclusions: ["3* / 4* stay", "Breakfast", "Airport transfers", "North & South Goa tours"],
    exclusions: ["Flights", "Watersports fees", "Meals not mentioned"],
    itinerary: [
      { day: "Day 1", title: "Arrival & Beach", description: "Relax by the beach and evening at leisure." },
      { day: "Day 2", title: "North Goa Tour", description: "Fort Aguada, Calangute, Baga, and Anjuna." },
      { day: "Day 3", title: "South Goa Heritage", description: "Basilica of Bom Jesus, Dona Paula, Miramar." },
      { day: "Day 4", title: "Leisure / Watersports", description: "Optional banana boat, parasailing, or spa." },
      { day: "Day 5", title: "Departure", description: "Souvenir shopping and flight back." },
    ],
    googleFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSc-2ymlPkyhi0ZbWTX4b2mdvln9Xr3T6Q6W8c6fZQzx7n4H0Q/viewform?embedded=true",
  },
  {
    id: "kerala-backwaters-retreat",
    title: "Kerala Backwaters Retreat",
    duration: "6 Days / 5 Nights",
    price: "Starting from ₹18,000",
    location: "Alleppey, Kerala",
    bestTime: "Sep - Mar",
    thumbnail:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1546948630-51d9c7f1a2f5?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1593693397690-1390c7f1ad74?q=80&w=1600&auto=format&fit=crop",
    ],
    shortDescription: "Serene lagoons, houseboats, and coconut groves.",
    description:
      "Sail through tranquil backwaters, savor Kerala cuisine, and rejuvenate with Ayurveda.",
    inclusions: ["Houseboat stay", "Breakfast & dinner", "Transfers", "Sightseeing"],
    exclusions: ["Flights", "Lunch", "Activities not mentioned"],
    itinerary: [
      { day: "Day 1", title: "Cochin Arrival", description: "Drive to Alleppey and check-in." },
      { day: "Day 2", title: "Houseboat", description: "Overnight cruise on serene backwaters." },
      { day: "Day 3", title: "Kumarakom", description: "Bird sanctuary and village walk." },
      { day: "Day 4", title: "Munnar Day Trip", description: "Tea gardens and viewpoints." },
      { day: "Day 5", title: "Ayurveda & Leisure", description: "Traditional therapies and rest." },
      { day: "Day 6", title: "Departure", description: "Drive back to Cochin and fly home." },
    ],
    googleFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSc-2ymlPkyhi0ZbWTX4b2mdvln9Xr3T6Q6W8c6fZQzx7n4H0Q/viewform?embedded=true",
  },
  {
    id: "ladakh-high-altitude-adventure",
    title: "Ladakh High-Altitude Adventure",
    duration: "8 Days / 7 Nights",
    price: "Starting from ₹28,500",
    location: "Leh-Ladakh",
    bestTime: "Jun - Sep",
    thumbnail:
      "https://images.unsplash.com/photo-1496568816309-51d7c20e3b21?q=80&w=1600&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1496568816309-51d7c20e3b21?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1509718443690-d8e2fb3474b7?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1521618755572-1590300c3d1b?q=80&w=1600&auto=format&fit=crop",
    ],
    shortDescription: "Monasteries, moonscapes, and mountain passes.",
    description:
      "Discover Ladakh's stark beauty with Pangong Lake, Nubra Valley sand dunes, and ancient gompas.",
    inclusions: ["Accommodation", "Breakfast & dinner", "Inner line permits", "Transfers"],
    exclusions: ["Flights", "Meals not mentioned", "Camel rides"],
    itinerary: [
      { day: "Day 1", title: "Arrival & Acclimatization", description: "Rest and hydrate in Leh." },
      { day: "Day 2", title: "Local Monasteries", description: "Hemis, Thiksey, and Shanti Stupa." },
      { day: "Day 3", title: "Nubra Valley", description: "Khardung La pass and Hunder dunes." },
      { day: "Day 4", title: "Turtuk", description: "Explore the northernmost village." },
      { day: "Day 5", title: "Pangong Tso", description: "Overnight near the azure lake." },
      { day: "Day 6", title: "Leh", description: "Shopping and cafes." },
      { day: "Day 7", title: "Leh Palace & Hall of Fame", description: "History and culture." },
      { day: "Day 8", title: "Departure", description: "Fly back with memories." },
    ],
    googleFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSc-2ymlPkyhi0ZbWTX4b2mdvln9Xr3T6Q6W8c6fZQzx7n4H0Q/viewform?embedded=true",
  },
];
