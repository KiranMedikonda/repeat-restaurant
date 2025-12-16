import { signIn, confirmSignIn, fetchAuthSession, signOut } from "aws-amplify/auth";

export const sendOtp = async (phoneNumber: string): Promise<void> => {
  await signIn({ username: phoneNumber });
};

export const verifyOtp = async (otp: string): Promise<void> => {
  await confirmSignIn({ challengeResponse: otp });
};

export const getJwtToken = async (): Promise<string> => {
  const session = await fetchAuthSession();
  return session.tokens?.idToken?.toString() || "";
};

export const logout = async (): Promise<void> => {
  await signOut();
};