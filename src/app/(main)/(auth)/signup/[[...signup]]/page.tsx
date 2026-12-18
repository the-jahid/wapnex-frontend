import { SignUp } from "@clerk/nextjs";

export const metadata = { title: "Sign up" };

export default function Signup() {
  return <SignUp routing="path" path="/signup" />;
}
