import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 text-center">
      <ShieldAlert className="h-14 w-14 text-primary" />
      <h1 className="mt-6 font-display text-4xl font-bold text-white">404</h1>
      <p className="mt-2 text-slate-400">
        This page doesn't exist — or it's been moved. Let's get you back on track.
      </p>
      <Link href="/" className="mt-6">
        <Button>Back to Home</Button>
      </Link>
    </div>
  );
}
