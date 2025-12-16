import { useState } from "react";
import axios from "axios";

export default function OtpLogin() {
  const [phone, setPhone] = useState("+919642414003");
  const [otp, setOtp] = useState("");
  const [session, setSession] = useState("");

  const sendOtp = async () => {
    const res = await axios.post("/send-otp", { phone });
    setSession(res.data.session);
  };

  const verifyOtp = async () => {
    const res = await axios.post("/verify-otp", {
      phone,
      otp,
      session
    });
    console.log("Tokens:", res.data);
  };

  return (
    <div>
      <input placeholder="Phone" onChange={e => setPhone(e.target.value)} />
      <button onClick={sendOtp}>Send OTP</button>

      {session && (
        <>
          <input placeholder="OTP" onChange={e => setOtp(e.target.value)} />
          <button onClick={verifyOtp}>Verify OTP</button>
        </>
      )}
    </div>
  );
}
