export interface TourPackage {
  id: string;
  title: string;
  category: string; // "International" | "Domestic"
  duration: string; // e.g. "4N / 5D"
  price: number;
  rating: number;
  location: string;
  imageUrl: string;
}

export interface Booking {
  bookingId: string;
  packageId: string;
  packageTitle: string;
  customerName: string;
  email: string;
  phone: string;
  travelDate: string;
  guests: number;
  status: string;
  createdAt: string;
}

export interface CallbackRequest {
  id: string;
  name: string;
  phone: string;
  destination: string;
  preferredDate: string;
  notes: string;
  createdAt: string;
}

export interface AdminUser {
  userId: string;
  role: string;
  createdAt: string;
}
