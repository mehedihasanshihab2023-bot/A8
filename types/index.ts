export type User = {
  id: string;
  name: string;
  email: string;
  photoURL: string;
  provider: string;
  createdAt?: string;
};

export type Studio = {
  _id: string;
  title: string;
  category: string;
  hourlyRate: number;
  securityDeposit: number;
  capacity: number;
  location: string;
  image: string;
  gallery: string[];
  amenities: string[];
  overview: string;
  rules?: string;
  ownerEmail: string;
  ownerName: string;
  ownerPhoto?: string;
  rating: number;
  reviewCount: number;
  totalBookings: number;
  createdAt: string;
  updatedAt: string;
};

export type Review = {
  _id: string;
  studioId: string;
  userEmail: string;
  userName: string;
  userPhoto?: string;
  rating: number;
  comment: string;
  createdAt: string;
};

export type BookingStatus = "Pending" | "Confirmed" | "Completed" | "Cancelled";

export type Booking = {
  _id: string;
  bookingCode: string;
  studioId: string;
  studioTitle: string;
  studioImage: string;
  studioCategory: string;
  studioLocation: string;
  hourlyRate: number;
  securityDeposit: number;
  ownerEmail: string;
  ownerName: string;
  userEmail: string;
  userName: string;
  userPhoto?: string;
  date: string;
  startTime: string;
  endTime: string;
  hours: number;
  guests: number;
  subtotal: number;
  serviceFee: number;
  total: number;
  note?: string;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
};

export type Category = {
  name: string;
  label: string;
  icon: string;
  blurb: string;
  count: number;
};

export type PlatformStats = {
  studios: number;
  bookings: number;
  hosts: number;
  locations: number;
  creators: number;
  averageRating: number;
};

export type BookedSlot = {
  _id: string;
  startTime: string;
  endTime: string;
  status: BookingStatus;
};

export type Availability = {
  date: string;
  bookedSlots: BookedSlot[];
};

export type Pagination = {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type ApiResponse<T> = {
  success: boolean;
  message?: string;
  data: T;
  pagination?: Pagination;
};
