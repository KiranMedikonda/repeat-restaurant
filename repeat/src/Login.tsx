import { useState } from "react";
import { sendOtp, verifyOtp } from "./auth";

export default function Login() {
  const [phone, setPhone] = useState("+919642414003");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"PHONE" | "OTP">("PHONE");

  return (
    <div>
      {step === "PHONE" && (
        <>
          <input
            placeholder="+919XXXXXXXXX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <button
            onClick={async () => {
              await sendOtp(phone);
              setStep("OTP");
            }}
          >
            Send OTP
          </button>
        </>
      )}

      {step === "OTP" && (
        <>
          <input
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />
          <button
            onClick={async () => {
              await verifyOtp(otp);
              alert("Login successful 🎉");
            }}
          >
            Verify OTP
          </button>
        </>
      )}
    </div>
  );
}
