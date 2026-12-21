import AuthForm from "@/components/ui/AuthForm";

export const metadata = {
  title: "Sign in | Reseapro Journals",
  description: "Sign in to your Reseapro Journals account.",
};

export default function LoginPage() {
  return <AuthForm mode="login" />;
}
