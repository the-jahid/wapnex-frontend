import { SignIn } from "@clerk/nextjs";

export const metadata = { title: "Log in" };

export default function Login() {
  return <SignIn routing="path" path="/login" />;
}
