export interface User {
  id: string;
  phone: string;
  name?: string;
  email?: string;
}

export interface BookingFormData {
  name: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  message: string;
}

export interface AuthContextType {
  user: User | null;
  login: (phone: string) => Promise<void>;
  verifyOtp: (otp: string) => Promise<void>;
  logout: () => Promise<void>;
  isLoading: boolean;
}