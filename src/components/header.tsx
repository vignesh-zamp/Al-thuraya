import Link from "next/link";
import { CircuitBoard } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="px-4 lg:px-6 h-16 flex items-center bg-card shadow-sm sticky top-0 z-50">
      <Link href="#" className="flex items-center justify-center" prefetch={false}>
        <CircuitBoard className="h-6 w-6 text-primary" />
        <span className="ml-2 text-lg font-semibold">Al Thuraya Electronics</span>
      </Link>
      <nav className="ml-auto flex items-center gap-4 sm:gap-6">
        <Link href="#services" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
          Services
        </Link>
        <Link href="#team" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
          Team
        </Link>
        <Button asChild>
          <Link href="#contact" prefetch={false}>
            Contact Us
          </Link>
        </Button>
      </nav>
    </header>
  );
}
