export type RideStatus =
  | "idle"
  | "searching"
  | "negotiating"
  | "confirmed"
  | "en_route"
  | "arrived"
  | "completed"
  | "cancelled";

export type UserRole = "passenger" | "driver";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar?: string;
  rating: number;
  totalTrips: number;
  createdAt: string;
}

export interface Driver extends User {
  role: "driver";
  carMake: string;
  carModel: string;
  carYear: number;
  carColor: string;
  licensePlate: string;
  acceptanceRate: number;
  completionRate: number;
  totalEarnings: number;
  isOnline: boolean;
  currentLocation?: Coordinates;
  verified: boolean;
}

export interface Passenger extends User {
  role: "passenger";
  totalSpent: number;
  favoriteLocations?: Location[];
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Location {
  address: string;
  coordinates: Coordinates;
  label?: string;
}

export interface Offer {
  id: string;
  driverId: string;
  driver: Driver;
  amount: number;
  status: "pending" | "accepted" | "declined" | "countered";
  createdAt: string;
  message?: string;
}

export interface Ride {
  id: string;
  passengerId: string;
  driverId?: string;
  driver?: Driver;
  pickup: Location;
  destination: Location;
  proposedFare: number;
  finalFare?: number;
  status: RideStatus;
  offers: Offer[];
  distance?: number;
  duration?: number;
  createdAt: string;
  completedAt?: string;
  passengerRating?: number;
  driverRating?: number;
  paymentMethod?: string;
}

export interface RideHistoryItem {
  id: string;
  date: string;
  pickup: string;
  destination: string;
  fare: number;
  driver: {
    name: string;
    avatar: string;
    rating: number;
    carModel: string;
  };
  status: "completed" | "cancelled";
  duration: string;
  distance: string;
  rating?: number;
}

export interface EarningsSummary {
  today: number;
  thisWeek: number;
  thisMonth: number;
  totalTrips: number;
  acceptanceRate: number;
  onlineHours: number;
}

export interface NegotiationState {
  rideId: string | null;
  pickup: string;
  destination: string;
  proposedFare: number;
  status: RideStatus;
  offers: Offer[];
  selectedOffer: Offer | null;
  counterAmount: number;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  role: UserRole | null;
  isLoading: boolean;
}

export interface City {
  name: string;
  country: string;
  drivers: number;
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  text: string;
  city: string;
}
