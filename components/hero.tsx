import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-24 px-6 bg-gradient-to-b from-blue-50 to-white">
      <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
        Welcome to <span className="text-blue-600">TechyMart</span>
      </h2>
      <p className="text-lg md:text-xl text-gray-600 max-w-2xl mb-8">
        Your trusted one-stop shop for high-quality tech gadgets and accessories.
      </p>
      <Button asChild size="lg">
        <Link href="/dashboard">Go to Dashboard</Link>
      </Button>
    </section>
  );
}
