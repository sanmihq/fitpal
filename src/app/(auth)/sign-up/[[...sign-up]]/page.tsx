import { Links } from "@/config/links.config";
import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="grid h-screen place-items-center">
      <SignUp
        path={Links.routes.signUp}
        signInUrl={Links.routes.signIn}
        fallbackRedirectUrl="/dashboard"
        signInFallbackRedirectUrl="/dashboard"
      />
    </div>
  );
}
