import { Links } from "@/config/links.config";
import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="grid h-screen place-items-center">
      <SignIn
        path={Links.routes.signIn}
        signUpUrl={Links.routes.signUp}
        fallbackRedirectUrl="/dashboard"
        signUpFallbackRedirectUrl="/dashboard"
      />
    </div>
  );
}
