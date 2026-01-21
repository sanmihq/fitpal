import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <main className="grid h-screen place-items-center">
      Welcome back to FitPal landing page
      <Button asChild>
        <Link href="/sign-in">Login</Link>
      </Button>
    </main>
  );
}
