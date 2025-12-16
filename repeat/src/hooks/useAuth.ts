import { useState } from 'react';
import { User } from '../types';
import { sendOtp, verifyOtp, logout as authLogout } from '../services/auth';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = async (phone: string): Promise<void> => {
    setIsLoading(true);
    try {
      await sendOtp(phone);
    } finally {
      setIsLoading(false);
    }
  };

  const verifyOtpAndLogin = async (otp: string): Promise<void> => {
    setIsLoading(true);
    try {
      await verifyOtp(otp);
      // Set user after successful verification
      setUser({ id: '1', phone: 'user-phone' });
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await authLogout();
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    user,
    login,
    verifyOtp: verifyOtpAndLogin,
    logout,
    isLoading
  };
};