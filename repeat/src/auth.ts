import { signIn, confirmSignIn } from "aws-amplify/auth";

export const sendOtp = async (phone: string) => {
  return await signIn({
    username: phone,
    password: "kjhkjgh" // Password can be empty for CUSTOM_AUTH flow
  });
};

export const verifyOtp = async (otp: string) => {
  return await confirmSignIn({
    challengeResponse: otp
  });
};
