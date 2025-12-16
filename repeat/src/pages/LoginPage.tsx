import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../constants';

const LoginPage: React.FC = () => {
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"MOBILE" | "OTP">("MOBILE");
  const { login, verifyOtp, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleSendOtp = async () => {
    try {
      await login(mobile);
      setStep("OTP");
    } catch (error) {
      console.error('Error sending OTP:', error);
    }
  };

  const handleVerifyOtp = async () => {
    try {
      await verifyOtp(otp);
      navigate(ROUTES.DASHBOARD);
    } catch (error) {
      console.error('Error verifying OTP:', error);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h2>Login to repEat</h2>
        
        {step === "MOBILE" && (
          <div className="login-form">
            <input
              type="tel"
              placeholder="+919876543210"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              disabled={isLoading}
            />
            <button onClick={handleSendOtp} disabled={isLoading || !mobile}>
              {isLoading ? 'Sending...' : 'Send OTP'}
            </button>
          </div>
        )}

        {step === "OTP" && (
          <div className="login-form">
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              disabled={isLoading}
            />
            <button onClick={handleVerifyOtp} disabled={isLoading || !otp}>
              {isLoading ? 'Verifying...' : 'Verify OTP'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginPage;