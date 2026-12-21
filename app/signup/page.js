import AuthForm from "@/components/ui/AuthForm";

export const metadata = {
  title: "Create an account | Reseapro Journals",
  description: "Create a Reseapro Journals account.",
};

export default function SignupPage() {
  return <AuthForm mode="signup" />;
}
