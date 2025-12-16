import { signIn, confirmSignIn } from "aws-amplify/auth";


export async function sendOtp(phone: string) {
  const user = await signIn({
    username: phone,
    password:'dummy' // password is not used in CUSTOM_AUTH
  });

  return user; // contains challenge info
}

export async function verifyOtp(code: string) {
  const result = await confirmSignIn({
    challengeResponse: code
  });

  return result; // user is authenticated
}
