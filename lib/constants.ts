export const APP_NAME = "RideFair";
export const APP_TAGLINE = "You Set the Price. Drivers Compete.";
export const APP_DESCRIPTION =
  "The first ride-hailing platform where passengers name their fare and drivers choose to accept, negotiate, or counter-offer in real time.";

export const NAV_LINKS = [
  { label: "How It Works", href: "/how-it-works" },
  { label: "Safety", href: "/safety" },
  { label: "Cities", href: "/cities" },
  { label: "Become a Driver", href: "/driver" },
];

export const RIDE_STATUSES = [
  "idle",
  "searching",
  "negotiating",
  "confirmed",
  "en_route",
  "arrived",
  "completed",
] as const;

export const CITIES = [
  { name: "New York", country: "USA", drivers: 12400, image: "https://www.ziprecruiter.com/svc/fotomat/public-ziprecruiter/cms/517577250Driver.jpg=ws1280x960" },
  { name: "Los Angeles", country: "USA", drivers: 9800, image: "https://upload.wikimedia.org/wikipedia/commons/0/04/Lights_of_Rockefeller_Center_during_sunset.jpg" },
  { name: "Chicago", country: "USA", drivers: 7200, image: "https://upload.wikimedia.org/wikipedia/commons/0/04/Lights_of_Rockefeller_Center_during_sunset.jpg" },
  { name: "Houston", country: "USA", drivers: 6100, image: "https://drupal-prod.visitcalifornia.com/sites/default/files/2020-06/VC_PlacesToVisit_LosAngelesCounty_RF_1170794243.jpg" },
  { name: "Miami", country: "USA", drivers: 5400, image: "https://images.contentstack.io/v3/assets/blt06f605a34f1194ff/blt4fb48ac6a6372618/67d8fcbace729c6386ae26d2/iStock-1275755404-MOBILE-HEADER.jpg?fit=crop&disable=upscale&auto=webp&quality=60&crop=smart" },
  { name: "London", country: "UK", drivers: 18600, image: "https://content.r9cdn.net/rimg/dimg/e2/2b/468e92b8-city-31193-162c0db8f8f.jpg?width=1366&height=768&xhint=1586&yhint=1056&crop=true" },
  { name: "Toronto", country: "Canada", drivers: 8900, image: "https://images.contentstack.io/v3/assets/blt06f605a34f1194ff/blt67e44a131f25b895/679f2c7f1a0e5748e2dbfa56/iStock-2136051137-2-Header_Mobile.jpg?fit=crop&disable=upscale&auto=webp&quality=60&crop=smart" },
  { name: "Dubai", country: "UAE", drivers: 11200, image: "https://i.natgeofe.com/n/4def1048-f5e5-4973-ad3a-e188a97d363f/regents-street-london-england.jpg" },
  { name: "São Paulo", country: "Brazil", drivers: 22000, image: "https://images.contentstack.io/v3/assets/blt06f605a34f1194ff/blt96514b1f58ed985c/67f6b11823ddbec0855132c6/iStock-1903061976-2-Header_Mobile.jpg?fit=crop&disable=upscale&auto=webp&quality=60&crop=smart" },
  { name: "Mexico City", country: "Mexico", drivers: 19500, image: "https://www.grayline.com/wp-content/uploads/2025/12/shutterstock_151616084-scaled.jpg" },
  { name: "Lagos", country: "Nigeria", drivers: 14300, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Marginal_Pinheiros_e_Jockey_Club.jpg/330px-Marginal_Pinheiros_e_Jockey_Club.jpg" },
  { name: "Nairobi", country: "Kenya", drivers: 8700, image: "https://afar.brightspotcdn.com/dims4/default/94017a2/2147483647/strip/false/crop/3000x1500+0+0/resize/1486x743!/quality/90/?url=https%3A%2F%2Fk3-prod-afar-media.s3.us-west-2.amazonaws.com%2Fbrightspot%2F22%2Fa3%2Fbf9b1d384ca8a9dcb732491dfadf%2Ftravelguide-mexicocity-ramiroreynajr.jpg" },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Passenger",
    avatar: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Tafa_Balewa_Square_%28Onikan%29_in_Lagos._Nigeria.jpg/330px-Tafa_Balewa_Square_%28Onikan%29_in_Lagos._Nigeria.jpg",
    rating: 5,
    text: "I saved 30% on my daily commute by setting my own fare. Drivers actually compete for my ride now — it's a game changer!",
    city: "New York",
  },
  {
    id: 2,
    name: "Marcus Johnson",
    role: "Driver",
    avatar: "https://a.espncdn.com/combiner/i?img=/i/headshots/nfl/players/full/2971718.png",
    rating: 5,
    text: "I choose which rides to accept based on the fare. My earnings are up 40% compared to other platforms. Total freedom.",
    city: "Chicago",
  },
  {
    id: 3,
    name: "Priya Sharma",
    role: "Passenger",
    avatar: "/images/passenger-priya-avatar.jpg",
    rating: 5,
    text: "The negotiation feature is brilliant. I offered $12 for a ride that would've cost $18 elsewhere and a driver accepted in 30 seconds!",
    city: "Los Angeles",
  },
  {
    id: 4,
    name: "David Okafor",
    role: "Driver",
    avatar: "/images/driver-david-avatar.jpg",
    rating: 4,
    text: "No more surge pricing nonsense. I set my own terms and passengers who value fair pricing find me. Best decision I made.",
    city: "Houston",
  },
  {
    id: 5,
    name: "Emma Rodriguez",
    role: "Passenger",
    avatar: "/images/passenger-emma-avatar.jpg",
    rating: 5,
    text: "The safety features give me peace of mind. Real-time trip sharing with my family and verified driver profiles — I feel secure.",
    city: "Miami",
  },
];

export const SAFETY_FEATURES = [
  {
    icon: "Shield",
    title: "SOS Emergency Button",
    description:
      "One tap connects you to emergency services and shares your live location with trusted contacts instantly.",
    color: "#E94560",
  },
  {
    icon: "Share2",
    title: "Live Trip Sharing",
    description:
      "Share your real-time route, driver details, and ETA with family and friends throughout your journey.",
    color: "#0F3460",
  },
  {
    icon: "CheckCircle",
    title: "Verified Drivers",
    description:
      "Every driver undergoes background checks, license verification, and vehicle inspection before joining.",
    color: "#22c55e",
  },
  {
    icon: "Star",
    title: "Two-Way Ratings",
    description:
      "Passengers and drivers rate each other after every trip, maintaining a high-quality community.",
    color: "#f59e0b",
  },
  {
    icon: "Camera",
    title: "In-App Photo Verification",
    description:
      "Drivers verify their identity with a selfie before each shift to ensure account security.",
    color: "#8b5cf6",
  },
  {
    icon: "Phone",
    title: "Masked Phone Numbers",
    description:
      "All calls and messages go through our secure relay — your real number is never shared.",
    color: "#06b6d4",
  },
];

export const HOW_IT_WORKS_PASSENGER = [
  {
    step: 1,
    title: "Set Your Route & Fare",
    description:
      "Enter your pickup location and destination, then propose the fare you think is fair. You're in control.",
    icon: "MapPin",
  },
  {
    step: 2,
    title: "Drivers Respond",
    description:
      "Nearby drivers see your request and can accept your fare, counter-offer with a different price, or decline.",
    icon: "Users",
  },
  {
    step: 3,
    title: "Confirm & Ride",
    description:
      "Accept the best offer, confirm your driver, and track them in real time as they arrive.",
    icon: "CheckCircle",
  },
];

export const HOW_IT_WORKS_DRIVER = [
  {
    step: 1,
    title: "See Nearby Requests",
    description:
      "Browse passenger ride requests in your area with their proposed fares, pickup, and destination.",
    icon: "Search",
  },
  {
    step: 2,
    title: "Accept or Negotiate",
    description:
      "Accept the passenger's fare if it works for you, or send a counter-offer with your preferred price.",
    icon: "MessageSquare",
  },
  {
    step: 3,
    title: "Drive & Earn",
    description:
      "Once confirmed, navigate to the passenger, complete the trip, and get paid directly to your account.",
    icon: "DollarSign",
  },
];

export const STATS = [
  { label: "Active Drivers", value: "2.4M+", suffix: "" },
  { label: "Cities Covered", value: "700+", suffix: "" },
  { label: "Rides Completed", value: "500M+", suffix: "" },
  { label: "Countries", value: "47", suffix: "" },
];

export const DRIVER_BENEFITS = [
  {
    title: "Set Your Own Schedule",
    description: "Drive whenever you want. No minimum hours, no mandatory shifts.",
    icon: "Clock",
  },
  {
    title: "Keep More Earnings",
    description: "Lower commission rates than competitors. More money stays in your pocket.",
    icon: "DollarSign",
  },
  {
    title: "Choose Your Rides",
    description: "Accept only the rides that make sense for you. Full control, always.",
    icon: "CheckCircle",
  },
  {
    title: "Instant Payouts",
    description: "Get paid after every trip. No waiting for weekly payouts.",
    icon: "Zap",
  },
];
